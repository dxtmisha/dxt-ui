import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/ComponentStorage - Kho lưu trữ Component toàn cục`}),`
`,c.jsx(t.h1,{id:`lớp-componentstorage`,children:`Lớp ComponentStorage`}),`
`,c.jsxs(t.p,{children:[`Facade tĩnh để lưu trữ và phân giải các component Vue kèm thuộc tính mặc định. Sử dụng một thực thể `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` dùng chung duy nhất trong toàn bộ tiến trình chạy (bao gồm cả SSR).`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh`}),` — đăng ký và lấy component mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười (Lazy initialization)`}),` — thực thể `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` dùng chung chỉ được tạo ở lần truy cập đầu tiên qua `,c.jsx(t.code,{children:`getItem()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tích hợp với `,c.jsx(t.code,{children:`dxtFunctionalPlugin`})]}),` — tự động nạp danh sách component khi truyền tùy chọn `,c.jsx(t.code,{children:`components`}),` vào plugin khởi tạo ứng dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiển thị khai báo`}),` — render trực tiếp các component đã đăng ký trong template Vue thông qua `,c.jsx(t.code,{children:`ComponentStorageOutlet`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentStorage } from '@dxtmisha/functional'
import { defineComponent, h } from 'vue'

const MyButton = /*#__PURE__*/ defineComponent({
  name: 'MyButton',
  render: () => h('button')
})

ComponentStorage.add('button', MyButton, { class: 'btn-base' })
const resolved = /*#__PURE__*/ ComponentStorage.get('button', { class: 'btn-primary' })
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`truy-xuất-và-kiểm-tra`,children:`Truy xuất và kiểm tra`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static get< C extends Component = Component, P extends ItemList = ItemList >( name: string, props?: P ): ComponentStorageReturn<C, P> | undefined`})}),`
`,c.jsx(t.p,{children:`Lấy một component đã đăng ký theo tên và hợp nhất thuộc tính mặc định của nó với thuộc tính truyền vào.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Các thuộc tính bổ sung để hợp nhất với mặc định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComponentStorageReturn<C, P> | undefined`}),` — Component cùng thuộc tính đã hợp nhất hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = /*#__PURE__*/ ComponentStorage.get('button', { disabled: true })
`})}),`
`,c.jsx(t.h4,{id:`getcomponent`,children:c.jsx(t.code,{children:`getComponent`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static getComponent< C extends Component = Component >( name: string ): C | undefined`})}),`
`,c.jsx(t.p,{children:`Chỉ trả về component Vue đã phân giải được đăng ký theo tên chỉ định.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`C | undefined`}),` — Component Vue đã phân giải hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = /*#__PURE__*/ ComponentStorage.getComponent('button')
`})}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static has(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem component với tên chỉ định đã được đăng ký trong kho lưu trữ hay chưa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu component tồn tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = /*#__PURE__*/ ComponentStorage.has('button')
`})}),`
`,c.jsx(t.h4,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static getItem(): ComponentStorageInstance`})}),`
`,c.jsxs(t.p,{children:[`Trả về thực thể `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` dùng chung.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` — Thực thể `,c.jsx(t.code,{children:`ComponentStorageInstance`}),` dùng chung.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const instance = /*#__PURE__*/ ComponentStorage.getItem()
`})}),`
`,c.jsx(t.h3,{id:`đăng-ký`,children:`Đăng ký`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static add< C extends Component = Component, P extends ItemList = ItemList >( name: string, component: ComponentStorageComponent<C>, props?: P ): void`})}),`
`,c.jsx(t.p,{children:`Đăng ký một component Vue hoặc hàm phân giải lười cùng các thuộc tính mặc định tùy chọn vào kho lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: ComponentStorageComponent<C>`}),` — Component Vue hoặc hàm phân giải lười `,c.jsx(t.code,{children:`() => C | undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P`}),` — Các thuộc tính mặc định cho component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ComponentStorage.add('button', MyButton, { type: 'button' })
ComponentStorage.add('button-outline', () => ComponentStorage.getComponent('button'), { outline: true })
`})}),`
`,c.jsx(t.h4,{id:`addlist`,children:c.jsx(t.code,{children:`addList`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`static addList(list: ComponentStorageList): void`})}),`
`,c.jsx(t.p,{children:`Đăng ký danh sách các component Vue cùng thuộc tính mặc định của chúng vào kho lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComponentStorageList`}),` — Danh sách các mục đăng ký component.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),` — Không có giá trị trả về.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ComponentStorage.addList([
  { name: 'button', component: MyButton, props: { type: 'button' } }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};