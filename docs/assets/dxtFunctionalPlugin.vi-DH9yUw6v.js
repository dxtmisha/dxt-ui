import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/dxtFunctionalPlugin - Khởi tạo thống nhất`}),`
`,c.jsx(n.h1,{id:`dxtfunctionalplugin`,children:c.jsx(n.code,{children:`dxtFunctionalPlugin`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtFunctionalPlugin`}),` là một plugin cho Vue 3 được thiết kế để tập trung hóa cấu hình và khởi tạo cho tất cả các dịch vụ tính năng (`,c.jsx(n.code,{children:`Api`}),`, `,c.jsx(n.code,{children:`Translate`}),`, `,c.jsx(n.code,{children:`Icons`}),`, `,c.jsx(n.code,{children:`Meta`}),`) trong ứng dụng của bạn. Nó đảm bảo các đối tượng đơn lẻ (singleton) được thiết lập đúng cách trước khi gắn kết (mount) ứng dụng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Các tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: FunctionalPluginOptions`}),` — Đối tượng cấu hình cho các dịch vụ tính năng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Plugin<[options?: FunctionalPluginOptions]>`}),` — Một đối tượng plugin Vue tích hợp logic tính năng cốt lõi vào ứng dụng.`]}),`
`,c.jsx(n.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsxs(n.p,{children:[`Thêm plugin vào ứng dụng Vue của bạn trong `,c.jsx(n.code,{children:`main.ts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(dxtFunctionalPlugin, {
  api: { urlRoot: 'https://api.example.com' },
  metaSuffix: ' | Ứng dụng của tôi',
  router
})

app.mount('#app')
`})}),`
`,c.jsx(n.h2,{id:`luồng-khởi-tạo`,children:`Luồng khởi tạo`}),`
`,c.jsx(n.p,{children:`Khi plugin được cài đặt, nó thực hiện các bước sau theo thứ tự:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Api`}),`: Gọi `,c.jsx(n.code,{children:`Api.setConfig()`}),` với `,c.jsx(n.code,{children:`ApiConfig`}),` được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Translate`}),`: Gọi `,c.jsx(n.code,{children:`Translate.setConfig()`}),` với `,c.jsx(n.code,{children:`TranslateConfig`}),` được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Geo`}),`: Cấu hình vị trí địa lý hoặc ngôn ngữ mặc định thông qua `,c.jsx(n.code,{children:`GeoRef.setValueDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Icons`}),`: Gọi `,c.jsx(n.code,{children:`Icons.setConfig()`}),` với `,c.jsx(n.code,{children:`IconsConfig`}),` và `,c.jsx(n.code,{children:`MediaSocial.addIcons()`}),` với `,c.jsx(n.code,{children:`InputSocialIcons`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Meta`}),`: Cấu hình hậu tố cho tiêu đề thông qua `,c.jsx(n.code,{children:`useMeta().setSuffix()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Router`}),`: Đăng ký router vào `,c.jsx(n.code,{children:`RouterItemRef`}),`, giúp có thể truy cập toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ErrorCenter`}),`: Cấu hình nguyên nhân lỗi (`,c.jsx(n.code,{children:`ErrorCenter.addList()`}),`), trình xử lý lỗi (`,c.jsx(n.code,{children:`ErrorCenter.addHandlerList()`}),`) và hàm gọi lại khi xảy ra lỗi (`,c.jsx(n.code,{children:`ErrorCenter.addCallback()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ComponentStorage`}),`: Đăng ký danh sách các component Vue kèm thuộc tính mặc định thông qua `,c.jsx(n.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`executeUseGlobalInit`}),`: Kích hoạt quá trình khởi tạo hàng loạt cho tất cả các đối tượng đơn lẻ được định nghĩa thông qua `,c.jsx(n.code,{children:`executeUseGlobal`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.p,{children:`Plugin sử dụng các giao diện (interface) sau để cấu hình:`}),`
`,c.jsx(n.h3,{id:`functionalpluginoptions`,children:c.jsx(n.code,{children:`FunctionalPluginOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — Cấu hình cho phiên bản `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — Cấu hình cho dịch vụ dịch thuật `,c.jsx(n.code,{children:`Translate`}),` toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location?: string | (() => string)`}),` — Mã vị trí địa lý hoặc ngôn ngữ mặc định cho `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — Cấu hình cho cơ sở dữ liệu biểu tượng `,c.jsx(n.code,{children:`Icons`}),` toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`iconsSocial?: InputSocialIcons`}),` — Cấu hình biểu tượng mạng xã hội cho `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — Chuỗi hậu tố sẽ được thêm vào tất cả tiêu đề trang được thiết lập thông qua `,c.jsx(n.code,{children:`useMeta()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — Thực thể Vue Router. Nếu bỏ qua, plugin sẽ cố gắng lấy nó từ `,c.jsx(n.code,{children:`app.config.globalProperties.$router`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — Danh sách các nguyên nhân lỗi định trước cho `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorHandlers?: ErrorCenterHandlerList`}),` — Danh sách các trình xử lý lỗi cho `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCallbacks?: readonly ErrorCenterHandlerCallback[]`}),` — Danh sách các hàm gọi lại khi xảy ra lỗi cho `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: ComponentStorageList`}),` — Danh sách các component Vue cần đăng ký vào kho lưu trữ `,c.jsx(n.code,{children:`ComponentStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apiconfig`,children:c.jsx(n.code,{children:`ApiConfig`})}),`
`,c.jsx(n.p,{children:`Giao diện cấu hình cho dịch vụ API:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`urlRoot?: string`}),` — URL cơ sở cho các yêu cầu API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề mặc định cho tất cả yêu cầu API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault?: Record<string, any>`}),` — Dữ liệu yêu cầu mặc định được gửi kèm theo mỗi yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — Hook được gọi trước mỗi yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — Hook được gọi sau mỗi yêu cầu.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`translateconfig`,children:c.jsx(n.code,{children:`TranslateConfig`})}),`
`,c.jsx(n.p,{children:`Giao diện cấu hình cho dịch vụ dịch thuật:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — URL đến script chứa dữ liệu dịch thuật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsName?: string`}),` — Tên khóa trong bộ nhớ cục bộ hoặc trạng thái cho bản dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readApi?: boolean`}),` — Cờ đọc các bản dịch từ API.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`iconsconfig`,children:c.jsx(n.code,{children:`IconsConfig`})}),`
`,c.jsx(n.p,{children:`Giao diện cấu hình cho cơ sở dữ liệu biểu tượng:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — URL cơ sở để lấy các tài nguyên biểu tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: Record<string, IconsItem>`}),` — Đối tượng ánh xạ tên biểu tượng với nội dung SVG hoặc bộ nạp của chúng.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};