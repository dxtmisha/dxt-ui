import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/getNameDirByPaths - Lấy tên thư mục cuối cùng`}),`
`,c.jsx(n.h1,{id:`getnamedirbypaths`,children:c.jsx(n.code,{children:`getNameDirByPaths`})}),`
`,c.jsx(n.p,{children:`Hàm trả về tên của thư mục cuối cùng từ mảng các đoạn đường dẫn được cung cấp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`paths: PropertiesFilePath`}),` — một mảng các đoạn đường dẫn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — tên của thư mục cuối cùng.`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm kết hợp các đoạn đường dẫn được cung cấp bằng cách sử dụng `,c.jsx(n.code,{children:`PropertiesFile.joinPath`}),`, sau đó chia chúng lại thành các đoạn thư mục bằng cách sử dụng `,c.jsx(n.code,{children:`PropertiesFile.splitForDir`}),` và trả về phần tử cuối cùng của mảng kết quả.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getNameDirByPaths } from '@dxtmisha/scripts'

getNameDirByPaths(['src', 'components', 'button']) // 'button'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};