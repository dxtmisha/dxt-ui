import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToDuplicate - Duplicate Token Detector`}),`
`,c.jsx(n.h1,{id:`propertiestoduplicate-class`,children:`PropertiesToDuplicate Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToDuplicate`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToDuplicate`}),` class scans the design token tree to locate identical structures or groups of values, flagging duplicate nodes to encourage reuse. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Identical Node Scanning`}),` — Compares the serialized string value of token configurations containing 5 or more keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Duplicate Grouping`}),` — Groups duplicate objects and derives a common camelCase name representing their logical connection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flagging Metadata`}),` — Writes a `,c.jsx(n.code,{children:`duplicate`}),` reference onto the items, allowing other processors to suggest optimization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the duplicate reports to the `,c.jsx(n.code,{children:`910-duplicate`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDuplicate(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`detection-operations`,children:`Detection Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to run the duplicate check and apply flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(properties: PropertiesDuplicateItem['properties']): string`}),` — Formats a camelCase group name using the unique path parts of the duplicated items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findDuplicate(list: PropertiesDuplicateList, valueDuplicate: string): PropertiesDuplicateList`}),` — Traverses the list of candidate configurations to find matches for a target duplicate string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initList(): PropertiesDuplicateList`}),` — Scans the entire token tree to build a flat map of complex configurations (having >= 5 keys) for comparison.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDuplicate(list: PropertiesDuplicateList): PropertiesDuplicate`}),` — Groups matching entries into deduplicated groups.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};