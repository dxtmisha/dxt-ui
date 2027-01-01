import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/ComponentStorage - Kho lưu trữ Component toàn cục`}),`
`,c.jsx(n.h1,{id:`lớp-componentstorage`,children:`Lớp ComponentStorage`}),`
`,c.jsxs(n.p,{children:[`Facade tĩnh để lưu trữ và phân giải các component Vue kèm thuộc tính mặc định. Sử dụng một thực thể `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` dùng chung duy nhất trong toàn bộ tiến trình chạy (bao gồm cả SSR).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện tĩnh`}),` — đăng ký và lấy component mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười (Lazy initialization)`}),` — thực thể `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` dùng chung chỉ được tạo ở lần truy cập đầu tiên qua `,c.jsx(n.code,{children:`getItem()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tích hợp với `,c.jsx(n.code,{children:`dxtFunctionalPlugin`})]}),` — tự động nạp danh sách component khi truyền tùy chọn `,c.jsx(n.code,{children:`components`}),` vào plugin khởi tạo ứng dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hiển thị khai báo`}),` — render trực tiếp các component đã đăng ký trong template Vue thông qua `,c.jsx(n.code,{children:`ComponentStorageOutlet`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentStorage } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

ComponentStorage.add('button', MyButton, { class: 'btn-base' })
const resolved = /*#__PURE__*/ ComponentStorage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`truy-xuất-và-kiểm-tra`,children:`Truy xuất và kiểm tra`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(n.p,{children:`Lấy một component đã đăng ký theo tên và hợp nhất thuộc tính mặc định của nó với thuộc tính truyền vào.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Các thuộc tính bổ sung để hợp nhất với mặc định.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Component cùng thuộc tính đã hợp nhất hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ ComponentStorage.get('button', { disabled: true })
`})}),`
`,c.jsx(n.h4,{id:`getcomponent`,children:c.jsx(n.code,{children:`getComponent`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(n.p,{children:`Chỉ trả về component Vue đã phân giải được đăng ký theo tên chỉ định.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên component.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`C | undefined`}),` — Component Vue đã phân giải hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ ComponentStorage.getComponent('button')
`})}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static has(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem component với tên chỉ định đã được đăng ký trong kho lưu trữ hay chưa.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên component.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu component tồn tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ ComponentStorage.has('button')
`})}),`
`,c.jsx(n.h4,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static getItem(): ComponentStorageInstance`})}),`
`,c.jsxs(n.p,{children:[`Trả về thực thể `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` dùng chung.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` — Thực thể `,c.jsx(n.code,{children:`ComponentStorageInstance`}),` dùng chung.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const instance = /*#__PURE__*/ ComponentStorage.getItem()
`})}),`
`,c.jsx(n.h3,{id:`đăng-ký`,children:`Đăng ký`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): void`})}),`
`,c.jsx(n.p,{children:`Đăng ký một component Vue hoặc hàm phân giải lười cùng các thuộc tính mặc định tùy chọn vào kho lưu trữ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component: ComponentStorageComponent<C>`}),` — Component Vue hoặc hàm phân giải lười `,c.jsx(n.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P`}),` — Các thuộc tính mặc định cho component.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ComponentStorage.add('button', MyButton, { type: 'button' })
ComponentStorage.add('button-outline', () => ComponentStorage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(n.h4,{id:`addlist`,children:c.jsx(n.code,{children:`addList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`static addList(list: ComponentStorageList): void`})}),`
`,c.jsx(n.p,{children:`Đăng ký danh sách các component Vue cùng thuộc tính mặc định của chúng vào kho lưu trữ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComponentStorageList`}),` — Danh sách các mục đăng ký component.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ComponentStorage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};