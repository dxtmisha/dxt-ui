import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/config/Classes/PropertiesConfig - Global Configuration Orchestrator`}),`
`,c.jsx(n.h1,{id:`propertiesconfig-class`,children:`PropertiesConfig Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesConfig`}),` class is a centralized static utility responsible for managing the design system's operational parameters. It handles the discovery and recursive merging of `,c.jsx(n.code,{children:`design.config.json`}),` configuration files, providing a consistent API for accessing naming conventions, AI integration keys, and documentation routing rules across the entire library.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Extension`}),` — Supports an `,c.jsx(n.code,{children:`extends`}),` mechanism, allowing configurations to inherit and override settings from parent directories.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auto-Discovery`}),` — Searches up the directory tree to find the nearest `,c.jsx(n.code,{children:`design.config.json`}),` entry point.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Settings`}),` — Provides unified access to project identifiers, design names, and path separators.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Integration`}),` — Manages credentials and model parameters for AI-driven documentation and code generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Documentation Routing`}),` — Configures target directories and Storybook paths for the automated wiki system.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As a static class, `,c.jsx(n.code,{children:`PropertiesConfig`}),` initializes itself automatically upon the first import. You don't need to call a constructor.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesConfig } from '@dxtmisha/config'

// Access global settings
const designName = PropertiesConfig.getDesignName()
const separator = PropertiesConfig.getSeparator()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`general-configuration`,children:`General Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName(): string`}),` — retrieves the root project identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignName(): string`}),` — returns the primary design system identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignAlternativeName(): string[] | undefined`}),` — returns alternative aliases for the design system.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackagePrefix(): string | undefined`}),` — returns the workspace npm package prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparator(): string`}),` — returns token path separator character.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparatorBasicName(): string`}),` — returns the basic token separator name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparatorLimit(): number`}),` — returns maximum depth limit for token separation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWikiLanguage(): string`}),` — returns the target documentation language code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDistDir(): string`}),` — returns the build output directory path (dist).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFigmaToken(): string`}),` — returns the Figma API access token.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`type-compilation--ai-configuration`,children:`Type Compilation & AI Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesTemporaryDirectory(): string`}),` — returns the temporary directory path for compiling type declarations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesPaths(): string[] | undefined`}),` — returns the list of source paths for type scanning.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesMatch(): string | string[] | undefined`}),` — returns match patterns for type scanning.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesExclude(): string | string[] | undefined`}),` — returns exclusion patterns for type scanning.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesWithoutVue(): boolean | undefined`}),` — returns the flag disabling Vue compilation for types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTypesWithoutVue(): boolean`}),` — checks if Vue file compilation is disabled for types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiResourcesDir(): string`}),` — returns the AI resources and prompts directory path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptScanDepth(): number`}),` — returns the maximum directory scan depth for AI prompt collection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptExclude(): string[]`}),` — returns the list of library names to exclude from the ai-prompt.md file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptInclude(): string[]`}),` — returns the list of library names to include in the ai-prompt.md file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptPackageOnly(): boolean | undefined`}),` — returns whether only packages listed in package.json should be included in ai-prompt.md.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPromptPackageOnly(): boolean`}),` — checks whether only packages listed in package.json should be included in ai-prompt.md.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiType(): AiType`}),` — returns the configured AI provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiModel(): string`}),` — returns the specific AI model name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiKey(): string`}),` — returns the API key for AI services.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiConfig(): Record<string, any>`}),` — returns the AI client configuration object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiTypesConcurrency(): number`}),` — returns the concurrency limit for processing type definition files via AI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ai--documentation`,children:`AI & Documentation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiType(): AiType`}),` — Returns the configured AI provider (e.g., 'gemini').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiModel(): string`}),` — Returns the specific AI model name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiTypesConcurrency(): number`}),` — Returns the maximum number of type definition files processed by AI concurrently.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-configuration-resolution-flow`,children:`The Configuration Resolution Flow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesConfig`}),` uses a robust strategy to resolve system settings:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`File Discovery`}),`: Upon loading, it attempts to find `,c.jsx(n.code,{children:`design.config.json`}),` by traversing upwards from the current working directory (up to 32 levels).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Merging`}),`: If the discovered file contains an `,c.jsx(n.code,{children:`extends`}),` property:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`It recursively loads the referenced parent configuration.`}),`
`,c.jsx(n.li,{children:`It intelligently merges settings, where local properties override inherited ones.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Availability`}),`: The final merged configuration is stored in a private static field, making all settings immediately available through public getters.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};