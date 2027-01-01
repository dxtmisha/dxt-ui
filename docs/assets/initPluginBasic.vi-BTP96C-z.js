import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/initPluginBasic - Khởi tạo Plugin Nitro cơ bản`}),`
`,c.jsx(t.h1,{id:`initpluginbasic`,children:c.jsx(t.code,{children:`initPluginBasic`})}),`
`,c.jsx(t.p,{children:`Một hàm khởi tạo cho các khả năng cơ bản trong ứng dụng Nitro. Hiện tại, nó chịu trách nhiệm chính trong việc cấu hình bộ nhớ đệm API bằng cách sử dụng cấu hình được cung cấp.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_?: NitroApp`}),` — Thực thể ứng dụng Nitro (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: NitroAppBasicConfig`}),` — Đối tượng cấu hình.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu`,children:`Các kiểu`}),`
`,c.jsx(t.h3,{id:`nitroappbasicconfig`,children:`NitroAppBasicConfig`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: object`}),` — Cài đặt API.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheStorageKey: string`}),` — tiền tố khóa sẽ được sử dụng trong bộ lưu trữ Nitro cho bộ nhớ đệm (mặc định `,c.jsx(t.code,{children:`Ui_ApiCache`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheStepAgeClearOld: number`}),` — ngưỡng tuổi của bộ nhớ đệm mà sau đó các mục cũ sẽ bị xóa.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default defineNitroPlugin((nitroApp) => {
  initPluginBasic(nitroApp, {
    api: {
      cacheStorageKey: 'my_app_cache',
      cacheStepAgeClearOld: 3600000 // 1 giờ
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};