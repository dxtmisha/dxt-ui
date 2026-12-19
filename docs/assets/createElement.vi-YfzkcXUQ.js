import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/createElement - Tạo phần tử HTML`}),`
`,c.jsx(n.h1,{id:`createelement`,children:c.jsx(n.code,{children:`createElement`})}),`
`,c.jsx(n.p,{children:`Trong môi trường trình duyệt, tạo một phần tử HTML mới với thẻ được chỉ định và chèn nó vào cây DOM.`}),`
`,c.jsxs(n.p,{children:[`Hàm này kiểm tra sự tồn tại của môi trường DOM thông qua `,c.jsx(n.code,{children:`isDomRuntime()`}),`. Nếu mã không chạy trong trình duyệt (ví dụ: trên máy chủ trong quá trình SSR), hàm sẽ trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo (SSR):`}),` Khi chạy trên máy chủ, hàm luôn trả về `,c.jsx(n.code,{children:`undefined`}),`. Nếu bạn sử dụng nó trong logic hiển thị của component, nó có thể dẫn đến lỗi không khớp hydration (hydration mismatch). Bạn nên gọi hàm này trong các hook vòng đời chỉ chạy trên client (ví dụ: `,c.jsx(n.code,{children:`onMounted`}),` trong Vue hoặc `,c.jsx(n.code,{children:`useEffect`}),` trong React).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parentElement?: Element | DocumentFragment | null`}),` — Nút DOM cha (`,c.jsx(n.code,{children:`Element`}),` hoặc `,c.jsx(n.code,{children:`DocumentFragment`}),`) sẽ chứa nút DOM mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tagName: string = 'div'`}),` — Chuỗi xác định loại phần tử sẽ được tạo (mặc định là `,c.jsx(n.code,{children:`'div'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Partial<T> | Record<string, unknown> | ((element: T) => void) | null`}),` — Một đối tượng chứa các thuộc tính cho phần tử (ví dụ: `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`className`}),`, trình xử lý sự kiện), hoặc một hàm callback để tùy chỉnh cấu hình cho phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`referenceElement?: Node | null`}),` — Nút mà phía trước nó sẽ chèn phần tử mới. Nếu không được đặt (hoặc truyền `,c.jsx(n.code,{children:`null`}),`), phần tử sẽ được chèn vào cuối các nút con của thẻ mẹ (`,c.jsx(n.code,{children:`appendChild`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Các giá trị hàm trong đối tượng `,c.jsx(n.code,{children:`options`}),` được gọi ngay như các hàm factory. Để gán chính hàm đó, chẳng hạn trình xử lý sự kiện, hãy bọc nó trong một hàm khác: `,c.jsx(n.code,{children:`onclick: () => handler`}),`. Trong callback khởi tạo `,c.jsx(n.code,{children:`options`}),`, có thể gán trình xử lý trực tiếp: `,c.jsx(n.code,{children:`element.onclick = handler`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — Phần tử HTML đã được tạo, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu môi trường DOM không khả dụng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createElement } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};