import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignLogicAbstract`}),`
`,c.jsx(t.h1,{id:`lớp-designlogicabstract`,children:`Lớp DesignLogicAbstract`}),`
`,c.jsx(t.p,{children:`Bộ điều phối trừu tượng cho phụ thuộc logic thành phần. Lớp giữ phạm vi hiệu ứng Vue hiện tại, đầu vào dùng chung và tạo, lưu phụ thuộc theo khóa chuỗi khi cần.`}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười`}),` — hàm tạo tham số chỉ chạy khi tạo đối tượng lần đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quyền sở hữu phạm vi`}),` — hiệu ứng phụ thuộc thuộc phạm vi hoạt động đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng đời`}),` — nhận diện callback đồng bộ thông qua `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P>, slots?: SLOTS, emits?: ConstrEmit<EMITS>, constructors?: Partial<CONSTRUCTORS>, hasLifecycle: boolean = true )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<P>`}),` — Thuộc tính đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<E | undefined>`}),` — Ref phần tử gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Tiện ích DesignName dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: DesignComponents<COMP, P>`}),` — Bộ đăng ký thành phần kết nối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: SLOTS`}),` — Bộ đăng ký slot có tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<EMITS>`}),` — Hàm phát sự kiện thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`constructors?: Partial<CONSTRUCTORS>`}),` — Ghi đè hàm dựng phụ thuộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasLifecycle: boolean = true`}),` — Có đăng ký hook vòng đời thành phần; mặc định true.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Tham số kiểu: E là phần tử gốc, COMP là bộ đăng ký thành phần, EMITS là sự kiện, SLOTS là slot, P là thuộc tính và CONSTRUCTORS là bản đồ hàm dựng phụ thuộc. Tạo đối tượng trong `,c.jsx(t.code,{children:`setup()`}),` hoặc `,c.jsx(t.code,{children:`effectScope()`}),` đang hoạt động. Nếu thiếu phạm vi hoạt động đã lưu hoặc hàm tạo, tra cứu trả về `,c.jsx(t.code,{children:`undefined`}),` lúc chạy dù kiểu trả về khai báo là đối tượng phụ thuộc. `,c.jsx(t.code,{children:`constructors`}),` ưu tiên hơn `,c.jsx(t.code,{children:`constructorItems[name].item`}),`. Điều kiện được theo dõi khi gắn thành phần: giá trị đúng tạo phụ thuộc, giá trị sai không hủy phụ thuộc. Chỉ thành phần Vue đăng ký hook; `,c.jsx(t.code,{children:`hasLifecycle = false`}),` tắt đăng ký. SSR không gọi callback phía trình duyệt. Khi gắn, callback của phụ thuộc hiện có chạy trước, tiếp theo là khởi tạo điều kiện và callback của logic. Phụ thuộc tạo muộn được gắn ngay. Khi khởi tạo, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` truyền `,c.jsx(t.code,{children:`EffectScope`}),` đã lưu qua `,c.jsx(t.code,{children:`setScope()`}),` cho mọi phụ thuộc `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`. Khi hủy gắn kết, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` tự động gọi `,c.jsx(t.code,{children:`stopAll()`}),` (`,c.jsx(t.code,{children:`stopWatch()`}),`, `,c.jsx(t.code,{children:`stopAnimationFrame()`}),` và `,c.jsx(t.code,{children:`stopEventAll()`}),`) trên mọi phụ thuộc `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` trước khi gọi `,c.jsx(t.code,{children:`onUnmounted`}),` (ngay cả khi `,c.jsx(t.code,{children:`onUnmounted`}),` không được triển khai).`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignLogicAbstract, DesignName } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-phụ-thuộc`,children:`Truy cập phụ thuộc`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean`}),` — Kiểm tra xem thực thể phụ thuộc đã được tạo và lưu trong bộ nhớ đệm hay chưa.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`})}),`
`,c.jsxs(t.p,{children:[`Trả phụ thuộc đã lưu hoặc tạo trong phạm vi hoạt động đã giữ. Tham số lấy từ hàm `,c.jsx(t.code,{children:`parameters()`}),` tùy chọn. Lỗi khởi tạo không được lưu nên có thể thử lại.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K`}),` — Khóa chuỗi của hàm dựng phụ thuộc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrInstance<CONSTRUCTORS, K>`}),` — Đối tượng phụ thuộc đã lưu hoặc vừa tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
`})}),`
`,c.jsxs(t.h3,{id:`gọi-có-điều-kiện-cancreate`,children:[`Gọi có điều kiện (`,c.jsx(t.code,{children:`canCreate`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstance<K, R = void, D = undefined>(name: K, callback: (instance) => R, defaultValue?: D | (() => D)): R | D`}),` — Gọi `,c.jsx(t.code,{children:`callback`}),` với thực thể phụ thuộc khi đã tồn tại, không có `,c.jsx(t.code,{children:`canCreate`}),` hoặc `,c.jsx(t.code,{children:`canCreate()`}),` trả về `,c.jsx(t.code,{children:`true`}),` (và thực thể khả dụng); ngược lại trả về `,c.jsx(t.code,{children:`defaultValue`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstanceArray<K, T = unknown>(name: K, callback: (instance) => T[]): T[]`}),` — Hàm trợ giúp trả về `,c.jsx(t.code,{children:`[]`}),` khi không thể truy cập phụ thuộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstanceBoolean<K>(name: K, callback: (instance) => boolean): boolean`}),` — Hàm trợ giúp trả về `,c.jsx(t.code,{children:`false`}),` khi không thể truy cập phụ thuộc.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`truy-cập-rút-gọn`,children:`Truy cập rút gọn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`}),` — Gọi `,c.jsx(t.code,{children:`getInstance()`}),` với cùng khóa và kết quả.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trạng-thái`,children:`Trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMounted: Ref<boolean>`}),` — Cờ phản ứng cho biết thành phần đã được gắn hay chưa.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};