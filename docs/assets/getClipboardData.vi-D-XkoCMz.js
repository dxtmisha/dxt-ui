import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/getClipboardData - Lấy dữ liệu từ khay nhớ tạm`}),`
`,c.jsx(n.h1,{id:`getclipboarddata`,children:c.jsx(n.code,{children:`getClipboardData`})}),`
`,c.jsx(n.p,{children:`Trích xuất bất đồng bộ văn bản từ khay nhớ tạm (clipboard).`}),`
`,c.jsxs(n.p,{children:[`Hàm này ưu tiên lấy văn bản từ `,c.jsx(n.code,{children:`ClipboardEvent`}),` được cung cấp (ví dụ: khi xử lý sự kiện `,c.jsx(n.code,{children:`paste`}),`). Hàm chỉ đọc khay nhớ tạm hệ thống bằng `,c.jsx(n.code,{children:`navigator.clipboard.readText()`}),` khi kết quả lấy văn bản từ sự kiện là `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`, bao gồm khi không có sự kiện hoặc `,c.jsx(n.code,{children:`clipboardData`}),`. Chuỗi rỗng do `,c.jsx(n.code,{children:`getData('text')`}),` trả về được giữ nguyên mà không đọc thêm từ khay nhớ tạm hệ thống.`]}),`
`,c.jsxs(n.p,{children:[`Nếu xảy ra lỗi khi đọc khay nhớ tạm, lỗi sẽ được ghi nhận thông qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'clipboard'`}),`, `,c.jsx(n.code,{children:`code: 'error'`}),`) và hàm trả về chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` một cách an toàn. Trong môi trường không có DOM (ví dụ: SSR), hàm trả về ngay `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Lưu ý: Việc sử dụng `,c.jsx(n.code,{children:`navigator.clipboard.readText()`}),` yêu cầu ngữ cảnh an toàn (HTTPS) và có thể yêu cầu người dùng cấp quyền đọc khay nhớ tạm rõ ràng trong một số trình duyệt.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: ClipboardEvent | null`}),` — Sự kiện khay nhớ tạm hoặc `,c.jsx(n.code,{children:`null`}),` (tùy chọn) phát sinh trong quá trình cắt, sao chép hoặc dán.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Một promise hoạt động và giải quyết/trả về chuỗi nội dung của khay nhớ tạm, hoặc trả về một chuỗi rỗng nếu truy xuất thất bại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getClipboardData } from '@dxtmisha/functional-basic'

// Sử dụng trực tiếp
document.querySelector('#paste-btn')?.addEventListener('click', async () => {
  const text = await getClipboardData()
  console.log('Đoạn văn trong khay nhớ:', text)
})

// Sử dụng trong trình xử lý sự kiện 'paste'
document.addEventListener('paste', async (event) => {
  const text = await getClipboardData(event)
  console.log('Đoạn văn vừa dán:', text)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};