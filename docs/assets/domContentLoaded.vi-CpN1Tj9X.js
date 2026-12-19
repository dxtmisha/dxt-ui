import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/domContentLoaded - Thực thi callback khi DOMContentLoaded`}),`
`,c.jsx(n.h1,{id:`domcontentloaded`,children:c.jsx(n.code,{children:`domContentLoaded`})}),`
`,c.jsxs(n.p,{children:[`Thực thi một hàm callback khi sự kiện `,c.jsx(n.code,{children:`DOMContentLoaded`}),` được kích hoạt.`]}),`
`,c.jsxs(n.p,{children:[`Nếu DOM đã được tải xong (`,c.jsx(n.code,{children:`document.readyState`}),` là `,c.jsx(n.code,{children:`'interactive'`}),` hoặc `,c.jsx(n.code,{children:`'complete'`}),`) hoặc khi thực thi trong môi trường không có DOM (như SSR khi `,c.jsx(n.code,{children:`isServer`}),` là `,c.jsx(n.code,{children:`true`}),`), hàm callback sẽ được thực thi ngay lập tức. Cũng có thể được gọi mà không cần đối số để đơn giản chờ DOM sẵn sàng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Hàm callback tùy chọn được thực thi khi DOM được tải xong.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isServer = true`}),` — Có thực thi hàm callback trong môi trường không có DOM/SSR hay không (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<T>`}),` — Một promise giải quyết với kết quả trả về của hàm callback.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { domContentLoaded } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};