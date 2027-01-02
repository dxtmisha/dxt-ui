import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isIntegerBetween - Kiểm tra lọt khe số nguyên`}),`
`,c.jsx(t.h1,{id:`isintegerbetween`,children:c.jsx(t.code,{children:`isIntegerBetween`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem một số có thuộc khoảng nửa mở được xác định bởi `,c.jsx(t.code,{children:`between`}),` hay không.`]}),`
`,c.jsxs(t.p,{children:[`Cận dưới là `,c.jsx(t.code,{children:`Math.floor(between)`}),`, làm tròn về âm vô cực. Khoảng bao gồm cận dưới và không bao gồm cận trên. Nếu một trong hai đối số là `,c.jsx(t.code,{children:`NaN`}),` hoặc vô cực, hàm trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Tóm tắt công thức toán học: `,c.jsx(t.code,{children:`floor(between) <= value < floor(between) + 1`})]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — Trị giá được điền lên để kiểm thử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`between: number`}),` — Con số chủ đạo để ấn định khoanh vùng phạm vi (qua áp dụng thuật toán làm tròn xuống).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu giá trị thuộc khoảng đã xác định, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isIntegerBetween } from '@dxtmisha/functional-basic'

// Không gian kẹp: [5, 6)
console.log(isIntegerBetween(5.2, 5.8)) // true (Math.floor(5.8) = 5)
console.log(isIntegerBetween(5.99, 5))  // true
console.log(isIntegerBetween(6, 5))     // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};