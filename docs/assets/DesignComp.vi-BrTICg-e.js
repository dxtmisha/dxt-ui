import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/DesignComp`}),`
`,c.jsx(n.h1,{id:`lớp-designcomp`,children:`Lớp DesignComp`}),`
`,c.jsxs(n.p,{children:[`Lớp con được xuất của `,c.jsx(n.code,{children:`DesignComponents<COMP, P>`}),`. Không thêm thành viên hoặc hành vi; tra cứu, hiệu chỉnh phản ứng và kết xuất VNode được kế thừa nguyên vẹn.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ đăng ký`}),` — `,c.jsx(n.code,{children:`COMP`}),` xác định tên thành phần hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị mặc định phản ứng`}),` — bản đồ và từng giá trị hiệu chỉnh có thể là ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất thuộc tính`}),` — thuộc tính trực tiếp ghi đè mặc định; lớp CSS và kiểu được hợp nhất.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( components: COMP = {} as COMP, modification?: ConstrComponentMod<P> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components: COMP = {} as COMP`}),` — Bộ đăng ký thành phần kết nối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modification?: ConstrComponentMod<P>`}),` — Bản đồ thuộc tính mặc định theo chỉ mục, có thể phản ứng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Hàm khởi tạo và các phương thức bên dưới được kế thừa từ `,c.jsx(n.code,{children:`DesignComponents`}),`. `,c.jsx(n.code,{children:`COMP`}),` mô tả bộ đăng ký, `,c.jsx(n.code,{children:`P`}),` mô tả thuộc tính thành phần.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignComp } from '@dxtmisha/functional'
import { ref } from 'vue'

const disabled = /*#__PURE__*/ ref(false)
const components = /*#__PURE__*/ new DesignComp(
  { button: 'button' },
  { button: { disabled, class: 'base' } }
)
const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
disabled.value = true
const updatedNode = /*#__PURE__*/ components.renderOne('button')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tra-cứu-bộ-đăng-ký`,children:`Tra cứu bộ đăng ký`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get<K extends keyof COMP>(name: K): COMP[K]`}),` — Trả về mục đăng ký mà không tạo VNode.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is<K extends keyof COMP>(name: K): name is K`}),` — Kiểm tra mục đăng ký có chứa thành phần hay không.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hiệu-chỉnh-thuộc-tính`,children:`Hiệu chỉnh thuộc tính`}),`
`,c.jsx(n.h4,{id:`getmodification`,children:c.jsx(n.code,{children:`getModification`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getModification<K extends keyof P>( index?: K & string | string, props?: P[K] | ConstrItem ): ConstrItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Lưu giá trị computed theo chỉ mục và hợp nhất thuộc tính trực tiếp qua `,c.jsx(n.code,{children:`toBinds`}),`. Khi chỉ mục rỗng hoặc bị bỏ qua, trả nguyên thuộc tính đầu vào.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: K & string | string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[K] | ConstrItem`}),` — Thuộc tính đầu vào.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrItem | undefined`}),` — Bản đồ thuộc tính hợp nhất hoặc thuộc tính gốc khi không truyền chỉ mục.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ components.getModification('button', { disabled: false })
`})}),`
`,c.jsx(n.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(n.h4,{id:`renderone`,children:c.jsx(n.code,{children:`renderOne`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`renderOne< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode | undefined`})}),`
`,c.jsxs(n.p,{children:[`Tạo một VNode với thuộc tính và nội dung con đã hợp nhất. Trả về `,c.jsx(n.code,{children:`undefined`}),` nếu thiếu thành phần.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Khóa thành phần kết nối trong bộ đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Nội dung con hoặc mảng tích lũy VNode tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode | undefined`}),` — VNode kết xuất hoặc undefined nếu thiếu thành phần.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`render< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode[]`})}),`
`,c.jsx(n.p,{children:`Đưa VNode vào mảng; trả mảng rỗng nếu thiếu thành phần.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Khóa thành phần kết nối trong bộ đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Nội dung con hoặc mảng tích lũy VNode tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Mảng một VNode hoặc mảng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = /*#__PURE__*/ components.render('button')
`})}),`
`,c.jsx(n.h4,{id:`renderadd`,children:c.jsx(n.code,{children:`renderAdd`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`renderAdd< K extends keyof COMP, PK extends keyof P >( item: unknown[], name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): this`})}),`
`,c.jsx(n.p,{children:`Thêm các nút vào mảng hiện có và trả cùng bộ đăng ký để gọi nối tiếp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: unknown[]`}),` — Mục hoặc mảng đầu ra theo chữ ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Khóa thành phần kết nối trong bộ đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Nội dung con hoặc mảng tích lũy VNode tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes: unknown[] = []
components.renderAdd(nodes, 'button')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};