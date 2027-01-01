import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Translate - Quản lý Bản dịch và Văn bản`}),`
`,c.jsx(t.h1,{id:`lớp-translate`,children:`Lớp Translate`}),`
`,c.jsxs(t.p,{children:[`Một lớp bao tĩnh (static wrapper) cho một thực thể mặc định của lớp `,c.jsx(t.code,{children:`TranslateInstance`}),`. Nó quản lý bản dịch và văn bản đa ngôn ngữ ở cấp độ toàn cục, cung cấp các công cụ để truy xuất, lưu trữ bộ nhớ đệm (cache) và hiển thị nội dung với hỗ trợ mẫu (template) cùng khả năng tự động phát hiện ngôn ngữ.`]}),`
`,c.jsxs(t.p,{children:[`Từ điển bản dịch được chủ ý dùng chung cho mọi người dùng, kể cả các yêu cầu SSR. Danh tính người dùng không quyết định nội dung; mã vùng chọn văn bản phù hợp. `,c.jsx(t.code,{children:`Translate.getItem()`}),` trả về một đối tượng dùng chung.`]}),`
`,c.jsx(t.h2,{id:`mối-liên-hệ-với-translateinstance`,children:`Mối liên hệ với TranslateInstance`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Translate`}),` hoạt động như một giao diện toàn cục, được cấu hình sẵn cho `,c.jsx(t.code,{children:`TranslateInstance`}),`. Tất cả các phương thức tĩnh đều gọi đến các phương thức tương ứng trên một thực thể nội bộ (`,c.jsx(t.code,{children:`Translate.getItem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Mặc dù `,c.jsx(t.code,{children:`Translate`}),` phù hợp cho hầu hết các nhu cầu dịch thuật toàn ứng dụng, bạn có thể tạo các môi trường dịch thuật độc lập bằng cách sử dụng `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tải theo lô (Batch Loading)`}),` — Tự động gom nhóm các yêu cầu dịch thuật và gửi đi trong một gói duy nhất sau 160ms kể từ khi đưa vào hàng đợi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mẫu văn bản linh hoạt`}),` — Hỗ trợ điểm đánh dấu vị trí `,c.jsx(t.code,{children:`%d`}),`–`,c.jsx(t.code,{children:`%v`}),` cho mảng và khóa định danh `,c.jsx(t.code,{children:`{key}`}),` cho đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập Đồng bộ và Bất đồng bộ`}),` — Cung cấp các phương thức lấy văn bản tức thì từ cache (`,c.jsx(t.code,{children:`getSync`}),`) hoặc lấy văn bản sau khi chờ tải (`,c.jsx(t.code,{children:`get`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm thông minh`}),` — Lưu trữ bản dịch theo mã vùng hiện tại và hỗ trợ cơ chế dự phòng (Vị trí > Ngôn ngữ > Toàn cầu).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Lớp này là tĩnh và không yêu cầu khởi tạo đối tượng. Cấu hình được áp dụng cho thực thể dịch thuật toàn cục.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// Cấu hình URL API cho thực thể toàn cục
Translate.setUrl('/api/v1/translate')

// Tải trước các văn bản cần thiết
await Translate.add(['welcome', 'auth.login'])
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config?: TranslateConfig): void`}),` — Áp dụng cấu hình được cung cấp; bỏ qua `,c.jsx(t.code,{children:`url`}),` và `,c.jsx(t.code,{children:`propsName`}),` rỗng, giữ nguyên `,c.jsx(t.code,{children:`readApi: false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Thay đổi đường dẫn API để lấy bản dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPropsName(name: string): void`}),` — Thay đổi tên thuộc tính được sử dụng trong yêu cầu API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setReadApi(value: boolean): void`}),` — Bật hoặc tắt việc lấy bản dịch từ API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`truy-xuất-bản-dịch`,children:`Truy xuất bản dịch`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): TranslateInstance`}),` — Trả về thực thể singleton toàn cục của `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async get(name: string, replacement?: string[] | Record<string, string | number>): Promise<string>`}),` — Lấy văn bản bất đồng bộ. Nếu không có trong cache và không phải môi trường localhost, hệ thống sẽ cố gắng tải từ máy chủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSync(name: string, first?: boolean, replacement?: string[] | Record<string, string | number>): string`}),` — Trả về văn bản từ cache. Nếu `,c.jsx(t.code,{children:`first`}),` là `,c.jsx(t.code,{children:`true`}),`, trả về một khoảng trắng `,c.jsx(t.code,{children:` `}),` nếu thiếu văn bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async getList<T extends TranslateCode[]>(names: T): Promise<TranslateList<T>>`}),` — Lấy một nhóm các bản dịch (bất đồng bộ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListSync<T extends TranslateCode[]>(names: T, first?: boolean): TranslateList<T>`}),` — Lấy một nhóm các bản dịch từ cache (đồng bộ).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-theo-lô`,children:`Cập nhật theo lô`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async add(names: string | string[]): Promise<void>`}),` — Thêm nhiều mã vào hàng đợi để tải theo lô.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSync(data: Record<string, string>): void`}),` — Thêm trực tiếp các bản dịch vào bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async addNormalOrSync(data: Record<string, string>): Promise<void>`}),` — Thêm bản dịch trực tiếp trên localhost, ngược lại sẽ đưa vào hàng đợi để tải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSyncByLocation(data: Record<string, Record<string, string>>): void`}),` — Thêm bản dịch cho các vị trí/ngôn ngữ cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSyncByFile(data: TranslateDataFile): void`}),` — Thêm bản dịch từ định nghĩa tệp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`static-và-thực-thể-instance`,children:`Static và Thực thể (Instance)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách dùng`}),`: Truy cập toàn cục bằng `,c.jsx(t.code,{children:`Translate`}),` ở bất kỳ đâu trong ứng dụng hoặc sử dụng `,c.jsx(t.code,{children:`TranslateInstance`}),` cho các thực thể độc lập, theo từng khu vực cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái`}),`: Trạng thái `,c.jsx(t.code,{children:`Translate`}),` chia sẻ chung cho toàn bộ ứng dụng, trong khi `,c.jsx(t.code,{children:`TranslateInstance`}),` cung cấp trạng thái cô lập cho các thành phần hoặc mô-đun cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo`}),`: `,c.jsx(t.code,{children:`Translate`}),` không yêu cầu khởi tạo đối tượng (lớp bao tĩnh), trong khi `,c.jsx(t.code,{children:`TranslateInstance`}),` được tạo thông qua `,c.jsx(t.code,{children:`new TranslateInstance()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thực-thể-độc-lập`,children:`Các thực thể độc lập`}),`
`,c.jsxs(t.p,{children:[`Nếu bạn cần quản lý một tập hợp các bản dịch riêng biệt (ví dụ: cho một ứng dụng con cụ thể hoặc một widget chuyên dụng), hãy sử dụng `,c.jsx(t.code,{children:`TranslateInstance`}),` thay vì lớp `,c.jsx(t.code,{children:`Translate`}),` toàn cục.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateInstance, TranslateFile } from '@dxtmisha/functional-basic'

// 1. Tạo một bộ tệp dịch chuyên dụng
const widgetFiles = new TranslateFile({
  'vi-VN': () => import('./locales/widget.vi-VN.json').then(module => module.default)
})

// 2. Khởi tạo một thực thể dịch thuật độc lập
const widgetTranslate = new TranslateInstance(
  '/api/widget/translate', 
  'list', 
  widgetFiles
)

// 3. Sử dụng độc lập
const label = await widgetTranslate.get('widget.welcome')
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu-types`,children:`Kiểu dữ liệu (Types)`}),`
`,c.jsx(t.h3,{id:`translatecode`,children:c.jsx(t.code,{children:`TranslateCode`})}),`
`,c.jsx(t.p,{children:`Một chuỗi (mã văn bản) hoặc một mảng các chuỗi. Mảng được dùng để thay thế mẫu (template):`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — ví dụ: `,c.jsx(t.code,{children:`'welcome'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string[]`}),` — ví dụ: `,c.jsx(t.code,{children:`['welcome', 'Khách']`})]}),`
`]}),`
`,c.jsx(t.h3,{id:`translatelist`,children:c.jsx(t.code,{children:`TranslateList`})}),`
`,c.jsx(t.p,{children:`Một bản ghi (record) với khóa là mã bản dịch và giá trị là các chuỗi đã dịch tương ứng.`}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`làm-việc-với-mẫu-template`,children:`Làm việc với mẫu (Template)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Trong cơ sở dữ liệu: "Xin chào, {name}! Bạn có {count} thông báo."
const text = await Translate.get('user.notifications', { name: 'Sơn', count: 5 })
// Kết quả: "Xin chào, Sơn! Bạn có 5 thông báo."
`})}),`
`,c.jsx(t.h3,{id:`lấy-danh-sách-hàng-loạt`,children:`Lấy danh sách hàng loạt`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const labels = await Translate.getList([
  'home.title',
  ['home.welcome', 'Khách'], 
  'home.footer'
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};