import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/removeTag - Xóa thẻ HTML và XML khỏi chuỗi`}),`
`,l.jsx(t.h1,{id:`removetag`,children:l.jsx(t.code,{children:`removeTag`})}),`
`,l.jsx(t.p,{children:`Tiện ích hiệu năng cao để xóa tất cả các thẻ HTML/XML hoặc các thẻ cụ thể được chỉ định khỏi chuỗi mà vẫn giữ nguyên nội dung văn bản bên trong.`}),`
`,l.jsxs(t.p,{children:[`Kết quả là văn bản thuần túy. Việc xóa thẻ có thể nối các phần liền nhau thành chuỗi giống HTML. Dùng `,l.jsx(t.code,{children:`textContent`}),` hoặc nội suy để hiển thị văn bản; khi tạo HTML, mã hóa bằng `,l.jsx(t.code,{children:`encodeAttribute`}),` hoặc bật `,l.jsx(t.code,{children:`shouldEscape`}),` trong highlighter.`]}),`
`,l.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ đầy đủ HTML/XML và cấu trúc đặc biệt`}),` — Xóa các phần tử tiêu chuẩn, thẻ tự đóng (`,l.jsx(t.code,{children:`<br/>`}),`, `,l.jsx(t.code,{children:`<img />`}),`), các khối nhiều dòng, chú thích HTML (`,l.jsx(t.code,{children:`<!-- ... -->`}),`, `,l.jsx(t.code,{children:`<!-- ... --!>`}),`), `,l.jsx(t.code,{children:`<!DOCTYPE ...>`}),` (bao gồm các định danh đặt trong dấu ngoặc kép có chứa `,l.jsx(t.code,{children:`>`}),`), `,l.jsx(t.code,{children:`<![CDATA[...]]>`}),` và `,l.jsx(t.code,{children:`<?xml ...?>`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Lọc thẻ mục tiêu cụ thể`}),` — Khả năng chỉ xóa các thẻ được chỉ định (ví dụ: `,l.jsx(t.code,{children:`'b'`}),` hoặc `,l.jsx(t.code,{children:`['b', 'i']`}),`) trong khi vẫn giữ nguyên các thẻ khác.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Hỗ trợ HTML rút gọn & thuộc tính linh hoạt`}),` — Xử lý chính xác các thuộc tính được trích dẫn liền kề nhau mà không có khoảng trắng (`,l.jsx(t.code,{children:`<img src="x"onerror="alert(1)">`}),`, `,l.jsx(t.code,{children:`<div class="a"id="b">`}),`) và các thuộc tính chứa `,l.jsx(t.code,{children:`>`}),` hoặc `,l.jsx(t.code,{children:`/>`}),` trong dấu ngoặc kép.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Thoát nhanh (Fast-Path)`}),` — Trả về ngay chuỗi ban đầu nếu chuỗi không chứa ký tự `,l.jsx(t.code,{children:`<`}),`, bỏ qua hoàn toàn việc thực thi biểu thức chính quy.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Xử lý thuộc tính`}),` — Phân biệt giá trị có và không có dấu nháy, kể cả thuộc tính trong mã đánh dấu chưa hoàn chỉnh.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`An toàn với ký tự thay thế đặc biệt`}),` — Sử dụng hàm replacer `,l.jsx(t.code,{children:`() => replacement`}),`, ngăn chặn việc diễn giải các mẫu thay thế (`,l.jsx(t.code,{children:`$&`}),`, `,l.jsx(t.code,{children:`$1`}),`, `,l.jsx(t.code,{children:`$$`}),`) và chèn chuỗi thay thế theo nghĩa đen.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Bộ nhớ đệm biểu thức đã biên dịch`}),` — Tự động lưu biểu thức chính quy động cho thẻ và thẻ nội dung vào các bộ đệm giới hạn (tối đa 128 mục mỗi bộ đệm) với việc sắp xếp khóa chuẩn hóa để tránh chi phí biên dịch lại.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tương thích hoàn toàn với SSR`}),` — Hàm thuần túy không phụ thuộc vào các biến toàn cục của trình duyệt (`,l.jsx(t.code,{children:`window`}),`/`,l.jsx(t.code,{children:`document`}),`), an toàn tuyệt đối cho render phía máy chủ (Node.js/Nitro).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Tích hợp với hệ thống làm nổi bật`}),` — Bổ sung hoàn hảo cho `,l.jsx(t.code,{children:`addTagHighlightMatch`}),`, cho phép xóa sạch các thẻ đánh dấu tìm kiếm `,l.jsx(t.code,{children:`<span class="sys-highlight-match">`}),`.`]}),`
`]}),`
`,l.jsxs(t.blockquote,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Lưu ý:`}),` Theo mặc định (`,l.jsx(t.code,{children:`removeContent = true`}),`), các thẻ thực thi và định kiểu (`,l.jsx(t.code,{children:`<script>`}),`, `,l.jsx(t.code,{children:`<style>`}),`, `,l.jsx(t.code,{children:`<noscript>`}),`) hoặc các thẻ được chỉ định trong `,l.jsx(t.code,{children:`removeContent`}),` sẽ bị xóa âm thầm cùng với nội dung bên trong của chúng mà không áp dụng `,l.jsx(t.code,{children:`replacement`}),`, ngăn mã lập trình và quy tắc CSS rò rỉ vào văn bản thuần túy. Các thẻ định dạng và bố cục khác vẫn giữ lại nội dung văn bản bên trong, và cú pháp thẻ của chúng được thay thế bằng `,l.jsx(t.code,{children:`replacement`}),`. Khi chỉ định bộ lọc `,l.jsx(t.code,{children:`tag`}),`, chỉ các thẻ khớp mới được xử lý, trong khi các thẻ thực thi vẫn tiếp tục bị xóa cùng nội dung trừ khi `,l.jsx(t.code,{children:`removeContent: false`}),` được đặt rõ ràng.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — Giá trị ban đầu được chuyển thành văn bản trước khi xử lý.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options?: RemoveTagOptions`}),` — Đối tượng tùy chọn cấu hình xóa thẻ:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`tag?: string | string[]`}),` — Tên thẻ hoặc mảng các thẻ cần xóa. Nếu bỏ qua (`,l.jsx(t.code,{children:`undefined`}),`), tất cả các thẻ HTML/XML sẽ bị xóa.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`replacement?: string`}),` — Chuỗi thay thế cho các thẻ bị xóa (không áp dụng cho các khối nội dung bị xóa âm thầm; mặc định là chuỗi rỗng `,l.jsx(t.code,{children:`''`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`removeContent?: boolean | string | string[]`}),` — Có nên xóa nội dung bên trong của các thẻ `,l.jsx(t.code,{children:`<script>`}),`, `,l.jsx(t.code,{children:`<style>`}),`, `,l.jsx(t.code,{children:`<noscript>`}),` (hoặc các thẻ chỉ định) hay không. Mặc định là `,l.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string`}),` — Chuỗi đã được làm sạch không còn thẻ. Trả về chuỗi rỗng `,l.jsx(t.code,{children:`''`}),` nếu giá trị truyền vào là `,l.jsx(t.code,{children:`null`}),` hoặc `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { removeTag } from '@dxtmisha/functional-basic'

// 1. Xóa tất cả các thẻ HTML (các khối script và style theo mặc định được xóa cùng với nội dung)
removeTag('<p>Xin chào <b>thế giới</b>!</p><script>alert(1)<\/script>')
// => 'Xin chào thế giới!'

// 2. Xóa các thẻ lồng nhau và nhiều dòng
removeTag('<div class="card">
  <span>Nội dung</span>
</div>')
// => '
  Nội dung
'

// 3. Xóa các thẻ tự đóng và void tags
removeTag('Dòng 1<br/>Dòng 2<hr><img src="pic.jpg" alt="ảnh" />')
// => 'Dòng 1Dòng 2'

// 4. Xóa chú thích HTML, DOCTYPE và CDATA
removeTag('<!DOCTYPE html><!-- chú thích -->Xin chào <![CDATA[dữ liệu]]>')
// => 'Xin chào '

// 5. Chỉ xóa các thẻ được chỉ định (thẻ đơn hoặc mảng)
removeTag('<b>Đậm</b> và <i>Nghiêng</i> và <p>Văn bản</p>', { tag: 'b' })
// => 'Đậm và <i>Nghiêng</i> và <p>Văn bản</p>'

removeTag('<b>Đậm</b> và <i>Nghiêng</i> và <p>Văn bản</p>', { tag: ['b', 'i'] })
// => 'Đậm và Nghiêng và <p>Văn bản</p>'

// 6. HTML rút gọn và các thuộc tính đặt trong dấu ngoặc kép liền kề không có khoảng trắng
removeTag('<img src="x"onerror="alert(1)">Xin chào')
// => 'Xin chào'

removeTag('<div class="a"id="b">Nội dung</div>', { tag: 'div' })
// => 'Nội dung'

// 7. Chuỗi thay thế tùy chỉnh (an toàn với ký hiệu đô la)
removeTag('<p>Xin chào</p><p>thế giới</p>', { replacement: ' ' })
// => ' Xin chào  thế giới '

removeTag('<p>Mặt hàng</p>', { replacement: '$100' })
// => '$100Mặt hàng$100'

// 8. Giữ lại nội dung của script và style (removeContent = false)
removeTag('<p>Xin chào</p><script>alert(1)<\/script>', { removeContent: false })
// => 'Xin chàoalert(1)'

// 9. Xóa thẻ tùy chỉnh cùng với nội dung (removeContent = 'pre' hoặc mảng các thẻ)
removeTag('<p>Bài viết</p><pre>const x = 10;</pre><code>var y = 20;</code>', { removeContent: 'pre' })
// => 'Bài viếtvar y = 20;'

// 10. Xóa thẻ đánh dấu kết quả tìm kiếm
import { addTagHighlightMatch } from '@dxtmisha/functional-basic'

const highlighted = addTagHighlightMatch('Táo và Chuối', 'táo')
// '<span class="sys-highlight-match">Táo</span> và Chuối'

removeTag(highlighted, { tag: 'span' })
// 'Táo và Chuối'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};