import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getSearchExp - Tạo RegExp khớp tất cả các từ tìm kiếm`}),`
`,c.jsx(n.h1,{id:`getsearchexp`,children:c.jsx(n.code,{children:`getSearchExp`})}),`
`,c.jsxs(n.p,{children:[`Tiện ích tạo một biểu thức chính quy `,c.jsx(n.code,{children:`RegExp`}),` không phân biệt chữ hoa/thường để tìm kiếm các chuỗi chứa `,c.jsx(n.strong,{children:`tất cả`}),` các từ trong truy vấn tìm kiếm (theo bất kỳ thứ tự nào).`]}),`
`,c.jsxs(n.p,{children:[`Mỗi từ trong truy vấn được tách bởi khoảng trắng, loại bỏ trùng lặp, escape các ký tự đặc biệt của regex và bọc trong điều kiện positive lookahead `,c.jsx(n.code,{children:`(?=.*?từ)`}),`. Rất phù hợp để xây dựng tính năng tìm kiếm trực tiếp (live search), lọc danh sách hoặc bảng dữ liệu theo nhiều trường cùng lúc.`]}),`
`,c.jsx(n.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm "VÀ" không phụ thuộc thứ tự từ (AND Logic)`}),`: Chuỗi khớp nếu chứa đầy đủ các từ trong truy vấn, bất kể thứ tự xuất hiện (ví dụ: truy vấn `,c.jsx(n.code,{children:`"xe đỏ"`}),` sẽ khớp cả `,c.jsx(n.code,{children:`"xe rất đẹp màu đỏ"`}),` và `,c.jsx(n.code,{children:`"đỏ là màu của xe"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khớp chuỗi con bên trong từ`}),`: Tìm từ ở bất kỳ vị trí nào (ví dụ: truy vấn `,c.jsx(n.code,{children:`"cat dog"`}),` sẽ khớp `,c.jsx(n.code,{children:`"caterpillar hotdog"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tìm kiếm nhiều dòng không phân biệt hoa/thường (cờ `,c.jsx(n.code,{children:`is`}),`)`]}),`: Thiết lập cờ `,c.jsx(n.code,{children:`i`}),` (bỏ qua hoa/thường) và `,c.jsx(n.code,{children:`s`}),` (dotAll — dấu `,c.jsx(n.code,{children:`.`}),` khớp với ký tự xuống dòng `,c.jsx(n.code,{children:`\\n`}),`), cho phép tìm kiếm xuyên qua nhiều đoạn văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động loại bỏ từ trùng lặp`}),`: Tự động loại bỏ các từ lặp lại trong truy vấn thông qua `,c.jsx(n.code,{children:`Set`}),`, tránh tạo ra các nhóm lookahead dư thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động escape ký tự đặc biệt`}),`: Escape an toàn các ký tự regex thông qua `,c.jsx(n.code,{children:`escapeExp`}),` (`,c.jsx(n.code,{children:`.`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`^`}),`, `,c.jsx(n.code,{children:`[`}),`, `,c.jsx(n.code,{children:`]`}),`, `,c.jsx(n.code,{children:`(`}),`, `,c.jsx(n.code,{children:`)`}),`, `,c.jsx(n.code,{children:`|`}),`, `,c.jsx(n.code,{children:`\\`}),`, `,c.jsx(n.code,{children:`/`}),`), ngăn chặn lỗi cú pháp và lỗ hổng ReDoS khi người dùng nhập dữ liệu bất kỳ.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Giá trị mặc định an toàn `,c.jsx(n.code,{children:`/^/`})]}),`: Nếu chuỗi tìm kiếm trống, chỉ chứa khoảng trắng, không phải chuỗi hoặc vượt quá giới hạn độ dài, hàm trả về `,c.jsx(n.code,{children:`/^/`}),` (khớp với vị trí bắt đầu của bất kỳ chuỗi nào). Điều này giúp bộ lọc hiển thị đầy đủ danh sách khi ô tìm kiếm bị xóa rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng hình & An toàn với SSR`}),`: Hàm thuần túy, hoàn toàn không phụ thuộc vào các đối tượng toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Giới hạn độ dài áp dụng cho truy vấn gốc, kể cả khoảng trắng ở hai đầu; `,c.jsx(n.code,{children:`trim()`}),` được dùng khi tách từ. `,c.jsx(n.code,{children:`Set`}),` loại trùng theo cách viết chính xác, còn cờ `,c.jsx(n.code,{children:`i`}),` xử lý so khớp không phân biệt hoa/thường. Matcher kiểm tra sự hiện diện của tất cả từ, không dùng để lấy văn bản khớp.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — (Tùy chọn) Chuỗi tìm kiếm gồm một hoặc nhiều từ phân cách bởi khoảng trắng, hoặc bất kỳ giá trị truy vấn nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — (Tùy chọn) Độ dài tối đa cho phép của chuỗi tìm kiếm. Mặc định là `,c.jsx(n.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Biểu thức chính quy với các cờ `,c.jsx(n.code,{children:`is`}),`. Nếu `,c.jsx(n.code,{children:`search`}),` trống, không phải chuỗi hoặc vượt quá `,c.jsx(n.code,{children:`limit`}),`, hàm trả về `,c.jsx(n.code,{children:`/^/`}),` (khớp với mọi chuỗi).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSearchExp } from '@dxtmisha/functional-basic'

// 1. Tìm kiếm "VÀ" nhiều từ cơ bản (thứ tự không quan trọng)
const regex = getSearchExp('foo bar')

console.log(regex.test('foo bar baz'))  // true  — chứa cả hai từ
console.log(regex.test('bar foo'))      // true  — thứ tự không quan trọng
console.log(regex.test('foo only'))     // false — thiếu từ "bar"

// 2. Tìm kiếm nhiều dòng với cờ s (dotAll)
const multilineRegex = getSearchExp('tiêu đề mô tả')
const targetText = 'Tiêu đề: Thẻ sản phẩm\\nMô tả: Chất lượng tuyệt vời'
console.log(multilineRegex.test(targetText)) // true

// 3. Ký tự đặc biệt của regex được escape tự động
const priceRegex = getSearchExp('giá $10.00')
console.log(priceRegex.test('Tổng giá $10.00 mỗi cái')) // true
console.log(priceRegex.test('Tổng giá X10Y00 mỗi cái')) // false

// 4. Loại bỏ từ trùng lặp trong truy vấn
const deduplicatedRegex = getSearchExp('táo táo táo')
console.log(deduplicatedRegex.source) // '^(?=.*?táo)'

// 5. Xử lý an toàn chuỗi rỗng, kiểu không phải chuỗi và giới hạn độ dài
getSearchExp('').source             // '^' (khớp với mọi phần tử)
getSearchExp('   ').source          // '^'
getSearchExp(null).source           // '^'
getSearchExp(undefined).source      // '^'
getSearchExp('chuỗi dài', 4).source // '^' (vượt quá giới hạn 4)

// 6. Ví dụ thực tế: lọc mảng dữ liệu
const searchInput = 'lập trình viên senior'
const searchPattern = getSearchExp(searchInput)

const employees = [
  { name: 'Nguyễn Văn A', position: 'Senior Frontend lập trình viên' },
  { name: 'Trần Văn B', position: 'Junior lập trình viên' },
  { name: 'Lê Văn C', position: 'Senior Product Manager' }
]

const matchedEmployees = employees.filter(employee =>
  searchPattern.test(\`\${employee.name} \${employee.position}\`)
)
// Kết quả: [ { name: 'Nguyễn Văn A', position: 'Senior Frontend lập trình viên' } ]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};