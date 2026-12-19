import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useTranslateRef - Bản địa hóa và dịch thuật`}),`
`,c.jsx(n.h1,{id:`usetranslateref`,children:c.jsx(n.code,{children:`useTranslateRef`})}),`
`,c.jsx(n.p,{children:`Composable để lấy các bản dịch phản ứng dựa trên các khóa hoặc một mảng các khóa. Nó tự động cập nhật khi ngôn ngữ của ứng dụng thay đổi.`}),`
`,c.jsxs(n.p,{children:[`Các cập nhật ref lỗi thời bị bỏ qua sau khi đổi ngôn ngữ. `,c.jsx(n.code,{children:`TranslateInstance`}),` cũng giữ ngôn ngữ và vị trí ban đầu của mỗi lần tải: tập tin đến muộn của ngôn ngữ trước không thể ghi đè bộ nhớ đệm của mã vùng hiện tại, kể cả với các hook mới tạo.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends (string | string[])[]`}),` — một mảng các khóa hoặc bộ khóa để dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateInstance?: TranslateInstance`}),` — thực thể `,c.jsx(n.code,{children:`TranslateInstance`}),` tùy chỉnh (mặc định là `,c.jsx(n.code,{children:`Translate.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ShallowRef<TranslateList<T>>`}),` — một tham chiếu phản ứng nông chứa các văn bản đã dịch.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useTranslateRef, t } from '@dxtmisha/functional'

// Cách sử dụng cơ bản
const translations = useTranslateRef(['home.title', 'home.description'])

// Sử dụng viết tắt 't'
const labels = t(['button.save', 'button.cancel'])

// Trong template: <h1>{{ translations['home.title'] }}</h1>
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};