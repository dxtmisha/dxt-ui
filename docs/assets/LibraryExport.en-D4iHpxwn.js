import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/LibraryExport - Export Generator`}),`
`,c.jsx(n.h1,{id:`libraryexport-class`,children:`LibraryExport Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryExport`}),` class is responsible for aggregating and generating unified export files for the library. It scans designated subfolders for TypeScript and Vue files, automatically compiling all exports into a single public interface to simplify library imports. It also supports generating a lightweight sub-library export without components or styles.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Export Generation`}),` — Creates a comprehensive public entry point for all components, composables, functions, and classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Module Detection`}),` — Automatically applies standard wildcard exports (`,c.jsx(n.code,{children:`export *`}),`) for TypeScript utilities and creates named exports for Vue SFC components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Style Integration`}),` — Automatically checks for and integrates global CSS or SCSS stylesheets, with an option to exclude them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sub-Library Support`}),` — Generates a secondary component-free and style-free entry point (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`) for headless or logic-only usage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Filtering`}),` — Excludes unit test files (`,c.jsx(n.code,{children:`.test.`}),`) and modules marked with the `,c.jsx(n.code,{children:`// export:none`}),` directive.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize and execute the library export generator using the `,c.jsx(n.code,{children:`make`}),` method. You can configure whether styles are included and whether a sub-library export is created:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

// Standard export (with styles, main library only)
const generator = new LibraryExport()
generator.make()

// Export without styles
const noStyleGenerator = new LibraryExport(false)
noStyleGenerator.make()

// Export with both main library and sub-library
const fullGenerator = new LibraryExport(true, true)
fullGenerator.make()
`})}),`
`,c.jsx(n.h3,{id:`constructor-parameters`,children:`Constructor Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style: boolean = true`}),` — Whether to include global stylesheets in the exported library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sub: boolean = false`}),` — Whether to generate an additional sub-library file (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`) without components and styles.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`core-execution`,children:`Core Execution`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Triggers the main library compilation and entry point generation. It scans all configured subdirectories, collects valid files, filters out test/none-export modules, and writes the unified import/export statements into `,c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT`}),` (`,c.jsx(n.code,{children:`src/library.ts`}),`). When sub-library generation is enabled (`,c.jsx(n.code,{children:`isSub() === true`}),`), it additionally compiles and writes `,c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`No parameters required.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),` — Writes the target files on the filesystem and logs progress to the console.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

new LibraryExport(true, true).make()
`})}),`
`,c.jsx(n.h3,{id:`helper-methods`,children:`Helper Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(directory: string): string[]`}),` — Returns the directory path components based on `,c.jsx(n.code,{children:`UI_DIR_IN`}),` and the specified directory name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExport(path: string | string[]): boolean`}),` — Evaluates if a file path is suitable for export by verifying it is not a test file and does not match `,c.jsx(n.code,{children:`UI_FLAG_NOT_EXPORT`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStyle(): boolean`}),` — Checks whether global styles should be included in the export.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSub(): boolean`}),` — Checks whether the sub-library export file should be generated.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirectory(): LibraryFiles`}),` — Collects recursively all indexable files within the configured export folders and aggregates them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string): string`}),` — Converts the first character of the directory name to uppercase to standardize comments in the generated file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFile(path: string | string[]): string`}),` — Reads the file contents at the given path from the filesystem.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initFile(isSub?: boolean): string`}),` — Builds the raw content of the output library file, including imports, style setups, and wildcard/named exports. When `,c.jsx(n.code,{children:`isSub`}),` is `,c.jsx(n.code,{children:`true`}),`, components and styles are excluded and relative paths are adjusted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initStyles(): string`}),` — Generates imports for global stylesheets (`,c.jsx(n.code,{children:`style.scss`}),` or `,c.jsx(n.code,{children:`style.css`}),`) if they are present in the root of the source directory and `,c.jsx(n.code,{children:`isStyle()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`dependencies-and-configurations`,children:`Dependencies and Configurations`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryExport`}),` class interacts with several global configurations to perform structural generation:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_LIST_EXPORT`}),` — Specifies the active folders that are scanned recursively for exports (`,c.jsx(n.code,{children:`classes`}),`, `,c.jsx(n.code,{children:`components`}),`, `,c.jsx(n.code,{children:`composables`}),`, `,c.jsx(n.code,{children:`functions`}),`, `,c.jsx(n.code,{children:`global`}),`, `,c.jsx(n.code,{children:`types`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT`}),` — Sets the destination output path of the compiled library file (`,c.jsx(n.code,{children:`src/library.ts`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` — Sets the destination output path of the compiled sub-library file (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_LIBRARY`}),` — Directory path where library-specific outputs are stored (`,c.jsx(n.code,{children:`src/library`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIR_IN`}),` — Identifies the root source directory containing the modules (`,c.jsx(n.code,{children:`src`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_FLAG_NOT_EXPORT`}),` — Holds the regular expression matching the non-export directive (`,c.jsx(n.code,{children:`/\\/\\/ *export:none/`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};