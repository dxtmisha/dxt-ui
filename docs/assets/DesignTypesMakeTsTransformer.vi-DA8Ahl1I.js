import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMakeTsTransformer - Làm sạch tệp khai báo qua AST`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesmaketstransformer`,children:`Lớp DesignTypesMakeTsTransformer`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesMakeTsTransformer`}),` làm sạch nội dung `,c.jsx(t.code,{children:`.d.ts`}),` bằng `,c.jsx(t.strong,{children:`biến đổi TypeScript AST`}),`: xóa import và re-export tương đối, các thành viên `,c.jsx(t.code,{children:`private`}),` và `,c.jsx(t.code,{children:`protected`}),` cùng dòng trống.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanContent(content: string): string`}),` — trả về nội dung khai báo đã làm sạch.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesMakeTsTransformer } from '@dxtmisha/scripts'

const transformer = new DesignTypesMakeTsTransformer()

transformer.cleanContent(\`
import { Tool } from './Tool'
export declare class Item {
  private cache;
  getName(): string;
}
\`)
// chỉ còn thành viên public của Item
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};