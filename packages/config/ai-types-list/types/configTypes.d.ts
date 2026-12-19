// md5:17bfdd01e9b96143d8bb1bbf04845364 true
export type AiType = 'antigravity-cli' | 'claude' | 'claude-agent' | 'claude-cli' | 'gemini' | 'gemini-cli' | 'openai' | 'zai';
/** Design system UI project configuration (`d-ui.json`). @keywords config design-system d-ui */
export type DesignUiConfig = {
    /** Extends another configuration file. */
    extends?: string;
    /** Project name. */
    project?: string;
    /** Design system name. */
    name?: string;
    /** Alternative design system names. */
    alternativeName?: string[];
    /** Package prefix for generated package names. */
    packagePrefix?: string;
    /** Temp directory for compiled TypeScript type definitions. */
    typesDir?: string;
    /** Specific directories to scan for types; if set, only these are scanned. */
    typesPaths?: string[];
    /** Pattern/regex to include paths during type scanning. */
    typesMatch?: string | string[];
    /** Pattern/regex to exclude paths during type scanning. */
    typesExclude?: string | string[];
    /** Skip Vue SFC (`.vue`) files during type scanning. */
    typesWithoutVue?: boolean;
    /** Distribution output directory containing compiled JavaScript. */
    distDir?: string;
    /** Separator symbol key used to split into sub-branches. */
    separator?: string;
    /** Name removed when splitting into branches. */
    separatorBasicName?: string;
    /** Limit for splitting keys into sub-branches. */
    separatorLimit?: number;
    /** Target language code for wiki generation. */
    wikiLanguage?: string;
    /** Directory containing AI resource and prompt files. */
    aiResourcesDir?: string;
    /** Max directory scan depth for AI prompt packages; deeper nesting is skipped. */
    promptScanDepth?: number;
    /** Library names excluded from `ai-prompt.md`. */
    promptExclude?: string | string[];
    /** Library names included in `ai-prompt.md`; if set, only these are included. */
    promptInclude?: string | string[];
    /** Include only packages listed in `package.json` in `ai-prompt.md`. */
    promptPackageOnly?: boolean;
    /** AI provider type for content generation. */
    aiType?: AiType;
    /** AI model name for content generation. */
    aiModel?: string;
    /** Google AI / Gemini API key. */
    aiKey?: string;
    /** Additional AI provider config parameters. */
    aiConfig?: Record<string, any>;
    /** Max type definition files processed by AI concurrently. */
    aiTypesConcurrency?: number;
    /** Figma personal access token for REST API auth. */
    figmaToken?: string;
};