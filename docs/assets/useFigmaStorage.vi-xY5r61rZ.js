import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-code/Composables/useFigmaStorage - Quản lý lưu trữ`}),`
`,c.jsx(n.h1,{id:`usefigmastorage`,children:c.jsx(n.code,{children:`useFigmaStorage`})}),`
`,c.jsxs(n.p,{children:[`Composable để quản lý dữ liệu trong `,c.jsx(n.code,{children:`PluginData`}),` của Figma. Nó sử dụng mô hình singleton để đảm bảo rằng nhiều lần gọi với cùng một khóa và node sẽ trả về cùng một thực thể `,c.jsx(n.code,{children:`FigmaStorage`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên khóa duy nhất cho mục lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: PluginDataMixin`}),` — (Tùy chọn) node Figma nơi dữ liệu được lưu trữ. Mặc định là `,c.jsx(n.code,{children:`figma.root`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: number`}),` — (Tùy chọn) thời gian lưu bộ nhớ đệm tính bằng giây (TTL).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FigmaStorage<T>`}),` — một thực thể của lớp `,c.jsx(n.code,{children:`FigmaStorage`}),` để quản lý dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaStorage } from '@dxtmisha/figma-code'

// 1. Khởi tạo lưu trữ cho cài đặt plugin
const settings = useFigmaStorage('settings')

// 2. Truy xuất dữ liệu với giá trị mặc định
const theme = settings.get('dark')

// 3. Cập nhật dữ liệu
settings.set('light')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};