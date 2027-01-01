import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesStandard - Property Standardization`}),`
`,c.jsx(t.h1,{id:`propertiesstandard-class`,children:`PropertiesStandard Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesStandard`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesStandard`}),` class is the central mechanism for data normalization within the design system. Its primary task is to transform "raw" token input data (which may be represented as strings, numbers, or simplified objects) into a strictly typed `,c.jsx(t.code,{children:`PropertyItem`}),` structure that the rest of the system's tools can work with.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Normalization`}),` — ensures that every property has a standardized set of fields (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`index`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Processing`}),` — automatically standardizes nested object structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Type Detection`}),` — attempts to determine the property type based on its name (via `,c.jsx(t.code,{children:`PropertiesTypes`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Parsing`}),` — distinguishes between regular values and special meta-properties (starting with `,c.jsx(t.code,{children:`__`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Merging`}),` — correctly merges new data with existing data, maintaining structural integrity.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class provides static methods, so it does not need to be initialized via `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Calling a static method
const standardized = PropertiesStandard.to(rawInput)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`A static method that takes raw data or a property list and returns a fully normalized `,c.jsx(t.code,{children:`PropertyList`}),`. The method iterates through all elements, determines their keys, types, and values, and recursively processes nested objects.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyListOrData`}),` — input property data in any supported format.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — an object where every element is brought to the `,c.jsx(t.code,{children:`PropertyItem`}),` standard.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesStandard.to({
  'primary-color': '#007bff',
  'padding': { value: 16, type: 'size' }
});

/* Result:
{
  'primary-color': { 
    value: '#007bff', 
    type: 'color', 
    index: 'primary-color' 
  },
  'padding': { 
    value: '16px', 
    type: 'size', 
    index: 'padding' 
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-standardization-algorithm-getitem`,children:`The Standardization Algorithm (getItem)`}),`
`,c.jsx(t.p,{children:`When processing each element, the following steps are performed:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Object Transformation`}),`: The `,c.jsx(t.code,{children:`toItem`}),` method checks the input value type. If it is a string or array, it is wrapped in an `,c.jsx(t.code,{children:`{ value: ... }`}),` object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Meta-data Separation`}),`: The `,c.jsx(t.code,{children:`getValueAndSpecial`}),` method separates the useful `,c.jsx(t.code,{children:`value`}),` from special control keys (e.g., `,c.jsx(t.code,{children:`__custom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Determination`}),`: If the type is not explicitly specified, the `,c.jsx(t.code,{children:`addType`}),` method attempts to calculate it based on the key name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Finality Check`}),`: The `,c.jsx(t.code,{children:`addFull`}),` method adds `,c.jsx(t.code,{children:`fullName`}),` or `,c.jsx(t.code,{children:`fullValue`}),` markers if the data does not require further processing (e.g., for already resolved links).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value Transformation`}),`: Through `,c.jsx(t.code,{children:`addValue`}),`, all numeric values are converted to strings, adding units where necessary.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Index Registration`}),`: Each element is assigned a cleaned `,c.jsx(t.code,{children:`index`}),` for quick backtracking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`standardizing-a-complex-structure`,children:`Standardizing a Complex Structure`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = {
  header: {
    height: 60,
    background: '{color.white}'
  }
}

const standardData = PropertiesStandard.to(data)
// All fields in standardData.header.value now have the correct PropertyItem structure
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};