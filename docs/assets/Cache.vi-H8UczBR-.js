import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Cache - Bộ nhớ đệm cơ bản`}),`
`,c.jsx(t.h1,{id:`lớp-cache`,children:`Lớp Cache`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Đã lỗi thời`}),` — Lớp này đã lỗi thời và không nên được sử dụng.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Một cơ chế lưu trữ đệm trong bộ nhớ (memory-based) nhẹ nhàng. Nó cung cấp một cách hiệu quả để thực thi các hàm truy xuất dữ liệu tốn kém chỉ khi cần thiết, dựa trên "mảng so sánh" (comparison arrays) để kích hoạt việc hủy bỏ và tính toán lại bộ nhớ đệm.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đánh giá theo yêu cầu`}),` — các hàm chỉ được thực thi khi giá trị được lưu trong bộ nhớ đệm bị thiếu hoặc bị hủy bỏ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hủy bỏ theo mảng so sánh`}),` — tự động tính toán lại bộ nhớ đệm nếu mảng phụ thuộc được cung cấp thay đổi (tương tự như mảng phụ thuộc của `,c.jsx(t.code,{children:`useMemo`}),` hoặc `,c.jsx(t.code,{children:`useEffect`}),` trong React).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ không đồng bộ`}),` — hoạt động liền mạch với việc truy xuất dữ liệu dựa trên `,c.jsx(t.code,{children:`Promise`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Tên mục có thể là chuỗi bất kỳ, bao gồm `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`toString`}),` và `,c.jsx(t.code,{children:`__proto__`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`Cache()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Cache } from '@dxtmisha/functional-basic'

// 1. Khởi tạo bộ lưu trữ
const cache = new Cache()

// 2. Lấy hoặc tính toán giá trị
const user = cache.get('user', () => 'Admin', [1])
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Sử dụng phương thức `,c.jsx(t.code,{children:`get()`}),` để truy xuất một giá trị được lưu trong bộ nhớ đệm hoặc tính toán nó nếu nó không tồn tại hoặc đã cũ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — một mã định danh duy nhất cho mục nhập bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — hàm tính toán giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — mảng phụ thuộc tùy chọn. Nếu bất kỳ giá trị nào trong mảng này thay đổi so với lần gọi cuối cùng, bộ nhớ đệm sẽ bị hủy và `,c.jsx(t.code,{children:`callback`}),` sẽ chạy lại.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Mỗi lời gọi lưu lại hàm `,c.jsx(t.code,{children:`callback`}),` hiện tại cho những lần tính toán tiếp theo. Nếu phụ thuộc không đổi, giá trị cache được trả về; khi cache bị vô hiệu hóa, hàm của lời gọi hiện tại được sử dụng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T`}),` — giá trị đã lưu đệm hoặc giá trị mới được tính toán.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`let counter = 0

// Sẽ đánh giá và lưu trữ "User 1"
const user1 = cache.get('user', () => \`User \${++counter}\`, [1])

// KHÔNG đánh giá lại, trả về "User 1" đã lưu đệm
const unchanged = cache.get('user', () => \`User \${++counter}\`, [1])

// Mảng phụ thuộc thay đổi từ [1] thành [2]
// Sẽ đánh giá lại và lưu trữ "User 2"
const changed = cache.get('user', () => \`User \${++counter}\`, [2])
`})}),`
`,c.jsx(t.h4,{id:`getasync`,children:c.jsx(t.code,{children:`getAsync`})}),`
`,c.jsxs(t.p,{children:[`Hoạt động tương tự như `,c.jsx(t.code,{children:`get()`}),`, nhưng được thiết kế cho các cuộc gọi không đồng bộ.`]}),`
`,c.jsx(t.p,{children:`Các lời gọi có cùng phụ thuộc dùng chung tác vụ đang chờ. Việc cập nhật hàm tính toán không thay đổi tác vụ đã bắt đầu; phụ thuộc thay đổi sẽ tạo lần tính toán mới với callback mới.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — một mã định danh duy nhất cho mục nhập bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => Promise<T>`}),` — hàm không đồng bộ tính toán giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — mảng phụ thuộc tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<T>`}),` — giá trị không đồng bộ đã lưu đệm hoặc giá trị mới được tính toán.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`async function fetchUser(id) {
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};