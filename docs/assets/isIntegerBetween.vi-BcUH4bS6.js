import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Kiểu & Kiểm tra/isIntegerBetween - Kiểm tra lọt khe số nguyên`}),`
`,c.jsx(n.h1,{id:`isintegerbetween`,children:c.jsx(n.code,{children:`isIntegerBetween`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem một số có thuộc khoảng nửa mở được xác định bởi `,c.jsx(n.code,{children:`between`}),` hay không.`]}),`
`,c.jsxs(n.p,{children:[`Cận dưới là `,c.jsx(n.code,{children:`Math.floor(between)`}),`, làm tròn về âm vô cực. Khoảng bao gồm cận dưới và không bao gồm cận trên. Nếu một trong hai đối số là `,c.jsx(n.code,{children:`NaN`}),` hoặc vô cực, hàm trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Tóm tắt công thức toán học: `,c.jsx(n.code,{children:`floor(between) <= value < floor(between) + 1`})]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Trị giá được điền lên để kiểm thử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`between: number`}),` — Con số chủ đạo để ấn định khoanh vùng phạm vi (qua áp dụng thuật toán làm tròn xuống).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu giá trị thuộc khoảng đã xác định, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isIntegerBetween } from '@dxtmisha/functional-basic'

// Không gian kẹp: [5, 6)
console.log(isIntegerBetween(5.2, 5.8)) // true (Math.floor(5.8) = 5)
console.log(isIntegerBetween(5.99, 5))  // true
console.log(isIntegerBetween(6, 5))     // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};