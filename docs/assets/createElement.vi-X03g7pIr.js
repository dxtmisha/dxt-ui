import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/createElement - Tạo phần tử HTML`}),`
`,c.jsx(t.h1,{id:`createelement`,children:c.jsx(t.code,{children:`createElement`})}),`
`,c.jsx(t.p,{children:`Trong môi trường trình duyệt, tạo một phần tử HTML mới với thẻ được chỉ định và chèn nó vào cây DOM.`}),`
`,c.jsxs(t.p,{children:[`Hàm này kiểm tra sự tồn tại của môi trường DOM thông qua `,c.jsx(t.code,{children:`isDomRuntime()`}),`. Nếu mã không chạy trong trình duyệt (ví dụ: trên máy chủ trong quá trình SSR), hàm sẽ trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo (SSR):`}),` Khi chạy trên máy chủ, hàm luôn trả về `,c.jsx(t.code,{children:`undefined`}),`. Nếu bạn sử dụng nó trong logic hiển thị của component, nó có thể dẫn đến lỗi không khớp hydration (hydration mismatch). Bạn nên gọi hàm này trong các hook vòng đời chỉ chạy trên client (ví dụ: `,c.jsx(t.code,{children:`onMounted`}),` trong Vue hoặc `,c.jsx(t.code,{children:`useEffect`}),` trong React).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parentElement?: Element | DocumentFragment | null`}),` — Nút DOM cha (`,c.jsx(t.code,{children:`Element`}),` hoặc `,c.jsx(t.code,{children:`DocumentFragment`}),`) sẽ chứa nút DOM mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tagName: string = 'div'`}),` — Chuỗi xác định loại phần tử sẽ được tạo (mặc định là `,c.jsx(t.code,{children:`'div'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Partial<T> | Record<string, unknown> | ((element: T) => void) | null`}),` — Một đối tượng chứa các thuộc tính cho phần tử (ví dụ: `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`className`}),`, trình xử lý sự kiện), hoặc một hàm callback để tùy chỉnh cấu hình cho phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`referenceElement?: Node | null`}),` — Nút mà phía trước nó sẽ chèn phần tử mới. Nếu không được đặt (hoặc truyền `,c.jsx(t.code,{children:`null`}),`), phần tử sẽ được chèn vào cuối các nút con của thẻ mẹ (`,c.jsx(t.code,{children:`appendChild`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Các giá trị hàm trong đối tượng `,c.jsx(t.code,{children:`options`}),` được gọi ngay như các hàm factory. Để gán chính hàm đó, chẳng hạn trình xử lý sự kiện, hãy bọc nó trong một hàm khác: `,c.jsx(t.code,{children:`onclick: () => handler`}),`. Trong callback khởi tạo `,c.jsx(t.code,{children:`options`}),`, có thể gán trình xử lý trực tiếp: `,c.jsx(t.code,{children:`element.onclick = handler`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`T | undefined`}),` — Phần tử HTML đã được tạo, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu môi trường DOM không khả dụng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createElement } from '@dxtmisha/functional-basic'

const container = document.getElementById('app')

// Tạo phần tử với đối tượng thuộc tính
const btn = createElement(container, 'button', {
  className: 'primary-btn',
  textContent: 'Nhấn vào tôi',
  onclick: () => () => alert('Đã nhấn!')
})

// Cấu hình tùy chỉnh thông qua hàm
createElement(container, 'span', (el) => {
  el.style.color = 'red'
  el.dataset.customId = '123'
  el.textContent = 'Văn bản lỗi'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};