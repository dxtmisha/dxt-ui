import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/toBind - Hợp nhất thuộc tính sâu`}),`
`,c.jsx(t.h1,{id:`tobind`,children:c.jsx(t.code,{children:`toBind`})}),`
`,c.jsxs(t.p,{children:[`Hợp nhất hai đối tượng thuộc tính trong khi xử lý thông minh các thuộc tính `,c.jsx(t.code,{children:`class`}),` và `,c.jsx(t.code,{children:`style`}),`. Nếu cả hai đối tượng đều chứa class hoặc style, chúng sẽ được kết hợp thành một mảng để tránh bị ghi đè. Các thuộc tính khác từ đối tượng thứ hai (`,c.jsx(t.code,{children:`value`}),`) sẽ ghi đè lên các thuộc tính trong đối tượng thứ nhất (`,c.jsx(t.code,{children:`extra`}),`).`]}),`
`,c.jsx(t.h3,{id:`cơ-chế-hoạt-động-cơ-chế-hợp-nhất`,children:`Cơ chế hoạt động (Cơ chế hợp nhất)`}),`
`,c.jsx(t.p,{children:`Hàm nhận hai đối tượng và trả về một đối tượng mới bằng cách hợp nhất các thuộc tính của chúng theo các quy tắc sau:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thuộc tính tiêu chuẩn:`}),` Các thuộc tính từ đối tượng thứ hai (`,c.jsx(t.code,{children:`value`}),`) sẽ ghi đè các thuộc tính có cùng tên từ đối tượng thứ nhất (`,c.jsx(t.code,{children:`extra`}),`). Đây là hành vi tiêu chuẩn của toán tử spread (`,c.jsx(t.code,{children:`...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Thuộc tính `,c.jsx(t.code,{children:`class`}),`:`]}),` Nếu thuộc tính `,c.jsx(t.code,{children:`class`}),` chỉ có mặt trong `,c.jsx(t.strong,{children:`một`}),` trong các đối tượng, nó sẽ được giữ nguyên. Tuy nhiên, nếu class được chỉ định ở `,c.jsx(t.strong,{children:`cả hai`}),` đối tượng, hàm sẽ không ghi đè chúng; thay vào đó, nó kết hợp chúng thành một mảng `,c.jsx(t.code,{children:`[extra.class, value.class]`}),`. Điều này giúp đảm bảo tất cả các class được truyền vào thành phần đều được giữ lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Thuộc tính `,c.jsx(t.code,{children:`style`}),`:`]}),` Hoạt động tương tự như các class. Sự hiện diện của style trong cả hai đối tượng sẽ dẫn đến việc chúng được kết hợp thành một mảng `,c.jsx(t.code,{children:`[extra.style, value.style]`}),`, điều này cần thiết để áp dụng style chính xác trong Vue.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?: ItemList`}),` — Đối tượng thuộc tính cơ sở (ví dụ: thuộc tính mặc định hoặc nội bộ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ItemList`}),` — Đối tượng thuộc tính cần hợp nhất vào cơ sở (ví dụ: thuộc tính do người dùng cung cấp).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ConstrBind<R>`}),` — Đối tượng thuộc tính đã được hợp nhất.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toBind } from '@dxtmisha/functional'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};