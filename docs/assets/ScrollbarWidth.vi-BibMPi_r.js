import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ScrollbarWidth - Độ rộng thanh cuộn`}),`
`,c.jsx(t.h1,{id:`lớp-scrollbarwidth`,children:`Lớp ScrollbarWidth`}),`
`,c.jsxs(t.p,{children:[`Lớp tĩnh để đo độ rộng thanh cuộn của trình duyệt một cách bất đồng bộ. Kết quả được lưu vào `,c.jsx(t.code,{children:`DataStorage`}),` và chỉ tính lại một lần mỗi phiên.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm`}),` — độ rộng chỉ được đo một lần, sau đó đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đo bất đồng bộ`}),` — đọc kích thước phần tử tạm trong `,c.jsx(t.code,{children:`requestAnimationFrame`}),` trước khi vẽ khung hình, rồi xóa phần tử đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện thanh cuộn phủ`}),` — `,c.jsx(t.code,{children:`is()`}),` kiểm tra xem thanh cuộn có phải "overlay" không (rộng ≤ 8px), điển hình cho macOS và trình duyệt di động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp này là `,c.jsx(t.strong,{children:`tĩnh (static)`}),`. Các phương thức có thể được gọi trực tiếp mà không cần tạo instance của đối tượng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tính năng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm (Caching)`}),` — dữ liệu được lưu trong `,c.jsx(t.code,{children:`DataStorage`}),` và không được tính toán lại trong các lần gọi tiếp theo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính kiên định (Persistence)`}),` — giá trị được bảo toàn qua các lần tải lại trang (session storage).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

// Gọi phương thức tĩnh
const width = await ScrollbarWidth.get()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu thanh cuộn là overlay (rộng ≤ 8px, macOS / di động).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Promise<number>`}),` — độ rộng thanh cuộn tính bằng pixel. Lần đầu tiên đo qua phần tử DOM tạm thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCalculate(): boolean`}),` — trả về cờ cho biết quá trình tính toán độ rộng có đang diễn ra hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStorage(): DataStorage<number>`}),` — trả về phiên bản `,c.jsx(t.code,{children:`DataStorage`}),` dùng để lưu đệm độ rộng thanh cuộn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Các lời gọi `,c.jsx(t.code,{children:`get()`}),` và `,c.jsx(t.code,{children:`is()`}),` đồng thời dùng chung một lần đo. Chỉ gọi sau khi có `,c.jsx(t.code,{children:`document.body`}),`. Khi không có DOM, `,c.jsx(t.code,{children:`get()`}),` trả về `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`is()`}),` trả về `,c.jsx(t.code,{children:`true`}),` mà không truy cập bộ nhớ. `,c.jsx(t.code,{children:`is()`}),` dùng ngưỡng `,c.jsx(t.code,{children:`width <= 8`}),` và loại trừ `,c.jsx(t.code,{children:`-1`}),`; đây là quy tắc ước lượng, không phải phép kiểm tra hệ điều hành.`]}),`
`,c.jsxs(t.p,{children:[`Xóa bộ nhớ đệm bằng `,c.jsx(t.code,{children:`getStorage().remove()`}),` cho phép đo lại ở lần gọi tiếp theo. JSDOM không tính kích thước thanh cuộn thực tế: cần trình duyệt có layout để xác minh số pixel.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

const width = await ScrollbarWidth.get()
console.log(width) // 17 (Windows), 0 (macOS)

if (await ScrollbarWidth.is()) {
  // Overlay scroll — không cần bù đắp độ rộng
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};