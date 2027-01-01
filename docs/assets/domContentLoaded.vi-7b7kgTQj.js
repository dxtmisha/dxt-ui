import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domContentLoaded - Thực thi callback khi DOMContentLoaded`}),`
`,c.jsx(t.h1,{id:`domcontentloaded`,children:c.jsx(t.code,{children:`domContentLoaded`})}),`
`,c.jsxs(t.p,{children:[`Thực thi một hàm callback khi sự kiện `,c.jsx(t.code,{children:`DOMContentLoaded`}),` được kích hoạt.`]}),`
`,c.jsxs(t.p,{children:[`Nếu DOM đã được tải xong (`,c.jsx(t.code,{children:`document.readyState`}),` là `,c.jsx(t.code,{children:`'interactive'`}),` hoặc `,c.jsx(t.code,{children:`'complete'`}),`) hoặc khi thực thi trong môi trường không có DOM (như SSR khi `,c.jsx(t.code,{children:`isServer`}),` là `,c.jsx(t.code,{children:`true`}),`), hàm callback sẽ được thực thi ngay lập tức. Cũng có thể được gọi mà không cần đối số để đơn giản chờ DOM sẵn sàng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Hàm callback tùy chọn được thực thi khi DOM được tải xong.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isServer = true`}),` — Có thực thi hàm callback trong môi trường không có DOM/SSR hay không (mặc định là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<T>`}),` — Một promise giải quyết với kết quả trả về của hàm callback.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { domContentLoaded } from '@dxtmisha/functional-basic'

// 1. Sử dụng cơ bản với hàm đồng bộ
domContentLoaded(() => {
  console.log('DOM đã sẵn sàng!')
  document.getElementById('app')?.classList.add('ready')
})

// 2. Chờ kết quả của hàm bất đồng bộ
const data = await domContentLoaded(async () => {
  const element = document.querySelector('#content')
  return element?.textContent
})

// 3. Chờ DOM sẵn sàng mà không cần callback
await domContentLoaded()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};