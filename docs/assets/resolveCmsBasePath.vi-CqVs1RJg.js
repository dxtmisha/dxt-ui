import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Functions/resolveCmsBasePath - Chuẩn hóa đường dẫn gốc CMS`}),`
`,c.jsx(n.h1,{id:`resolvecmsbasepath`,children:c.jsx(n.code,{children:`resolveCmsBasePath`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa tiền tố đường dẫn URL gốc cho các route API của CMS. Đảm bảo `,c.jsx(n.strong,{children:`định dạng tiền tố nhất quán với một dấu gạch chéo đầu`}),`, loại bỏ các dấu gạch chéo dư ở đầu và cuối, đồng thời trả về chuỗi rỗng cho đường dẫn gốc (`,c.jsx(n.code,{children:`/`}),`) để khi ghép chuỗi như `,c.jsx(n.code,{children:"`${basePath}/test`"}),` hoặc `,c.jsx(n.code,{children:"`${basePath}/**`"}),` không tạo ra dấu gạch chéo kép.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị mặc định`}),`: Nếu `,c.jsx(n.code,{children:`basePath`}),` là `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, không phải chuỗi hoặc chỉ chứa khoảng trắng, hàm trả về `,c.jsx(n.code,{children:`'/api/cms'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa dấu gạch chéo tuyến tính`}),`: Tách chuỗi theo `,c.jsx(n.code,{children:`'/'`}),` và lọc bỏ các phân đoạn rỗng (`,c.jsx(n.code,{children:`trimmed.split('/').filter(Boolean)`}),`) trong $O(n)$ không dùng biểu thức chính quy, loại bỏ các dấu gạch chéo lặp và ở hai đầu (`,c.jsx(n.code,{children:`///api//cms///`}),` -> `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý gốc`}),`: Khi chuỗi đầu vào chỉ gồm các dấu gạch chéo (`,c.jsx(n.code,{children:`'/'`}),`, `,c.jsx(n.code,{children:`'///'`}),`), hàm trả về `,c.jsx(n.code,{children:`''`}),` (chuỗi rỗng) để mẫu như `,c.jsx(n.code,{children:"${basePath}/**"}),` trở thành `,c.jsx(n.code,{children:`'/**'`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`basePath?: string | null`}),` — Tiền tố đường dẫn URL gốc cần chuẩn hóa (mặc định dùng `,c.jsx(n.code,{children:`'/api/cms'`}),` khi bỏ trống, `,c.jsx(n.code,{children:`null`}),` hoặc chỉ có khoảng trắng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Tiền tố đường dẫn đã chuẩn hóa bắt đầu bằng `,c.jsx(n.code,{children:`'/'`}),` và không có dấu gạch chéo ở cuối, hoặc `,c.jsx(n.code,{children:`''`}),` khi biểu diễn đường dẫn gốc `,c.jsx(n.code,{children:`'/'`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resolveCmsBasePath } from '@dxtmisha/cms-nitro'

// Giá trị mặc định
resolveCmsBasePath() // '/api/cms'
resolveCmsBasePath(null) // '/api/cms'
resolveCmsBasePath('   ') // '/api/cms'

// Chuẩn hóa dấu gạch chéo đầu và cuối
resolveCmsBasePath('/api/cms/') // '/api/cms'
resolveCmsBasePath('  custom/cms///  ') // '/custom/cms'
resolveCmsBasePath('///v1/cms///') // '/v1/cms'

// Đường dẫn gốc để ghép route an toàn
resolveCmsBasePath('/') // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};