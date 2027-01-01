import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ComponentIncludeAbstract - Lớp cơ sở cho component lồng nhau`}),`
`,c.jsx(n.h1,{id:`lớp-componentincludeabstract`,children:`Lớp ComponentIncludeAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ComponentIncludeAbstract`}),` là nền tảng để `,c.jsx(n.strong,{children:`nhúng component con vào component`}),`: tạo thuộc tính gắn, chuyển tiếp API được expose và kết xuất.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(props, naming, components?, extra?, index?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props`}),` — thuộc tính component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — tạo tên class.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: DesignComponents`}),` — registry dùng để kết xuất component con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?`}),` — thuộc tính bổ sung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — chỉ số component.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`công-khai`,children:`Công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`binds: ComputedRef`}),` — thuộc tính và class đã phân giải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose`}),` — proxy API của component con; mỗi lần truy cập tạo đối tượng mới, hãy dùng một lần trong `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — có cần hiển thị component hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement()`}),` — tham chiếu tới phần tử hoặc instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?, attrs?, isShow?, index?): VNode[]`}),` — kết xuất component con.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điểm-mở-rộng`,children:`Điểm mở rộng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly name: string`}),` — tên component con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly propsAttrsName?: string`}),` — prop chứa thuộc tính tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly exposeItems?`}),` — các phương thức chuyển tiếp qua `,c.jsx(n.code,{children:`expose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toBinds()`}),` — tạo thuộc tính gắn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentIncludeAbstract } from '@dxtmisha/constructor'

class BadgeInclude extends ComponentIncludeAbstract<
  { badgeAttrs?: Record<string, unknown> },
  Record<string, unknown>
> {
  protected readonly name = 'badge'
  protected readonly propsAttrsName = 'badgeAttrs'
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};