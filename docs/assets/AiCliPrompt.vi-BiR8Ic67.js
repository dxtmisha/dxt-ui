import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCliPrompt - Bộ tuần tự hóa prompt cho CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aicliprompt`,children:`Lớp AiCliPrompt`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCliPrompt`}),` tuần tự hóa mảng tin nhắn prompt chuẩn Vercel AI SDK v4 (`,c.jsx(t.code,{children:`readonly AiCliPromptMessage[]`}),`) thành chuỗi văn bản thuần phù hợp để truyền làm đối số cho các nhà cung cấp CLI.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Giữ nguyên văn bản khi chỉ có một `,c.jsx(t.code,{children:`User`})]}),` — nếu prompt chỉ gồm một tin nhắn người dùng, trả về trực tiếp nội dung mà không thêm tiêu đề vai trò.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng đa vai trò`}),` — phân tách các phần `,c.jsx(t.code,{children:`System`}),`, `,c.jsx(t.code,{children:`User`}),`, `,c.jsx(t.code,{children:`Assistant`}),` và `,c.jsx(t.code,{children:`Tool`}),` bằng dòng trống, bỏ qua tin nhắn hệ thống rỗng hoặc chỉ có khoảng trắng (nhưng vẫn giữ các chuỗi hợp lệ như `,c.jsx(t.code,{children:`'0'`}),` hoặc `,c.jsx(t.code,{children:`'false'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ đầy đủ phần nội dung v4`}),` — xử lý `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`reasoning-file`}),` (`,c.jsx(t.code,{children:`URL`}),` và các biến thể `,c.jsx(t.code,{children:`SharedV4FileData`}),`), `,c.jsx(t.code,{children:`tool-call`}),` và `,c.jsx(t.code,{children:`tool-result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa chống lỗi`}),` — xử lý an toàn tham chiếu vòng, `,c.jsx(t.code,{children:`BigInt`}),`, `,c.jsx(t.code,{children:`undefined`}),` và đối tượng không có prototype mà không ném lỗi hay làm biến đổi mảng đầu vào.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`totext`,children:c.jsx(t.code,{children:`toText`})}),`
`,c.jsx(t.p,{children:`Chuyển đổi mảng tin nhắn prompt Vercel AI SDK v4 thành chuỗi prompt đã định dạng cho CLI.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: readonly AiCliPromptMessage[]`}),` — danh sách tin nhắn prompt theo thứ tự (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`assistant`}),`, `,c.jsx(t.code,{children:`tool`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — chuỗi prompt đã tuần tự hóa (hoặc `,c.jsx(t.code,{children:`''`}),` khi không có phần nội dung nào).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliPrompt } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};