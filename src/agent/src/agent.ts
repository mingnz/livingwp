import { anthropic } from '@ai-sdk/anthropic';
import { google } from '@ai-sdk/google';
import { openai } from '@ai-sdk/openai';
import {
  ToolLoopAgent,
  isStepCount,
  type LanguageModel,
  type StepResult,
  type ToolSet,
} from 'ai';
import type { ProviderOptions } from '@ai-sdk/provider-utils';
import { getFileLinkTool, getFileSearchTool } from './fileSearch.js';
import { loadInstruction, type IndustryConfig } from './files.js';

export const DEFAULT_MODEL_NAME =
  process.env['RESEARCH_MODEL'] ?? 'anthropic/claude-opus-5-5';
export const DEFAULT_INSTRUCTIONS_FILENAME =
  process.env['RESEARCH_INSTRUCTIONS_FILENAME'] ?? 'instructions_research.md';
export const STREAMING_ENABLED =
  (process.env['STREAMING_ENABLED'] ?? 'True') === 'True';

/** Reasoning effort levels the agent accepts, lowest to highest. */
export const REASONING_EFFORTS = [
  'minimal',
  'low',
  'medium',
  'high',
  'xhigh',
  'max',
] as const;
export type ReasoningEffort = (typeof REASONING_EFFORTS)[number];

/**
 * Parse a reasoning effort, rejecting anything off the scale so a typo in a
 * repository variable fails the run instead of silently reverting to a default.
 */
export function parseReasoningEffort(value: string, source: string): ReasoningEffort {
  const normalized = value.trim().toLowerCase();
  if ((REASONING_EFFORTS as readonly string[]).includes(normalized)) {
    return normalized as ReasoningEffort;
  }
  throw new Error(
    `Unknown reasoning effort "${value}" in ${source}. Use one of: ${REASONING_EFFORTS.join(', ')}.`,
  );
}

export const DEFAULT_REASONING_EFFORT: ReasoningEffort = process.env[
  'RESEARCH_REASONING_EFFORT'
]
  ? parseReasoningEffort(
      process.env['RESEARCH_REASONING_EFFORT'],
      'RESEARCH_REASONING_EFFORT',
    )
  : 'medium';

// Each provider spells reasoning effort differently. Anthropic's scale starts
// at "low" and Google's thinkingLevel tops out at "high", so the shared scale
// is clamped onto what each one accepts rather than passed through blindly.
// OpenAI accepts the full scale as-is.
const ANTHROPIC_EFFORT: Record<
  ReasoningEffort,
  'low' | 'medium' | 'high' | 'xhigh' | 'max'
> = {
  minimal: 'low',
  low: 'low',
  medium: 'medium',
  high: 'high',
  xhigh: 'xhigh',
  max: 'max',
};
const GOOGLE_THINKING_LEVEL: Record<
  ReasoningEffort,
  'minimal' | 'low' | 'medium' | 'high'
> = {
  minimal: 'minimal',
  low: 'low',
  medium: 'medium',
  high: 'high',
  xhigh: 'high',
  max: 'high',
};

export interface ResearchResult {
  text: string;
  finishReason: Awaited<ReturnType<ToolLoopAgent['generate']>>['finishReason'];
  steps: StepResult<ToolSet>[];
  totalUsage: Awaited<ReturnType<ToolLoopAgent['generate']>>['totalUsage'];
}

interface ResolvedModel {
  provider: 'openai' | 'anthropic' | 'google';
  model: LanguageModel;
  /** Provider-hosted web search: each provider exposes its own tool. */
  searchTools: ToolSet;
  providerOptions?: ProviderOptions;
}

/**
 * Resolve a model name to a provider, model instance, that provider's hosted
 * web-search tool, and its reasoning-effort option. Bare model names (e.g.
 * "gpt-5.6-luna") default to OpenAI for backwards compatibility with
 * existing config; "anthropic/..." and "google/..." prefixes select other
 * providers.
 */
export function resolveModel(
  modelName: string,
  reasoningEffort: ReasoningEffort = DEFAULT_REASONING_EFFORT,
): ResolvedModel {
  const [prefix, rest] = modelName.includes('/')
    ? [modelName.slice(0, modelName.indexOf('/')), modelName.slice(modelName.indexOf('/') + 1)]
    : ['openai', modelName];

  switch (prefix) {
    case 'openai':
      return {
        provider: 'openai',
        model: openai(rest),
        searchTools: { web_search: openai.tools.webSearch() },
        // Keep GPT-5 behaviour explicit so output shape stays stable.
        providerOptions: {
          openai: { reasoningEffort, textVerbosity: 'medium' },
        },
      };
    case 'anthropic':
      return {
        provider: 'anthropic',
        model: anthropic(rest),
        // web_search_20260209 adds dynamic filtering (the model trims results
        // with code before they reach its context). It needs Claude Opus 4.6,
        // Sonnet 4.6, or a later model.
        searchTools: { web_search: anthropic.tools.webSearch_20260209({ maxUses: 20 }) },
        providerOptions: { anthropic: { effort: ANTHROPIC_EFFORT[reasoningEffort] } },
      };
    case 'google':
      return {
        provider: 'google',
        model: google(rest),
        searchTools: { google_search: google.tools.googleSearch({}) },
        providerOptions: {
          google: {
            thinkingConfig: { thinkingLevel: GOOGLE_THINKING_LEVEL[reasoningEffort] },
          },
        },
      };
    default:
      throw new Error(
        `Unknown model provider "${prefix}" in "${modelName}". Use "openai/...", "anthropic/...", "google/...", or a bare OpenAI model name.`,
      );
  }
}

/** Tool names that count as a web search for usage reporting. */
export const WEB_SEARCH_TOOL_NAMES = new Set(['web_search', 'google_search']);

/** Create the research agent for an industry using config or defaults. */
export async function getResearchAgent(
  industryName: string,
  config: IndustryConfig = {},
): Promise<{ agent: ToolLoopAgent; modelName: string; reasoningEffort: ReasoningEffort }> {
  // Per-article config wins over the RESEARCH_MODEL / RESEARCH_REASONING_EFFORT
  // defaults, so only set research_model or research_reasoning_effort when an
  // article must be pinned away from what the environment selects.
  const modelName = config.research_model ?? DEFAULT_MODEL_NAME;
  const reasoningEffort = config.research_reasoning_effort
    ? parseReasoningEffort(
        config.research_reasoning_effort,
        `research_reasoning_effort for ${industryName}`,
      )
    : DEFAULT_REASONING_EFFORT;
  const { provider, model, searchTools, providerOptions } = resolveModel(
    modelName,
    reasoningEffort,
  );

  const tools: ToolSet = { ...searchTools };
  // File search uses OpenAI-hosted vector stores, so it is OpenAI-only.
  if (config.file_store_name) {
    if (provider !== 'openai') {
      console.warn(
        `file_store_name is configured for ${industryName} but file search requires an OpenAI model; skipping.`,
      );
    } else {
      const fileSearchTool = await getFileSearchTool(config.file_store_name);
      if (fileSearchTool) {
        tools['file_search'] = fileSearchTool;
        if (config.filename_urls && Object.keys(config.filename_urls).length > 0) {
          tools['filename_to_link_converter'] = getFileLinkTool(config.filename_urls);
        }
      }
    }
  }

  const agent = new ToolLoopAgent({
    model,
    instructions: loadInstruction(
      config.instructions_filename ?? DEFAULT_INSTRUCTIONS_FILENAME,
    ),
    tools,
    stopWhen: isStepCount(30),
    ...(providerOptions ? { providerOptions } : {}),
  });

  return { agent, modelName, reasoningEffort };
}

/**
 * Pull a human-readable query out of a web-search tool payload. Providers
 * differ: Anthropic puts `query` on the tool-call input, while OpenAI's
 * provider-executed search emits an empty tool-call input and only reports
 * the action (search / openPage / findInPage) on the tool result.
 */
export function describeWebSearch(value: unknown): string | undefined {
  if (value == null || typeof value !== 'object') return undefined;
  const { query, queries, url, pattern, action } = value as {
    query?: string;
    queries?: string[];
    url?: string;
    pattern?: string;
    action?: unknown;
  };
  if (typeof query === 'string' && query) return query;
  if (Array.isArray(queries) && queries.length > 0) return queries.join(' | ');
  if (typeof url === 'string' && url) {
    return typeof pattern === 'string' && pattern ? `${url} (find: ${pattern})` : url;
  }
  return describeWebSearch(action);
}

export async function performResearch(
  topic: string,
  agent: ToolLoopAgent,
  initialInput: string,
): Promise<ResearchResult> {
  if (STREAMING_ENABLED) {
    console.log(`Researching: ${topic}`);
    const result = await agent.stream({ prompt: initialInput });
    // Web-search calls whose query was already logged at tool-call time, so
    // the tool-result pass doesn't log the same search twice.
    const loggedSearchCallIds = new Set<string>();
    for await (const part of result.stream) {
      if (part.type === 'tool-call') {
        if (WEB_SEARCH_TOOL_NAMES.has(part.toolName)) {
          const query = describeWebSearch(part.input);
          if (query) {
            loggedSearchCallIds.add(part.toolCallId);
            console.log(`[Web search] ${query}`);
          }
        } else if (part.toolName === 'file_search') {
          console.log(`[File search] input=${JSON.stringify(part.input)}`);
        }
      } else if (
        part.type === 'tool-result' &&
        WEB_SEARCH_TOOL_NAMES.has(part.toolName) &&
        !loggedSearchCallIds.has(part.toolCallId)
      ) {
        const query = describeWebSearch(part.output) ?? describeWebSearch(part.input);
        console.log(`[Web search] ${query ?? '(query not reported by provider)'}`);
      }
    }
    // Stream is complete → the result promises are now populated.
    return {
      text: await result.text,
      finishReason: await result.finishReason,
      steps: await result.steps,
      totalUsage: await result.totalUsage,
    };
  }

  console.log(`Researching: ${topic} (Streaming Disabled)`);
  const result = await agent.generate({ prompt: initialInput });
  return {
    text: result.text,
    finishReason: result.finishReason,
    steps: result.steps,
    totalUsage: result.totalUsage,
  };
}
