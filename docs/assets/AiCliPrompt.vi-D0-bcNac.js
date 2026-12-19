import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCliPrompt - Bộ tuần tự hóa prompt cho CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aicliprompt`,children:`Lớp AiCliPrompt`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCliPrompt`}),` tuần tự hóa mảng tin nhắn prompt chuẩn Vercel AI SDK v4 (`,c.jsx(n.code,{children:`readonly AiCliPromptMessage[]`}),`) thành chuỗi văn bản thuần phù hợp để truyền làm đối số cho các nhà cung cấp CLI.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Giữ nguyên văn bản khi chỉ có một `,c.jsx(n.code,{children:`User`})]}),` — nếu prompt chỉ gồm một tin nhắn người dùng, trả về trực tiếp nội dung mà không thêm tiêu đề vai trò.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng đa vai trò`}),` — phân tách các phần `,c.jsx(n.code,{children:`System`}),`, `,c.jsx(n.code,{children:`User`}),`, `,c.jsx(n.code,{children:`Assistant`}),` và `,c.jsx(n.code,{children:`Tool`}),` bằng dòng trống, bỏ qua tin nhắn hệ thống rỗng hoặc chỉ có khoảng trắng (nhưng vẫn giữ các chuỗi hợp lệ như `,c.jsx(n.code,{children:`'0'`}),` hoặc `,c.jsx(n.code,{children:`'false'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đầy đủ phần nội dung v4`}),` — xử lý `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`reasoning-file`}),` (`,c.jsx(n.code,{children:`URL`}),` và các biến thể `,c.jsx(n.code,{children:`SharedV4FileData`}),`), `,c.jsx(n.code,{children:`tool-call`}),` và `,c.jsx(n.code,{children:`tool-result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa chống lỗi`}),` — xử lý an toàn tham chiếu vòng, `,c.jsx(n.code,{children:`BigInt`}),`, `,c.jsx(n.code,{children:`undefined`}),` và đối tượng không có prototype mà không ném lỗi hay làm biến đổi mảng đầu vào.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`totext`,children:c.jsx(n.code,{children:`toText`})}),`
`,c.jsx(n.p,{children:`Chuyển đổi mảng tin nhắn prompt Vercel AI SDK v4 thành chuỗi prompt đã định dạng cho CLI.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: readonly AiCliPromptMessage[]`}),` — danh sách tin nhắn prompt theo thứ tự (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`assistant`}),`, `,c.jsx(n.code,{children:`tool`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — chuỗi prompt đã tuần tự hóa (hoặc `,c.jsx(n.code,{children:`''`}),` khi không có phần nội dung nào).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliPrompt } from '@dxtmisha/ai'

const serializer = new AiCliPrompt()

const text = serializer.toText([
  { role: 'system', content: 'Trả lời ngắn gọn.' },
  {
    role: 'user',
    content: [
      {
        type: 'file',
        mediaType: 'application/pdf',
        filename: 'spec.pdf',
        data: { type: 'url', url: new URL('https://example.com/spec.pdf') }
      },
      { type: 'text', text: 'Tóm tắt tài liệu đặc tả.' }
    ]
  }
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};