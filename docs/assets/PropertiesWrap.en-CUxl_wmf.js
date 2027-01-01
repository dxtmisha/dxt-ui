import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesWrap - Structure Optimization`}),`
`,c.jsx(t.h1,{id:`propertieswrap-class`,children:`PropertiesWrap Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesWrap`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesWrap`}),` class is designed for the automated optimization of token structures within the design system. Its primary role is to identify duplicate property values occurring at the same nesting level and move them to the parent level. This significantly reduces the size of JSON/JS configuration files and simplifies their maintenance.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duplicate Elimination`}),` — automatically moves common properties of a component group higher up the hierarchy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Optimization`}),` — processes the property tree to any depth.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Merging`}),` — identifies properties with the maximum number of occurrences for most efficient structural compression.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Transparency`}),` — utilizes the system `,c.jsx(t.code,{children:`wrap`}),` key to identify blocks requiring optimization.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class provides static methods and does not require instantiation via `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Optimizing property structure (mutates the original object)
PropertiesWrap.to(myProperties)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`A static method that initiates the optimization process. It traverses the property tree and, upon encountering a block with the `,c.jsx(t.code,{children:`_wrap`}),` flag, analyzes its contents. If identical properties are found among child elements within the block, they are moved to the level of the current block, and the duplicates in the child elements are removed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — the property list object to be optimized.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const tokens = {
  button: {
    _wrap: true,
    value: {
      primary: { value: { padding: '10px', color: 'red' } },
      secondary: { value: { padding: '10px', color: 'blue' } }
    }
  }
};

PropertiesWrap.to(tokens);

/* Optimization result:
{
  button: {
    padding: '10px', // Moved up one level
    value: {
      primary: { value: { color: 'red' } },
      secondary: { value: { color: 'blue' } }
    }
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-optimization-algorithm-how-it-works`,children:`The Optimization Algorithm (How it works)`}),`
`,c.jsx(t.p,{children:`The structural compression process occurs in several stages:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flag Searching`}),`: The system searches the object for the `,c.jsx(t.code,{children:`_wrap`}),` property (defined in `,c.jsx(t.code,{children:`PropertyKey.wrap`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Statistics Collection (getSelectors)`}),`: If the flag is found, the class gathers information about all properties of the child elements (names and their values).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Repetition Analysis (getMaxRepeat)`}),`: It identifies the property that occurs most frequently with the same value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Transfer`}),`: The identified common property is added to the current (parent) block.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cleanup (removeProperties)`}),`: This property is removed from all child elements where it had an identical value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Completion`}),`: The `,c.jsx(t.code,{children:`_wrap`}),` flag is removed from the object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`compressing-theme-configuration`,children:`Compressing Theme Configuration`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const designData = {
  typography: {
    _wrap: true,
    value: {
      h1: { value: { 'font-family': 'Inter', 'font-size': '32px' } },
      h2: { value: { 'font-family': 'Inter', 'font-size': '24px' } },
      p: { value: { 'font-family': 'Inter', 'font-size': '16px' } }
    }
  }
}

PropertiesWrap.to(designData)
// Result: 'font-family': 'Inter' will be moved to the root of the typography object
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};