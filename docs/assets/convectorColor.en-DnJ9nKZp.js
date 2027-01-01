import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/convectorColor - Color Conversion`}),`
`,c.jsx(n.h1,{id:`convectorcolor-function`,children:`convectorColor Function`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`convectorColor`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`convectorColor`}),` function is part of the convector system for processing property tokens. Its primary role is to extract specific color metadata from 'studio.tokens' extensions and apply it to the property object. Currently, the function specializes in handling opacity (alpha) modifications.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Studio Tokens Integration`}),` — works with `,c.jsx(n.code,{children:`$extensions['studio.tokens']`}),` extensions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Opacity Modification`}),` — extracts the `,c.jsx(n.code,{children:`alpha`}),` value from modification parameters and saves it in the system key `,c.jsx(n.code,{children:`cssColorOpacity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automation`}),` — called during the property standardization process when corresponding metadata is detected.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsx(n.p,{children:`The function accepts a single argument:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — the property input data object, which will be mutated during execution.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`handling-opacity-modification`,children:`Handling Opacity Modification`}),`
`,c.jsxs(n.p,{children:[`If a token contains color modification information, `,c.jsx(n.code,{children:`convectorColor`}),` will extract it:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertyKey } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`processing-mechanism`,children:`Processing Mechanism`}),`
`,c.jsxs(n.p,{children:[`The data processing in `,c.jsx(n.code,{children:`convectorColor`}),` involves the following steps:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extension Lookup`}),`: The function searches for the path `,c.jsx(n.code,{children:`$extensions['studio.tokens'].modify`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Identification`}),`: If the modification type is set to `,c.jsx(n.code,{children:`alpha`}),`, the function proceeds to process it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Persistence`}),`: The opacity value (`,c.jsx(n.code,{children:`value`}),`) is written to the `,c.jsx(n.code,{children:`item`}),` object property using the `,c.jsx(n.code,{children:`_o`}),` key (stored in `,c.jsx(n.code,{children:`PropertyKey.cssColorOpacity`}),`). If no value is specified, it defaults to `,c.jsx(n.code,{children:`'1'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`scope-of-application`,children:`Scope of Application`}),`
`,c.jsxs(n.p,{children:[`The function is used within property processing classes (e.g., `,c.jsx(n.code,{children:`PropertiesStandard`}),`) to enrich token data with opacity information derived from design tools.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};