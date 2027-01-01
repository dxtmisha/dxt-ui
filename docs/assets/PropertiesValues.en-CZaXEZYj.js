import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesValues - Property Values`}),`
`,c.jsx(t.h1,{id:`propertiesvalues-class`,children:`PropertiesValues Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`PropertiesValues`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PropertiesValues`}),` class provides utility methods for validating and normalizing property values (tokens). It is responsible for identifying data formats (colors, full values) and standardizing them before they are used in style generation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Marker Recognition`}),` — identifies values marked as "full" (requiring no further processing).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Color Validation`}),` — verifies strings against HEX formats (including transparency).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Normalization`}),` — automatically converts numeric values to strings for consistency.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Cleanup`}),` — removes system markers before the final application of values.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class contains only static methods, so instantiation via `,c.jsx(t.code,{children:`new`}),` is not required.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Accessing static methods
const isFull = PropertiesValues.isFull('=someValue')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`isfull`,children:c.jsx(t.code,{children:`isFull`})}),`
`,c.jsxs(t.p,{children:[`Checks if a string value starts with the special `,c.jsx(t.code,{children:`=`}),` (equals) marker. This marker signals to the system that the value is final and does not require reference processing or other transformations.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['value']`}),` — the property value to verify.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the value is marked as full.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesValues.isFull('=100%');
// Result: true
`})}),`
`,c.jsx(t.h3,{id:`iscolor`,children:c.jsx(t.code,{children:`isColor`})}),`
`,c.jsxs(t.p,{children:[`Checks if the provided string is a valid HEX color (starts with the `,c.jsx(t.code,{children:`#`}),` symbol).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['__c']`}),` — the value to verify.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the string resembles a HEX color.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isHex = PropertiesValues.isColor('#ff0000');
// Result: true
`})}),`
`,c.jsx(t.h3,{id:`iscolorwithopacity`,children:c.jsx(t.code,{children:`isColorWithOpacity`})}),`
`,c.jsxs(t.p,{children:[`A specialized check for HEX colors with an alpha channel. It verifies if the string matches the eight-digit HEX format (e.g., `,c.jsx(t.code,{children:`#rrggbbaa`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['__c']`}),` — the value to verify.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the value is a color with transparency.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isTrans = PropertiesValues.isColorWithOpacity('#ff000080');
// Result: true
`})}),`
`,c.jsx(t.h3,{id:`revalue`,children:c.jsx(t.code,{children:`reValue`})}),`
`,c.jsxs(t.p,{children:[`Normalizes the value for further use. If the value is marked as "full", the `,c.jsx(t.code,{children:`=`}),` marker is removed. If the value is a number, it is converted to a string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['value']`}),` — the original property value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PropertyItemPartial['value']`}),` — the normalized string (or original object) value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const val1 = PropertiesValues.reValue('=12px'); // '12px'
const val2 = PropertiesValues.reValue(24); // '24'
`})}),`
`,c.jsx(t.h3,{id:`getexpfull`,children:c.jsx(t.code,{children:`getExpFull`})}),`
`,c.jsx(t.p,{children:`Returns the regular expression used to identify the full value marker.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`RegExp`}),` — the regular expression `,c.jsx(t.code,{children:`/^=/`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const regex = PropertiesValues.getExpFull();
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`the-value-normalization-process`,children:`The Value Normalization Process`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`"Fullness" Check`}),`: The `,c.jsx(t.code,{children:`isFull`}),` method determines whether the reference processing stage should be skipped.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Typing`}),`: All numbers are converted to string types via `,c.jsx(t.code,{children:`reValue`}),` to avoid errors during CSS/SCSS concatenation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Filtering`}),`: Control markers (such as `,c.jsx(t.code,{children:`=`}),`) are removed from the final string to prevent them from appearing in the resulting CSS code.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`validating-and-cleaning-input-data`,children:`Validating and Cleaning Input Data`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const rawValue = '=rgba(0,0,0,0.5)'

if (PropertiesValues.isFull(rawValue)) {
  const cleanValue = PropertiesValues.reValue(rawValue)
  console.log(cleanValue) // 'rgba(0,0,0,0.5)'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};