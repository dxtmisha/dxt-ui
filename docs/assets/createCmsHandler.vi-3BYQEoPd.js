import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-nitro/Functions/createCmsHandler - Trình xử lý catch-all CMS Nitro`}),`
`,c.jsx(t.h1,{id:`createcmshandler`,children:c.jsx(t.code,{children:`createCmsHandler`})}),`
`,c.jsxs(t.p,{children:[`Tạo trình xử lý sự kiện catch-all Nitro khởi tạo lười (lazy), khởi dựng `,c.jsx(t.code,{children:`CmsNitroRouter`}),` ở yêu cầu đầu tiên bằng `,c.jsx(t.code,{children:`useRuntimeConfig().cms`}),` và lưu cache bộ xử lý router trong closure riêng.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười`}),`: Trì hoãn việc đọc `,c.jsx(t.code,{children:`useRuntimeConfig()`}),` và tạo `,c.jsx(t.code,{children:`CmsNitroRouter`}),` cho đến khi có yêu cầu HTTP đầu tiên, đảm bảo cấu hình runtime của Nitro đã sẵn sàng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu cache theo closure`}),`: Giữ `,c.jsx(t.code,{children:`cachedBasePath`}),` và `,c.jsx(t.code,{children:`cachedHandler`}),` cục bộ trong closure của hàm (không dùng biến toàn cục cấp module) và tự động dựng lại router nếu `,c.jsx(t.code,{children:`runtimeConfig.cms?.basePath`}),` thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền yêu cầu`}),`: Chuyển từng `,c.jsx(t.code,{children:`H3Event`}),` đến `,c.jsx(t.code,{children:`router.handler(event)`}),`, trả về `,c.jsx(t.code,{children:`CmsApiResponse`}),` của CMS hoặc `,c.jsx(t.code,{children:`404`}),` cho đường dẫn/phương thức không khớp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`EventHandlerWithFetch<EventHandlerRequest, unknown>`}),` — Trình xử lý sự kiện Nitro / H3 sẵn sàng export từ route catch-all hoặc điểm vào (`,c.jsx(t.code,{children:`src/handler.ts`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createCmsHandler } from '@dxtmisha/cms-nitro'

// Export làm trình xử lý route catch-all của Nitro
export default /* #__PURE__ */ createCmsHandler()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};