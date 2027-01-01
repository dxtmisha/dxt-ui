import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMakeTsTransformer - Cleaning declaration files through the AST`}),`
`,c.jsx(r.h1,{id:`designtypesmaketstransformer-class`,children:`DesignTypesMakeTsTransformer Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`DesignTypesMakeTsTransformer`}),` class cleans `,c.jsx(r.code,{children:`.d.ts`}),` content with `,c.jsx(r.strong,{children:`TypeScript AST transformations`}),`: it removes relative imports and re-exports, `,c.jsx(r.code,{children:`private`}),` and `,c.jsx(r.code,{children:`protected`}),` class members and empty lines.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cleanContent(content: string): string`}),` — returns the cleaned declaration text.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { DesignTypesMakeTsTransformer } from '@dxtmisha/scripts'

const transformer = new DesignTypesMakeTsTransformer()

transformer.cleanContent(\`
import { Tool } from './Tool'
export declare class Item {
  private cache;
  getName(): string;
}
\`)
// only the public members of Item remain
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};