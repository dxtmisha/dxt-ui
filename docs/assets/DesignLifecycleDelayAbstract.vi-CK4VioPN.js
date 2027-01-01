import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignLifecycleDelayAbstract`}),`
`,c.jsx(t.h1,{id:`lớp-designlifecycledelayabstract`,children:`Lớp DesignLifecycleDelayAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp cơ sở trừu tượng cho phụ thuộc vòng đời kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` với khả năng quản lý bộ đếm thời gian `,c.jsx(t.code,{children:`setTimeout`}),` theo tên. Lớp lưu trữ lười các handle bộ đếm đang hoạt động trong `,c.jsx(t.code,{children:`Map`}),` theo định danh (mặc định `,c.jsx(t.code,{children:`'default'`}),` cho bộ đếm đơn), tự động hủy bộ đếm trước đó cùng khóa, xóa handle trước khi gọi callback và dọn sạch toàn bộ bộ đếm đang chờ khi hủy gắn kết thông qua `,c.jsx(t.code,{children:`stopAll()`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`})]}),` — giữ nguyên toàn bộ callback vòng đời (`,c.jsx(t.code,{children:`onMounted`}),`, `,c.jsx(t.code,{children:`onUnmounted`}),`), `,c.jsx(t.code,{children:`setScope()`}),`, watcher, khung hình hoạt ảnh và trình trợ giúp sự kiện lười.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lưu trữ lười bằng `,c.jsx(t.code,{children:`Map`})]}),` — thuộc tính `,c.jsx(t.code,{children:`timeoutStops`}),` giữ nguyên `,c.jsx(t.code,{children:`undefined`}),` cho đến khi có bộ đếm được khởi chạy và đặt lại về `,c.jsx(t.code,{children:`undefined`}),` khi trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ bộ đếm đơn và nhiều bộ đếm theo tên`}),` — mặc định dùng khóa `,c.jsx(t.code,{children:`'default'`}),` khi không truyền tên, hoặc quản lý nhiều bộ đếm độc lập theo định danh chuỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngăn chồng chéo bộ đếm`}),` — gọi `,c.jsx(t.code,{children:`startTimeout()`}),` với khóa đang hoạt động sẽ tự động hủy bộ đếm trước đó của khóa đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động dọn dẹp khi hủy gắn kết`}),` — ghi đè `,c.jsx(t.code,{children:`stopAll()`}),` để hủy toàn bộ bộ đếm đang chờ cùng với watcher, khung hình hoạt ảnh và sự kiện.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Kế thừa lớp trừu tượng này; không khởi tạo trực tiếp.`}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Các lớp con khởi chạy callback trễ qua `,c.jsx(t.code,{children:`startTimeout(callback, delay, name)`}),` và kiểm tra trạng thái hoạt động qua `,c.jsx(t.code,{children:`hasTimeout(name)`}),`. Khi bỏ qua `,c.jsx(t.code,{children:`name`}),`, khóa `,c.jsx(t.code,{children:`'default'`}),` được sử dụng. Lời gọi `,c.jsx(t.code,{children:`startTimeout()`}),` sẽ hủy bộ đếm hiện có cùng `,c.jsx(t.code,{children:`name`}),` trước khi lên lịch `,c.jsx(t.code,{children:`setTimeout`}),` mới. Ngay trước khi thực thi `,c.jsx(t.code,{children:`callback`}),`, handle được xóa khỏi `,c.jsx(t.code,{children:`timeoutStops`}),` để các lời gọi `,c.jsx(t.code,{children:`startTimeout()`}),` lồng nhau bên trong callback hoạt động chính xác. `,c.jsx(t.code,{children:`stopTimeout(...names)`}),` hủy và xóa các bộ đếm được chỉ định (hoặc `,c.jsx(t.code,{children:`'default'`}),` nếu không truyền tham số), trong khi `,c.jsx(t.code,{children:`stopTimeoutAll()`}),` xóa toàn bộ bộ đếm đang hoạt động. Vì `,c.jsx(t.code,{children:`DesignLifecycleDelayAbstract`}),` ghi đè `,c.jsx(t.code,{children:`stopAll()`}),`, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` tự động hủy mọi bộ đếm đang chờ khi `,c.jsx(t.code,{children:`onUnmounted`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

class DelayDependency extends DesignLifecycleDelayAbstract {
  startShow(callback: () => void): void {
    this.startTimeout(callback, 240, 'show')
  }

  startDefault(callback: () => void): void {
    this.startTimeout(callback, 500)
  }

  isDefaultActive(): boolean {
    return this.hasTimeout()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAll(): this`}),` — Dừng và xóa toàn bộ watcher, khung hình hoạt ảnh, thực thể sự kiện và bộ đếm trễ đang chờ (tự động được gọi bởi `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopTimeout(...names: string[]): this`}),` — Dừng và xóa bộ đếm đang hoạt động theo một hoặc nhiều định danh; dừng bộ đếm `,c.jsx(t.code,{children:`'default'`}),` khi không truyền định danh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopTimeoutAll(): this`}),` — Dừng và xóa toàn bộ bộ đếm đang hoạt động ngay lập tức.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`phương-thức-được-bảo-vệ-protected`,children:[`Phương thức được bảo vệ (`,c.jsx(t.code,{children:`protected`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasTimeout(name?: string): boolean`}),` — Kiểm tra xem bộ đếm với định danh đã cho (`,c.jsx(t.code,{children:`'default'`}),` theo mặc định) có đang hoạt động hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void`}),` — Xóa handle bộ đếm đang theo dõi khỏi bản đồ nếu khớp với handle hiện tại và đặt lại bản đồ về `,c.jsx(t.code,{children:`undefined`}),` khi trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startTimeout(callback: () => void, delay?: number, name?: string): this`}),` — Lên lịch callback `,c.jsx(t.code,{children:`setTimeout`}),` dưới khóa `,c.jsx(t.code,{children:`name`}),` (`,c.jsx(t.code,{children:`'default'`}),` theo mặc định) với độ trễ `,c.jsx(t.code,{children:`delay`}),` (`,c.jsx(t.code,{children:`0`}),` theo mặc định), hủy bộ đếm trước đó cùng khóa và xóa handle trước khi gọi `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};