import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementImage - Lấy phần tử hình ảnh`}),`
`,c.jsx(n.h1,{id:`getelementimage`,children:c.jsx(n.code,{children:`getElementImage`})}),`
`,c.jsxs(n.p,{children:[`Dùng để lấy nút `,c.jsx(n.code,{children:`HTMLImageElement`}),` một cách an toàn. Nếu truyền vào một chuỗi (URL / Base64 / Blob URL), hàm sẽ tạo thẻ `,c.jsx(n.code,{children:`<img>`}),` mới, tùy chọn gắn các hàm xử lý sự kiện `,c.jsx(n.code,{children:`onload`}),` và `,c.jsx(n.code,{children:`onerror`}),`, sau đó gán chuỗi đó cho thuộc tính `,c.jsx(n.code,{children:`src`}),`. Nếu giá trị truyền vào đã là một đối tượng `,c.jsx(n.code,{children:`HTMLImageElement`}),`, hàm sẽ trả về đối tượng đó ngay lập tức mà không thay đổi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — Phần tử hình ảnh hoặc nguồn chuỗi (URL / Base64 / Blob URL). Các giá trị khác trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onload?: GetElementImageCallback`}),` (`,c.jsx(n.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Hàm callback tùy chọn khi tải hình ảnh thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onerror?: GetElementImageCallback`}),` (`,c.jsx(n.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Hàm callback tùy chọn khi xảy ra lỗi tải hình ảnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`HTMLImageElement | undefined`}),` — Một thẻ `,c.jsx(n.code,{children:`<img>`}),` đã sẵn sàng để sử dụng, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu môi trường không cho phép tạo (ví dụ: trong SSR) hoặc nếu không truyền tham số `,c.jsx(n.code,{children:`image`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementImage } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};