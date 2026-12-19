import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-nitro/Classes/CmsNitroBasePathAbstract - Lớp trừu tượng đường dẫn gốc`}),`
`,c.jsx(n.h1,{id:`lớp-cmsnitrobasepathabstract`,children:`Lớp CmsNitroBasePathAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsNitroBasePathAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),` dùng để tập trung hóa việc chuẩn hóa và lưu trữ `,c.jsx(n.code,{children:`basePath`}),` và `,c.jsx(n.code,{children:`displayBasePath`}),` cho các trình dựng router và plugin Vite của CMS (như `,c.jsx(n.code,{children:`CmsNitroRouter`}),` và `,c.jsx(n.code,{children:`CmsUiNitroVitePlugin`}),`).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Một điểm chuẩn hóa duy nhất`}),` — ủy quyền việc làm sạch `,c.jsx(n.code,{children:`basePath`}),` (`,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, chuỗi khoảng trắng, dấu gạch chéo lặp hoặc ở cuối) cho `,c.jsx(n.code,{children:`resolveCmsBasePath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tách biệt route và hiển thị`}),` — lưu `,c.jsx(n.code,{children:`basePath`}),` (`,c.jsx(n.code,{children:`''`}),` cho gốc `,c.jsx(n.code,{children:`'/'`}),` để mẫu `,c.jsx(n.code,{children:"`${basePath}/**`"}),` không tạo dấu gạch chéo kép) cùng với `,c.jsx(n.code,{children:`displayBasePath`}),` (`,c.jsx(n.code,{children:`'/'`}),` cho gốc `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái thực thể bất biến`}),` — cung cấp các trường `,c.jsx(n.code,{children:`protected readonly`}),` cho lớp con và các getter chỉ đọc mà không làm biến đổi tùy chọn đầu vào.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new Subclass(options?: CmsNitroBasePathConfig)
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroBasePathConfig`}),` — Đối tượng cấu hình với tiền tố `,c.jsx(n.code,{children:`basePath`}),` tùy chọn (`,c.jsx(n.code,{children:`basePath?: string | null`}),`, mặc định là `,c.jsx(n.code,{children:`'/api/cms'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBasePath(): string`}),` — Trả về tiền tố đường dẫn URL đã chuẩn hóa dùng cho đăng ký và gắn route (`,c.jsx(n.code,{children:`''`}),` khi cấu hình là `,c.jsx(n.code,{children:`'/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDisplayBasePath(): string`}),` — Trả về đường dẫn gốc dùng để hiển thị (`,c.jsx(n.code,{children:`'/'`}),` khi cấu hình là `,c.jsx(n.code,{children:`'/'`}),`, ngược lại trùng với `,c.jsx(n.code,{children:`getBasePath()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroBasePathAbstract } from '@dxtmisha/cms-nitro'

class CustomCmsPlugin extends CmsNitroBasePathAbstract {
  getCatchAllRoute(): string {
    return \`\${this.basePath}/**\`
  }
}

const plugin = new CustomCmsPlugin({ basePath: 'v1/cms/' })
plugin.getBasePath() // '/v1/cms'
plugin.getDisplayBasePath() // '/v1/cms'
plugin.getCatchAllRoute() // '/v1/cms/**'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};