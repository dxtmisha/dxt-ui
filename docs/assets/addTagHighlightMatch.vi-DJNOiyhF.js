import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/addTagHighlightMatch - Làm nổi bật các kết quả khớp trong chuỗi`}),`
`,l.jsx(t.h1,{id:`addtaghighlightmatch`,children:l.jsx(t.code,{children:`addTagHighlightMatch`})}),`
`,l.jsxs(t.p,{children:[`Tiện ích để làm nổi bật các kết quả khớp trong một chuỗi bằng cách bọc chúng trong thẻ HTML `,l.jsx(t.code,{children:`<span>`}),` với một class được chỉ định. Nó sử dụng `,l.jsx(t.code,{children:`getSeparatingSearchExp`}),` để hỗ trợ tìm kiếm nhiều từ (phân tách bằng dấu cách).`]}),`
`,l.jsxs(t.p,{children:[`Dùng `,l.jsx(t.code,{children:`shouldEscape: true`}),` khi hiển thị văn bản bên ngoài dưới dạng HTML: văn bản được escape, còn các span làm nổi bật được giữ lại. Chế độ mặc định `,l.jsx(t.code,{children:`shouldEscape: false`}),` dành cho nội dung đáng tin cậy. `,l.jsx(t.code,{children:`value`}),` được chuyển thành văn bản; `,l.jsx(t.code,{children:`search`}),` không phải chuỗi hoặc `,l.jsx(t.code,{children:`RegExp`}),` sẽ tắt làm nổi bật. `,l.jsx(t.code,{children:`SearchListData`}),` bật escape rõ ràng.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — Giá trị ban đầu để xử lý.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`search?: unknown`}),` — Chuỗi tìm kiếm (một hoặc nhiều từ phân tách bằng dấu cách) hoặc biểu thức chính quy.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options: AddTagHighlightMatchOptions = {}`}),` — Tùy chọn cấu hình:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`className?: string`}),` — Class CSS sẽ được thêm vào thẻ `,l.jsx(t.code,{children:`<span>`}),` (mặc định: `,l.jsx(t.code,{children:`'sys-highlight-match'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`shouldEscape?: boolean`}),` — Có nên thoát chuỗi trước khi thêm làm nổi bật hay không (mặc định: `,l.jsx(t.code,{children:`false`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`shouldRemoveTag?: boolean`}),` — Có nên xóa các thẻ HTML hiện có khỏi chuỗi hay không (mặc định: `,l.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`string`}),` — Chuỗi với các thẻ HTML được thêm vào để làm nổi bật.`]}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};