import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/handleShare - Chia sẻ dữ liệu qua Web Share API`}),`
`,c.jsx(t.h1,{id:`handleshare`,children:c.jsx(t.code,{children:`handleShare`})}),`
`,c.jsxs(t.p,{children:[`Triệu hồi cơ chế chia sẻ tự nhiên của thiết bị thông qua Web Share API (`,c.jsx(t.code,{children:`navigator.share`}),`).
Bên trong hàm tự động kiểm tra hỗ trợ bằng `,c.jsx(t.code,{children:`isShare()`}),` và `,c.jsx(t.code,{children:`navigator.canShare(data)`}),` trước khi gọi `,c.jsx(t.code,{children:`navigator.share(data)`}),`. Nếu xảy ra lỗi trong quá trình chia sẻ, lỗi sẽ được chuyển tiếp tới `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'share'`}),`, `,c.jsx(t.code,{children:`code: 'error'`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Cần có cả `,c.jsx(t.code,{children:`share`}),` và `,c.jsx(t.code,{children:`canShare`}),`. Thiếu dữ liệu, API không được hỗ trợ hoặc dữ liệu bị `,c.jsx(t.code,{children:`canShare`}),` từ chối trả về `,c.jsx(t.code,{children:`false`}),` mà không gọi `,c.jsx(t.code,{children:`share`}),`. Khi `,c.jsx(t.code,{children:`share`}),` bị từ chối, kể cả do người dùng hủy, lỗi được gửi tới `,c.jsx(t.code,{children:`ErrorCenter`}),` và hàm trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: ShareData | null`}),` — Một đối tượng chứa dữ liệu để chia sẻ (`,c.jsx(t.code,{children:`title`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`url`}),`, `,c.jsx(t.code,{children:`files`}),`). Xử lý an toàn khi nhận `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu dữ liệu được chia sẻ thành công, ngược lại là `,c.jsx(t.code,{children:`false`}),` (nếu không được hỗ trợ, dữ liệu không hợp lệ hoặc bị hủy/lỗi).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { handleShare, isShare } from '@dxtmisha/functional-basic'

const shareData = {
  title: 'Hãy xem trang web này!',
  text: 'Tôi đã tìm thấy điều gì đó thú vị ở đây.',
  url: 'https://example.com'
}

if (isShare()) {
  const success = await handleShare(shareData)
  
  if (success) {
    console.log('Đã chia sẻ thành công!')
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};