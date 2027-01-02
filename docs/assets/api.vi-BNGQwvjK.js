import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/1. Api`}),`
`,c.jsx(t.h1,{id:`api`,children:`Api`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Api`}),` là công cụ trung tâm để thực hiện các yêu cầu HTTP. Nó cung cấp một giao diện đơn giản cho các phương thức phổ biến và quản lý các cài đặt toàn cục như URL cơ sở, tiêu đề mặc định và các hook vòng đời.`]}),`
`,c.jsx(t.h3,{id:`các-khả-năng-chính`,children:`Các khả năng chính`}),`
`,c.jsx(t.p,{children:`Lớp cung cấp một bộ công cụ toàn diện để quản lý tương tác mạng:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các phương thức CRUD`}),` — thực hiện các yêu cầu `,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`POST`}),`, `,c.jsx(t.code,{children:`PUT`}),`, `,c.jsx(t.code,{children:`PATCH`}),`, `,c.jsx(t.code,{children:`DELETE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình toàn cục`}),` — thiết lập URL cơ sở, nguồn (origin), tiêu đề và tham số.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hook vòng đời`}),` — xử lý các sự kiện trước và sau yêu cầu (ví dụ: cho Refresh Token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydration (SSR)`}),` — chuyển dữ liệu từ máy chủ sang máy khách để ngăn chặn các yêu cầu trùng lặp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm (Caching)`}),` — lưu các phản hồi trong bộ nhớ hoặc bộ nhớ ngoài (LocalStorage).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giả lập phản hồi`}),` — tạo dữ liệu giả để phát triển và kiểm thử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động bản địa hóa`}),` — thay thế các nhãn `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),` và `,c.jsx(t.code,{children:`{language}`}),` trong đường dẫn yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý tải và lỗi`}),` — tích hợp với các thành phần chỉ báo toàn cục và trung tâm lỗi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-dùng-cơ-bản`,children:`Cách dùng cơ bản`}),`
`,c.jsxs(t.p,{children:[`Cách đơn giản nhất để thực hiện yêu cầu là sử dụng các phương thức tĩnh `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, hoặc `,c.jsx(t.code,{children:`delete`}),`. Tất cả các phương thức đều hỗ trợ định nghĩa kiểu dữ liệu (typing) thông qua Generic.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Api } from '@dxtmisha/functional-basic'

// Yêu cầu GET đơn giản với định nghĩa kiểu
const data = await Api.get<User[]>({ path: 'users' })

// Yêu cầu POST kèm dữ liệu trong body
const newUser = await Api.post<User>({
  path: 'users',
  request: { name: 'Nguyễn Văn A', job: 'Lập trình viên' }
})
`})}),`
`,c.jsx(t.h2,{id:`cấu-hình-toàn-cục`,children:`Cấu hình toàn cục`}),`
`,c.jsx(t.p,{children:`Bạn có thể cấu hình hành vi của API trên toàn hệ thống, ví dụ như khi khởi tạo ứng dụng. Việc này giúp loại bỏ sự cần thiết phải chỉ định các đường dẫn đầy đủ và các tiêu đề chung trong mỗi lần gọi.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Đặt URL cơ sở cho tất cả các đường dẫn tương đối
Api.setUrl('/api/')

// Thiết lập nguồn (giao thức và tên miền) cho URL cơ sở
// Nếu urlRoot bắt đầu bằng '/', origin sẽ được thêm vào trước nó
Api.setOrigin('https://api.example.com')

// Thêm các tiêu đề chung (ví dụ: token xác thực)
Api.setHeaders({
  'Authorization': 'Bearer YOUR_TOKEN'
})

// Đặt các tham số chung sẽ được thêm vào mọi yêu cầu
Api.setRequestDefault({
  app_version: '1.0.0'
})

// Thiết lập hàm wrapper cho các yêu cầu
Api.setWrapper(async (callback, apiFetch) => {
  // Thực thi logic tùy chỉnh xung quanh yêu cầu
  return await callback()
})

// Kiểm tra xem máy chủ có đang chạy trên localhost không
if (Api.isLocalhost()) {
  console.log('Đang chạy trên máy cục bộ')
}
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-setconfig`,children:`Phương thức setConfig`}),`
`,c.jsx(t.p,{children:`Cho phép thiết lập tất cả các cài đặt chính bằng một đối tượng duy nhất.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setConfig({
  urlRoot: '/api/',
  origin: 'https://api.example.com',
  headers: { 'Authorization': 'Bearer ...' },
  timeout: 5000,
  devMode: true,
  wrapper: async (callback) => await callback()
})
`})}),`
`,c.jsx(t.h2,{id:`xử-lý-url`,children:`Xử lý URL`}),`
`,c.jsxs(t.p,{children:[`Khi tạo URL cuối cùng, lớp sẽ tự động thay thế các nhãn đặc biệt bằng các giá trị hiện tại từ cài đặt bản địa hóa (`,c.jsx(t.code,{children:`Geo`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{locale}`}),` — locale hiện tại (ví dụ: `,c.jsx(t.code,{children:`vi-VN`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{country}`}),` — quốc gia hiện tại (ví dụ: `,c.jsx(t.code,{children:`vn`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{language}`}),` — ngôn ngữ hiện tại (ví dụ: `,c.jsx(t.code,{children:`vi`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Nếu locale hiện tại là 'vi-VN', đường dẫn cuối cùng sẽ là '/api/vi-VN/users'
const data = await Api.get({ path: '{locale}/users' })
`})}),`
`,c.jsx(t.h2,{id:`trạng-thái-và-thông-tin-meta`,children:`Trạng thái và Thông tin meta`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Api`}),` tự động trích xuất các siêu dữ liệu (metadata) từ phản hồi của máy chủ (ví dụ: `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`code`}),`) và hợp nhất chúng với đối tượng dữ liệu của bạn. Điều này cho phép bạn nhận được cả nội dung dữ liệu và kết quả thực thi trong một đối tượng duy nhất.`]}),`
`,c.jsxs(t.p,{children:[`Bạn có thể truy cập trạng thái đầy đủ của yêu cầu cuối cùng thông qua phương thức `,c.jsx(t.code,{children:`getStatus()`}),`, phương thức này trả về một instance của `,c.jsx(t.code,{children:`ApiStatus`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const data = await Api.get({ path: 'users' })
const status = Api.getStatus()

console.log(status.getStatus())     // 200 (Trạng thái HTTP)
console.log(status.getStatusType()) // 'success' | 'error' | 'warning' | 'info'
console.log(status.getMessage())    // Thông báo từ máy chủ hoặc văn bản trạng thái
console.log(status.getResponse())   // Nội dung phản hồi thô đã được phân tích
`})}),`
`,c.jsx(t.h2,{id:`nhận-dạng-lỗi`,children:`Nhận dạng lỗi`}),`
`,c.jsxs(t.p,{children:[`Thư viện cung cấp một hệ thống quản lý lỗi tinh vi thông qua `,c.jsx(t.code,{children:`ApiError`}),`. Bạn có thể đăng ký trước các mẫu lỗi API đã biết, và hệ thống sẽ tự động xác định chúng dựa trên trạng thái, mã lỗi hoặc các hàm xác thực tùy chỉnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiError, ApiMethodItem } from '@dxtmisha/functional-basic'

// Đăng ký một mẫu lỗi cụ thể
ApiError.add({
  url: 'users/login',
  method: ApiMethodItem.post,
  code: 'INVALID_CREDENTIALS',
  message: 'Vui lòng kiểm tra lại tên đăng nhập và mật khẩu.'
})

// Xử lý yêu cầu
const status = Api.getStatus()
const errorItem = status.get()?.errorObject // Instance ApiErrorItem

if (errorItem && errorItem.getCode() === 'INVALID_CREDENTIALS') {
  // Xử lý trường hợp lỗi cụ thể
}
`})}),`
`,c.jsx(t.h2,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsx(t.p,{children:`Thư viện cho phép bạn chèn logic toàn cục sẽ được kích hoạt cho mọi yêu cầu. Việc này rất hữu ích để thêm token động, ghi log hoặc xử lý tập trung các lỗi máy chủ.`}),`
`,c.jsx(t.h3,{id:`hook-chuẩn-bị-setpreparation`,children:`Hook chuẩn bị (setPreparation)`}),`
`,c.jsx(t.p,{children:`Được thực thi ngay trước khi yêu cầu được gửi đến máy chủ.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham số`}),`: Nhận đối tượng `,c.jsx(t.code,{children:`apiFetch`}),`, chứa tất cả các tham số của yêu cầu hiện tại (đường dẫn, phương thức, dữ liệu, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sử dụng`}),`: Kiểm tra quyền truy cập, thêm các tham số động vào `,c.jsx(t.code,{children:`apiFetch.request`}),`, hoặc đơn giản là ghi log bắt đầu một hoạt động.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setPreparation(async (apiFetch) => {
  // Bạn có thể sửa đổi apiFetch trước khi gửi
  console.log(\`Bắt đầu yêu cầu đến: \${apiFetch.path}\`)
})
`})}),`
`,c.jsx(t.h3,{id:`hook-kết-thúc-setend`,children:`Hook kết thúc (setEnd)`}),`
`,c.jsx(t.p,{children:`Được thực thi sau khi máy chủ trả về phản hồi, nhưng trước khi dữ liệu đến mã của bạn.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham số`}),`: Nhận đối tượng `,c.jsx(t.code,{children:`Response`}),` gốc và đối tượng cài đặt `,c.jsx(t.code,{children:`apiFetch`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trả về`}),`: Một Promise với đối tượng `,c.jsx(t.code,{children:`{ reset?: boolean, data?: any }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cờ reset`}),`: Nếu trả về `,c.jsx(t.code,{children:`true`}),`, thư viện sẽ hủy chuỗi hiện tại và thực hiện lại yêu cầu. Việc này rất hữu ích để tự động xử lý token hết hạn (Refresh Token).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trường data`}),`: Cho phép bạn thay thế hoặc bổ sung dữ liệu được trả về bởi phương thức `,c.jsx(t.code,{children:`Api.request`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.setEnd(async (response, apiFetch) => {
  // Ví dụ: xử lý lỗi 401 Unauthorized
  if (response.status === 401) {
    const isRefreshed = await myAuthService.refreshToken()
    
    if (isRefreshed) {
      return { reset: true } // Thử lại yêu cầu với token mới
    }
  }
  
  return {} // Tiếp tục xử lý tiêu chuẩn
})
`})}),`
`,c.jsx(t.h2,{id:`hàm-bọc-yêu-cầu-request-wrapper`,children:`Hàm bọc yêu cầu (Request Wrapper)`}),`
`,c.jsxs(t.p,{children:[`Hàm bọc yêu cầu (`,c.jsx(t.code,{children:`wrapper`}),`) cho phép bạn chặn và bọc quá trình thực thi của một yêu cầu mạng vật lý bằng một hàm tùy chỉnh. Điều này đặc biệt hữu ích khi tích hợp với các công cụ Giám sát hiệu suất ứng dụng (APM) như Sentry hoặc OpenTelemetry để cấu hình và theo dõi thời gian thực thi yêu cầu (tracing).`]}),`
`,c.jsxs(t.p,{children:[`Hàm bọc có thể được cấu hình toàn cục cho toàn bộ instance (thông qua `,c.jsx(t.code,{children:`Api.setWrapper`}),` hoặc trong phương thức `,c.jsx(t.code,{children:`Api.setConfig`}),`) hoặc cục bộ cho một yêu cầu duy nhất bên trong đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-sử-dụng-với-sentry`,children:`Ví dụ sử dụng với Sentry:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

// Cấu hình toàn cục cho tất cả các yêu cầu
Api.setWrapper(async (callback, apiFetch) => {
  const name = \`\${apiFetch.method || 'GET'} \${apiFetch.path || ''}\`
  return Sentry.startSpan({ name, op: 'http.client' }, callback)
})

// Cấu hình cho một yêu cầu cụ thể (ghi đè hàm bọc toàn cục)
const data = await Api.get({
  path: 'critical-action',
  wrapper: async (callback) => {
    return Sentry.startSpan({ name: 'CRITICAL_ACTION' }, callback)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`hydration`,children:`Hydration`}),`
`,c.jsx(t.p,{children:`Hydration cho phép chuyển dữ liệu thu được trong quá trình server-side rendering (SSR) sang phía máy khách. Điều này ngăn chặn việc thực hiện lại các yêu cầu tương tự ngay sau khi trang tải xong.`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trên máy chủ`}),`: Thực hiện các yêu cầu cần thiết và lấy script qua `,c.jsx(t.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trong mẫu (Template)`}),`: Chèn chuỗi kết quả vào HTML.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trên máy khách`}),`: Khi khởi tạo `,c.jsx(t.code,{children:`Api`}),`, dữ liệu sẽ tự động được tải vào trình quản lý phản hồi.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Ví dụ SSR
await Api.get({ path: 'settings' });
const hydrationScript = Api.getHydrationScript(); // <script>...<\/script>
`})}),`
`,c.jsx(t.h2,{id:`bộ-nhớ-đệm-caching`,children:`Bộ nhớ đệm (Caching)`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Api`}),` hỗ trợ tự động lưu bộ nhớ đệm cho các phản hồi. Bạn có thể sử dụng bộ nhớ trong tích hợp hoặc kết nối bộ nhớ ngoài (ví dụ: `,c.jsx(t.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

// Kết nối bộ nhớ ngoài (tùy chọn)
ApiCache.init(
  async (key) => new DataStorage(key).get(),
  async (key, value) => {
    new DataStorage(key).set(value);
    return true;
  },
  async (key) => {
    new DataStorage(key).remove();
    return true;
  }
);

// Sử dụng trong một yêu cầu
const data = await Api.get({
  path: 'catalog/list',
  cache: 3600 // Lưu bộ nhớ đệm trong 1 giờ (tính bằng giây)
});
`})}),`
`,c.jsx(t.h2,{id:`giả-lập-phản-hồi`,children:`Giả lập phản hồi`}),`
`,c.jsxs(t.p,{children:[`Trình quản lý `,c.jsx(t.code,{children:`ApiResponse`}),` tích hợp sẵn (có thể truy cập qua `,c.jsx(t.code,{children:`Api.getResponse()`}),`) cho phép bạn chặn các yêu cầu và trả về dữ liệu giả (mock). Điều này cực kỳ hữu ích cho việc phát triển giao diện khi backend chưa sẵn sàng hoặc để viết các bài kiểm thử.`]}),`
`,c.jsx(t.h3,{id:`đăng-ký-mock`,children:`Đăng ký Mock`}),`
`,c.jsx(t.p,{children:`Bạn có thể thêm cả phản hồi tĩnh và các hàm động.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const responseManager = Api.getResponse()

// 1. Phản hồi tĩnh cho yêu cầu GET
responseManager.add({
  path: 'profile',
  method: 'GET',
  response: { id: 1, name: 'Admin' },
  lag: true // Mô phỏng độ trễ mạng (0-2 giây)
})

// 2. Phản hồi động dựa trên các tham số yêu cầu
responseManager.add({
  path: 'users/search',
  method: 'GET',
  response: (request) => {
    return {
      results: [\`Kết quả cho: \${request.query}\`],
      count: 1
    }
  }
})

// 3. Chặn yêu cầu POST với bất kỳ body nào
responseManager.add({
  path: 'users/update',
  method: 'POST',
  request: '*any', // Bỏ qua việc kiểm tra body yêu cầu
  response: { success: true }
})
`})}),`
`,c.jsx(t.h3,{id:`chế-độ-phát-triển`,children:`Chế độ phát triển`}),`
`,c.jsx(t.p,{children:`Để gỡ lỗi dễ dàng hơn, bạn có thể bật tính năng ghi nhận (logging) giả lập trong console. Trong chế độ này, trình quản lý sẽ cảnh báo trong console về mỗi yêu cầu bị chặn.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Api.getResponse().setDevMode(true)
`})}),`
`,c.jsxs(t.p,{children:[`Trình giả lập sẽ kích hoạt `,c.jsx(t.strong,{children:`trước khi`}),` lệnh `,c.jsx(t.code,{children:`fetch`}),` thực sự được thực hiện. Nếu không tìm thấy mock phù hợp, `,c.jsx(t.code,{children:`Api`}),` sẽ thực hiện một yêu cầu mạng thông thường.`]}),`
`,c.jsx(t.h2,{id:`nâng-cao-apiinstance`,children:`Nâng cao: ApiInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Api`}),` là một `,c.jsx(t.strong,{children:`static proxy`}),` cho một instance toàn cục của `,c.jsx(t.code,{children:`ApiInstance`}),`. Instance này được lưu trữ trong `,c.jsx(t.code,{children:`ServerStorage`}),`, đảm bảo sự cô lập giữa các yêu cầu trong quá trình SSR và hành vi singleton trên máy khách.`]}),`
`,c.jsxs(t.p,{children:[`Đối với các kịch bản nâng cao—chẳng hạn như kết nối với nhiều API độc lập khác nhau cùng một lúc hoặc tạo các môi trường cô lập tạm thời—bạn có thể khởi tạo `,c.jsx(t.code,{children:`ApiInstance`}),` trực tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

const secondaryApi = new ApiInstance()
secondaryApi.setUrl('https://another-api.com/')
secondaryApi.setHeaders({ 'X-Client-Id': '...' })

const data = await secondaryApi.get({ path: 'resource' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};