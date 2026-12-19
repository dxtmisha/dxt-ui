import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ScrollbarWidth - Độ rộng thanh cuộn`}),`
`,c.jsx(n.h1,{id:`lớp-scrollbarwidth`,children:`Lớp ScrollbarWidth`}),`
`,c.jsxs(n.p,{children:[`Lớp tĩnh để đo độ rộng thanh cuộn của trình duyệt một cách bất đồng bộ. Kết quả được lưu vào `,c.jsx(n.code,{children:`DataStorage`}),` và chỉ tính lại một lần mỗi phiên.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm`}),` — độ rộng chỉ được đo một lần, sau đó đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đo bất đồng bộ`}),` — đọc kích thước phần tử tạm trong `,c.jsx(n.code,{children:`requestAnimationFrame`}),` trước khi vẽ khung hình, rồi xóa phần tử đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện thanh cuộn phủ`}),` — `,c.jsx(n.code,{children:`is()`}),` kiểm tra xem thanh cuộn có phải "overlay" không (rộng ≤ 8px), điển hình cho macOS và trình duyệt di động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp này là `,c.jsx(n.strong,{children:`tĩnh (static)`}),`. Các phương thức có thể được gọi trực tiếp mà không cần tạo instance của đối tượng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tính năng:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm (Caching)`}),` — dữ liệu được lưu trong `,c.jsx(n.code,{children:`DataStorage`}),` và không được tính toán lại trong các lần gọi tiếp theo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính kiên định (Persistence)`}),` — giá trị được bảo toàn qua các lần tải lại trang (session storage).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

// Gọi phương thức tĩnh
const width = await ScrollbarWidth.get()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu thanh cuộn là overlay (rộng ≤ 8px, macOS / di động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Promise<number>`}),` — độ rộng thanh cuộn tính bằng pixel. Lần đầu tiên đo qua phần tử DOM tạm thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCalculate(): boolean`}),` — trả về cờ cho biết quá trình tính toán độ rộng có đang diễn ra hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStorage(): DataStorage<number>`}),` — trả về phiên bản `,c.jsx(n.code,{children:`DataStorage`}),` dùng để lưu đệm độ rộng thanh cuộn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Các lời gọi `,c.jsx(n.code,{children:`get()`}),` và `,c.jsx(n.code,{children:`is()`}),` đồng thời dùng chung một lần đo. Chỉ gọi sau khi có `,c.jsx(n.code,{children:`document.body`}),`. Khi không có DOM, `,c.jsx(n.code,{children:`get()`}),` trả về `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`is()`}),` trả về `,c.jsx(n.code,{children:`true`}),` mà không truy cập bộ nhớ. `,c.jsx(n.code,{children:`is()`}),` dùng ngưỡng `,c.jsx(n.code,{children:`width <= 8`}),` và loại trừ `,c.jsx(n.code,{children:`-1`}),`; đây là quy tắc ước lượng, không phải phép kiểm tra hệ điều hành.`]}),`
`,c.jsxs(n.p,{children:[`Xóa bộ nhớ đệm bằng `,c.jsx(n.code,{children:`getStorage().remove()`}),` cho phép đo lại ở lần gọi tiếp theo. JSDOM không tính kích thước thanh cuộn thực tế: cần trình duyệt có layout để xác minh số pixel.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

const width = await ScrollbarWidth.get()
console.log(width) // 17 (Windows), 0 (macOS)

if (await ScrollbarWidth.is()) {
  // Overlay scroll — không cần bù đắp độ rộng
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};