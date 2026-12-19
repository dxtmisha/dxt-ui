import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/handleShare - Chia sẻ dữ liệu qua Web Share API`}),`
`,c.jsx(n.h1,{id:`handleshare`,children:c.jsx(n.code,{children:`handleShare`})}),`
`,c.jsxs(n.p,{children:[`Triệu hồi cơ chế chia sẻ tự nhiên của thiết bị thông qua Web Share API (`,c.jsx(n.code,{children:`navigator.share`}),`).
Bên trong hàm tự động kiểm tra hỗ trợ bằng `,c.jsx(n.code,{children:`isShare()`}),` và `,c.jsx(n.code,{children:`navigator.canShare(data)`}),` trước khi gọi `,c.jsx(n.code,{children:`navigator.share(data)`}),`. Nếu xảy ra lỗi trong quá trình chia sẻ, lỗi sẽ được chuyển tiếp tới `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'share'`}),`, `,c.jsx(n.code,{children:`code: 'error'`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Cần có cả `,c.jsx(n.code,{children:`share`}),` và `,c.jsx(n.code,{children:`canShare`}),`. Thiếu dữ liệu, API không được hỗ trợ hoặc dữ liệu bị `,c.jsx(n.code,{children:`canShare`}),` từ chối trả về `,c.jsx(n.code,{children:`false`}),` mà không gọi `,c.jsx(n.code,{children:`share`}),`. Khi `,c.jsx(n.code,{children:`share`}),` bị từ chối, kể cả do người dùng hủy, lỗi được gửi tới `,c.jsx(n.code,{children:`ErrorCenter`}),` và hàm trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: ShareData | null`}),` — Một đối tượng chứa dữ liệu để chia sẻ (`,c.jsx(n.code,{children:`title`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`url`}),`, `,c.jsx(n.code,{children:`files`}),`). Xử lý an toàn khi nhận `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu dữ liệu được chia sẻ thành công, ngược lại là `,c.jsx(n.code,{children:`false`}),` (nếu không được hỗ trợ, dữ liệu không hợp lệ hoặc bị hủy/lỗi).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { handleShare, isShare } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};