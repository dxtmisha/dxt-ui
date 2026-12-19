import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/getPackageJson - Lấy nội dung package.json`}),`
`,c.jsx(n.h1,{id:`getpackagejson`,children:c.jsx(n.code,{children:`getPackageJson`})}),`
`,c.jsxs(n.p,{children:[`Hàm trả về nội dung của tệp `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: PropertiesFilePath`}),` — đường dẫn tùy chọn đến thư mục hoặc tệp `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Record<string, any> | undefined`}),` — nội dung của tệp `,c.jsx(n.code,{children:`package.json`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không thể đọc được tệp.`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm sử dụng phương thức `,c.jsx(n.code,{children:`PropertiesFile.readFile`}),` để tải nội dung của tệp `,c.jsx(n.code,{children:`package.json`}),`. Nếu tham số `,c.jsx(n.code,{children:`path`}),` được cung cấp, nó sẽ đọc `,c.jsx(n.code,{children:`package.json`}),` từ vị trí chỉ định; nếu không, nó sẽ đọc `,c.jsx(n.code,{children:`package.json`}),` mặc định được cấu hình.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getPackageJson } from '@dxtmisha/scripts'

const packageJson = getPackageJson()
if (packageJson) {
  console.log(\`Package Name: \${packageJson.name}\`)
}

const customPackageJson = getPackageJson(['packages', 'functional'])
if (customPackageJson) {
  console.log(\`Custom Package Name: \${customPackageJson.name}\`)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};