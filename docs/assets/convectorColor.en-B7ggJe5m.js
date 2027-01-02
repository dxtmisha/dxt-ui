import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/convectorColor - Color Conversion`}),`
`,c.jsx(t.h1,{id:`convectorcolor-function`,children:`convectorColor Function`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`convectorColor`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`convectorColor`}),` function is part of the convector system for processing property tokens. Its primary role is to extract specific color metadata from 'studio.tokens' extensions and apply it to the property object. Currently, the function specializes in handling opacity (alpha) modifications.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Studio Tokens Integration`}),` — works with `,c.jsx(t.code,{children:`$extensions['studio.tokens']`}),` extensions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Opacity Modification`}),` — extracts the `,c.jsx(t.code,{children:`alpha`}),` value from modification parameters and saves it in the system key `,c.jsx(t.code,{children:`cssColorOpacity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automation`}),` — called during the property standardization process when corresponding metadata is detected.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsx(t.p,{children:`The function accepts a single argument:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — the property input data object, which will be mutated during execution.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`handling-opacity-modification`,children:`Handling Opacity Modification`}),`
`,c.jsxs(t.p,{children:[`If a token contains color modification information, `,c.jsx(t.code,{children:`convectorColor`}),` will extract it:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertyKey } from '@dxtmisha/scripts'

const item = {
  value: '#ff0000',
  $extensions: {
    'studio.tokens': {
      modify: {
        type: 'alpha',
        value: '0.5'
      }
    }
  }
};

convectorColor(item);

console.log(item[PropertyKey.cssColorOpacity]); // '0.5'
`})}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`processing-mechanism`,children:`Processing Mechanism`}),`
`,c.jsxs(t.p,{children:[`The data processing in `,c.jsx(t.code,{children:`convectorColor`}),` involves the following steps:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extension Lookup`}),`: The function searches for the path `,c.jsx(t.code,{children:`$extensions['studio.tokens'].modify`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Identification`}),`: If the modification type is set to `,c.jsx(t.code,{children:`alpha`}),`, the function proceeds to process it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Persistence`}),`: The opacity value (`,c.jsx(t.code,{children:`value`}),`) is written to the `,c.jsx(t.code,{children:`item`}),` object property using the `,c.jsx(t.code,{children:`_o`}),` key (stored in `,c.jsx(t.code,{children:`PropertyKey.cssColorOpacity`}),`). If no value is specified, it defaults to `,c.jsx(t.code,{children:`'1'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`scope-of-application`,children:`Scope of Application`}),`
`,c.jsxs(t.p,{children:[`The function is used within property processing classes (e.g., `,c.jsx(t.code,{children:`PropertiesStandard`}),`) to enrich token data with opacity information derived from design tools.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};