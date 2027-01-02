import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ComponentIncludeAbstract - Lớp cơ sở cho component lồng nhau`}),`
`,c.jsx(t.h1,{id:`lớp-componentincludeabstract`,children:`Lớp ComponentIncludeAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ComponentIncludeAbstract`}),` là nền tảng để `,c.jsx(t.strong,{children:`nhúng component con vào component`}),`: tạo thuộc tính gắn, chuyển tiếp API được expose và kết xuất.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(props, naming, components?, extra?, index?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props`}),` — thuộc tính component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — tạo tên class.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: DesignComponents`}),` — registry dùng để kết xuất component con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?`}),` — thuộc tính bổ sung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — chỉ số component.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`công-khai`,children:`Công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`binds: ComputedRef`}),` — thuộc tính và class đã phân giải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose`}),` — proxy API của component con; mỗi lần truy cập tạo đối tượng mới, hãy dùng một lần trong `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — có cần hiển thị component hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement()`}),` — tham chiếu tới phần tử hoặc instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?, attrs?, isShow?, index?): VNode[]`}),` — kết xuất component con.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điểm-mở-rộng`,children:`Điểm mở rộng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly name: string`}),` — tên component con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly propsAttrsName?: string`}),` — prop chứa thuộc tính tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly exposeItems?`}),` — các phương thức chuyển tiếp qua `,c.jsx(t.code,{children:`expose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toBinds()`}),` — tạo thuộc tính gắn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentIncludeAbstract } from '@dxtmisha/constructor'

class BadgeInclude extends ComponentIncludeAbstract<
  { badgeAttrs?: Record<string, unknown> },
  Record<string, unknown>
> {
  protected readonly name = 'badge'
  protected readonly propsAttrsName = 'badgeAttrs'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};