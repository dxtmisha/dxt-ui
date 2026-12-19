import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/applyTemplate - Áp dụng mẫu vào văn bản`}),`
`,l.jsx(n.h1,{id:`applytemplate`,children:l.jsx(n.code,{children:`applyTemplate`})}),`
`,l.jsxs(n.p,{children:[`Tiện ích hiệu năng cao để áp dụng mẫu cho văn bản, thay thế các điểm đánh dấu vị trí (`,l.jsx(n.code,{children:`%d`}),`..`,l.jsx(n.code,{children:`%v`}),`), thẻ khối ghép cặp (`,l.jsx(n.code,{children:`[tag]nội dung[/tag]`}),`, `,l.jsx(n.code,{children:`{tag}nội dung{/tag}`}),`) và các điểm đánh dấu có tên (`,l.jsx(n.code,{children:`[key]`}),`, `,l.jsx(n.code,{children:`{key}`}),`) bằng các giá trị từ đối tượng hoặc mảng.`]}),`
`,l.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Cú pháp dấu ngoặc kép`}),` — Hỗ trợ linh hoạt cả dấu ngoặc vuông `,l.jsx(n.code,{children:`[key]`}),` và dấu ngoặc nhọn `,l.jsx(n.code,{children:`{key}`}),` trong cùng một chuỗi mẫu.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thẻ khối & thay thế nội dung`}),` — Hỗ trợ các thẻ ghép đôi (`,l.jsx(n.code,{children:`[tag]nội dung[/tag]`}),` hoặc `,l.jsx(n.code,{children:`{tag}nội dung{/tag}`}),`) với khả năng tự động chèn nội dung bên trong thông qua macro `,l.jsx(n.code,{children:`[content]`}),` hoặc `,l.jsx(n.code,{children:`{content}`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Điểm đánh dấu vị trí $O(1)$`}),` — Ánh xạ trực tiếp các phần tử mảng vào các macro vị trí từ `,l.jsx(n.code,{children:`%d`}),` đến `,l.jsx(n.code,{children:`%v`}),` (tối đa 19 đối số vị trí) thông qua phép tính độ lệch mã ký tự trong thời gian hằng số mà không cần duyệt mảng.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn trước Prototype Pollution`}),` — Sử dụng `,l.jsx(n.code,{children:`hasKey`}),` để kiểm tra nghiêm ngặt các thuộc tính riêng của đối tượng, bỏ qua các thuộc tính kế thừa từ prototype (`,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, `,l.jsx(n.code,{children:`constructor`}),`, `,l.jsx(n.code,{children:`__proto__`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`An toàn với ký tự thay thế đặc biệt`}),` — Xử lý ký tự đô la (`,l.jsx(n.code,{children:`$`}),`) trong giá trị và nội dung thẻ dưới dạng chuỗi ký tự thuần túy, ngăn ngừa lỗi chèn nhóm chụp regex ngoài ý muốn.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Bỏ qua sớm (Fast-Path Bailouts)`}),` — Bỏ qua việc thực thi biểu thức chính quy ngay lập tức nếu chuỗi mẫu không chứa ký tự `,l.jsx(n.code,{children:`%`}),`, dấu ngoặc `,l.jsx(n.code,{children:`[`}),`/`,l.jsx(n.code,{children:`{`}),` hoặc dấu gạch chéo thẻ `,l.jsx(n.code,{children:`/`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Chuyển đổi thành chuỗi`}),` — Dùng `,l.jsx(n.code,{children:`String()`}),` cho văn bản gốc và giá trị thay thế; giữ nguyên `,l.jsx(n.code,{children:`0`}),` và `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào các biến toàn cục của trình duyệt hoặc DOM API.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`text: unknown`}),` — Văn bản hoặc giá trị gốc chứa mẫu. Tự động chuyển đổi thành chuỗi.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`replacement?: unknown`}),` — (Tùy chọn) Đối tượng hoặc mảng chứa các giá trị thay thế. Giá trị khác được bỏ qua; không truyền đối số sẽ giữ văn bản gốc.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsxs(n.strong,{children:[`Định dạng thay thế (`,l.jsx(n.code,{children:`replacement`}),`):`]})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Mảng (`,l.jsx(n.code,{children:`readonly unknown[]`}),`)`]}),`: Được sử dụng cho các điểm đánh dấu vị trí từ `,l.jsx(n.code,{children:`%d`}),` (chỉ mục 0) đến `,l.jsx(n.code,{children:`%v`}),` (chỉ mục 18). Các phần tử bị thiếu sẽ được thay thế bằng chuỗi rỗng `,l.jsx(n.code,{children:`''`}),`. Các chữ cái ngoài phạm vi (ví dụ: `,l.jsx(n.code,{children:`%a`}),`, `,l.jsx(n.code,{children:`%w`}),`, `,l.jsx(n.code,{children:`%D`}),`) và dấu `,l.jsx(n.code,{children:`%`}),` đứng riêng lẻ được giữ nguyên.`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Đối tượng (`,l.jsx(n.code,{children:`Record<string, unknown>`}),`)`]}),`: Được sử dụng cho các thẻ có tên trong ngoặc `,l.jsx(n.code,{children:`[key]`}),` hoặc `,l.jsx(n.code,{children:`{key}`}),`, cũng như các thẻ khối ghép cặp `,l.jsx(n.code,{children:`[tag]nội dung[/tag]`}),` hoặc `,l.jsx(n.code,{children:`{tag}nội dung{/tag}`}),`.`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Thẻ khối`}),`: Nếu chuỗi thay thế chứa `,l.jsx(n.code,{children:`[content]`}),` hoặc `,l.jsx(n.code,{children:`{content}`}),`, macro sẽ được thay thế bằng nội dung bên trong thẻ. Nếu không có, thẻ và nội dung của nó sẽ được thay thế hoàn toàn bằng giá trị đã cho.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Khóa bị thiếu`}),`: Các khóa không có trong đối tượng sẽ được giữ nguyên trong mẫu.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Giá trị falsy hợp lệ`}),`: Số `,l.jsx(n.code,{children:`0`}),` và boolean `,l.jsx(n.code,{children:`false`}),` được giữ nguyên dưới dạng `,l.jsx(n.code,{children:`'0'`}),` và `,l.jsx(n.code,{children:`'false'`}),`, trong khi `,l.jsx(n.code,{children:`null`}),` và `,l.jsx(n.code,{children:`undefined`}),` trở thành chuỗi rỗng `,l.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`string`}),` — Chuỗi đã định dạng với các thay thế mẫu được áp dụng.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { applyTemplate } from '@dxtmisha/functional-basic'

// 1. Điểm đánh dấu vị trí bằng mảng (%d..%v)
applyTemplate('Xin chào, %d %e!', ['John', 'Doe'])
// => 'Xin chào, John Doe!'

applyTemplate('Tọa độ: %d, %e, %f', [10, 20, 30])
// => 'Tọa độ: 10, 20, 30'

// 2. Điểm đánh dấu có tên bằng đối tượng ([key] và {key})
applyTemplate('Giá: [price] {currency}', { price: 100, currency: 'USD' })
// => 'Giá: 100 USD'

applyTemplate('Người dùng: [name] <{email}>', { name: 'Alice', email: 'alice@example.com' })
// => 'Người dùng: Alice <alice@example.com>'

// 3. Thẻ khối ghép đôi với chèn nội dung qua [content] / {content}
const tags = {
link: '<a href="https://example.com">[content]</a>',
bold: '<b>{content}</b>'
}
applyTemplate('Nhấp [link]vào đây[/link] hoặc {bold}đọc thêm{/bold}.', tags)
// => 'Nhấp <a href="https://example.com">vào đây</a> hoặc <b>đọc thêm</b>.'

// 4. Thẻ khối không có [content] sẽ thay thế toàn bộ thẻ và nội dung
const badges = { badge: '<span class="badge" />' }
applyTemplate('Mục [badge]mới[/badge]', badges)
// => 'Mục <span class="badge" />'

// 5. Bảo toàn các giá trị falsy hợp lệ (0 và false)
applyTemplate('Số lượng: [count], Hoạt động: [active]', { count: 0, active: false })
// => 'Số lượng: 0, Hoạt động: false'

applyTemplate('Độ lệch: %d, Kích hoạt: %e', [0, false])
// => 'Độ lệch: 0, Kích hoạt: false'

// 6. Xử lý giá trị rỗng và khóa bị thiếu
applyTemplate('Thiếu: [none], Trống: [empty]', { empty: null })
// => 'Thiếu: [none], Trống: '

// 7. Vượt quá giới hạn mảng và các điểm đánh dấu không khớp
applyTemplate('Danh sách: %d, %e, %f, %g', ['thứ nhất', 'thứ hai'])
// => 'Danh sách: thứ nhất, thứ hai, , '

applyTemplate('Ký tự: %a %b %D 100%', ['val'])
// => 'Ký tự: %a %b %D 100%'

// 8. An toàn với ký hiệu đô la ($) trong giá trị và nội dung
applyTemplate('Tổng cộng: [price]', { price: '$500 USD' })
// => 'Tổng cộng: $500 USD'

applyTemplate('Chi phí: [highlight]$100 + $20[/highlight]', {
highlight: '<span class="price">[content]</span>'
})
// => 'Chi phí: <span class="price">$100 + $20</span>'

// 9. Hỗ trợ đa ngôn ngữ và Unicode
applyTemplate('Привет, [имя]! %d новых уведомлений 🚀', { имя: 'Алексей' })
// => 'Привет, Алексей! %d новых уведомлений 🚀'

applyTemplate('Xin chào %d, bạn có %e thông báo mới.', ['Nguyễn', 3])
// => 'Xin chào Nguyễn, bạn có 3 thông báo mới.'
`}),`
`,l.jsxs(n.p,{children:[`Hàm trả về chuỗi không mã hóa HTML. Dùng nội suy hoặc `,l.jsx(n.code,{children:`textContent`}),` để hiển thị văn bản; mẫu HTML cần mã đánh dấu đáng tin cậy và xử lý giá trị phù hợp tại nơi hiển thị. Các khối được thay trước, sau đó đến khóa đơn; đây là định dạng mẫu đơn giản, không phải parser đệ quy.`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};