import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/getRandomText - Tạo văn bản ngẫu nhiên`}),`
`,c.jsx(t.h1,{id:`getrandomtext`,children:c.jsx(t.code,{children:`getRandomText`})}),`
`,c.jsx(t.p,{children:`Tạo một chuỗi bao gồm số lượng ngẫu nhiên các "từ". Từ ở đây là một chuỗi liên tiếp các ký tự giống nhau với độ dài cụ thể. Hàm này hữu ích trong việc làm dữ liệu giả (placeholder) cho giao diện, nó mô phỏng cách dàn trang chữ thật mà không bị ảnh hưởng bởi ngữ nghĩa hoặc rào cản ngôn ngữ.`}),`
`,c.jsxs(t.p,{children:[`Hàm này được xây dựng dựa trên các tiện ích `,c.jsx(t.code,{children:`random`}),` (để lấy ngẫu nhiên các giá trị số) và `,c.jsx(t.code,{children:`strFill`}),` (để lặp ký tự theo độ dài thành một từ).`]}),`
`,c.jsxs(t.p,{children:[`Mỗi từ lặp lại biểu diễn chuỗi của `,c.jsx(t.code,{children:`symbol`}),`; các giới hạn độ dài là số lần lặp. Với giá trị nhiều ký tự như `,c.jsx(t.code,{children:`'ab'`}),`, ba lần lặp tạo ra `,c.jsx(t.code,{children:`'ababab'`}),`. Symbol null tạo các từ rỗng nhưng vẫn giữ dấu cách phân tách. Symbol undefined dùng giá trị mặc định `,c.jsx(t.code,{children:`'#'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number`}),` — (Tùy chọn) Số lượng từ tối thiểu của chuỗi trả về. Mặc định là `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number`}),` — (Tùy chọn) Số lượng từ tối đa của chuỗi trả về. Mặc định là `,c.jsx(t.code,{children:`10`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`symbol?: unknown`}),` — (Tùy chọn) Giá trị được lặp trong mỗi từ và chuyển đổi qua `,c.jsx(t.code,{children:`strFill`}),`. Mặc định là `,c.jsx(t.code,{children:`'#'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthMin?: number`}),` — (Tùy chọn) Số lần lặp tối thiểu trong mỗi từ. Mặc định là `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthMax?: number`}),` — (Tùy chọn) Số lần lặp tối đa trong mỗi từ. Mặc định là `,c.jsx(t.code,{children:`12`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Một chuỗi được tạo bằng các từ cách nhau bởi khoảng trắng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getRandomText } from '@dxtmisha/functional-basic'

// Tạo ra từ 2 tới 5 từ bằng ký tự '#'
// Độ dài mỗi từ trong khoảng 2 tới 12 ký tự
console.log(getRandomText(2, 5)) // '#### ## #######'

// Số lượng từ cố định (3) với một ký tự cụ thể ('*')
// Độ dài từ khóa cứng là 5 ký tự
console.log(getRandomText(3, 3, '*', 5, 5)) // '***** ***** *****'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};