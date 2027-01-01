import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/1. Khởi tạo Plugin`}),`
`,c.jsx(t.h1,{id:`khởi-tạo-plugin-thống-nhất-dxtfunctionalplugin`,children:`Khởi Tạo Plugin Thống Nhất (dxtFunctionalPlugin)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` là một plugin cho Vue 3 dùng để đảm nhiệm mọi thao tác cấu hình tập trung và khởi chạy hàng loạt các dịch vụ cốt lõi (`,c.jsx(t.code,{children:`Api`}),`, `,c.jsx(t.code,{children:`Translate`}),`, `,c.jsx(t.code,{children:`Icons`}),`, `,c.jsx(t.code,{children:`Meta`}),`) bên trong ứng dụng của bạn.`]}),`
`,c.jsx(t.p,{children:`Thay vì phải nhập thủ công từng dịch vụ và cấu hình chúng riêng biệt, bạn chỉ việc gởi một đối tượng cấu hình duy nhất ngay thời điểm ứng dụng khởi động.`}),`
`,c.jsx(t.h2,{id:`khởi-động-nhanh-cài-đặt`,children:`Khởi Động Nhanh (Cài Đặt)`}),`
`,c.jsxs(t.p,{children:[`Trong tệp thông số tĩnh ứng dụng chính của bạn (`,c.jsx(t.code,{children:`main.ts`}),`), hãy gọi phương thức `,c.jsx(t.code,{children:`app.use()`}),`, đưa vào plugin và các lựa chọn cấu hình của bạn. `,c.jsxs(t.strong,{children:[`Lưu ý phải thực thi việc này trước lúc gắn ứng dụng (`,c.jsx(t.code,{children:`app.mount`}),`).`]})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/main.ts
import { createApp } from 'vue'
import { dxtFunctionalPlugin, type FunctionalPluginOptions } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Chuẩn bị cấu hình
const functionalOptions: FunctionalPluginOptions = {
  // Cấu hình máy khách API (Base URL)
  api: { urlRoot: 'https://api.example.com' },
  // Hậu tố được thêm vào sau bất cứ thẻ <title> nào của trang web
  metaSuffix: ' | Ứng Dụng Của Tôi',
  // Truyền đối tượng router để các dịch vụ nhận biết hệ thống điều hướng
  router,
  // Các nguyên nhân lỗi cho trung tâm lỗi
  errorCauses: [
    { code: 'access_denied', message: 'Truy cập bị từ chối' }
  ],
  // Các trình xử lý lỗi
  errorHandlers: [
    {
      group: 'auth',
      handlers: [
        (cause) => console.error('Lỗi xác thực:', cause.message)
      ]
    }
  ]
}

// Bật plugin chức năng
app.use(dxtFunctionalPlugin, functionalOptions)

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`plugin-này-thực-trực-hoạt-động-gì`,children:`Plugin Này Thực Trực Hoạt Động Gì?`}),`
`,c.jsxs(t.p,{children:[`Lúc bạn kích hoạt `,c.jsx(t.code,{children:`app.use(dxtFunctionalPlugin)`}),`, các giải đoạn tuần tự sau sẽ tự động diễn ra:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Khởi Chạy `,c.jsx(t.code,{children:`Api`})]}),`: Thiết lập Base URL, headers mặc định, và các bước logic kiểm duyệt giao thức (hook) qua phương thức `,c.jsx(t.code,{children:`Api.setConfig()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Khởi Chạy `,c.jsx(t.code,{children:`Translate`})]}),`: Áp dụng các cấu hình về ngôn ngữ / dữ liệu từ địa phương để nạp biểu mẫu dịch thuật.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Khởi Chạy `,c.jsx(t.code,{children:`Icons`})]}),`: Kết nối và điều hướng kho lưu trữ các tập SVG hình tượng biểu trưng toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Khởi Chạy `,c.jsx(t.code,{children:`Meta`})]}),`: Khởi thiết lập hậu tố trực tiếp trên tab trình duyệt (sử dụng hàm `,c.jsx(t.code,{children:`useMeta().setSuffix()`}),`) nếu trường này được kê khai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cộng Giao Động Vue Router`}),`: Nạp đối tượng định tuyến này vào mạng lưới dữ liệu riêng của bộ thư viện (`,c.jsx(t.code,{children:`RouterItemRef`}),`), biến các chức năng điều khiển trở thành có thể dùng chung mở cho những dịch vụ khác dẫu là nằm tách khỏi phạm vi một component Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Thiết lập `,c.jsx(t.code,{children:`ErrorCenter`})]}),`: Cấu hình danh sách các nguyên nhân lỗi định trước (`,c.jsx(t.code,{children:`ErrorCenter.addList`}),`) và đăng ký các hàm xử lý lỗi toàn cục (`,c.jsx(t.code,{children:`ErrorCenter.addHandlerList`}),`) vào kho lưu trữ lỗi tập trung.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đăng ký `,c.jsx(t.code,{children:`ComponentStorage`})]}),`: Đăng ký danh sách `,c.jsx(t.code,{children:`components`}),` cùng các thuộc tính mặc định qua `,c.jsx(t.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bật `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` chạy thi hành`]}),`: Đánh thức một lần tự khởi điểm duy nhất hoàn toàn những global singletons đứng ở nền móng `,c.jsx(t.code,{children:`executeUseGlobal`}),`. Chấm dứt thao tác bạn cất công truy xuất thủ công.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tinh-chỉnh-dịch-vụ-mở-rộng`,children:`Tinh Chỉnh Dịch Vụ Mở Rộng`}),`
`,c.jsxs(t.p,{children:[`Trên `,c.jsx(t.code,{children:`FunctionalPluginOptions`}),`, bạn chỉ việc điền những tiện ích nào mình nhất thiết sử dụng tới. Cho ví dụ, nếu hệ dự án của bạn tuyệt nhiên không cần hệ thống thay ngôn ngữ (`,c.jsx(t.code,{children:`Translate`}),`), bạn hoàn toàn bình thản bỏ trống không gởi dữ liệu phím khóa đó cho tiện ích thiết lập.`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-chỉnh-cơ-sở-dữ-liệu-api-lương-cao-mức-chuyên-sâu`,children:`Ví Dụ Chỉnh Cơ Sở Dữ Liệu API Lương Cao Mức Chuyên Sâu:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options: FunctionalPluginOptions = {
  api: {
    urlRoot: 'https://api.my-crm.com',
    headers: {
      'Content-Type': 'application/json'
    },
    // Hook móc chạy TRƯỚC ngay trước đà gởi bất cứ cuộc trao đổi fetch API nào 
    preparation: async (fetchObj) => {
      fetchObj.request.headers['Authorization'] = \`Bearer \${myToken}\`
    },
    // Hook móc bủa gọi SAU LUÔN bất cứ yêu cầu nào kết tụ (Xử lý lỗi toàn cục)
    end: async (response, fetchObj) => {
      if (response.status === 401) {
        // Rút phép người dùng
      }
      return undefined
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};