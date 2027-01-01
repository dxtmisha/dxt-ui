import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi và Định dạng/replaceCurrencySymbol - Thống nhất ký hiệu tiền tệ`}),`
`,c.jsx(t.h1,{id:`replacecurrencysymbol`,children:c.jsx(t.code,{children:`replaceCurrencySymbol`})}),`
`,c.jsxs(t.p,{children:[`Thay ký hiệu tiền tệ trong chuỗi đã định dạng để kết quả `,c.jsx(t.code,{children:`Intl`}),` của trình duyệt khớp với máy chủ. Quy tắc thay thế lấy từ `,c.jsx(t.code,{children:`currencySymbolList`}),` của `,c.jsx(t.code,{children:`@dxtmisha/media`}),`; một số chỉ áp dụng cho locale nhất định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — chuỗi đã định dạng hoặc ký hiệu tiền tệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location?: string`}),` — locale, ví dụ `,c.jsx(t.code,{children:`en-US`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — chuỗi đã thay ký hiệu; chuỗi rỗng nếu đầu vào rỗng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceCurrencySymbol } from '@dxtmisha/functional-basic'

const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(10)

replaceCurrencySymbol(price, 'en-US')
replaceCurrencySymbol(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};