import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/7. Quản lý sự kiện`}),`
`,c.jsx(n.h1,{id:`quản-lý-sự-kiện`,children:`Quản lý sự kiện`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`EventItem`}),` là một wrapper nâng cao để quản lý trình nghe sự kiện trên các phần tử DOM hoặc đối tượng `,c.jsx(n.code,{children:`window`}),`. Nó đơn giản hóa toàn bộ vòng đời sự kiện, cung cấp khả năng tự động giám sát sự tồn tại của phần tử trong DOM và bao gồm các tối ưu hóa tích hợp cho các sự kiện tần suất cao.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Khởi tạo
const event = new EventItem('.my-button', 'click', () => {
  console.log('Đã click vào nút!')
})

// 2. Quản lý vòng đời
event.start()  // Bắt đầu nghe
event.stop()   // Dừng nghe
event.toggle(true) // Chuyển đổi trạng thái
`})}),`
`,c.jsx(n.h2,{id:`giám-sát-phần-tử`,children:`Giám sát phần tử`}),`
`,c.jsxs(n.p,{children:[`Một trong những tính năng chính của `,c.jsx(n.code,{children:`EventItem`}),` là tự động hủy kích hoạt sự kiện nếu phần tử mục tiêu (hoặc phần tử điều khiển) bị xóa khỏi DOM. Điều này ngăn ngừa rò rỉ bộ nhớ và lỗi trong các giao diện động.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Sự kiện sẽ tự động dừng nếu phần tử .my-button biến mất khỏi DOM
const event = new EventItem('.my-button', 'scroll', handler)
event.start()
`})}),`
`,c.jsx(n.h2,{id:`tối-ưu-hóa-hiệu-suất`,children:`Tối ưu hóa hiệu suất`}),`
`,c.jsx(n.p,{children:`Lớp này bao gồm các cơ chế tối ưu hóa tích hợp cho các sự kiện nặng như thay đổi kích thước cửa sổ hoặc đồng bộ hóa cuộn.`}),`
`,c.jsxs(n.h3,{id:`kiểu-resize`,children:[`Kiểu `,c.jsx(n.code,{children:`resize`})]}),`
`,c.jsxs(n.p,{children:[`Sử dụng `,c.jsx(n.code,{children:`ResizeObserver`}),` thay vì sự kiện `,c.jsx(n.code,{children:`resize`}),` tiêu chuẩn, cho phép bạn theo dõi sự thay đổi kích thước của một phần tử cụ thể, không chỉ toàn bộ cửa sổ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const resizeEvent = new EventItem('.container', 'resize', (entry) => {
  console.log('Chiều rộng mới:', entry.contentRect.width)
})
`})}),`
`,c.jsxs(n.h3,{id:`kiểu-scroll-sync`,children:[`Kiểu `,c.jsx(n.code,{children:`scroll-sync`})]}),`
`,c.jsxs(n.p,{children:[`Tối ưu hóa việc xử lý cuộn qua `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, ngăn chặn các cuộc gọi handler dư thừa và giảm tải CPU.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const scrollEvent = new EventItem(window, 'scroll-sync', () => {
  // Thực thi mượt mà nhất có thể
})
`})}),`
`,c.jsx(n.h2,{id:`kích-hoạt-sự-kiện-thủ-công`,children:`Kích hoạt sự kiện thủ công`}),`
`,c.jsxs(n.p,{children:[`Bạn có thể kích hoạt sự kiện trên phần tử mục tiêu một cách thủ công bằng phương thức `,c.jsx(n.code,{children:`dispatch`}),`. Điều này hữu ích để mô phỏng các hành động của người dùng bằng mã.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Mô phỏng một cú click
event.dispatch()

// Truyền thêm dữ liệu (detail)
const customEvent = new EventItem(window, 'my-event', (e, detail) => {
  console.log('Dữ liệu:', detail)
})
customEvent.dispatch({ id: 123 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};