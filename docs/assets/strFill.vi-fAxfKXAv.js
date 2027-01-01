import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/strFill - Tạo chuỗi được điền giá trị`}),`
`,c.jsx(t.h1,{id:`strfill`,children:c.jsx(t.code,{children:`strFill`})}),`
`,c.jsxs(t.p,{children:[`Trả về biểu diễn chuỗi của `,c.jsx(t.code,{children:`value`}),` được lặp lại `,c.jsx(t.code,{children:`count`}),` lần. `,c.jsx(t.code,{children:`count`}),` là số lần lặp, nên `,c.jsx(t.code,{children:`strFill('ab', 3)`}),` trả về `,c.jsx(t.code,{children:`'ababab'`}),` có độ dài 6.`]}),`
`,c.jsxs(t.p,{children:[`Giá trị nullish trở thành chuỗi rỗng; các giá trị khác được chuyển đổi bằng `,c.jsx(t.code,{children:`String()`}),`. Số lần lặp mặc định là `,c.jsx(t.code,{children:`0`}),`. Phần thập phân của count bị cắt về phía 0 và `,c.jsx(t.code,{children:`NaN`}),` được coi là `,c.jsx(t.code,{children:`0`}),`. Giống `,c.jsx(t.code,{children:`String.prototype.repeat`}),` gốc, số lần lặp âm sau khi cắt hoặc vô hạn sẽ gây `,c.jsx(t.code,{children:`RangeError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — giá trị được chuyển đổi thành chuỗi rồi lặp lại; giá trị nullish trở thành `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`count?: number`}),` — số lần lặp; mặc định là `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — một chuỗi được điền với giá trị đã chỉ định.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { strFill } from '@dxtmisha/functional-basic'

const string = strFill('a', 3)
console.log(string) // 'aaa'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};