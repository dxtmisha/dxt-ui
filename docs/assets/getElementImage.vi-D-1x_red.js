import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementImage - Lấy phần tử hình ảnh`}),`
`,c.jsx(t.h1,{id:`getelementimage`,children:c.jsx(t.code,{children:`getElementImage`})}),`
`,c.jsxs(t.p,{children:[`Dùng để lấy nút `,c.jsx(t.code,{children:`HTMLImageElement`}),` một cách an toàn. Nếu truyền vào một chuỗi (URL / Base64 / Blob URL), hàm sẽ tạo thẻ `,c.jsx(t.code,{children:`<img>`}),` mới, tùy chọn gắn các hàm xử lý sự kiện `,c.jsx(t.code,{children:`onload`}),` và `,c.jsx(t.code,{children:`onerror`}),`, sau đó gán chuỗi đó cho thuộc tính `,c.jsx(t.code,{children:`src`}),`. Nếu giá trị truyền vào đã là một đối tượng `,c.jsx(t.code,{children:`HTMLImageElement`}),`, hàm sẽ trả về đối tượng đó ngay lập tức mà không thay đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — Phần tử hình ảnh hoặc nguồn chuỗi (URL / Base64 / Blob URL). Các giá trị khác trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onload?: GetElementImageCallback`}),` (`,c.jsx(t.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Hàm callback tùy chọn khi tải hình ảnh thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onerror?: GetElementImageCallback`}),` (`,c.jsx(t.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Hàm callback tùy chọn khi xảy ra lỗi tải hình ảnh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`HTMLImageElement | undefined`}),` — Một thẻ `,c.jsx(t.code,{children:`<img>`}),` đã sẵn sàng để sử dụng, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu môi trường không cho phép tạo (ví dụ: trong SSR) hoặc nếu không truyền tham số `,c.jsx(t.code,{children:`image`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementImage } from '@dxtmisha/functional-basic'

// 1. Tạo thẻ đơn giản từ đường dẫn URL
const img1 = getElementImage('/path/to/image.png')
console.log(img1 instanceof HTMLImageElement) // true
console.log(img1?.src) // 'http://.../path/to/image.png'

// 2. Tạo với hàm theo dõi sự kiện tải và lỗi
const imgWithEvents = getElementImage(
  '/path/to/avatar.jpg',
  (image) => console.log('Tải ảnh thành công:', image.naturalWidth),
  (image) => console.error('Lỗi khi tải ảnh:', image.src)
)

// 3. Truyền vào thẻ img có sẵn (trả về trực tiếp không thay đổi)
const existingImg = document.createElement('img')
const img2 = getElementImage(existingImg)
console.log(img2 === existingImg) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};