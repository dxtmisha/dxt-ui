import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi và Định dạng/replaceCurrencySymbol - Thống nhất ký hiệu tiền tệ`}),`
`,c.jsx(n.h1,{id:`replacecurrencysymbol`,children:c.jsx(n.code,{children:`replaceCurrencySymbol`})}),`
`,c.jsxs(n.p,{children:[`Thay ký hiệu tiền tệ trong chuỗi đã định dạng để kết quả `,c.jsx(n.code,{children:`Intl`}),` của trình duyệt khớp với máy chủ. Quy tắc thay thế lấy từ `,c.jsx(n.code,{children:`currencySymbolList`}),` của `,c.jsx(n.code,{children:`@dxtmisha/media`}),`; một số chỉ áp dụng cho locale nhất định.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — chuỗi đã định dạng hoặc ký hiệu tiền tệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location?: string`}),` — locale, ví dụ `,c.jsx(n.code,{children:`en-US`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — chuỗi đã thay ký hiệu; chuỗi rỗng nếu đầu vào rỗng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceCurrencySymbol } from '@dxtmisha/functional-basic'

const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(10)

replaceCurrencySymbol(price, 'en-US')
replaceCurrencySymbol(undefined) // ''
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};