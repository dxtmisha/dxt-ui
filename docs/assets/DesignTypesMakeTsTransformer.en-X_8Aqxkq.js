import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMakeTsTransformer - Cleaning declaration files through the AST`}),`
`,c.jsx(t.h1,{id:`designtypesmaketstransformer-class`,children:`DesignTypesMakeTsTransformer Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesMakeTsTransformer`}),` class cleans `,c.jsx(t.code,{children:`.d.ts`}),` content with `,c.jsx(t.strong,{children:`TypeScript AST transformations`}),`: it removes relative imports and re-exports, `,c.jsx(t.code,{children:`private`}),` and `,c.jsx(t.code,{children:`protected`}),` class members and empty lines.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanContent(content: string): string`}),` — returns the cleaned declaration text.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesMakeTsTransformer } from '@dxtmisha/scripts'

const transformer = new DesignTypesMakeTsTransformer()

transformer.cleanContent(\`
import { Tool } from './Tool'
export declare class Item {
  private cache;
  getName(): string;
}
\`)
// only the public members of Item remain
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};