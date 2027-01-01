import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ResizeObserverInstance - Bộ theo dõi kích thước dùng chung`}),`
`,c.jsx(n.h1,{id:`lớp-resizeobserverinstance`,children:`Lớp ResizeObserverInstance`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ResizeObserverInstance`}),` là `,c.jsxs(n.strong,{children:[`trình quản lý an toàn với SSR, dùng chung một `,c.jsx(n.code,{children:`ResizeObserver`})]}),` cho nhiều subscriber. Cập nhật được xử lý một lần mỗi khung hình, tách riêng pha đọc và pha ghi để tránh layout thrashing.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance(): ResizeObserverInstance`}),` — instance dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`observe(target, subscriber) / unobserve(target, subscriber)`}),` — đăng ký và hủy đăng ký với phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sync(currentTargets, nextTargets, subscriber)`}),` — đồng bộ tập phần tử đang theo dõi với tập mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unobserveAll(currentTargets, subscriber)`}),` — gỡ subscriber khỏi mọi phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cancel(subscriber)`}),` — bỏ subscriber khỏi hàng đợi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disconnect()`}),` — ngắt observer và xóa hàng đợi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`subscriber`,children:`Subscriber`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ResizeObserverBatchItem`}),` gồm `,c.jsx(n.code,{children:`measure(): boolean`}),` để đọc DOM và `,c.jsx(n.code,{children:`apply(): void`}),` để ghi kết quả.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ResizeObserverInstance } from '@dxtmisha/constructor'

let width = 0

const subscriber = {
  measure: () => {
    width = element.clientWidth
    return true
  },
  apply: () => element.style.setProperty('--width', \`\${width}px\`)
}

const observer = ResizeObserverInstance.getInstance()

observer.observe(element, subscriber)
observer.unobserve(element, subscriber)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};