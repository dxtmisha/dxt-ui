import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/addTagHighlightMatch - Làm nổi bật các kết quả khớp trong chuỗi`}),`
`,l.jsx(n.h1,{id:`addtaghighlightmatch`,children:l.jsx(n.code,{children:`addTagHighlightMatch`})}),`
`,l.jsxs(n.p,{children:[`Tiện ích để làm nổi bật các kết quả khớp trong một chuỗi bằng cách bọc chúng trong thẻ HTML `,l.jsx(n.code,{children:`<span>`}),` với một class được chỉ định. Nó sử dụng `,l.jsx(n.code,{children:`getSeparatingSearchExp`}),` để hỗ trợ tìm kiếm nhiều từ (phân tách bằng dấu cách).`]}),`
`,l.jsxs(n.p,{children:[`Dùng `,l.jsx(n.code,{children:`shouldEscape: true`}),` khi hiển thị văn bản bên ngoài dưới dạng HTML: văn bản được escape, còn các span làm nổi bật được giữ lại. Chế độ mặc định `,l.jsx(n.code,{children:`shouldEscape: false`}),` dành cho nội dung đáng tin cậy. `,l.jsx(n.code,{children:`value`}),` được chuyển thành văn bản; `,l.jsx(n.code,{children:`search`}),` không phải chuỗi hoặc `,l.jsx(n.code,{children:`RegExp`}),` sẽ tắt làm nổi bật. `,l.jsx(n.code,{children:`SearchListData`}),` bật escape rõ ràng.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — Giá trị ban đầu để xử lý.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`search?: unknown`}),` — Chuỗi tìm kiếm (một hoặc nhiều từ phân tách bằng dấu cách) hoặc biểu thức chính quy.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options: AddTagHighlightMatchOptions = {}`}),` — Tùy chọn cấu hình:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`className?: string`}),` — Class CSS sẽ được thêm vào thẻ `,l.jsx(n.code,{children:`<span>`}),` (mặc định: `,l.jsx(n.code,{children:`'sys-highlight-match'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`shouldEscape?: boolean`}),` — Có nên thoát chuỗi trước khi thêm làm nổi bật hay không (mặc định: `,l.jsx(n.code,{children:`false`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`shouldRemoveTag?: boolean`}),` — Có nên xóa các thẻ HTML hiện có khỏi chuỗi hay không (mặc định: `,l.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`string`}),` — Chuỗi với các thẻ HTML được thêm vào để làm nổi bật.`]}),`
`,l.jsx(i,{language:`typescript`,code:`
import { addTagHighlightMatch } from '@dxtmisha/functional-basic'

// Làm nổi bật một từ đơn
addTagHighlightMatch('Hello world', 'hello')
// '<span class="sys-highlight-match">Hello</span> world'

// Làm nổi bật nhiều từ (logic OR)
addTagHighlightMatch('Apple and Banana', 'apple banana')
// '<span class="sys-highlight-match">Apple</span> and <span class="sys-highlight-match">Banana</span>'

// Class tùy chỉnh
addTagHighlightMatch('Test', 'test', { className: 'text-red' })
// '<span class="text-red">Test</span>'

// Xóa thẻ (hành vi mặc định)
addTagHighlightMatch('<p>Hello <b>world</b></p>', 'world')
// 'Hello <span class="sys-highlight-match">world</span>'

// Giữ lại các thẻ HTML hiện có
addTagHighlightMatch('<p>Hello <b>world</b></p>', 'world', { shouldRemoveTag: false })
// '<p>Hello <b><span class="sys-highlight-match">world</span></b></p>'

// Với thoát chuỗi và giữ thẻ HTML dưới dạng văn bản
addTagHighlightMatch('<b>bold</b>', 'bold', { shouldEscape: true, shouldRemoveTag: false })
// '&lt;b&gt;<span class="sys-highlight-match">bold</span>&lt;/b&gt;'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};