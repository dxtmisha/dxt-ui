import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/12. Biểu thức chính quy`}),`
`,c.jsx(t.h1,{id:`biểu-thức-chính-quy`,children:`Biểu thức chính quy`}),`
`,c.jsx(t.p,{children:`Bộ tiện ích để đơn giản hóa công việc với biểu thức chính quy. Bao gồm các phương thức để thoát đầu vào của người dùng một cách an toàn và tạo các mẫu phức tạp cho các tìm kiếm "chứa tất cả các từ" hoặc "chứa bất kỳ từ nào".`}),`
`,c.jsx(t.h2,{id:`thoát-và-tạo`,children:`Thoát và Tạo`}),`
`,c.jsx(t.p,{children:`Sử dụng chuỗi bên trong biểu thức chính quy một cách an toàn mà không có nguy cơ lỗi cú pháp.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { escapeExp, getExp, isRegExp } from '@dxtmisha/functional-basic'

// 1. Thoát các ký tự đặc biệt (.*+?^\${}()|[\\]\\/-)
const safeText = escapeExp('price block ($)') // 'price block \\(\\$\\)'

// 2. Tạo đối tượng RegExp nhanh chóng với các cờ
const regex = getExp('search-term', 'ig') 

// 3. Kiểm tra biểu thức chính quy (bao gồm cả cross-realm)
const isPattern = isRegExp(regex) // true
`})}),`
`,c.jsx(t.h2,{id:`mẫu-tìm-kiếm`,children:`Mẫu Tìm kiếm`}),`
`,c.jsx(t.p,{children:`Các bộ tạo chuyên dụng để triển khai chức năng tìm kiếm và lọc.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { 
  getSearchExp, 
  getSeparatingSearchExp, 
  getExactSearchExp 
} from '@dxtmisha/functional-basic'

// 1. Tìm kiếm "chứa tất cả các từ" (thứ tự bất kỳ)
// Phù hợp cho: "mua xe đỏ" -> khớp với "xe đỏ mua"
const searchAll = getSearchExp('xe đỏ')

// 2. Tìm kiếm "chứa bất kỳ từ nào" (dựa trên OR)
const searchAny = getSeparatingSearchExp('apple orange') // (apple|orange)

// 3. Khớp cụm từ chính xác (không phân biệt chữ hoa chữ thường)
const exact = getExactSearchExp('React Router') // Khớp 'React Router', nhưng không khớp 'React và Router'
`})}),`
`,c.jsx(t.h2,{id:`ví-dụ-thực-tế`,children:`Ví dụ thực tế`}),`
`,c.jsx(t.p,{children:`Sử dụng trong lọc mảng dữ liệu:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const search = 'John Developer'
const regex = getSearchExp(search)

const users = [
  { name: 'John Doe', job: 'Senior Developer' },
  { name: 'Peter Johnson', job: 'Designer' }
]

// Sẽ tìm thấy người dùng đầu tiên, vì dữ liệu của họ chứa cả hai từ
const filtered = users.filter(u => \`\${u.name} \${u.job}\`.match(regex))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};