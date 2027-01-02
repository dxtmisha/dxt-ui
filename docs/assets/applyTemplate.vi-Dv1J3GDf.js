import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/applyTemplate - Áp dụng mẫu vào văn bản`}),`
`,l.jsx(t.h1,{id:`applytemplate`,children:l.jsx(t.code,{children:`applyTemplate`})}),`
`,l.jsxs(t.p,{children:[`Tiện ích hiệu năng cao để áp dụng mẫu cho văn bản, thay thế các điểm đánh dấu vị trí (`,l.jsx(t.code,{children:`%d`}),`..`,l.jsx(t.code,{children:`%v`}),`), thẻ khối ghép cặp (`,l.jsx(t.code,{children:`[tag]nội dung[/tag]`}),`, `,l.jsx(t.code,{children:`{tag}nội dung{/tag}`}),`) và các điểm đánh dấu có tên (`,l.jsx(t.code,{children:`[key]`}),`, `,l.jsx(t.code,{children:`{key}`}),`) bằng các giá trị từ đối tượng hoặc mảng.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Cú pháp dấu ngoặc kép`}),` — Hỗ trợ linh hoạt cả dấu ngoặc vuông `,l.jsx(t.code,{children:`[key]`}),` và dấu ngoặc nhọn `,l.jsx(t.code,{children:`{key}`}),` trong cùng một chuỗi mẫu.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thẻ khối & thay thế nội dung`}),` — Hỗ trợ các thẻ ghép đôi (`,l.jsx(t.code,{children:`[tag]nội dung[/tag]`}),` hoặc `,l.jsx(t.code,{children:`{tag}nội dung{/tag}`}),`) với khả năng tự động chèn nội dung bên trong thông qua macro `,l.jsx(t.code,{children:`[content]`}),` hoặc `,l.jsx(t.code,{children:`{content}`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Điểm đánh dấu vị trí $O(1)$`}),` — Ánh xạ trực tiếp các phần tử mảng vào các macro vị trí từ `,l.jsx(t.code,{children:`%d`}),` đến `,l.jsx(t.code,{children:`%v`}),` (tối đa 19 đối số vị trí) thông qua phép tính độ lệch mã ký tự trong thời gian hằng số mà không cần duyệt mảng.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn trước Prototype Pollution`}),` — Sử dụng `,l.jsx(t.code,{children:`hasKey`}),` để kiểm tra nghiêm ngặt các thuộc tính riêng của đối tượng, bỏ qua các thuộc tính kế thừa từ prototype (`,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),`, `,l.jsx(t.code,{children:`constructor`}),`, `,l.jsx(t.code,{children:`__proto__`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn với ký tự thay thế đặc biệt`}),` — Xử lý ký tự đô la (`,l.jsx(t.code,{children:`$`}),`) trong giá trị và nội dung thẻ dưới dạng chuỗi ký tự thuần túy, ngăn ngừa lỗi chèn nhóm chụp regex ngoài ý muốn.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Bỏ qua sớm (Fast-Path Bailouts)`}),` — Bỏ qua việc thực thi biểu thức chính quy ngay lập tức nếu chuỗi mẫu không chứa ký tự `,l.jsx(t.code,{children:`%`}),`, dấu ngoặc `,l.jsx(t.code,{children:`[`}),`/`,l.jsx(t.code,{children:`{`}),` hoặc dấu gạch chéo thẻ `,l.jsx(t.code,{children:`/`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Chuyển đổi thành chuỗi`}),` — Dùng `,l.jsx(t.code,{children:`String()`}),` cho văn bản gốc và giá trị thay thế; giữ nguyên `,l.jsx(t.code,{children:`0`}),` và `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Đẳng hình & Sẵn sàng cho SSR`}),` — Hàm thuần túy không có tác dụng phụ, không phụ thuộc vào các biến toàn cục của trình duyệt hoặc DOM API.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`text: unknown`}),` — Văn bản hoặc giá trị gốc chứa mẫu. Tự động chuyển đổi thành chuỗi.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`replacement?: unknown`}),` — (Tùy chọn) Đối tượng hoặc mảng chứa các giá trị thay thế. Giá trị khác được bỏ qua; không truyền đối số sẽ giữ văn bản gốc.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsxs(t.strong,{children:[`Định dạng thay thế (`,l.jsx(t.code,{children:`replacement`}),`):`]})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Mảng (`,l.jsx(t.code,{children:`readonly unknown[]`}),`)`]}),`: Được sử dụng cho các điểm đánh dấu vị trí từ `,l.jsx(t.code,{children:`%d`}),` (chỉ mục 0) đến `,l.jsx(t.code,{children:`%v`}),` (chỉ mục 18). Các phần tử bị thiếu sẽ được thay thế bằng chuỗi rỗng `,l.jsx(t.code,{children:`''`}),`. Các chữ cái ngoài phạm vi (ví dụ: `,l.jsx(t.code,{children:`%a`}),`, `,l.jsx(t.code,{children:`%w`}),`, `,l.jsx(t.code,{children:`%D`}),`) và dấu `,l.jsx(t.code,{children:`%`}),` đứng riêng lẻ được giữ nguyên.`]}),`
`,l.jsxs(t.li,{children:[l.jsxs(t.strong,{children:[`Đối tượng (`,l.jsx(t.code,{children:`Record<string, unknown>`}),`)`]}),`: Được sử dụng cho các thẻ có tên trong ngoặc `,l.jsx(t.code,{children:`[key]`}),` hoặc `,l.jsx(t.code,{children:`{key}`}),`, cũng như các thẻ khối ghép cặp `,l.jsx(t.code,{children:`[tag]nội dung[/tag]`}),` hoặc `,l.jsx(t.code,{children:`{tag}nội dung{/tag}`}),`.`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thẻ khối`}),`: Nếu chuỗi thay thế chứa `,l.jsx(t.code,{children:`[content]`}),` hoặc `,l.jsx(t.code,{children:`{content}`}),`, macro sẽ được thay thế bằng nội dung bên trong thẻ. Nếu không có, thẻ và nội dung của nó sẽ được thay thế hoàn toàn bằng giá trị đã cho.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Khóa bị thiếu`}),`: Các khóa không có trong đối tượng sẽ được giữ nguyên trong mẫu.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Giá trị falsy hợp lệ`}),`: Số `,l.jsx(t.code,{children:`0`}),` và boolean `,l.jsx(t.code,{children:`false`}),` được giữ nguyên dưới dạng `,l.jsx(t.code,{children:`'0'`}),` và `,l.jsx(t.code,{children:`'false'`}),`, trong khi `,l.jsx(t.code,{children:`null`}),` và `,l.jsx(t.code,{children:`undefined`}),` trở thành chuỗi rỗng `,l.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string`}),` — Chuỗi đã định dạng với các thay thế mẫu được áp dụng.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`,l.jsxs(t.p,{children:[`Hàm trả về chuỗi không mã hóa HTML. Dùng nội suy hoặc `,l.jsx(t.code,{children:`textContent`}),` để hiển thị văn bản; mẫu HTML cần mã đánh dấu đáng tin cậy và xử lý giá trị phù hợp tại nơi hiển thị. Các khối được thay trước, sau đó đến khóa đơn; đây là định dạng mẫu đơn giản, không phải parser đệ quy.`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};