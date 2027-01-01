import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesStandard - Property Standardization`}),`
`,c.jsx(n.h1,{id:`propertiesstandard-class`,children:`PropertiesStandard Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesStandard`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesStandard`}),` class is the central mechanism for data normalization within the design system. Its primary task is to transform "raw" token input data (which may be represented as strings, numbers, or simplified objects) into a strictly typed `,c.jsx(n.code,{children:`PropertyItem`}),` structure that the rest of the system's tools can work with.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Normalization`}),` — ensures that every property has a standardized set of fields (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`index`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Processing`}),` — automatically standardizes nested object structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Type Detection`}),` — attempts to determine the property type based on its name (via `,c.jsx(n.code,{children:`PropertiesTypes`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Parsing`}),` — distinguishes between regular values and special meta-properties (starting with `,c.jsx(n.code,{children:`__`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Merging`}),` — correctly merges new data with existing data, maintaining structural integrity.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class provides static methods, so it does not need to be initialized via `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Calling a static method
const standardized = PropertiesStandard.to(rawInput)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`A static method that takes raw data or a property list and returns a fully normalized `,c.jsx(n.code,{children:`PropertyList`}),`. The method iterates through all elements, determines their keys, types, and values, and recursively processes nested objects.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyListOrData`}),` — input property data in any supported format.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — an object where every element is brought to the `,c.jsx(n.code,{children:`PropertyItem`}),` standard.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesStandard.to({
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
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-standardization-algorithm-getitem`,children:`The Standardization Algorithm (getItem)`}),`
`,c.jsx(n.p,{children:`When processing each element, the following steps are performed:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Object Transformation`}),`: The `,c.jsx(n.code,{children:`toItem`}),` method checks the input value type. If it is a string or array, it is wrapped in an `,c.jsx(n.code,{children:`{ value: ... }`}),` object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Meta-data Separation`}),`: The `,c.jsx(n.code,{children:`getValueAndSpecial`}),` method separates the useful `,c.jsx(n.code,{children:`value`}),` from special control keys (e.g., `,c.jsx(n.code,{children:`__custom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Determination`}),`: If the type is not explicitly specified, the `,c.jsx(n.code,{children:`addType`}),` method attempts to calculate it based on the key name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Finality Check`}),`: The `,c.jsx(n.code,{children:`addFull`}),` method adds `,c.jsx(n.code,{children:`fullName`}),` or `,c.jsx(n.code,{children:`fullValue`}),` markers if the data does not require further processing (e.g., for already resolved links).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Value Transformation`}),`: Through `,c.jsx(n.code,{children:`addValue`}),`, all numeric values are converted to strings, adding units where necessary.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Index Registration`}),`: Each element is assigned a cleaned `,c.jsx(n.code,{children:`index`}),` for quick backtracking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`standardizing-a-complex-structure`,children:`Standardizing a Complex Structure`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = {
  header: {
    height: 60,
    background: '{color.white}'
  }
}

const standardData = PropertiesStandard.to(data)
// All fields in standardData.header.value now have the correct PropertyItem structure
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};