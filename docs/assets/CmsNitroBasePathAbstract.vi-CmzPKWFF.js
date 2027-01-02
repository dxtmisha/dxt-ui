import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsNitroBasePathAbstract - Lớp trừu tượng đường dẫn gốc`}),`
`,c.jsx(t.h1,{id:`lớp-cmsnitrobasepathabstract`,children:`Lớp CmsNitroBasePathAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsNitroBasePathAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),` dùng để tập trung hóa việc chuẩn hóa và lưu trữ `,c.jsx(t.code,{children:`basePath`}),` và `,c.jsx(t.code,{children:`displayBasePath`}),` cho các trình dựng router và plugin Vite của CMS (như `,c.jsx(t.code,{children:`CmsNitroRouter`}),` và `,c.jsx(t.code,{children:`CmsUiNitroVitePlugin`}),`).`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Một điểm chuẩn hóa duy nhất`}),` — ủy quyền việc làm sạch `,c.jsx(t.code,{children:`basePath`}),` (`,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, chuỗi khoảng trắng, dấu gạch chéo lặp hoặc ở cuối) cho `,c.jsx(t.code,{children:`resolveCmsBasePath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tách biệt route và hiển thị`}),` — lưu `,c.jsx(t.code,{children:`basePath`}),` (`,c.jsx(t.code,{children:`''`}),` cho gốc `,c.jsx(t.code,{children:`'/'`}),` để mẫu `,c.jsx(t.code,{children:"`${basePath}/**`"}),` không tạo dấu gạch chéo kép) cùng với `,c.jsx(t.code,{children:`displayBasePath`}),` (`,c.jsx(t.code,{children:`'/'`}),` cho gốc `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái thực thể bất biến`}),` — cung cấp các trường `,c.jsx(t.code,{children:`protected readonly`}),` cho lớp con và các getter chỉ đọc mà không làm biến đổi tùy chọn đầu vào.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new Subclass(options?: CmsNitroBasePathConfig)
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroBasePathConfig`}),` — Đối tượng cấu hình với tiền tố `,c.jsx(t.code,{children:`basePath`}),` tùy chọn (`,c.jsx(t.code,{children:`basePath?: string | null`}),`, mặc định là `,c.jsx(t.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBasePath(): string`}),` — Trả về tiền tố đường dẫn URL đã chuẩn hóa dùng cho đăng ký và gắn route (`,c.jsx(t.code,{children:`''`}),` khi cấu hình là `,c.jsx(t.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDisplayBasePath(): string`}),` — Trả về đường dẫn gốc dùng để hiển thị (`,c.jsx(t.code,{children:`'/'`}),` khi cấu hình là `,c.jsx(t.code,{children:`'/'`}),`, ngược lại trùng với `,c.jsx(t.code,{children:`getBasePath()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroBasePathAbstract } from '@dxtmisha/cms-nitro'

class CustomCmsPlugin extends CmsNitroBasePathAbstract {
  getCatchAllRoute(): string {
    return \`\${this.basePath}/**\`
  }
}

const plugin = new CustomCmsPlugin({ basePath: 'v1/cms/' })
plugin.getBasePath() // '/v1/cms'
plugin.getDisplayBasePath() // '/v1/cms'
plugin.getCatchAllRoute() // '/v1/cms/**'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};