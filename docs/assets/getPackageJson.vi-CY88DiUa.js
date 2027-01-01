import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/getPackageJson - Lấy nội dung package.json`}),`
`,c.jsx(t.h1,{id:`getpackagejson`,children:c.jsx(t.code,{children:`getPackageJson`})}),`
`,c.jsxs(t.p,{children:[`Hàm trả về nội dung của tệp `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: PropertiesFilePath`}),` — đường dẫn tùy chọn đến thư mục hoặc tệp `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Record<string, any> | undefined`}),` — nội dung của tệp `,c.jsx(t.code,{children:`package.json`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không thể đọc được tệp.`]}),`
`,c.jsx(t.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm sử dụng phương thức `,c.jsx(t.code,{children:`PropertiesFile.readFile`}),` để tải nội dung của tệp `,c.jsx(t.code,{children:`package.json`}),`. Nếu tham số `,c.jsx(t.code,{children:`path`}),` được cung cấp, nó sẽ đọc `,c.jsx(t.code,{children:`package.json`}),` từ vị trí chỉ định; nếu không, nó sẽ đọc `,c.jsx(t.code,{children:`package.json`}),` mặc định được cấu hình.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getPackageJson } from '@dxtmisha/scripts'

const packageJson = getPackageJson()
if (packageJson) {
  console.log(\`Package Name: \${packageJson.name}\`)
}

const customPackageJson = getPackageJson(['packages', 'functional'])
if (customPackageJson) {
  console.log(\`Custom Package Name: \${customPackageJson.name}\`)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};