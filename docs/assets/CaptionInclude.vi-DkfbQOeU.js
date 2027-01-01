import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/CaptionInclude - Trợ giúp kết xuất chú thích`}),`
`,c.jsx(n.h1,{id:`lớp-captioninclude`,children:`Lớp CaptionInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CaptionInclude`}),` quản lý `,c.jsx(n.strong,{children:`phần tử chú thích của component`}),`: kiểm tra nội dung trong props hoặc slot, tạo thuộc tính ARIA và kết xuất phần tử.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new CaptionInclude(props, naming, slots?, skeleton?, tag?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<CaptionProps & SkeletonPropsInclude>`}),` — thuộc tính của component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — tạo tên class BEM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: CaptionSlots`}),` — slot của component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — hàm lấy skeleton.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — thẻ của phần tử.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?, slots?): boolean`}),` — có nội dung chú thích hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — chú thích đã có nội dung hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — thuộc tính gắn cho phần tử chú thích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — kết xuất nội dung từ props, slot và phần tử bổ sung.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CaptionInclude } from '@dxtmisha/constructor'

const caption = new CaptionInclude(props, naming, slots)

const nodes = caption.render()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};