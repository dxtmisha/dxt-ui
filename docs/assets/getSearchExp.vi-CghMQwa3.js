import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Tìm kiếm & RegExp/getSearchExp - Tạo RegExp khớp tất cả các từ tìm kiếm`}),`
`,c.jsx(t.h1,{id:`getsearchexp`,children:c.jsx(t.code,{children:`getSearchExp`})}),`
`,c.jsxs(t.p,{children:[`Tiện ích tạo một biểu thức chính quy `,c.jsx(t.code,{children:`RegExp`}),` không phân biệt chữ hoa/thường để tìm kiếm các chuỗi chứa `,c.jsx(t.strong,{children:`tất cả`}),` các từ trong truy vấn tìm kiếm (theo bất kỳ thứ tự nào).`]}),`
`,c.jsxs(t.p,{children:[`Mỗi từ trong truy vấn được tách bởi khoảng trắng, loại bỏ trùng lặp, escape các ký tự đặc biệt của regex và bọc trong điều kiện positive lookahead `,c.jsx(t.code,{children:`(?=.*?từ)`}),`. Rất phù hợp để xây dựng tính năng tìm kiếm trực tiếp (live search), lọc danh sách hoặc bảng dữ liệu theo nhiều trường cùng lúc.`]}),`
`,c.jsx(t.h3,{id:`tính-năng-chính`,children:`Tính năng chính:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm "VÀ" không phụ thuộc thứ tự từ (AND Logic)`}),`: Chuỗi khớp nếu chứa đầy đủ các từ trong truy vấn, bất kể thứ tự xuất hiện (ví dụ: truy vấn `,c.jsx(t.code,{children:`"xe đỏ"`}),` sẽ khớp cả `,c.jsx(t.code,{children:`"xe rất đẹp màu đỏ"`}),` và `,c.jsx(t.code,{children:`"đỏ là màu của xe"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khớp chuỗi con bên trong từ`}),`: Tìm từ ở bất kỳ vị trí nào (ví dụ: truy vấn `,c.jsx(t.code,{children:`"cat dog"`}),` sẽ khớp `,c.jsx(t.code,{children:`"caterpillar hotdog"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tìm kiếm nhiều dòng không phân biệt hoa/thường (cờ `,c.jsx(t.code,{children:`is`}),`)`]}),`: Thiết lập cờ `,c.jsx(t.code,{children:`i`}),` (bỏ qua hoa/thường) và `,c.jsx(t.code,{children:`s`}),` (dotAll — dấu `,c.jsx(t.code,{children:`.`}),` khớp với ký tự xuống dòng `,c.jsx(t.code,{children:`\\n`}),`), cho phép tìm kiếm xuyên qua nhiều đoạn văn bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động loại bỏ từ trùng lặp`}),`: Tự động loại bỏ các từ lặp lại trong truy vấn thông qua `,c.jsx(t.code,{children:`Set`}),`, tránh tạo ra các nhóm lookahead dư thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động escape ký tự đặc biệt`}),`: Escape an toàn các ký tự regex thông qua `,c.jsx(t.code,{children:`escapeExp`}),` (`,c.jsx(t.code,{children:`.`}),`, `,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`$`}),`, `,c.jsx(t.code,{children:`^`}),`, `,c.jsx(t.code,{children:`[`}),`, `,c.jsx(t.code,{children:`]`}),`, `,c.jsx(t.code,{children:`(`}),`, `,c.jsx(t.code,{children:`)`}),`, `,c.jsx(t.code,{children:`|`}),`, `,c.jsx(t.code,{children:`\\`}),`, `,c.jsx(t.code,{children:`/`}),`), ngăn chặn lỗi cú pháp và lỗ hổng ReDoS khi người dùng nhập dữ liệu bất kỳ.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Giá trị mặc định an toàn `,c.jsx(t.code,{children:`/^/`})]}),`: Nếu chuỗi tìm kiếm trống, chỉ chứa khoảng trắng, không phải chuỗi hoặc vượt quá giới hạn độ dài, hàm trả về `,c.jsx(t.code,{children:`/^/`}),` (khớp với vị trí bắt đầu của bất kỳ chuỗi nào). Điều này giúp bộ lọc hiển thị đầy đủ danh sách khi ô tìm kiếm bị xóa rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng hình & An toàn với SSR`}),`: Hàm thuần túy, hoàn toàn không phụ thuộc vào các đối tượng toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Giới hạn độ dài áp dụng cho truy vấn gốc, kể cả khoảng trắng ở hai đầu; `,c.jsx(t.code,{children:`trim()`}),` được dùng khi tách từ. `,c.jsx(t.code,{children:`Set`}),` loại trùng theo cách viết chính xác, còn cờ `,c.jsx(t.code,{children:`i`}),` xử lý so khớp không phân biệt hoa/thường. Matcher kiểm tra sự hiện diện của tất cả từ, không dùng để lấy văn bản khớp.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — (Tùy chọn) Chuỗi tìm kiếm gồm một hoặc nhiều từ phân cách bởi khoảng trắng, hoặc bất kỳ giá trị truy vấn nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — (Tùy chọn) Độ dài tối đa cho phép của chuỗi tìm kiếm. Mặc định là `,c.jsx(t.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Biểu thức chính quy với các cờ `,c.jsx(t.code,{children:`is`}),`. Nếu `,c.jsx(t.code,{children:`search`}),` trống, không phải chuỗi hoặc vượt quá `,c.jsx(t.code,{children:`limit`}),`, hàm trả về `,c.jsx(t.code,{children:`/^/`}),` (khớp với mọi chuỗi).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getSearchExp } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};