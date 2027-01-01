import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignLogicAbstract`}),`
`,c.jsx(n.h1,{id:`lớp-designlogicabstract`,children:`Lớp DesignLogicAbstract`}),`
`,c.jsx(n.p,{children:`Bộ điều phối trừu tượng cho phụ thuộc logic thành phần. Lớp giữ phạm vi hiệu ứng Vue hiện tại, đầu vào dùng chung và tạo, lưu phụ thuộc theo khóa chuỗi khi cần.`}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười`}),` — hàm tạo tham số chỉ chạy khi tạo đối tượng lần đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quyền sở hữu phạm vi`}),` — hiệu ứng phụ thuộc thuộc phạm vi hoạt động đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng đời`}),` — nhận diện callback đồng bộ thông qua `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P>, slots?: SLOTS, emits?: ConstrEmit<EMITS>, constructors?: Partial<CONSTRUCTORS>, hasLifecycle: boolean = true )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<P>`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<E | undefined>`}),` — Ref phần tử gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Tiện ích DesignName dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: DesignComponents<COMP, P>`}),` — Bộ đăng ký thành phần kết nối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: SLOTS`}),` — Bộ đăng ký slot có tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<EMITS>`}),` — Hàm phát sự kiện thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`constructors?: Partial<CONSTRUCTORS>`}),` — Ghi đè hàm dựng phụ thuộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasLifecycle: boolean = true`}),` — Có đăng ký hook vòng đời thành phần; mặc định true.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Tham số kiểu: E là phần tử gốc, COMP là bộ đăng ký thành phần, EMITS là sự kiện, SLOTS là slot, P là thuộc tính và CONSTRUCTORS là bản đồ hàm dựng phụ thuộc. Tạo đối tượng trong `,c.jsx(n.code,{children:`setup()`}),` hoặc `,c.jsx(n.code,{children:`effectScope()`}),` đang hoạt động. Nếu thiếu phạm vi hoạt động đã lưu hoặc hàm tạo, tra cứu trả về `,c.jsx(n.code,{children:`undefined`}),` lúc chạy dù kiểu trả về khai báo là đối tượng phụ thuộc. `,c.jsx(n.code,{children:`constructors`}),` ưu tiên hơn `,c.jsx(n.code,{children:`constructorItems[name].item`}),`. Điều kiện được theo dõi khi gắn thành phần: giá trị đúng tạo phụ thuộc, giá trị sai không hủy phụ thuộc. Chỉ thành phần Vue đăng ký hook; `,c.jsx(n.code,{children:`hasLifecycle = false`}),` tắt đăng ký. SSR không gọi callback phía trình duyệt. Khi gắn, callback của phụ thuộc hiện có chạy trước, tiếp theo là khởi tạo điều kiện và callback của logic. Phụ thuộc tạo muộn được gắn ngay. Khi khởi tạo, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` truyền `,c.jsx(n.code,{children:`EffectScope`}),` đã lưu qua `,c.jsx(n.code,{children:`setScope()`}),` cho mọi phụ thuộc `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`. Khi hủy gắn kết, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` tự động gọi `,c.jsx(n.code,{children:`stopAll()`}),` (`,c.jsx(n.code,{children:`stopWatch()`}),`, `,c.jsx(n.code,{children:`stopAnimationFrame()`}),` và `,c.jsx(n.code,{children:`stopEventAll()`}),`) trên mọi phụ thuộc `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` trước khi gọi `,c.jsx(n.code,{children:`onUnmounted`}),` (ngay cả khi `,c.jsx(n.code,{children:`onUnmounted`}),` không được triển khai).`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignLogicAbstract, DesignName } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

class Dependency {}

class Logic extends DesignLogicAbstract<
  HTMLElement, {}, {}, {}, {}, { dependency: typeof Dependency }
> {
  protected readonly constructorItems = { dependency: { item: Dependency } }

  constructor() {
    super({}, ref<HTMLElement>(), new DesignName('d1.example'))
  }
}

const scope = /* #__PURE__ */ effectScope()
const logic = /* #__PURE__ */ scope.run(() => new Logic())
const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-phụ-thuộc`,children:`Truy cập phụ thuộc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean`}),` — Kiểm tra xem thực thể phụ thuộc đã được tạo và lưu trong bộ nhớ đệm hay chưa.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`})}),`
`,c.jsxs(n.p,{children:[`Trả phụ thuộc đã lưu hoặc tạo trong phạm vi hoạt động đã giữ. Tham số lấy từ hàm `,c.jsx(n.code,{children:`parameters()`}),` tùy chọn. Lỗi khởi tạo không được lưu nên có thể thử lại.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K`}),` — Khóa chuỗi của hàm dựng phụ thuộc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrInstance<CONSTRUCTORS, K>`}),` — Đối tượng phụ thuộc đã lưu hoặc vừa tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
`})}),`
`,c.jsxs(n.h3,{id:`gọi-có-điều-kiện-cancreate`,children:[`Gọi có điều kiện (`,c.jsx(n.code,{children:`canCreate`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstance<K, R = void, D = undefined>(name: K, callback: (instance) => R, defaultValue?: D | (() => D)): R | D`}),` — Gọi `,c.jsx(n.code,{children:`callback`}),` với thực thể phụ thuộc khi đã tồn tại, không có `,c.jsx(n.code,{children:`canCreate`}),` hoặc `,c.jsx(n.code,{children:`canCreate()`}),` trả về `,c.jsx(n.code,{children:`true`}),` (và thực thể khả dụng); ngược lại trả về `,c.jsx(n.code,{children:`defaultValue`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstanceArray<K, T = unknown>(name: K, callback: (instance) => T[]): T[]`}),` — Hàm trợ giúp trả về `,c.jsx(n.code,{children:`[]`}),` khi không thể truy cập phụ thuộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstanceBoolean<K>(name: K, callback: (instance) => boolean): boolean`}),` — Hàm trợ giúp trả về `,c.jsx(n.code,{children:`false`}),` khi không thể truy cập phụ thuộc.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`truy-cập-rút-gọn`,children:`Truy cập rút gọn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`}),` — Gọi `,c.jsx(n.code,{children:`getInstance()`}),` với cùng khóa và kết quả.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMounted: Ref<boolean>`}),` — Cờ phản ứng cho biết thành phần đã được gắn hay chưa.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};