import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PropertiesValues - Property Values`}),`
`,c.jsx(n.h1,{id:`propertiesvalues-class`,children:`PropertiesValues Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`PropertiesValues`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PropertiesValues`}),` class provides utility methods for validating and normalizing property values (tokens). It is responsible for identifying data formats (colors, full values) and standardizing them before they are used in style generation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Marker Recognition`}),` — identifies values marked as "full" (requiring no further processing).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Color Validation`}),` — verifies strings against HEX formats (including transparency).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Normalization`}),` — automatically converts numeric values to strings for consistency.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Cleanup`}),` — removes system markers before the final application of values.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class contains only static methods, so instantiation via `,c.jsx(n.code,{children:`new`}),` is not required.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Accessing static methods
const isFull = PropertiesValues.isFull('=someValue')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`isfull`,children:c.jsx(n.code,{children:`isFull`})}),`
`,c.jsxs(n.p,{children:[`Checks if a string value starts with the special `,c.jsx(n.code,{children:`=`}),` (equals) marker. This marker signals to the system that the value is final and does not require reference processing or other transformations.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['value']`}),` — the property value to verify.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the value is marked as full.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesValues.isFull('=100%');
// Result: true
`})}),`
`,c.jsx(n.h3,{id:`iscolor`,children:c.jsx(n.code,{children:`isColor`})}),`
`,c.jsxs(n.p,{children:[`Checks if the provided string is a valid HEX color (starts with the `,c.jsx(n.code,{children:`#`}),` symbol).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['__c']`}),` — the value to verify.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the string resembles a HEX color.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isHex = PropertiesValues.isColor('#ff0000');
// Result: true
`})}),`
`,c.jsx(n.h3,{id:`iscolorwithopacity`,children:c.jsx(n.code,{children:`isColorWithOpacity`})}),`
`,c.jsxs(n.p,{children:[`A specialized check for HEX colors with an alpha channel. It verifies if the string matches the eight-digit HEX format (e.g., `,c.jsx(n.code,{children:`#rrggbbaa`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['__c']`}),` — the value to verify.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the value is a color with transparency.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isTrans = PropertiesValues.isColorWithOpacity('#ff000080');
// Result: true
`})}),`
`,c.jsx(n.h3,{id:`revalue`,children:c.jsx(n.code,{children:`reValue`})}),`
`,c.jsxs(n.p,{children:[`Normalizes the value for further use. If the value is marked as "full", the `,c.jsx(n.code,{children:`=`}),` marker is removed. If the value is a number, it is converted to a string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['value']`}),` — the original property value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PropertyItemPartial['value']`}),` — the normalized string (or original object) value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const val1 = PropertiesValues.reValue('=12px'); // '12px'
const val2 = PropertiesValues.reValue(24); // '24'
`})}),`
`,c.jsx(n.h3,{id:`getexpfull`,children:c.jsx(n.code,{children:`getExpFull`})}),`
`,c.jsx(n.p,{children:`Returns the regular expression used to identify the full value marker.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`RegExp`}),` — the regular expression `,c.jsx(n.code,{children:`/^=/`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const regex = PropertiesValues.getExpFull();
`})}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`the-value-normalization-process`,children:`The Value Normalization Process`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`"Fullness" Check`}),`: The `,c.jsx(n.code,{children:`isFull`}),` method determines whether the reference processing stage should be skipped.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Typing`}),`: All numbers are converted to string types via `,c.jsx(n.code,{children:`reValue`}),` to avoid errors during CSS/SCSS concatenation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Filtering`}),`: Control markers (such as `,c.jsx(n.code,{children:`=`}),`) are removed from the final string to prevent them from appearing in the resulting CSS code.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`validating-and-cleaning-input-data`,children:`Validating and Cleaning Input Data`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const rawValue = '=rgba(0,0,0,0.5)'

if (PropertiesValues.isFull(rawValue)) {
  const cleanValue = PropertiesValues.reValue(rawValue)
  console.log(cleanValue) // 'rgba(0,0,0,0.5)'
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};