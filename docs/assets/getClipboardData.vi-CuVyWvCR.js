import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Trình duyệt & Web API/getClipboardData - Lấy dữ liệu từ khay nhớ tạm`}),`
`,c.jsx(t.h1,{id:`getclipboarddata`,children:c.jsx(t.code,{children:`getClipboardData`})}),`
`,c.jsx(t.p,{children:`Trích xuất bất đồng bộ văn bản từ khay nhớ tạm (clipboard).`}),`
`,c.jsxs(t.p,{children:[`Hàm này ưu tiên lấy văn bản từ `,c.jsx(t.code,{children:`ClipboardEvent`}),` được cung cấp (ví dụ: khi xử lý sự kiện `,c.jsx(t.code,{children:`paste`}),`). Hàm chỉ đọc khay nhớ tạm hệ thống bằng `,c.jsx(t.code,{children:`navigator.clipboard.readText()`}),` khi kết quả lấy văn bản từ sự kiện là `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`, bao gồm khi không có sự kiện hoặc `,c.jsx(t.code,{children:`clipboardData`}),`. Chuỗi rỗng do `,c.jsx(t.code,{children:`getData('text')`}),` trả về được giữ nguyên mà không đọc thêm từ khay nhớ tạm hệ thống.`]}),`
`,c.jsxs(t.p,{children:[`Nếu xảy ra lỗi khi đọc khay nhớ tạm, lỗi sẽ được ghi nhận thông qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'clipboard'`}),`, `,c.jsx(t.code,{children:`code: 'error'`}),`) và hàm trả về chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` một cách an toàn. Trong môi trường không có DOM (ví dụ: SSR), hàm trả về ngay `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Lưu ý: Việc sử dụng `,c.jsx(t.code,{children:`navigator.clipboard.readText()`}),` yêu cầu ngữ cảnh an toàn (HTTPS) và có thể yêu cầu người dùng cấp quyền đọc khay nhớ tạm rõ ràng trong một số trình duyệt.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: ClipboardEvent | null`}),` — Sự kiện khay nhớ tạm hoặc `,c.jsx(t.code,{children:`null`}),` (tùy chọn) phát sinh trong quá trình cắt, sao chép hoặc dán.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Một promise hoạt động và giải quyết/trả về chuỗi nội dung của khay nhớ tạm, hoặc trả về một chuỗi rỗng nếu truy xuất thất bại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getClipboardData } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};