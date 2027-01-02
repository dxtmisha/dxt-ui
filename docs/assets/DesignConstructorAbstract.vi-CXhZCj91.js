import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignConstructorAbstract - Logic Constructor cơ sở`}),`
`,c.jsx(t.h1,{id:`lớp-designconstructorabstract`,children:`Lớp DesignConstructorAbstract`}),`
`,c.jsxs(t.p,{children:[`Hàm dựng kết xuất Vue trừu tượng kết hợp đặt tên, ref phần tử gốc, thành phần kết nối tùy chọn, thuộc tính, slot, dữ liệu công khai và computed lớp CSS/kiểu. Tạo lớp con cụ thể trong `,c.jsx(t.code,{children:`setup()`}),` thành phần.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết hợp`}),` — lớp CSS gốc hợp nhất logic, tùy chọn và thuộc tính ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểu`}),` — hợp nhất theo độ ưu tiên: logic, tùy chọn, kiểu từ bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Slot`}),` — fragment có khóa giữ nhóm slot và theo dõi thay đổi slot.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên thành phần, phụ thuộc, slot hoặc tuyến theo phương thức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<P>`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ConstrOptions<COMP, EMITS, P>`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Tham số kiểu: `,c.jsx(t.code,{children:`E`}),` là phần tử gốc; `,c.jsx(t.code,{children:`COMP`}),` là bộ đăng ký; `,c.jsx(t.code,{children:`EMITS`}),` là sự kiện; `,c.jsx(t.code,{children:`EXPOSE`}),` là dữ liệu công khai; `,c.jsx(t.code,{children:`SLOTS`}),` là slot; `,c.jsx(t.code,{children:`CLASSES`}),` là bản đồ lớp CSS; `,c.jsx(t.code,{children:`P`}),` là thuộc tính. Triển khai `,c.jsx(t.code,{children:`initClasses`}),` và `,c.jsx(t.code,{children:`initRender`}),`. Ghi đè `,c.jsx(t.code,{children:`initExpose`}),` và `,c.jsx(t.code,{children:`initStyles`}),` khi thành phần có API hoặc kiểu riêng. Hàm dựng khởi tạo trạng thái ngay; gọi `,c.jsx(t.code,{children:`render()`}),` một lần trong `,c.jsx(t.code,{children:`setup()`}),` để lấy hàm kết xuất. `,c.jsx(t.code,{children:`getAttrs()`}),` loại `,c.jsx(t.code,{children:`class`}),` và `,c.jsx(t.code,{children:`style`}),`. Mục lớp CSS từ tùy chọn ghi đè mục logic cùng tên, trừ `,c.jsx(t.code,{children:`main`}),` được chuẩn hóa từ cả ba nguồn. `,c.jsx(t.code,{children:`expose()`}),` luôn thêm ref gốc dưới tên `,c.jsx(t.code,{children:`elementHtml`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignConstructorAbstract } from '@dxtmisha/functional'
import { defineComponent, h, type VNode } from 'vue'

class ExampleDesign extends DesignConstructorAbstract<
  HTMLElement, {}, {}, {}, {}, { main: string }, {}
> {
  constructor() { super('d1.example', {}) }
  protected initClasses(): { main: string } { return { main: 'd1-example' } }
  protected initRender(): VNode {
    return h('div', {
      ...this.getAttrs(),
      ref: this.element,
      class: this.classes?.value.main,
      style: this.styles?.value
    })
  }
}

const Example = /*#__PURE__*/ defineComponent({
  inheritAttrs: false,
  setup(_props, context) {
    const design = new ExampleDesign()
    context.expose(design.expose())
    return design.render()
  }
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-và-đặt-tên`,children:`Thuộc tính và đặt tên`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getAttrs(): ConstrItem`}),` — Trả đối tượng thuộc tính mới không có `,c.jsx(t.code,{children:`class`}),` và `,c.jsx(t.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getKeyClass<K extends keyof CLASSES>(name: K & string)`}),` — Trả khóa phần tử con và lớp CSS computed hiện tại.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNaming(): DesignName`}),` — Trả đối tượng `,c.jsx(t.code,{children:`DesignName`}),` của hàm dựng này.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kết-xuất-và-công-khai`,children:`Kết xuất và công khai`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`render(): () => VNode | VNode[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Trả về hàm kết xuất ủy quyền xây dựng cây VNode cho `,c.jsx(t.code,{children:`initRender()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`() => VNode | VNode[] | undefined`}),` — Hàm kết xuất cho `,c.jsx(t.code,{children:`setup()`}),` hoặc `,c.jsx(t.code,{children:`defineRender()`}),` của Vue.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const render = /*#__PURE__*/ design.render()
`})}),`
`,c.jsx(t.h4,{id:`expose`,children:c.jsx(t.code,{children:`expose`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`expose(): ConstrExpose<E, EXPOSE>`})}),`
`,c.jsxs(t.p,{children:[`Kết hợp dữ liệu `,c.jsx(t.code,{children:`initExpose()`}),` với ref gốc `,c.jsx(t.code,{children:`elementHtml`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrExpose<E, EXPOSE>`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`context.expose(design.expose())
`})}),`
`,c.jsx(t.h3,{id:`điểm-mở-rộng-được-bảo-vệ`,children:`Điểm mở rộng được bảo vệ`}),`
`,c.jsx(t.h4,{id:`createlogic`,children:c.jsx(t.code,{children:`createLogic`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`createLogic<Logic>(ItemConstructor: new (...parameters: ConstructorParameters<typeof DesignLogicAbstract<E, COMP, EMITS, SLOTS, P>>) => Logic): Logic`})}),`
`,c.jsx(t.p,{children:`Tạo đối tượng logic với các thuộc tính, tham chiếu phần tử, tên, thành phần, slot và hàm phát sự kiện hiện tại.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ItemConstructor`}),` — Lớp logic hoặc lớp thay thế do bên gọi cung cấp.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Đối tượng của lớp được truyền vào.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`this.item = this.createLogic(ItemConstructor)
`})}),`
`,c.jsx(t.h4,{id:`getrootbindings`,children:c.jsx(t.code,{children:`getRootBindings`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getRootBindings(includeRef: boolean = true): ConstrBind`})}),`
`,c.jsxs(t.p,{children:[`Trả về lớp CSS và kiểu của phần tử gốc cùng tham chiếu tùy chọn. Giữ nguyên thứ tự đối số trong `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`includeRef`}),` — `,c.jsx(t.code,{children:`true`}),` → `,c.jsx(t.code,{children:`ref: this.element`}),`, `,c.jsx(t.code,{children:`false`}),` → `,c.jsx(t.code,{children:`class`}),`, `,c.jsx(t.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`mergeProps(this.getAttrs(), this.item.binds, this.getRootBindings())
mergeProps(this.getAttrs(), this.getRootBindings(false))
`})}),`
`,c.jsx(t.h4,{id:`initexpose`,children:c.jsx(t.code,{children:`initExpose`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initExpose(): EXPOSE`})}),`
`,c.jsx(t.p,{children:`Ghi đè phương thức để công khai thuộc tính và phương thức của thành phần. TypeScript cho phép dùng giá trị mặc định ngay cả khi kiểu có thành viên bắt buộc.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`EXPOSE`}),` — Mặc định là đối tượng rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override initExpose(): { focus: () => void } { return { focus: () => this.element.value?.focus() } }
`})}),`
`,c.jsx(t.h4,{id:`initclasses`,children:c.jsx(t.code,{children:`initClasses`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initClasses(): Partial<CLASSES>`})}),`
`,c.jsx(t.p,{children:`Triển khai trong lớp con để trả bản đồ lớp CSS logic trước khi hợp nhất.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Partial<CLASSES>`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected initClasses(): { main: string } { return { main: 'd1-example' } }
`})}),`
`,c.jsx(t.h4,{id:`initstyles`,children:c.jsx(t.code,{children:`initStyles`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initStyles(): ConstrStyles`})}),`
`,c.jsx(t.p,{children:`Ghi đè phương thức để thêm kiểu cục bộ trước khi áp dụng tùy chọn và thuộc tính bên ngoài.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrStyles`}),` — Mặc định là đối tượng rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override initStyles(): { color: string } { return { color: 'inherit' } }
`})}),`
`,c.jsx(t.h4,{id:`initrender`,children:c.jsx(t.code,{children:`initRender`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initRender(): VNode | VNode[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Triển khai cây VNode. Kết quả có thể là một nút, mảng hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`VNode | VNode[] | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected initRender(): VNode { return h('div', { ref: this.element }) }
`})}),`
`,c.jsx(t.h4,{id:`initslot`,children:c.jsx(t.code,{children:`initSlot`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`initSlot<K extends keyof SLOTS>( name: K, children?: VNode[], props: ConstrItem = {} ): VNode | undefined`})}),`
`,c.jsxs(t.p,{children:[`Kết xuất slot có tên thành fragment có khóa và tùy chọn thêm fragment vào `,c.jsx(t.code,{children:`children`}),`. Slot thiếu trả `,c.jsx(t.code,{children:`undefined`}),` và không đổi mảng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K`}),` — Khóa slot có tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: VNode[]`}),` — Nội dung con hoặc mảng tích lũy VNode tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrItem = {}`}),` — Thuộc tính slot có phạm vi; mặc định đối tượng rỗng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`VNode | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const children: VNode[] = []
this.initSlot('default', children, { value: 0 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};