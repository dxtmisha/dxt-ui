import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesToSort - Token Tree Sorter`}),`
`,c.jsx(t.h1,{id:`propertiestosort-class`,children:`PropertiesToSort Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesToSort`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesToSort`}),` class orders and sorts elements in the design token tree according to predefined rules, categories, variables, and names. It extends `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Rule-Based Sorting`}),` — Sorts design properties using order rules defined in `,c.jsx(t.code,{children:`sortList`}),` based on variables and categories.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hierarchical Reordering`}),` — Recursively sorts nested values and child branches inside container nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Index Synthesis`}),` — Assigns a computed numeric priority score to each token for sorting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Persistence`}),` — Saves the sorted property tree to the `,c.jsx(t.code,{children:`048-sort`}),` cache file.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSort(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`sorting-operations`,children:`Sorting Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Overrides the abstract lifecycle hook to start sorting the design token structure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(properties?: PropertyItemsItem): PropertyList`}),` — Recursively traverses properties and sorts their child arrays and property values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCategoryName(item: PropertyItem): string`}),` — Returns a formatted category name reference.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeys(item: PropertyItem): Item<number>`}),` — Returns a sort index token string and computes the sorting order number based on `,c.jsx(t.code,{children:`sortList`}),` rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`join(data: PropertiesSortList): PropertyList`}),` — Performs the final array sorting by weight/order and maps the elements back into a sorted object list.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};