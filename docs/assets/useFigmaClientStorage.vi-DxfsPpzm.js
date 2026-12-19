import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaClientStorage - Quản lý bộ nhớ client`}),`
`,c.jsx(n.h1,{id:`usefigmaclientstorage`,children:c.jsx(n.code,{children:`useFigmaClientStorage`})}),`
`,c.jsxs(n.p,{children:[`Một lớp bọc phản hồi cho bộ nhớ client của Figma. Nó đồng bộ hóa một Vue `,c.jsx(n.code,{children:`shallowRef`}),` với `,c.jsx(n.code,{children:`clientStorage`}),` của plugin, cho phép lưu trữ dữ liệu bền vững trên máy tính của người dùng với các cập nhật tự động.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên khóa trong bộ nhớ client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T`}),` — Giá trị mặc định nếu không tìm thấy dữ liệu trong bộ nhớ.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<T | undefined>`}),` — Một tham chiếu phản hồi đến giá trị được lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — Một giá trị logic phản hồi cho biết liệu quá trình lấy dữ liệu ban đầu có đang diễn ra hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaClientStorage } from '@dxtmisha/figma-ref'

const { item: theme, loading } = useFigmaClientStorage('app-theme', 'light')

// Các cập nhật cho theme.value sẽ tự động được lưu vào clientStorage của Figma
theme.value = 'dark'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};