import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getSeparatingSearchExp - Tạo RegExp tìm kiếm theo từ tách biệt`}),`
`,c.jsx(n.h1,{id:`getseparatingsearchexp`,children:c.jsx(n.code,{children:`getSeparatingSearchExp`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích tạo một `,c.jsx(n.code,{children:`RegExp`}),` toàn cục, không phân biệt chữ hoa/thường để tìm kiếm các chuỗi chứa `,c.jsx(n.strong,{children:`bất kỳ`}),` từ nào từ chuỗi truy vấn (phân tách bởi khoảng trắng), hoặc sao chép một `,c.jsx(n.code,{children:`RegExp`}),` được truyền vào mà vẫn giữ nguyên mẫu và các cờ của nó.`]}),`
`,c.jsxs(n.p,{children:[`Các từ duy nhất được phân tách bằng khoảng trắng, sắp xếp theo độ dài giảm dần, tự động escape các ký tự đặc biệt của regex, và nối với nhau bằng toán tử `,c.jsx(n.code,{children:`|`}),` bên trong một nhóm bắt giữ `,c.jsx(n.code,{children:`(...)`}),`. Tiện ích này cần thiết cho việc lọc tìm kiếm, tokenization và làm nổi bật kết quả khớp (highlighting).`]}),`
`,c.jsx(n.h3,{id:`các-tính-năng-chính`,children:`Các tính năng chính:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm nhiều từ theo phép tuyển (OR-logic)`}),`: Tách chuỗi theo bất kỳ ký tự khoảng trắng nào (`,c.jsx(n.code,{children:`/\\s+/`}),`) và kết hợp các từ bằng `,c.jsx(n.code,{children:`|`}),` bên trong nhóm bắt giữ `,c.jsx(n.code,{children:`(từ1|từ2)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn ngừa hiện tượng Prefix Shadowing`}),`: Tự động sắp xếp các từ theo thứ tự độ dài giảm dần, đảm bảo từ ghép dài hơn luôn được ưu tiên so với tiền tố ngắn hơn (`,c.jsx(n.code,{children:`caterpillar`}),` khớp trọn vẹn thay vì bị cắt ngắn thành `,c.jsx(n.code,{children:`cat`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khử trùng lặp không phân biệt hoa/thường`}),`: Loại bỏ các từ trùng lặp bất kể chữ hoa hay thường trước khi tạo nhánh biểu thức chính quy (ví dụ: `,c.jsx(n.code,{children:`apple Apple APPLE`}),` chỉ tạo một token `,c.jsx(n.code,{children:`(apple)`}),` với cờ `,c.jsx(n.code,{children:`ig`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Escape toàn diện các ký tự đặc biệt`}),`: Tự động escape tất cả các siêu ký tự regex qua `,c.jsx(n.code,{children:`escapeExp`}),` (`,c.jsx(n.code,{children:`.`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`[`}),`, `,c.jsx(n.code,{children:`]`}),`, `,c.jsx(n.code,{children:`(`}),`, `,c.jsx(n.code,{children:`)`}),`, `,c.jsx(n.code,{children:`|`}),`, v.v.), bảo vệ ứng dụng khỏi lỗi cú pháp và lỗ hổng ReDoS khi người dùng nhập dữ liệu không an toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sao chép RegExp an toàn`}),`: Khi truyền vào một đối tượng `,c.jsx(n.code,{children:`RegExp`}),` có sẵn, hàm tạo một bản sao độc lập với `,c.jsx(n.code,{children:`lastIndex = 0`}),`, ngăn chặn sai lệch trạng thái và race condition giữa các lần gọi liên tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Fallback an toàn `,c.jsx(n.code,{children:`/(?!)/`})]}),`: Khi truy vấn tìm kiếm trống, chỉ chứa khoảng trắng, vượt quá độ dài giới hạn hoặc truyền `,c.jsx(n.code,{children:`RegExp`}),` rỗng (`,c.jsx(n.code,{children:`/(?:)/`}),` hoặc `,c.jsx(n.code,{children:`new RegExp('')`}),`), hàm trả về mẫu phủ định `,c.jsx(n.code,{children:`/(?!)/`}),` đảm bảo không bao giờ khớp với bất kỳ thứ gì và ngăn chặn vòng lặp vô hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích SSR & Isomorphic`}),`: Hàm thuần túy (pure function) không có tác dụng phụ, không phụ thuộc vào môi trường trình duyệt (`,c.jsx(n.code,{children:`window`}),` hay `,c.jsx(n.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Giới hạn được kiểm tra sau khi bỏ khoảng trắng ở hai đầu. Truy vấn chuỗi được chuyển thành chữ thường; các từ cùng độ dài giữ nguyên thứ tự nhập. `,c.jsx(n.code,{children:`RegExp`}),` có sẵn được sao chép mà không đổi mẫu và không chịu giới hạn độ dài của truy vấn chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — Chuỗi tìm kiếm gồm một hoặc nhiều từ phân cách bởi dấu cách, đối tượng `,c.jsx(n.code,{children:`RegExp`}),`, hoặc giá trị truy vấn bất kỳ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — (Tùy chọn) Độ dài tối đa cho phép của chuỗi tìm kiếm (bị bỏ qua nếu một `,c.jsx(n.code,{children:`RegExp`}),` được truyền vào). Mặc định là `,c.jsx(n.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Biểu thức chính quy với cờ `,c.jsx(n.code,{children:`ig`}),` (không phân biệt chữ hoa/thường, toàn cục) đối với truy vấn chuỗi, hoặc một bản sao `,c.jsx(n.code,{children:`RegExp`}),` nếu truyền vào `,c.jsx(n.code,{children:`RegExp`}),`. Nếu chuỗi tìm kiếm trống, `,c.jsx(n.code,{children:`limit <= 0`}),`, vượt quá `,c.jsx(n.code,{children:`limit`}),` hoặc truyền vào `,c.jsx(n.code,{children:`RegExp`}),` rỗng (`,c.jsx(n.code,{children:`/(?:)/`}),` hoặc `,c.jsx(n.code,{children:`new RegExp('')`}),`), hàm sẽ trả về `,c.jsx(n.code,{children:`/(?!)/`}),` (một biểu thức chính quy không bao giờ khớp với bất kỳ thứ gì).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSeparatingSearchExp } from '@dxtmisha/functional-basic'

// 1. Tìm kiếm nhiều từ tiêu chuẩn (OR logic)
const searchExpression = getSeparatingSearchExp('apple banana')

console.log('an apple and banana'.match(searchExpression)) 
// ['apple', 'banana']

// 2. Ngăn ngừa che khuất tiền tố (sắp xếp giảm dần theo độ dài)
// 'caterpillar' được kiểm tra trước 'cat'
const prefixExpression = getSeparatingSearchExp('cat caterpillar')
const matchedWord = 'caterpillar'.match(prefixExpression)?.[0]
console.log(matchedWord) // 'caterpillar'

// 3. Tự động escape các ký tự đặc biệt
const symbolsExpression = getSeparatingSearchExp('C++ $10 .')
console.log(symbolsExpression.test('Code in C++')) // true
console.log(symbolsExpression.test('Total: $10'))  // true

// 4. Sao chép RegExp có sẵn với cô lập lastIndex
const originalRegExp = /match/g
originalRegExp.lastIndex = 3

const clonedExpression = getSeparatingSearchExp(originalRegExp)
console.log(clonedExpression.lastIndex) // 0
console.log(originalRegExp.lastIndex)   // 3 (đối tượng gốc không bị thay đổi)

// 5. Xử lý an toàn chuỗi trống và giới hạn độ dài
getSeparatingSearchExp('').toString()      // '/(?!)/' (không bao giờ khớp)
getSeparatingSearchExp('   ').toString()   // '/(?!)/'
getSeparatingSearchExp('text', 0)          // '/(?!)/'

// 6. Highlight văn bản và tách token
const highlightExpression = getSeparatingSearchExp('vue vite')
const sourceText = 'Awesome vue and vite setup'

const highlightedHtml = sourceText.replace(
  highlightExpression,
  matchedText => \`<mark>\${matchedText}</mark>\`
)
// 'Awesome <mark>vue</mark> and <mark>vite</mark> setup'

const tokens = sourceText.split(highlightExpression)
// ['Awesome ', 'vue', ' and ', 'vite', ' setup']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};