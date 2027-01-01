import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/run - Thực thi lệnh gói`}),`
`,c.jsx(t.h1,{id:`run`,children:c.jsx(t.code,{children:`run`})}),`
`,c.jsx(t.p,{children:`Hàm bất đồng bộ để thực thi một lệnh shell bên trong thư mục làm việc của gói được chỉ định.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageFile: PackageFile`}),` — Đối tượng biểu diễn tệp gói cung cấp tên gói và đường dẫn thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — Chuỗi lệnh shell cần thực thi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`showStdout: boolean`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`false`}),`)`]}),` Cờ hiển thị `,c.jsx(t.code,{children:`stdout`}),` ra console.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`showStderr: boolean`}),` — `,c.jsxs(t.em,{children:[`(tùy chọn, mặc định `,c.jsx(t.code,{children:`false`}),`)`]}),` Cờ hiển thị `,c.jsx(t.code,{children:`stderr`}),` ra console.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu lệnh hoàn thành thành công (exit code 0), hoặc `,c.jsx(t.code,{children:`false`}),` nếu phát sinh lỗi.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm thực thi lệnh bất đồng bộ thông qua `,c.jsx(t.code,{children:`child_process.exec`}),` bên trong thư mục gói `,c.jsx(t.code,{children:`packageFile.getDir()`}),`. Khi xảy ra lỗi, hàm sẽ bắt ngoại lệ, ghi log lỗi và trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageFile, run } from '@dxtmisha/scripts'

const packageFile = new PackageFile(['packages', 'core'])
const success = await run(packageFile, 'npm run build', true, true)

if (success) {
  console.log('Biên dịch gói thành công')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};