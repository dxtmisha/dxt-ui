import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/run - Thực thi lệnh gói`}),`
`,c.jsx(n.h1,{id:`run`,children:c.jsx(n.code,{children:`run`})}),`
`,c.jsx(n.p,{children:`Hàm bất đồng bộ để thực thi một lệnh shell bên trong thư mục làm việc của gói được chỉ định.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageFile: PackageFile`}),` — Đối tượng biểu diễn tệp gói cung cấp tên gói và đường dẫn thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — Chuỗi lệnh shell cần thực thi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`showStdout: boolean`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`false`}),`)`]}),` Cờ hiển thị `,c.jsx(n.code,{children:`stdout`}),` ra console.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`showStderr: boolean`}),` — `,c.jsxs(n.em,{children:[`(tùy chọn, mặc định `,c.jsx(n.code,{children:`false`}),`)`]}),` Cờ hiển thị `,c.jsx(n.code,{children:`stderr`}),` ra console.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu lệnh hoàn thành thành công (exit code 0), hoặc `,c.jsx(n.code,{children:`false`}),` nếu phát sinh lỗi.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm thực thi lệnh bất đồng bộ thông qua `,c.jsx(n.code,{children:`child_process.exec`}),` bên trong thư mục gói `,c.jsx(n.code,{children:`packageFile.getDir()`}),`. Khi xảy ra lỗi, hàm sẽ bắt ngoại lệ, ghi log lỗi và trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageFile, run } from '@dxtmisha/scripts'

const packageFile = new PackageFile(['packages', 'core'])
const success = await run(packageFile, 'npm run build', true, true)

if (success) {
  console.log('Biên dịch gói thành công')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};