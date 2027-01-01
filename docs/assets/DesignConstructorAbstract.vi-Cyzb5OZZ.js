import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignConstructorAbstract - Logic Constructor cơ sở`}),`
`,c.jsx(n.h1,{id:`lớp-designconstructorabstract`,children:`Lớp DesignConstructorAbstract`}),`
`,c.jsxs(n.p,{children:[`Hàm dựng kết xuất Vue trừu tượng kết hợp đặt tên, ref phần tử gốc, thành phần kết nối tùy chọn, thuộc tính, slot, dữ liệu công khai và computed lớp CSS/kiểu. Tạo lớp con cụ thể trong `,c.jsx(n.code,{children:`setup()`}),` thành phần.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết hợp`}),` — lớp CSS gốc hợp nhất logic, tùy chọn và thuộc tính ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu`}),` — hợp nhất theo độ ưu tiên: logic, tùy chọn, kiểu từ bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Slot`}),` — fragment có khóa giữ nhóm slot và theo dõi thay đổi slot.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên thành phần, phụ thuộc, slot hoặc tuyến theo phương thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<P>`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ConstrOptions<COMP, EMITS, P>`}),` — Tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Tham số kiểu: `,c.jsx(n.code,{children:`E`}),` là phần tử gốc; `,c.jsx(n.code,{children:`COMP`}),` là bộ đăng ký; `,c.jsx(n.code,{children:`EMITS`}),` là sự kiện; `,c.jsx(n.code,{children:`EXPOSE`}),` là dữ liệu công khai; `,c.jsx(n.code,{children:`SLOTS`}),` là slot; `,c.jsx(n.code,{children:`CLASSES`}),` là bản đồ lớp CSS; `,c.jsx(n.code,{children:`P`}),` là thuộc tính. Triển khai `,c.jsx(n.code,{children:`initClasses`}),` và `,c.jsx(n.code,{children:`initRender`}),`. Ghi đè `,c.jsx(n.code,{children:`initExpose`}),` và `,c.jsx(n.code,{children:`initStyles`}),` khi thành phần có API hoặc kiểu riêng. Hàm dựng khởi tạo trạng thái ngay; gọi `,c.jsx(n.code,{children:`render()`}),` một lần trong `,c.jsx(n.code,{children:`setup()`}),` để lấy hàm kết xuất. `,c.jsx(n.code,{children:`getAttrs()`}),` loại `,c.jsx(n.code,{children:`class`}),` và `,c.jsx(n.code,{children:`style`}),`. Mục lớp CSS từ tùy chọn ghi đè mục logic cùng tên, trừ `,c.jsx(n.code,{children:`main`}),` được chuẩn hóa từ cả ba nguồn. `,c.jsx(n.code,{children:`expose()`}),` luôn thêm ref gốc dưới tên `,c.jsx(n.code,{children:`elementHtml`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignConstructorAbstract } from '@dxtmisha/functional'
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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-và-đặt-tên`,children:`Thuộc tính và đặt tên`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getAttrs(): ConstrItem`}),` — Trả đối tượng thuộc tính mới không có `,c.jsx(n.code,{children:`class`}),` và `,c.jsx(n.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getKeyClass<K extends keyof CLASSES>(name: K & string)`}),` — Trả khóa phần tử con và lớp CSS computed hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNaming(): DesignName`}),` — Trả đối tượng `,c.jsx(n.code,{children:`DesignName`}),` của hàm dựng này.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kết-xuất-và-công-khai`,children:`Kết xuất và công khai`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`render(): () => VNode | VNode[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Trả về hàm kết xuất ủy quyền xây dựng cây VNode cho `,c.jsx(n.code,{children:`initRender()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`() => VNode | VNode[] | undefined`}),` — Hàm kết xuất cho `,c.jsx(n.code,{children:`setup()`}),` hoặc `,c.jsx(n.code,{children:`defineRender()`}),` của Vue.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const render = /*#__PURE__*/ design.render()
`})}),`
`,c.jsx(n.h4,{id:`expose`,children:c.jsx(n.code,{children:`expose`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`expose(): ConstrExpose<E, EXPOSE>`})}),`
`,c.jsxs(n.p,{children:[`Kết hợp dữ liệu `,c.jsx(n.code,{children:`initExpose()`}),` với ref gốc `,c.jsx(n.code,{children:`elementHtml`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrExpose<E, EXPOSE>`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`context.expose(design.expose())
`})}),`
`,c.jsx(n.h3,{id:`điểm-mở-rộng-được-bảo-vệ`,children:`Điểm mở rộng được bảo vệ`}),`
`,c.jsx(n.h4,{id:`createlogic`,children:c.jsx(n.code,{children:`createLogic`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`createLogic<Logic>(ItemConstructor: new (...parameters: ConstructorParameters<typeof DesignLogicAbstract<E, COMP, EMITS, SLOTS, P>>) => Logic): Logic`})}),`
`,c.jsx(n.p,{children:`Tạo đối tượng logic với các thuộc tính, tham chiếu phần tử, tên, thành phần, slot và hàm phát sự kiện hiện tại.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ItemConstructor`}),` — Lớp logic hoặc lớp thay thế do bên gọi cung cấp.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Đối tượng của lớp được truyền vào.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`this.item = this.createLogic(ItemConstructor)
`})}),`
`,c.jsx(n.h4,{id:`getrootbindings`,children:c.jsx(n.code,{children:`getRootBindings`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getRootBindings(includeRef: boolean = true): ConstrBind`})}),`
`,c.jsxs(n.p,{children:[`Trả về lớp CSS và kiểu của phần tử gốc cùng tham chiếu tùy chọn. Giữ nguyên thứ tự đối số trong `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`includeRef`}),` — `,c.jsx(n.code,{children:`true`}),` → `,c.jsx(n.code,{children:`ref: this.element`}),`, `,c.jsx(n.code,{children:`false`}),` → `,c.jsx(n.code,{children:`class`}),`, `,c.jsx(n.code,{children:`style`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`mergeProps(this.getAttrs(), this.item.binds, this.getRootBindings())
mergeProps(this.getAttrs(), this.getRootBindings(false))
`})}),`
`,c.jsx(n.h4,{id:`initexpose`,children:c.jsx(n.code,{children:`initExpose`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initExpose(): EXPOSE`})}),`
`,c.jsx(n.p,{children:`Ghi đè phương thức để công khai thuộc tính và phương thức của thành phần. TypeScript cho phép dùng giá trị mặc định ngay cả khi kiểu có thành viên bắt buộc.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`EXPOSE`}),` — Mặc định là đối tượng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override initExpose(): { focus: () => void } { return { focus: () => this.element.value?.focus() } }
`})}),`
`,c.jsx(n.h4,{id:`initclasses`,children:c.jsx(n.code,{children:`initClasses`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initClasses(): Partial<CLASSES>`})}),`
`,c.jsx(n.p,{children:`Triển khai trong lớp con để trả bản đồ lớp CSS logic trước khi hợp nhất.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Partial<CLASSES>`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initClasses(): { main: string } { return { main: 'd1-example' } }
`})}),`
`,c.jsx(n.h4,{id:`initstyles`,children:c.jsx(n.code,{children:`initStyles`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initStyles(): ConstrStyles`})}),`
`,c.jsx(n.p,{children:`Ghi đè phương thức để thêm kiểu cục bộ trước khi áp dụng tùy chọn và thuộc tính bên ngoài.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrStyles`}),` — Mặc định là đối tượng rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override initStyles(): { color: string } { return { color: 'inherit' } }
`})}),`
`,c.jsx(n.h4,{id:`initrender`,children:c.jsx(n.code,{children:`initRender`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initRender(): VNode | VNode[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Triển khai cây VNode. Kết quả có thể là một nút, mảng hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode | VNode[] | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected initRender(): VNode { return h('div', { ref: this.element }) }
`})}),`
`,c.jsx(n.h4,{id:`initslot`,children:c.jsx(n.code,{children:`initSlot`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`initSlot<K extends keyof SLOTS>( name: K, children?: VNode[], props: ConstrItem = {} ): VNode | undefined`})}),`
`,c.jsxs(n.p,{children:[`Kết xuất slot có tên thành fragment có khóa và tùy chọn thêm fragment vào `,c.jsx(n.code,{children:`children`}),`. Slot thiếu trả `,c.jsx(n.code,{children:`undefined`}),` và không đổi mảng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K`}),` — Khóa slot có tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: VNode[]`}),` — Nội dung con hoặc mảng tích lũy VNode tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrItem = {}`}),` — Thuộc tính slot có phạm vi; mặc định đối tượng rỗng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const children: VNode[] = []
this.initSlot('default', children, { value: 0 })
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};