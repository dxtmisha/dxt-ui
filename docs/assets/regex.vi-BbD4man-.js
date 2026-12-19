import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/12. Biểu thức chính quy`}),`
`,c.jsx(n.h1,{id:`biểu-thức-chính-quy`,children:`Biểu thức chính quy`}),`
`,c.jsx(n.p,{children:`Bộ tiện ích để đơn giản hóa công việc với biểu thức chính quy. Bao gồm các phương thức để thoát đầu vào của người dùng một cách an toàn và tạo các mẫu phức tạp cho các tìm kiếm "chứa tất cả các từ" hoặc "chứa bất kỳ từ nào".`}),`
`,c.jsx(n.h2,{id:`thoát-và-tạo`,children:`Thoát và Tạo`}),`
`,c.jsx(n.p,{children:`Sử dụng chuỗi bên trong biểu thức chính quy một cách an toàn mà không có nguy cơ lỗi cú pháp.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { escapeExp, getExp, isRegExp } from '@dxtmisha/functional-basic'

// 1. Thoát các ký tự đặc biệt (.*+?^\${}()|[\\]\\/-)
const safeText = escapeExp('price block ($)') // 'price block \\(\\$\\)'

// 2. Tạo đối tượng RegExp nhanh chóng với các cờ
const regex = getExp('search-term', 'ig') 

// 3. Kiểm tra biểu thức chính quy (bao gồm cả cross-realm)
const isPattern = isRegExp(regex) // true
`})}),`
`,c.jsx(n.h2,{id:`mẫu-tìm-kiếm`,children:`Mẫu Tìm kiếm`}),`
`,c.jsx(n.p,{children:`Các bộ tạo chuyên dụng để triển khai chức năng tìm kiếm và lọc.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { 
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
`,c.jsx(n.h2,{id:`ví-dụ-thực-tế`,children:`Ví dụ thực tế`}),`
`,c.jsx(n.p,{children:`Sử dụng trong lọc mảng dữ liệu:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const search = 'John Developer'
const regex = getSearchExp(search)

const users = [
  { name: 'John Doe', job: 'Senior Developer' },
  { name: 'Peter Johnson', job: 'Designer' }
]

// Sẽ tìm thấy người dùng đầu tiên, vì dữ liệu của họ chứa cả hai từ
const filtered = users.filter(u => \`\${u.name} \${u.job}\`.match(regex))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};