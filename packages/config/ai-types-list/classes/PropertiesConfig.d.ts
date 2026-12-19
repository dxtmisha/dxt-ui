// md5:ef7de23df8ad7a9817a5f64c2239859a true
export declare class PropertiesConfig {
    /** Whether only packages listed in package.json should be included in ai-prompt.md. @keywords prompt package-only filter package.json */
    static isPromptPackageOnly(): boolean;
    /** Whether Vue components should be excluded from types scanning. @keywords types vue exclusion scan */
    static isTypesWithoutVue(): boolean;
    /** AI configuration object. @keywords ai config settings */
    static getAiConfig(): Record<string, any>;
    /** Secure API key for AI authentication. @keywords ai key api authentication secret */
    static getAiKey(): string;
    /** Specific AI model identifier. @keywords ai model name identifier */
    static getAiModel(): string;
    /** Directory path containing AI resources and prompts. @keywords ai resources directory prompts path */
    static getAiResourcesDir(): string;
    /** Configured AI provider type. @keywords ai provider type */
    static getAiType(): AiType;
    /** Maximum number of type definition files processed by AI concurrently. @keywords ai types concurrency limit parallel */
    static getAiTypesConcurrency(): number;
    /** Alternative design system aliases. @keywords design alternative name alias */
    static getDesignAlternativeName(): string[] | undefined;
    /** Primary design system name. @keywords design name primary system */
    static getDesignName(): string;
    /** Directory path for compiled distribution files. @keywords dist directory build output path */
    static getDistDir(): string;
    /** Figma access token. @keywords figma token access key */
    static getFigmaToken(): string;
    /** Prefix for generated npm packages. @keywords package prefix npm */
    static getPackagePrefix(): string | undefined;
    /** Global project identifier. @keywords project name identifier */
    static getProjectName(): string;
    /** Library names excluded from ai-prompt.md. @keywords prompt exclude libraries blacklist */
    static getPromptExclude(): string[];
    /** Library names included in ai-prompt.md. @keywords prompt include libraries whitelist */
    static getPromptInclude(): string[];
    /** Whether only packages listed in package.json should be included in ai-prompt.md. @keywords prompt package-only package.json filter */
    static getPromptPackageOnly(): boolean | undefined;
    /** Maximum directory scan depth for collecting AI prompt packages. @keywords prompt scan depth directory limit */
    static getPromptScanDepth(): number;
    /** Token path separator character. @keywords separator token path character */
    static getSeparator(): string;
    /** Identifier for the base level separator. @keywords separator basic name base level */
    static getSeparatorBasicName(): string;
    /** Maximum depth for token path segments. @keywords separator limit depth segments */
    static getSeparatorLimit(): number;
    /** Exclusion pattern or patterns for types scanning. @keywords types exclude pattern scan */
    static getTypesExclude(): string | string[] | undefined;
    /** Inclusion match pattern or patterns for types scanning. @keywords types match include pattern scan */
    static getTypesMatch(): string | string[] | undefined;
    /** Specific directory paths to scan for types. @keywords types paths directories scan */
    static getTypesPaths(): string[] | undefined;
    /** Directory path for temporary type compilation. @keywords types temporary directory compilation path */
    static getTypesTemporaryDirectory(): string;
    /** Whether Vue components should be excluded from types scanning. @keywords types without vue exclusion scan */
    static getTypesWithoutVue(): boolean | undefined;
    /** Primary language for documentation generation. @keywords wiki language documentation locale */
    static getWikiLanguage(): string;
}