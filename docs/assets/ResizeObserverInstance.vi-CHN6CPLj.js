import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ResizeObserverInstance - Bộ theo dõi kích thước dùng chung`}),`
`,c.jsx(t.h1,{id:`lớp-resizeobserverinstance`,children:`Lớp ResizeObserverInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ResizeObserverInstance`}),` là `,c.jsxs(t.strong,{children:[`trình quản lý an toàn với SSR, dùng chung một `,c.jsx(t.code,{children:`ResizeObserver`})]}),` cho nhiều subscriber. Cập nhật được xử lý một lần mỗi khung hình, tách riêng pha đọc và pha ghi để tránh layout thrashing.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance(): ResizeObserverInstance`}),` — instance dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`observe(target, subscriber) / unobserve(target, subscriber)`}),` — đăng ký và hủy đăng ký với phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sync(currentTargets, nextTargets, subscriber)`}),` — đồng bộ tập phần tử đang theo dõi với tập mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unobserveAll(currentTargets, subscriber)`}),` — gỡ subscriber khỏi mọi phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cancel(subscriber)`}),` — bỏ subscriber khỏi hàng đợi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disconnect()`}),` — ngắt observer và xóa hàng đợi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`subscriber`,children:`Subscriber`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ResizeObserverBatchItem`}),` gồm `,c.jsx(t.code,{children:`measure(): boolean`}),` để đọc DOM và `,c.jsx(t.code,{children:`apply(): void`}),` để ghi kết quả.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ResizeObserverInstance } from '@dxtmisha/constructor'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};