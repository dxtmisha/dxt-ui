import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/resolveCmsBasePath - Chuẩn hóa đường dẫn gốc CMS`}),`
`,c.jsx(t.h1,{id:`resolvecmsbasepath`,children:c.jsx(t.code,{children:`resolveCmsBasePath`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa tiền tố đường dẫn URL gốc cho các route API của CMS. Đảm bảo `,c.jsx(t.strong,{children:`định dạng tiền tố nhất quán với một dấu gạch chéo đầu`}),`, loại bỏ các dấu gạch chéo dư ở đầu và cuối, đồng thời trả về chuỗi rỗng cho đường dẫn gốc (`,c.jsx(t.code,{children:`/`}),`) để khi ghép chuỗi như `,c.jsx(t.code,{children:"`${basePath}/test`"}),` hoặc `,c.jsx(t.code,{children:"`${basePath}/**`"}),` không tạo ra dấu gạch chéo kép.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giá trị mặc định`}),`: Nếu `,c.jsx(t.code,{children:`basePath`}),` là `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, không phải chuỗi hoặc chỉ chứa khoảng trắng, hàm trả về `,c.jsx(t.code,{children:`'/api/cms'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa dấu gạch chéo tuyến tính`}),`: Tách chuỗi theo `,c.jsx(t.code,{children:`'/'`}),` và lọc bỏ các phân đoạn rỗng (`,c.jsx(t.code,{children:`trimmed.split('/').filter(Boolean)`}),`) trong $O(n)$ không dùng biểu thức chính quy, loại bỏ các dấu gạch chéo lặp và ở hai đầu (`,c.jsx(t.code,{children:`///api//cms///`}),` -> `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý gốc`}),`: Khi chuỗi đầu vào chỉ gồm các dấu gạch chéo (`,c.jsx(t.code,{children:`'/'`}),`, `,c.jsx(t.code,{children:`'///'`}),`), hàm trả về `,c.jsx(t.code,{children:`''`}),` (chuỗi rỗng) để mẫu như `,c.jsx(t.code,{children:"${basePath}/**"}),` trở thành `,c.jsx(t.code,{children:`'/**'`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`basePath?: string | null`}),` — Tiền tố đường dẫn URL gốc cần chuẩn hóa (mặc định dùng `,c.jsx(t.code,{children:`'/api/cms'`}),` khi bỏ trống, `,c.jsx(t.code,{children:`null`}),` hoặc chỉ có khoảng trắng).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Tiền tố đường dẫn đã chuẩn hóa bắt đầu bằng `,c.jsx(t.code,{children:`'/'`}),` và không có dấu gạch chéo ở cuối, hoặc `,c.jsx(t.code,{children:`''`}),` khi biểu diễn đường dẫn gốc `,c.jsx(t.code,{children:`'/'`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resolveCmsBasePath } from '@dxtmisha/cms-nitro'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};