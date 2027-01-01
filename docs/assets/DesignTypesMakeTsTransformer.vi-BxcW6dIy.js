import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMakeTsTransformer - Làm sạch tệp khai báo qua AST`}),`
`,c.jsx(r.h1,{id:`lớp-designtypesmaketstransformer`,children:`Lớp DesignTypesMakeTsTransformer`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`DesignTypesMakeTsTransformer`}),` làm sạch nội dung `,c.jsx(r.code,{children:`.d.ts`}),` bằng `,c.jsx(r.strong,{children:`biến đổi TypeScript AST`}),`: xóa import và re-export tương đối, các thành viên `,c.jsx(r.code,{children:`private`}),` và `,c.jsx(r.code,{children:`protected`}),` cùng dòng trống.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cleanContent(content: string): string`}),` — trả về nội dung khai báo đã làm sạch.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { DesignTypesMakeTsTransformer } from '@dxtmisha/scripts'

const transformer = new DesignTypesMakeTsTransformer()

transformer.cleanContent(\`
import { Tool } from './Tool'
export declare class Item {
  private cache;
  getName(): string;
}
\`)
// chỉ còn thành viên public của Item
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};