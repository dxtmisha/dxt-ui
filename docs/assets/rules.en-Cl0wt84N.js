import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/styles/rules - System Rules and Helper Functions`}),`
`,c.jsx(t.h1,{id:`system-rules`,children:`System Rules`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` library provides low-level helper functions for type checking, nested map tree traversal, string manipulation, and selector extraction.`]}),`
`,c.jsx(t.h2,{id:`functions`,children:`Functions`}),`
`,c.jsx(t.h3,{id:`css-property--selector-helpers`,children:`CSS Property & Selector Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCustomVar($value): Boolean`}),` — Checks if a value is formatted as a CSS Custom Property (e.g., starts with `,c.jsx(t.code,{children:`var(`}),` and ends with `,c.jsx(t.code,{children:`)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstSelector($selector: &): String`}),` — Extracts the name of the first simple selector from the current nesting context.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`map--data-helpers`,children:`Map & Data Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapItem($map, $index, $default: null): Any`}),` — Recursively traverses a nested map using a list of keys, or retrieves a value by a single key. Returns `,c.jsx(t.code,{children:`$default`}),` if not found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMapByIndex($map, $index, $default: null): Any`}),` — Directly retrieves a value from a map by its key, returning `,c.jsx(t.code,{children:`$default`}),` if the key does not exist.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMapItem($map, $index, $value): Map`}),` — Merges or sets a key-value pair in a map and returns the updated map.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`string-manipulation`,children:`String Manipulation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`strToList($value, $separator: '.'): List`}),` — Splits a string into a list of substrings using the specified separator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`strReplace($value, $pattern, $replacement): String`}),` — Replaces all occurrences of a search substring within a target string recursively.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};