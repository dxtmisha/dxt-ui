import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/config/Classes/PropertiesConfig - Global Configuration Orchestrator`}),`
`,c.jsx(t.h1,{id:`propertiesconfig-class`,children:`PropertiesConfig Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesConfig`}),` class is a centralized static utility responsible for managing the design system's operational parameters. It handles the discovery and recursive merging of `,c.jsx(t.code,{children:`design.config.json`}),` configuration files, providing a consistent API for accessing naming conventions, AI integration keys, and documentation routing rules across the entire library.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Extension`}),` — Supports an `,c.jsx(t.code,{children:`extends`}),` mechanism, allowing configurations to inherit and override settings from parent directories.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auto-Discovery`}),` — Searches up the directory tree to find the nearest `,c.jsx(t.code,{children:`design.config.json`}),` entry point.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Settings`}),` — Provides unified access to project identifiers, design names, and path separators.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI Integration`}),` — Manages credentials and model parameters for AI-driven documentation and code generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Documentation Routing`}),` — Configures target directories and Storybook paths for the automated wiki system.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As a static class, `,c.jsx(t.code,{children:`PropertiesConfig`}),` initializes itself automatically upon the first import. You don't need to call a constructor.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertiesConfig } from '@dxtmisha/config'

// Access global settings
const designName = PropertiesConfig.getDesignName()
const separator = PropertiesConfig.getSeparator()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`general-configuration`,children:`General Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName(): string`}),` — retrieves the root project identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignName(): string`}),` — returns the primary design system identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignAlternativeName(): string[] | undefined`}),` — returns alternative aliases for the design system.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPackagePrefix(): string | undefined`}),` — returns the workspace npm package prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeparator(): string`}),` — returns token path separator character.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeparatorBasicName(): string`}),` — returns the basic token separator name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeparatorLimit(): number`}),` — returns maximum depth limit for token separation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWikiLanguage(): string`}),` — returns the target documentation language code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDistDir(): string`}),` — returns the build output directory path (dist).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFigmaToken(): string`}),` — returns the Figma API access token.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`type-compilation--ai-configuration`,children:`Type Compilation & AI Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesTemporaryDirectory(): string`}),` — returns the temporary directory path for compiling type declarations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesPaths(): string[] | undefined`}),` — returns the list of source paths for type scanning.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesMatch(): string | string[] | undefined`}),` — returns match patterns for type scanning.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesExclude(): string | string[] | undefined`}),` — returns exclusion patterns for type scanning.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesWithoutVue(): boolean | undefined`}),` — returns the flag disabling Vue compilation for types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTypesWithoutVue(): boolean`}),` — checks if Vue file compilation is disabled for types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiResourcesDir(): string`}),` — returns the AI resources and prompts directory path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptScanDepth(): number`}),` — returns the maximum directory scan depth for AI prompt collection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptExclude(): string[]`}),` — returns the list of library names to exclude from the ai-prompt.md file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptInclude(): string[]`}),` — returns the list of library names to include in the ai-prompt.md file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptPackageOnly(): boolean | undefined`}),` — returns whether only packages listed in package.json should be included in ai-prompt.md.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPromptPackageOnly(): boolean`}),` — checks whether only packages listed in package.json should be included in ai-prompt.md.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiType(): AiType`}),` — returns the configured AI provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiModel(): string`}),` — returns the specific AI model name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiKey(): string`}),` — returns the API key for AI services.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiConfig(): Record<string, any>`}),` — returns the AI client configuration object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiTypesConcurrency(): number`}),` — returns the concurrency limit for processing type definition files via AI.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ai--documentation`,children:`AI & Documentation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiType(): AiType`}),` — Returns the configured AI provider (e.g., 'gemini').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiModel(): string`}),` — Returns the specific AI model name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiTypesConcurrency(): number`}),` — Returns the maximum number of type definition files processed by AI concurrently.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-configuration-resolution-flow`,children:`The Configuration Resolution Flow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesConfig`}),` uses a robust strategy to resolve system settings:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`File Discovery`}),`: Upon loading, it attempts to find `,c.jsx(t.code,{children:`design.config.json`}),` by traversing upwards from the current working directory (up to 32 levels).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Merging`}),`: If the discovered file contains an `,c.jsx(t.code,{children:`extends`}),` property:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`It recursively loads the referenced parent configuration.`}),`
`,c.jsx(t.li,{children:`It intelligently merges settings, where local properties override inherited ones.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Availability`}),`: The final merged configuration is stored in a private static field, making all settings immediately available through public getters.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};