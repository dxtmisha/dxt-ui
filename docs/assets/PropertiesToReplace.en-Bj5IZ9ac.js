import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToReplace - Regex String Replace Transformer`}),`
`,c.jsx(n.h1,{id:`propertiestoreplace-class`,children:`PropertiesToReplace Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToReplace`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToReplace`}),` class transforms string values of design tokens using regular expressions specified by a `,c.jsx(n.code,{children:`replace`}),` configuration. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Regex Transformation`}),` — Evaluates regex match criteria and overrides token values with processed output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Configuration Options`}),` — Supports either shorthand pattern strings or detailed `,c.jsx(n.code,{children:`PropertyReplace`}),` configuration objects (defining pattern, flags, and replacement strings).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cleanup Safety`}),` — Removes the temporary `,c.jsx(n.code,{children:`replace`}),` directive flag from token properties after successfully transforming the target value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the updated token mappings to the `,c.jsx(n.code,{children:`001-replace`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToReplace(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`transform--utility-operations`,children:`Transform & Utility Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to loop through properties, detect string values with a `,c.jsx(n.code,{children:`replace`}),` directive, and perform transformations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(info: PropertiesReplaceValue): PropertyReplace`}),` — Normalizes incoming shorthand string patterns or detailed configurations into structured `,c.jsx(n.code,{children:`PropertyReplace`}),` objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(info: PropertyReplace, value: string): string`}),` — Executes the regex substitution, returning the replaced string.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};