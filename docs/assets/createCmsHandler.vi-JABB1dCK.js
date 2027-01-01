import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/createCmsHandler - Trình xử lý catch-all CMS Nitro`}),`
`,c.jsx(n.h1,{id:`createcmshandler`,children:c.jsx(n.code,{children:`createCmsHandler`})}),`
`,c.jsxs(n.p,{children:[`Tạo trình xử lý sự kiện catch-all Nitro khởi tạo lười (lazy), khởi dựng `,c.jsx(n.code,{children:`CmsNitroRouter`}),` ở yêu cầu đầu tiên bằng `,c.jsx(n.code,{children:`useRuntimeConfig().cms`}),` và lưu cache bộ xử lý router trong closure riêng.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười`}),`: Trì hoãn việc đọc `,c.jsx(n.code,{children:`useRuntimeConfig()`}),` và tạo `,c.jsx(n.code,{children:`CmsNitroRouter`}),` cho đến khi có yêu cầu HTTP đầu tiên, đảm bảo cấu hình runtime của Nitro đã sẵn sàng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu cache theo closure`}),`: Giữ `,c.jsx(n.code,{children:`cachedBasePath`}),` và `,c.jsx(n.code,{children:`cachedHandler`}),` cục bộ trong closure của hàm (không dùng biến toàn cục cấp module) và tự động dựng lại router nếu `,c.jsx(n.code,{children:`runtimeConfig.cms?.basePath`}),` thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ủy quyền yêu cầu`}),`: Chuyển từng `,c.jsx(n.code,{children:`H3Event`}),` đến `,c.jsx(n.code,{children:`router.handler(event)`}),`, trả về `,c.jsx(n.code,{children:`CmsApiResponse`}),` của CMS hoặc `,c.jsx(n.code,{children:`404`}),` cho đường dẫn/phương thức không khớp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`EventHandlerWithFetch<EventHandlerRequest, unknown>`}),` — Trình xử lý sự kiện Nitro / H3 sẵn sàng export từ route catch-all hoặc điểm vào (`,c.jsx(n.code,{children:`src/handler.ts`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createCmsHandler } from '@dxtmisha/cms-nitro'

// Export làm trình xử lý route catch-all của Nitro
export default /* #__PURE__ */ createCmsHandler()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};