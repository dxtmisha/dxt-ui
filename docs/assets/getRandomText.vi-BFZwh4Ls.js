import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/getRandomText - Tạo văn bản ngẫu nhiên`}),`
`,c.jsx(n.h1,{id:`getrandomtext`,children:c.jsx(n.code,{children:`getRandomText`})}),`
`,c.jsx(n.p,{children:`Tạo một chuỗi bao gồm số lượng ngẫu nhiên các "từ". Từ ở đây là một chuỗi liên tiếp các ký tự giống nhau với độ dài cụ thể. Hàm này hữu ích trong việc làm dữ liệu giả (placeholder) cho giao diện, nó mô phỏng cách dàn trang chữ thật mà không bị ảnh hưởng bởi ngữ nghĩa hoặc rào cản ngôn ngữ.`}),`
`,c.jsxs(n.p,{children:[`Hàm này được xây dựng dựa trên các tiện ích `,c.jsx(n.code,{children:`random`}),` (để lấy ngẫu nhiên các giá trị số) và `,c.jsx(n.code,{children:`strFill`}),` (để lặp ký tự theo độ dài thành một từ).`]}),`
`,c.jsxs(n.p,{children:[`Mỗi từ lặp lại biểu diễn chuỗi của `,c.jsx(n.code,{children:`symbol`}),`; các giới hạn độ dài là số lần lặp. Với giá trị nhiều ký tự như `,c.jsx(n.code,{children:`'ab'`}),`, ba lần lặp tạo ra `,c.jsx(n.code,{children:`'ababab'`}),`. Symbol null tạo các từ rỗng nhưng vẫn giữ dấu cách phân tách. Symbol undefined dùng giá trị mặc định `,c.jsx(n.code,{children:`'#'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number`}),` — (Tùy chọn) Số lượng từ tối thiểu của chuỗi trả về. Mặc định là `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number`}),` — (Tùy chọn) Số lượng từ tối đa của chuỗi trả về. Mặc định là `,c.jsx(n.code,{children:`10`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`symbol?: unknown`}),` — (Tùy chọn) Giá trị được lặp trong mỗi từ và chuyển đổi qua `,c.jsx(n.code,{children:`strFill`}),`. Mặc định là `,c.jsx(n.code,{children:`'#'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lengthMin?: number`}),` — (Tùy chọn) Số lần lặp tối thiểu trong mỗi từ. Mặc định là `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lengthMax?: number`}),` — (Tùy chọn) Số lần lặp tối đa trong mỗi từ. Mặc định là `,c.jsx(n.code,{children:`12`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Một chuỗi được tạo bằng các từ cách nhau bởi khoảng trắng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getRandomText } from '@dxtmisha/functional-basic'

// Tạo ra từ 2 tới 5 từ bằng ký tự '#'
// Độ dài mỗi từ trong khoảng 2 tới 12 ký tự
console.log(getRandomText(2, 5)) // '#### ## #######'

// Số lượng từ cố định (3) với một ký tự cụ thể ('*')
// Độ dài từ khóa cứng là 5 ký tự
console.log(getRandomText(3, 3, '*', 5, 5)) // '***** ***** *****'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};