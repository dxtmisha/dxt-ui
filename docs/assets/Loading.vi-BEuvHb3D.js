import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Loading - Tải toàn cục`}),`
`,c.jsx(t.h1,{id:`lớp-loading`,children:`Lớp Loading`}),`
`,c.jsxs(t.p,{children:[`Lớp tĩnh để quản lý trạng thái tải toàn cục (sử dụng `,c.jsx(t.code,{children:`LoadingInstance`}),`). Sử dụng bộ đếm: tải đang hoạt động khi ít nhất một tiến trình đang hiển thị nó. Thông báo cho các listener qua sự kiện tùy chỉnh `,c.jsx(t.code,{children:`ui-loading`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ đếm lồng nhau`}),` — nhiều lần gọi `,c.jsx(t.code,{children:`show()`}),` song song được xử lý chính xác: tải chỉ ẩn sau số lần gọi `,c.jsx(t.code,{children:`hide()`}),` tương ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sự kiện toàn cục`}),` — khi trạng thái thay đổi, sự kiện `,c.jsx(t.code,{children:`ui-loading`}),` được phát trên đối tượng `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký listener`}),` — đăng ký theo dõi thay đổi từ bất kỳ component nào qua `,c.jsx(t.code,{children:`registrationEvent`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`quản-lý-trạng-thái`,children:`Quản lý trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — trả về `,c.jsx(t.code,{children:`true`}),` nếu tải đang hoạt động (bộ đếm > 0).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): number`}),` — trả về giá trị hiện tại của bộ đếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): LoadingInstance`}),` — trả về thực thể `,c.jsx(t.code,{children:`LoadingInstance`}),` được cô lập theo yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`show(): void`}),` — tăng bộ đếm lên 1, thông báo cho các listener.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hide(): void`}),` — giảm bộ đếm đi 1. Bỏ qua nếu bộ đếm đã bằng 0.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`đăng-ký-sự-kiện`,children:`Đăng ký sự kiện`}),`
`,c.jsx(t.h3,{id:`registrationevent`,children:c.jsx(t.code,{children:`registrationEvent`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký listener cho các thay đổi trạng thái tải. Hoạt động thông qua sự kiện `,c.jsx(t.code,{children:`ui-loading`}),` trên đối tượng `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — hàm xử lý nhận `,c.jsx(t.code,{children:`event.detail.loading: boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — phần tử DOM tùy chọn: listener tự động dừng khi phần tử bị xóa khỏi DOM.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`unregistrationevent`,children:c.jsx(t.code,{children:`unregistrationEvent`})}),`
`,c.jsxs(t.p,{children:[`Hủy đăng ký listener đã được thêm trước đó qua `,c.jsx(t.code,{children:`registrationEvent`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — hàm xử lý đã sử dụng khi đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — phần tử DOM đã sử dụng khi đăng ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`loadinginstance`,children:`LoadingInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LoadingInstance`}),` có thể được sử dụng để tạo một thực thể (instance) riêng biệt để theo dõi quá trình tải.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Loading } from '@dxtmisha/functional-basic'

Loading.registrationEvent((event) => {
  console.log('Đang tải:', event.detail.loading) // true hoặc false
})

Loading.show()  // bộ đếm = 1
Loading.show()  // bộ đếm = 2
Loading.hide()  // bộ đếm = 1
Loading.hide()  // bộ đếm = 0 → sự kiện: { loading: false }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};