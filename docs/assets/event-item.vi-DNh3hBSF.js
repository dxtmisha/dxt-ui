import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/7. Quản lý sự kiện`}),`
`,c.jsx(t.h1,{id:`quản-lý-sự-kiện`,children:`Quản lý sự kiện`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`EventItem`}),` là một wrapper nâng cao để quản lý trình nghe sự kiện trên các phần tử DOM hoặc đối tượng `,c.jsx(t.code,{children:`window`}),`. Nó đơn giản hóa toàn bộ vòng đời sự kiện, cung cấp khả năng tự động giám sát sự tồn tại của phần tử trong DOM và bao gồm các tối ưu hóa tích hợp cho các sự kiện tần suất cao.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Khởi tạo
const event = new EventItem('.my-button', 'click', () => {
  console.log('Đã click vào nút!')
})

// 2. Quản lý vòng đời
event.start()  // Bắt đầu nghe
event.stop()   // Dừng nghe
event.toggle(true) // Chuyển đổi trạng thái
`})}),`
`,c.jsx(t.h2,{id:`giám-sát-phần-tử`,children:`Giám sát phần tử`}),`
`,c.jsxs(t.p,{children:[`Một trong những tính năng chính của `,c.jsx(t.code,{children:`EventItem`}),` là tự động hủy kích hoạt sự kiện nếu phần tử mục tiêu (hoặc phần tử điều khiển) bị xóa khỏi DOM. Điều này ngăn ngừa rò rỉ bộ nhớ và lỗi trong các giao diện động.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Sự kiện sẽ tự động dừng nếu phần tử .my-button biến mất khỏi DOM
const event = new EventItem('.my-button', 'scroll', handler)
event.start()
`})}),`
`,c.jsx(t.h2,{id:`tối-ưu-hóa-hiệu-suất`,children:`Tối ưu hóa hiệu suất`}),`
`,c.jsx(t.p,{children:`Lớp này bao gồm các cơ chế tối ưu hóa tích hợp cho các sự kiện nặng như thay đổi kích thước cửa sổ hoặc đồng bộ hóa cuộn.`}),`
`,c.jsxs(t.h3,{id:`kiểu-resize`,children:[`Kiểu `,c.jsx(t.code,{children:`resize`})]}),`
`,c.jsxs(t.p,{children:[`Sử dụng `,c.jsx(t.code,{children:`ResizeObserver`}),` thay vì sự kiện `,c.jsx(t.code,{children:`resize`}),` tiêu chuẩn, cho phép bạn theo dõi sự thay đổi kích thước của một phần tử cụ thể, không chỉ toàn bộ cửa sổ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const resizeEvent = new EventItem('.container', 'resize', (entry) => {
  console.log('Chiều rộng mới:', entry.contentRect.width)
})
`})}),`
`,c.jsxs(t.h3,{id:`kiểu-scroll-sync`,children:[`Kiểu `,c.jsx(t.code,{children:`scroll-sync`})]}),`
`,c.jsxs(t.p,{children:[`Tối ưu hóa việc xử lý cuộn qua `,c.jsx(t.code,{children:`requestAnimationFrame`}),`, ngăn chặn các cuộc gọi handler dư thừa và giảm tải CPU.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const scrollEvent = new EventItem(window, 'scroll-sync', () => {
  // Thực thi mượt mà nhất có thể
})
`})}),`
`,c.jsx(t.h2,{id:`kích-hoạt-sự-kiện-thủ-công`,children:`Kích hoạt sự kiện thủ công`}),`
`,c.jsxs(t.p,{children:[`Bạn có thể kích hoạt sự kiện trên phần tử mục tiêu một cách thủ công bằng phương thức `,c.jsx(t.code,{children:`dispatch`}),`. Điều này hữu ích để mô phỏng các hành động của người dùng bằng mã.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Mô phỏng một cú click
event.dispatch()

// Truyền thêm dữ liệu (detail)
const customEvent = new EventItem(window, 'my-event', (e, detail) => {
  console.log('Dữ liệu:', detail)
})
customEvent.dispatch({ id: 123 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};