import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptPrompts - Mục prompt từ thư mục ai-prompts`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaipromptprompts`,children:`Lớp LibraryAiPromptPrompts`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiPromptPrompts`}),` đọc các tệp markdown trong `,c.jsx(t.strong,{children:`thư mục ai-prompts`}),`, lấy `,c.jsx(t.code,{children:`name`}),` và `,c.jsx(t.code,{children:`description`}),` từ frontmatter YAML rồi tạo phần skill của prompt.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptPrompts(dir?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — thư mục chứa tệp prompt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string | undefined`}),` — trả về mục markdown, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi không có tệp nào có frontmatter hợp lệ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptPrompts } from '@dxtmisha/scripts'

const section = new LibraryAiPromptPrompts().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};