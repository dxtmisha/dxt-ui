import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Loading - Tải toàn cục`}),`
`,c.jsx(n.h1,{id:`lớp-loading`,children:`Lớp Loading`}),`
`,c.jsxs(n.p,{children:[`Lớp tĩnh để quản lý trạng thái tải toàn cục (sử dụng `,c.jsx(n.code,{children:`LoadingInstance`}),`). Sử dụng bộ đếm: tải đang hoạt động khi ít nhất một tiến trình đang hiển thị nó. Thông báo cho các listener qua sự kiện tùy chỉnh `,c.jsx(n.code,{children:`ui-loading`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ đếm lồng nhau`}),` — nhiều lần gọi `,c.jsx(n.code,{children:`show()`}),` song song được xử lý chính xác: tải chỉ ẩn sau số lần gọi `,c.jsx(n.code,{children:`hide()`}),` tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sự kiện toàn cục`}),` — khi trạng thái thay đổi, sự kiện `,c.jsx(n.code,{children:`ui-loading`}),` được phát trên đối tượng `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký listener`}),` — đăng ký theo dõi thay đổi từ bất kỳ component nào qua `,c.jsx(n.code,{children:`registrationEvent`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`quản-lý-trạng-thái`,children:`Quản lý trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — trả về `,c.jsx(n.code,{children:`true`}),` nếu tải đang hoạt động (bộ đếm > 0).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): number`}),` — trả về giá trị hiện tại của bộ đếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): LoadingInstance`}),` — trả về thực thể `,c.jsx(n.code,{children:`LoadingInstance`}),` được cô lập theo yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`show(): void`}),` — tăng bộ đếm lên 1, thông báo cho các listener.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hide(): void`}),` — giảm bộ đếm đi 1. Bỏ qua nếu bộ đếm đã bằng 0.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`đăng-ký-sự-kiện`,children:`Đăng ký sự kiện`}),`
`,c.jsx(n.h3,{id:`registrationevent`,children:c.jsx(n.code,{children:`registrationEvent`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký listener cho các thay đổi trạng thái tải. Hoạt động thông qua sự kiện `,c.jsx(n.code,{children:`ui-loading`}),` trên đối tượng `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — hàm xử lý nhận `,c.jsx(n.code,{children:`event.detail.loading: boolean`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — phần tử DOM tùy chọn: listener tự động dừng khi phần tử bị xóa khỏi DOM.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`unregistrationevent`,children:c.jsx(n.code,{children:`unregistrationEvent`})}),`
`,c.jsxs(n.p,{children:[`Hủy đăng ký listener đã được thêm trước đó qua `,c.jsx(n.code,{children:`registrationEvent`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — hàm xử lý đã sử dụng khi đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — phần tử DOM đã sử dụng khi đăng ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`loadinginstance`,children:`LoadingInstance`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LoadingInstance`}),` có thể được sử dụng để tạo một thực thể (instance) riêng biệt để theo dõi quá trình tải.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Loading } from '@dxtmisha/functional-basic'

Loading.registrationEvent((event) => {
  console.log('Đang tải:', event.detail.loading) // true hoặc false
})

Loading.show()  // bộ đếm = 1
Loading.show()  // bộ đếm = 2
Loading.hide()  // bộ đếm = 1
Loading.hide()  // bộ đếm = 0 → sự kiện: { loading: false }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};