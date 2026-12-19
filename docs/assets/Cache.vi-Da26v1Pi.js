import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Cache - Bộ nhớ đệm cơ bản`}),`
`,c.jsx(n.h1,{id:`lớp-cache`,children:`Lớp Cache`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Đã lỗi thời`}),` — Lớp này đã lỗi thời và không nên được sử dụng.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Một cơ chế lưu trữ đệm trong bộ nhớ (memory-based) nhẹ nhàng. Nó cung cấp một cách hiệu quả để thực thi các hàm truy xuất dữ liệu tốn kém chỉ khi cần thiết, dựa trên "mảng so sánh" (comparison arrays) để kích hoạt việc hủy bỏ và tính toán lại bộ nhớ đệm.`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đánh giá theo yêu cầu`}),` — các hàm chỉ được thực thi khi giá trị được lưu trong bộ nhớ đệm bị thiếu hoặc bị hủy bỏ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hủy bỏ theo mảng so sánh`}),` — tự động tính toán lại bộ nhớ đệm nếu mảng phụ thuộc được cung cấp thay đổi (tương tự như mảng phụ thuộc của `,c.jsx(n.code,{children:`useMemo`}),` hoặc `,c.jsx(n.code,{children:`useEffect`}),` trong React).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ không đồng bộ`}),` — hoạt động liền mạch với việc truy xuất dữ liệu dựa trên `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Tên mục có thể là chuỗi bất kỳ, bao gồm `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`toString`}),` và `,c.jsx(n.code,{children:`__proto__`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`Cache()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cache } from '@dxtmisha/functional-basic'

// 1. Khởi tạo bộ lưu trữ
const cache = new Cache()

// 2. Lấy hoặc tính toán giá trị
const user = cache.get('user', () => 'Admin', [1])
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Sử dụng phương thức `,c.jsx(n.code,{children:`get()`}),` để truy xuất một giá trị được lưu trong bộ nhớ đệm hoặc tính toán nó nếu nó không tồn tại hoặc đã cũ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — một mã định danh duy nhất cho mục nhập bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — hàm tính toán giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — mảng phụ thuộc tùy chọn. Nếu bất kỳ giá trị nào trong mảng này thay đổi so với lần gọi cuối cùng, bộ nhớ đệm sẽ bị hủy và `,c.jsx(n.code,{children:`callback`}),` sẽ chạy lại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Mỗi lời gọi lưu lại hàm `,c.jsx(n.code,{children:`callback`}),` hiện tại cho những lần tính toán tiếp theo. Nếu phụ thuộc không đổi, giá trị cache được trả về; khi cache bị vô hiệu hóa, hàm của lời gọi hiện tại được sử dụng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`T`}),` — giá trị đã lưu đệm hoặc giá trị mới được tính toán.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`let counter = 0

// Sẽ đánh giá và lưu trữ "User 1"
const user1 = cache.get('user', () => \`User \${++counter}\`, [1])

// KHÔNG đánh giá lại, trả về "User 1" đã lưu đệm
const unchanged = cache.get('user', () => \`User \${++counter}\`, [1])

// Mảng phụ thuộc thay đổi từ [1] thành [2]
// Sẽ đánh giá lại và lưu trữ "User 2"
const changed = cache.get('user', () => \`User \${++counter}\`, [2])
`})}),`
`,c.jsx(n.h4,{id:`getasync`,children:c.jsx(n.code,{children:`getAsync`})}),`
`,c.jsxs(n.p,{children:[`Hoạt động tương tự như `,c.jsx(n.code,{children:`get()`}),`, nhưng được thiết kế cho các cuộc gọi không đồng bộ.`]}),`
`,c.jsx(n.p,{children:`Các lời gọi có cùng phụ thuộc dùng chung tác vụ đang chờ. Việc cập nhật hàm tính toán không thay đổi tác vụ đã bắt đầu; phụ thuộc thay đổi sẽ tạo lần tính toán mới với callback mới.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — một mã định danh duy nhất cho mục nhập bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => Promise<T>`}),` — hàm không đồng bộ tính toán giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — mảng phụ thuộc tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<T>`}),` — giá trị không đồng bộ đã lưu đệm hoặc giá trị mới được tính toán.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`async function fetchUser(id) {
  return cache.getAsync('user_api', async () => {
    const res = await fetch(\`/api/users/\${id}\`)
    return res.json()
  }, [id])
}

// Cuộc gọi đầu tiên truy cập mạng
const u1 = await fetchUser(5)

// Cuộc gọi thứ hai trả về dữ liệu đã lưu đệm ngay lập tức (không truy cập mạng)
const u1Cached = await fetchUser(5)

// Phụ thuộc \`id\` thay đổi (5 !== 6), truy cập mạng một lần nữa
const u2 = await fetchUser(6)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};