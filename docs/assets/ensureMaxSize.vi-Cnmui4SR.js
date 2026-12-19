import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/ensureMaxSize - Thay đổi kích thước ảnh theo kích thước tối đa`}),`
`,c.jsx(n.h1,{id:`ensuremaxsize`,children:c.jsx(n.code,{children:`ensureMaxSize`})}),`
`,c.jsxs(n.p,{children:[`Đảm bảo rằng hình ảnh không vượt quá kích thước tối đa bằng cách thay đổi kích thước nếu cần thiết. Nếu không cần thay đổi kích thước hoặc việc thay đổi kích thước thất bại, hàm sẽ trả về hình ảnh gốc được mã hóa dưới dạng chuỗi Base64. Trong môi trường không có DOM (SSR) hoặc khi tải ảnh lỗi, hàm trả về chuỗi rỗng `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:`Hàm này hữu ích cho việc tối ưu hóa hình ảnh trước khi tải chúng lên máy chủ, giúp giảm việc sử dụng băng thông và yêu cầu lưu trữ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: Uint8Array`}),` — Tệp ảnh dưới dạng `,c.jsx(n.code,{children:`Uint8Array`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress: number = 0.56`}),` — Kích thước tối đa theo tỷ lệ với kích thước gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string = 'image/jpeg'`}),` — Định dạng MIME cho ảnh đầu ra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Trả về một promise được hoàn thành với chuỗi Base64 của ảnh đã thay đổi kích thước.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ensureMaxSize } from '@dxtmisha/functional-basic'

async function processImage(u8array: Uint8Array) {
  const base64 = await ensureMaxSize(u8array, 0.8, 'image/webp')
  console.log(base64) // 'data:image/webp;base64,...'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};