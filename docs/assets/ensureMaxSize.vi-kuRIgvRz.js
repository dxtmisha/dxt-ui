import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/ensureMaxSize - Thay đổi kích thước ảnh theo kích thước tối đa`}),`
`,c.jsx(t.h1,{id:`ensuremaxsize`,children:c.jsx(t.code,{children:`ensureMaxSize`})}),`
`,c.jsxs(t.p,{children:[`Đảm bảo rằng hình ảnh không vượt quá kích thước tối đa bằng cách thay đổi kích thước nếu cần thiết. Nếu không cần thay đổi kích thước hoặc việc thay đổi kích thước thất bại, hàm sẽ trả về hình ảnh gốc được mã hóa dưới dạng chuỗi Base64. Trong môi trường không có DOM (SSR) hoặc khi tải ảnh lỗi, hàm trả về chuỗi rỗng `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:`Hàm này hữu ích cho việc tối ưu hóa hình ảnh trước khi tải chúng lên máy chủ, giúp giảm việc sử dụng băng thông và yêu cầu lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: Uint8Array`}),` — Tệp ảnh dưới dạng `,c.jsx(t.code,{children:`Uint8Array`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress: number = 0.56`}),` — Kích thước tối đa theo tỷ lệ với kích thước gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string = 'image/jpeg'`}),` — Định dạng MIME cho ảnh đầu ra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Trả về một promise được hoàn thành với chuỗi Base64 của ảnh đã thay đổi kích thước.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ensureMaxSize } from '@dxtmisha/functional-basic'

async function processImage(u8array: Uint8Array) {
  const base64 = await ensureMaxSize(u8array, 0.8, 'image/webp')
  console.log(base64) // 'data:image/webp;base64,...'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};