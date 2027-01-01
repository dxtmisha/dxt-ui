import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/CaptionInclude - Trợ giúp kết xuất chú thích`}),`
`,c.jsx(t.h1,{id:`lớp-captioninclude`,children:`Lớp CaptionInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CaptionInclude`}),` quản lý `,c.jsx(t.strong,{children:`phần tử chú thích của component`}),`: kiểm tra nội dung trong props hoặc slot, tạo thuộc tính ARIA và kết xuất phần tử.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new CaptionInclude(props, naming, slots?, skeleton?, tag?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<CaptionProps & SkeletonPropsInclude>`}),` — thuộc tính của component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — tạo tên class BEM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: CaptionSlots`}),` — slot của component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — hàm lấy skeleton.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — thẻ của phần tử.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?, slots?): boolean`}),` — có nội dung chú thích hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — chú thích đã có nội dung hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — thuộc tính gắn cho phần tử chú thích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — kết xuất nội dung từ props, slot và phần tử bổ sung.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CaptionInclude } from '@dxtmisha/constructor'

const caption = new CaptionInclude(props, naming, slots)

const nodes = caption.render()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};