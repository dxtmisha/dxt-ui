import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/toBind - Hợp nhất thuộc tính sâu`}),`
`,c.jsx(n.h1,{id:`tobind`,children:c.jsx(n.code,{children:`toBind`})}),`
`,c.jsxs(n.p,{children:[`Hợp nhất hai đối tượng thuộc tính trong khi xử lý thông minh các thuộc tính `,c.jsx(n.code,{children:`class`}),` và `,c.jsx(n.code,{children:`style`}),`. Nếu cả hai đối tượng đều chứa class hoặc style, chúng sẽ được kết hợp thành một mảng để tránh bị ghi đè. Các thuộc tính khác từ đối tượng thứ hai (`,c.jsx(n.code,{children:`value`}),`) sẽ ghi đè lên các thuộc tính trong đối tượng thứ nhất (`,c.jsx(n.code,{children:`extra`}),`).`]}),`
`,c.jsx(n.h3,{id:`cơ-chế-hoạt-động-cơ-chế-hợp-nhất`,children:`Cơ chế hoạt động (Cơ chế hợp nhất)`}),`
`,c.jsx(n.p,{children:`Hàm nhận hai đối tượng và trả về một đối tượng mới bằng cách hợp nhất các thuộc tính của chúng theo các quy tắc sau:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thuộc tính tiêu chuẩn:`}),` Các thuộc tính từ đối tượng thứ hai (`,c.jsx(n.code,{children:`value`}),`) sẽ ghi đè các thuộc tính có cùng tên từ đối tượng thứ nhất (`,c.jsx(n.code,{children:`extra`}),`). Đây là hành vi tiêu chuẩn của toán tử spread (`,c.jsx(n.code,{children:`...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Thuộc tính `,c.jsx(n.code,{children:`class`}),`:`]}),` Nếu thuộc tính `,c.jsx(n.code,{children:`class`}),` chỉ có mặt trong `,c.jsx(n.strong,{children:`một`}),` trong các đối tượng, nó sẽ được giữ nguyên. Tuy nhiên, nếu class được chỉ định ở `,c.jsx(n.strong,{children:`cả hai`}),` đối tượng, hàm sẽ không ghi đè chúng; thay vào đó, nó kết hợp chúng thành một mảng `,c.jsx(n.code,{children:`[extra.class, value.class]`}),`. Điều này giúp đảm bảo tất cả các class được truyền vào thành phần đều được giữ lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Thuộc tính `,c.jsx(n.code,{children:`style`}),`:`]}),` Hoạt động tương tự như các class. Sự hiện diện của style trong cả hai đối tượng sẽ dẫn đến việc chúng được kết hợp thành một mảng `,c.jsx(n.code,{children:`[extra.style, value.style]`}),`, điều này cần thiết để áp dụng style chính xác trong Vue.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?: ItemList`}),` — Đối tượng thuộc tính cơ sở (ví dụ: thuộc tính mặc định hoặc nội bộ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ItemList`}),` — Đối tượng thuộc tính cần hợp nhất vào cơ sở (ví dụ: thuộc tính do người dùng cung cấp).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ConstrBind<R>`}),` — Đối tượng thuộc tính đã được hợp nhất.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toBind } from '@dxtmisha/functional'

const base = { class: 'btn', style: { color: 'red' }, id: 'my-btn' }
const mod = { class: 'btn--large', style: { margin: '10px' }, id: 'primary-btn' }

const result = toBind(base, mod)
/* 
Kết quả: { 
  id: 'primary-btn', 
  class: ['btn', 'btn--large'], 
  style: [{ color: 'red' }, { margin: '10px' }] 
}
*/
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};