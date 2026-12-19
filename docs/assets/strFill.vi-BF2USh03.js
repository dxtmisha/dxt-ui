import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/strFill - Tạo chuỗi được điền giá trị`}),`
`,c.jsx(n.h1,{id:`strfill`,children:c.jsx(n.code,{children:`strFill`})}),`
`,c.jsxs(n.p,{children:[`Trả về biểu diễn chuỗi của `,c.jsx(n.code,{children:`value`}),` được lặp lại `,c.jsx(n.code,{children:`count`}),` lần. `,c.jsx(n.code,{children:`count`}),` là số lần lặp, nên `,c.jsx(n.code,{children:`strFill('ab', 3)`}),` trả về `,c.jsx(n.code,{children:`'ababab'`}),` có độ dài 6.`]}),`
`,c.jsxs(n.p,{children:[`Giá trị nullish trở thành chuỗi rỗng; các giá trị khác được chuyển đổi bằng `,c.jsx(n.code,{children:`String()`}),`. Số lần lặp mặc định là `,c.jsx(n.code,{children:`0`}),`. Phần thập phân của count bị cắt về phía 0 và `,c.jsx(n.code,{children:`NaN`}),` được coi là `,c.jsx(n.code,{children:`0`}),`. Giống `,c.jsx(n.code,{children:`String.prototype.repeat`}),` gốc, số lần lặp âm sau khi cắt hoặc vô hạn sẽ gây `,c.jsx(n.code,{children:`RangeError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — giá trị được chuyển đổi thành chuỗi rồi lặp lại; giá trị nullish trở thành `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`count?: number`}),` — số lần lặp; mặc định là `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — một chuỗi được điền với giá trị đã chỉ định.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { strFill } from '@dxtmisha/functional-basic'

const string = strFill('a', 3)
console.log(string) // 'aaa'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};