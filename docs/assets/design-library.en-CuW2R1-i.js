import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-library - Library Entry Point Generator`}),`
`,c.jsx(n.h1,{id:`dxt-library`,children:`dxt-library`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-library`}),` command is a CLI utility that generates a consolidated entry point (`,c.jsx(n.code,{children:`src/library.ts`}),`) for the entire UI library. It uses the `,c.jsx(n.code,{children:`LibraryExport`}),` class to scan primary subfolders and dynamically compile all exports into a single public interface.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Entry Point`}),`: Compiles multiple directories into a single optimized export interface.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Module Handling`}),`: Automatically handles wildcard exports for TypeScript utilities and creates named exports for Vue components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Filtering`}),`: Excludes unit test files and files marked with a non-export directive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Style Bundling`}),`: Automatically incorporates global styles into the generated entry file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sub-Library Generation`}),`: Optionally creates an additional export file (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`) containing utilities, composables, classes, and types without Vue components or styles.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsx(n.p,{children:`The entry point compilation workflow automates the assembly of all module exports:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`The script scans the designated source subdirectories (`,c.jsx(n.code,{children:`classes`}),`, `,c.jsx(n.code,{children:`components`}),`, `,c.jsx(n.code,{children:`composables`}),`, `,c.jsx(n.code,{children:`functions`}),`, `,c.jsx(n.code,{children:`global`}),`, `,c.jsx(n.code,{children:`types`}),`) using recursive directory reading tools.`]}),`
`,c.jsxs(n.li,{children:[`It filters out unit test files (containing `,c.jsx(n.code,{children:`.test.`}),`) and files containing the `,c.jsx(n.code,{children:`// export:none`}),` directive.`]}),`
`,c.jsxs(n.li,{children:[`For each valid TypeScript file (`,c.jsx(n.code,{children:`.ts`}),`), it appends a standard wildcard export.`]}),`
`,c.jsxs(n.li,{children:[`For each Vue SFC file (`,c.jsx(n.code,{children:`.vue`}),`), it generates an import and maps it to a named constant export for clean consumption.`]}),`
`,c.jsxs(n.li,{children:[`It checks for the existence of `,c.jsx(n.code,{children:`style.scss`}),` or `,c.jsx(n.code,{children:`style.css`}),` in the base input directory and prepends their import statements if found (unless `,c.jsx(n.code,{children:`--no-style`}),` is specified).`]}),`
`,c.jsxs(n.li,{children:[`It writes the compiled code directly to `,c.jsx(n.code,{children:`src/library.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If the `,c.jsx(n.code,{children:`--sub`}),` option is specified, it additionally generates `,c.jsx(n.code,{children:`src/library/_library.ts`}),` omitting the `,c.jsx(n.code,{children:`components`}),` folder and styles, with adjusted relative export paths.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-to-configure-and-run`,children:`How to configure and run`}),`
`,c.jsx(n.p,{children:`No complex setup is required to run the library entry point generator. The script automatically reads configurations and processes the preset export directories.`}),`
`,c.jsx(n.h3,{id:`cli-options`,children:`CLI Options`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--no-style`}),`: Excludes global style imports from the generated library.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--sub`}),`: Generates an additional `,c.jsx(n.code,{children:`src/library/_library.ts`}),` sub-library entry point without components or styles.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.p,{children:`Standard generation:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-library
`})}),`
`,c.jsx(n.p,{children:`Generate without styles:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-library --no-style
`})}),`
`,c.jsx(n.p,{children:`Generate with an additional sub-library file:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-library --sub
`})}),`
`,c.jsx(n.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(n.p,{children:`Upon successful execution, the tool creates or updates the following files in the package:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/library.ts`}),`: The unified entry point containing all imports, named component exports, and wildcards.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/library/_library.ts`}),` `,c.jsxs(n.em,{children:[`(optional, when `,c.jsx(n.code,{children:`--sub`}),` is enabled)`]}),`: The sub-library entry point without components and styles, intended for non-UI or headless usage.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};