import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/DesignLifecycleDelayAbstract`}),`
`,c.jsx(n.h1,{id:`lớp-designlifecycledelayabstract`,children:`Lớp DesignLifecycleDelayAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp cơ sở trừu tượng cho phụ thuộc vòng đời kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` với khả năng quản lý bộ đếm thời gian `,c.jsx(n.code,{children:`setTimeout`}),` theo tên. Lớp lưu trữ lười các handle bộ đếm đang hoạt động trong `,c.jsx(n.code,{children:`Map`}),` theo định danh (mặc định `,c.jsx(n.code,{children:`'default'`}),` cho bộ đếm đơn), tự động hủy bộ đếm trước đó cùng khóa, xóa handle trước khi gọi callback và dọn sạch toàn bộ bộ đếm đang chờ khi hủy gắn kết thông qua `,c.jsx(n.code,{children:`stopAll()`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`})]}),` — giữ nguyên toàn bộ callback vòng đời (`,c.jsx(n.code,{children:`onMounted`}),`, `,c.jsx(n.code,{children:`onUnmounted`}),`), `,c.jsx(n.code,{children:`setScope()`}),`, watcher, khung hình hoạt ảnh và trình trợ giúp sự kiện lười.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lưu trữ lười bằng `,c.jsx(n.code,{children:`Map`})]}),` — thuộc tính `,c.jsx(n.code,{children:`timeoutStops`}),` giữ nguyên `,c.jsx(n.code,{children:`undefined`}),` cho đến khi có bộ đếm được khởi chạy và đặt lại về `,c.jsx(n.code,{children:`undefined`}),` khi trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ bộ đếm đơn và nhiều bộ đếm theo tên`}),` — mặc định dùng khóa `,c.jsx(n.code,{children:`'default'`}),` khi không truyền tên, hoặc quản lý nhiều bộ đếm độc lập theo định danh chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn chồng chéo bộ đếm`}),` — gọi `,c.jsx(n.code,{children:`startTimeout()`}),` với khóa đang hoạt động sẽ tự động hủy bộ đếm trước đó của khóa đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động dọn dẹp khi hủy gắn kết`}),` — ghi đè `,c.jsx(n.code,{children:`stopAll()`}),` để hủy toàn bộ bộ đếm đang chờ cùng với watcher, khung hình hoạt ảnh và sự kiện.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Kế thừa lớp trừu tượng này; không khởi tạo trực tiếp.`}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Các lớp con khởi chạy callback trễ qua `,c.jsx(n.code,{children:`startTimeout(callback, delay, name)`}),` và kiểm tra trạng thái hoạt động qua `,c.jsx(n.code,{children:`hasTimeout(name)`}),`. Khi bỏ qua `,c.jsx(n.code,{children:`name`}),`, khóa `,c.jsx(n.code,{children:`'default'`}),` được sử dụng. Lời gọi `,c.jsx(n.code,{children:`startTimeout()`}),` sẽ hủy bộ đếm hiện có cùng `,c.jsx(n.code,{children:`name`}),` trước khi lên lịch `,c.jsx(n.code,{children:`setTimeout`}),` mới. Ngay trước khi thực thi `,c.jsx(n.code,{children:`callback`}),`, handle được xóa khỏi `,c.jsx(n.code,{children:`timeoutStops`}),` để các lời gọi `,c.jsx(n.code,{children:`startTimeout()`}),` lồng nhau bên trong callback hoạt động chính xác. `,c.jsx(n.code,{children:`stopTimeout(...names)`}),` hủy và xóa các bộ đếm được chỉ định (hoặc `,c.jsx(n.code,{children:`'default'`}),` nếu không truyền tham số), trong khi `,c.jsx(n.code,{children:`stopTimeoutAll()`}),` xóa toàn bộ bộ đếm đang hoạt động. Vì `,c.jsx(n.code,{children:`DesignLifecycleDelayAbstract`}),` ghi đè `,c.jsx(n.code,{children:`stopAll()`}),`, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` tự động hủy mọi bộ đếm đang chờ khi `,c.jsx(n.code,{children:`onUnmounted`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAll(): this`}),` — Dừng và xóa toàn bộ watcher, khung hình hoạt ảnh, thực thể sự kiện và bộ đếm trễ đang chờ (tự động được gọi bởi `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopTimeout(...names: string[]): this`}),` — Dừng và xóa bộ đếm đang hoạt động theo một hoặc nhiều định danh; dừng bộ đếm `,c.jsx(n.code,{children:`'default'`}),` khi không truyền định danh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopTimeoutAll(): this`}),` — Dừng và xóa toàn bộ bộ đếm đang hoạt động ngay lập tức.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`phương-thức-được-bảo-vệ-protected`,children:[`Phương thức được bảo vệ (`,c.jsx(n.code,{children:`protected`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasTimeout(name?: string): boolean`}),` — Kiểm tra xem bộ đếm với định danh đã cho (`,c.jsx(n.code,{children:`'default'`}),` theo mặc định) có đang hoạt động hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void`}),` — Xóa handle bộ đếm đang theo dõi khỏi bản đồ nếu khớp với handle hiện tại và đặt lại bản đồ về `,c.jsx(n.code,{children:`undefined`}),` khi trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startTimeout(callback: () => void, delay?: number, name?: string): this`}),` — Lên lịch callback `,c.jsx(n.code,{children:`setTimeout`}),` dưới khóa `,c.jsx(n.code,{children:`name`}),` (`,c.jsx(n.code,{children:`'default'`}),` theo mặc định) với độ trễ `,c.jsx(n.code,{children:`delay`}),` (`,c.jsx(n.code,{children:`0`}),` theo mặc định), hủy bộ đếm trước đó cùng khóa và xóa handle trước khi gọi `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};