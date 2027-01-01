import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSort - Token Tree Sorter`}),`
`,c.jsx(n.h1,{id:`propertiestosort-class`,children:`PropertiesToSort Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesToSort`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesToSort`}),` class orders and sorts elements in the design token tree according to predefined rules, categories, variables, and names. It extends `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Rule-Based Sorting`}),` — Sorts design properties using order rules defined in `,c.jsx(n.code,{children:`sortList`}),` based on variables and categories.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hierarchical Reordering`}),` — Recursively sorts nested values and child branches inside container nodes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Index Synthesis`}),` — Assigns a computed numeric priority score to each token for sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Persistence`}),` — Saves the sorted property tree to the `,c.jsx(n.code,{children:`048-sort`}),` cache file.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSort(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`sorting-operations`,children:`Sorting Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to start sorting the design token structure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(properties?: PropertyItemsItem): PropertyList`}),` — Recursively traverses properties and sorts their child arrays and property values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCategoryName(item: PropertyItem): string`}),` — Returns a formatted category name reference.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeys(item: PropertyItem): Item<number>`}),` — Returns a sort index token string and computes the sorting order number based on `,c.jsx(n.code,{children:`sortList`}),` rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`join(data: PropertiesSortList): PropertyList`}),` — Performs the final array sorting by weight/order and maps the elements back into a sorted object list.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};