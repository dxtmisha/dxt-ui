import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/ComponentStorageInstance - Kho lưu trữ Component theo thực thể`}),`
`,c.jsx(t.h1,{id:`lớp-componentstorageinstance`,children:`Lớp ComponentStorageInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp thực thể để lưu trữ và phân giải các component Vue kèm thuộc tính mặc định. Khi lấy component theo tên, lớp hợp nhất các thuộc tính mặc định đã đăng ký với các thuộc tính truyền vào thông qua `,c.jsx(t.code,{children:`toBind`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kho đăng ký độc lập`}),` — lưu trữ các mục component trong `,c.jsx(t.code,{children:`Map<string, ComponentStorageData>`}),` nguyên bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất thuộc tính`}),` — `,c.jsx(t.code,{children:`get()`}),` gộp thuộc tính mặc định và tùy chỉnh qua `,c.jsx(t.code,{children:`toBind`}),`, kết hợp `,c.jsx(t.code,{children:`class`}),` và `,c.jsx(t.code,{children:`style`}),` thành mảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi lời gọi`}),` — `,c.jsx(t.code,{children:`add()`}),` và `,c.jsx(t.code,{children:`addList()`}),` trả về thực thể hiện tại `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( list?: ComponentStorageList )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: ComponentStorageList`}),` — Danh sách các component ban đầu cần đăng ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentStorageInstance } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

const storage = /*#__PURE__*/ new ComponentStorageInstance([
  { name: 'button', component: MyButton, props: { class: 'btn-base', type: 'button' } }
])

const resolved = /*#__PURE__*/ storage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`truy-xuất-và-kiểm-tra`,children:`Truy xuất và kiểm tra`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(t.p,{children:`Lấy một component đã đăng ký theo tên và hợp nhất thuộc tính mặc định của nó với thuộc tính truyền vào.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Các thuộc tính bổ sung để hợp nhất với mặc định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Component cùng thuộc tính đã hợp nhất hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ storage.get('button', { disabled: true })
`})}),`
`,c.jsx(t.h4,{id:`getcomponent`,children:c.jsx(t.code,{children:`getComponent`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(t.p,{children:`Chỉ trả về component Vue đã phân giải được đăng ký theo tên chỉ định.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`C | undefined`}),` — Component Vue đã phân giải hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ storage.getComponent('button')
`})}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`has(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem component với tên chỉ định đã được đăng ký trong kho lưu trữ hay chưa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu component tồn tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ storage.has('button')
`})}),`
`,c.jsx(t.h3,{id:`đăng-ký`,children:`Đăng ký`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): this`})}),`
`,c.jsx(t.p,{children:`Đăng ký một component Vue hoặc hàm phân giải lười cùng các thuộc tính mặc định tùy chọn vào kho lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: ComponentStorageComponent<C>`}),` — Component Vue hoặc hàm phân giải lười `,c.jsx(t.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Các thuộc tính mặc định cho component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`storage.add('button', MyButton, { type: 'button' })
storage.add('button-outline', () => storage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(t.h4,{id:`addlist`,children:c.jsx(t.code,{children:`addList`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`addList(list: ComponentStorageList): this`})}),`
`,c.jsx(t.p,{children:`Đăng ký danh sách các component Vue cùng thuộc tính mặc định của chúng vào kho lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComponentStorageList`}),` — Danh sách các mục đăng ký component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`storage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};