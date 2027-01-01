import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptPrompts - Mục prompt từ thư mục ai-prompts`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaipromptprompts`,children:`Lớp LibraryAiPromptPrompts`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiPromptPrompts`}),` đọc các tệp markdown trong `,c.jsx(n.strong,{children:`thư mục ai-prompts`}),`, lấy `,c.jsx(n.code,{children:`name`}),` và `,c.jsx(n.code,{children:`description`}),` từ frontmatter YAML rồi tạo phần skill của prompt.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptPrompts(dir?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — thư mục chứa tệp prompt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string | undefined`}),` — trả về mục markdown, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi không có tệp nào có frontmatter hợp lệ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptPrompts } from '@dxtmisha/scripts'

const section = new LibraryAiPromptPrompts().make()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};