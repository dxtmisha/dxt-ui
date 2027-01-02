import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/1. Chuẩn bị dự án`}),`
`,c.jsx(t.h1,{id:`chuẩn-bị-dự-án`,children:`Chuẩn bị dự án`}),`
`,c.jsxs(t.p,{children:[`Thư viện `,c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` được thiết kế để hoạt động kết hợp với Nitro và Vue 3. Nó đảm bảo sự chuyển đổi mượt mà giữa quá trình render phía server và phía client. Dưới đây là hướng dẫn từng bước để tích hợp thư viện vào dự án của bạn.`]}),`
`,c.jsx(t.h2,{id:`1-cài-đặt-các-phần-phụ-thuộc`,children:`1. Cài đặt các phần phụ thuộc`}),`
`,c.jsx(t.p,{children:`Cài đặt các gói cần thiết. Ngoài bản thân thư viện, bạn sẽ cần Vue 3 và Vue Router:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/nitro-basic vue vue-router
`})}),`
`,c.jsx(t.h2,{id:`2-khởi-tạo-plugin-nitro`,children:`2. Khởi tạo Plugin Nitro`}),`
`,c.jsx(t.p,{children:`Để thiết lập môi trường server cơ bản (ví dụ: lưu đệm API), bạn cần đăng ký một plugin Nitro.`}),`
`,c.jsxs(t.p,{children:[`Tạo tệp `,c.jsx(t.code,{children:`server/plugins/ui.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default definePlugin((nitroApp) => {
  initPluginBasic(nitroApp)
})
`})}),`
`,c.jsx(t.h2,{id:`3-tạo-factory-ứng-dụng-maints`,children:`3. Tạo Factory ứng dụng (main.ts)`}),`
`,c.jsx(t.p,{children:`Tạo một tệp dùng chung để khởi tạo ứng dụng Vue sẽ được sử dụng trên cả server và client.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/main.ts
import { uiCreateApp } from '@dxtmisha/nitro-basic/client'
import App from './App.vue'
import { routes } from './router'

export function createApp() {
  return uiCreateApp(App, {
    appRouter: {
      routes
    }
  })
}
`})}),`
`,c.jsx(t.h2,{id:`4-cấu-hình-điểm-đầu-vào-client`,children:`4. Cấu hình điểm đầu vào Client`}),`
`,c.jsx(t.p,{children:`Trên client, bạn cần chuẩn bị trình tạo định danh và mount ứng dụng.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/entry-client.ts
import { uiBootstrapClient, uiCreateClientApp } from '@dxtmisha/nitro-basic/client'
import { createApp } from './main'

const { app, router, options } = createApp()

// Khởi tạo ID để hydrat hóa
uiBootstrapClient()

// Mount ứng dụng
uiCreateClientApp(app, '#app', router, options)
`})}),`
`,c.jsx(t.h2,{id:`5-cấu-hình-điểm-đầu-vào-server`,children:`5. Cấu hình điểm đầu vào Server`}),`
`,c.jsx(t.p,{children:`Điểm đầu vào server chịu trách nhiệm khởi tạo bộ lưu trữ, header và render HTML.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/entry-server.ts
import { uiBootstrapServer, uiCreateServerApp } from '@dxtmisha/nitro-basic'
import { createApp } from './main'
import template from './templates/main.html?raw' // HTML template

// Khởi tạo server toàn cục
uiBootstrapServer()

export default {
  async fetch(request: Request) {
    const { app, router, options } = createApp()

    const { headers, body } = await uiCreateServerApp(
      app,
      request,
      router,
      options,
      undefined,
      undefined,
      template
    )

    return new Response(body, { headers })
  }
}
`})}),`
`,c.jsx(t.h2,{id:`6-template-html`,children:`6. Template HTML`}),`
`,c.jsxs(t.p,{children:[`Để SSR hoạt động chính xác, thư viện sử dụng một hệ thống nhãn (placeholder) trong template HTML. Hàm `,c.jsx(t.code,{children:`uiCreateServerApp`}),` sẽ tự động thay thế chúng bằng dữ liệu thực tế.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Các nhãn khả dụng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-lang-->`}),` — mã ngôn ngữ của người dùng (ví dụ: `,c.jsx(t.code,{children:`vi`}),`). Được sử dụng trong `,c.jsx(t.code,{children:`<html lang="...">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-title-->`}),` — tiêu đề trang từ `,c.jsx(t.code,{children:`MetaStatic`}),`. Được chèn vào `,c.jsx(t.code,{children:`<title>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-meta-->`}),` — khối các thẻ meta (OG, Twitter, v.v.) từ `,c.jsx(t.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-outlet-->`}),` — chuỗi HTML đã được render của ứng dụng. Thường nằm bên trong `,c.jsx(t.code,{children:`<div id="app">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-teleports-->`}),` — nội dung từ Vue Teleports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-scriptsJson-->`}),` — `,c.jsx(t.strong,{children:`Nhãn cực kỳ quan trọng`}),`. Chứa JSON với dữ liệu hydrat hóa (`,c.jsx(t.code,{children:`ServerStorage`}),`, bộ nhớ đệm API). Phải được đặt trước thẻ đóng `,c.jsx(t.code,{children:`</body>`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Ví dụ `,c.jsx(t.code,{children:`main.html`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<!DOCTYPE html>
<html lang="<!--ssr-lang-->">
<head>
    <meta charset="UTF-8">
    <!--ssr-meta-->
    <title><!--ssr-title--></title>
</head>
<body>
    <div id="app"><!--ssr-outlet--></div>
    
    <div id="teleports"><!--ssr-teleports--></div>
    <!--ssr-scriptsJson-->

    <script type="module" src="/src/entry-client.ts"><\/script>
</body>
</html>
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Nếu không có nhãn `,c.jsx(t.code,{children:`<!--ssr-scriptsJson-->`}),`, dữ liệu nhận được trên server sẽ không được chuyển sang client, dẫn đến lỗi hydrat hóa và các yêu cầu API bị lặp lại.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};