import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Translate - Quản lý Bản dịch và Văn bản`}),`
`,c.jsx(n.h1,{id:`lớp-translate`,children:`Lớp Translate`}),`
`,c.jsxs(n.p,{children:[`Một lớp bao tĩnh (static wrapper) cho một thực thể mặc định của lớp `,c.jsx(n.code,{children:`TranslateInstance`}),`. Nó quản lý bản dịch và văn bản đa ngôn ngữ ở cấp độ toàn cục, cung cấp các công cụ để truy xuất, lưu trữ bộ nhớ đệm (cache) và hiển thị nội dung với hỗ trợ mẫu (template) cùng khả năng tự động phát hiện ngôn ngữ.`]}),`
`,c.jsxs(n.p,{children:[`Từ điển bản dịch được chủ ý dùng chung cho mọi người dùng, kể cả các yêu cầu SSR. Danh tính người dùng không quyết định nội dung; mã vùng chọn văn bản phù hợp. `,c.jsx(n.code,{children:`Translate.getItem()`}),` trả về một đối tượng dùng chung.`]}),`
`,c.jsx(n.h2,{id:`mối-liên-hệ-với-translateinstance`,children:`Mối liên hệ với TranslateInstance`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`Translate`}),` hoạt động như một giao diện toàn cục, được cấu hình sẵn cho `,c.jsx(n.code,{children:`TranslateInstance`}),`. Tất cả các phương thức tĩnh đều gọi đến các phương thức tương ứng trên một thực thể nội bộ (`,c.jsx(n.code,{children:`Translate.getItem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Mặc dù `,c.jsx(n.code,{children:`Translate`}),` phù hợp cho hầu hết các nhu cầu dịch thuật toàn ứng dụng, bạn có thể tạo các môi trường dịch thuật độc lập bằng cách sử dụng `,c.jsx(n.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tải theo lô (Batch Loading)`}),` — Tự động gom nhóm các yêu cầu dịch thuật và gửi đi trong một gói duy nhất sau 160ms kể từ khi đưa vào hàng đợi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mẫu văn bản linh hoạt`}),` — Hỗ trợ điểm đánh dấu vị trí `,c.jsx(n.code,{children:`%d`}),`–`,c.jsx(n.code,{children:`%v`}),` cho mảng và khóa định danh `,c.jsx(n.code,{children:`{key}`}),` cho đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập Đồng bộ và Bất đồng bộ`}),` — Cung cấp các phương thức lấy văn bản tức thì từ cache (`,c.jsx(n.code,{children:`getSync`}),`) hoặc lấy văn bản sau khi chờ tải (`,c.jsx(n.code,{children:`get`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm thông minh`}),` — Lưu trữ bản dịch theo mã vùng hiện tại và hỗ trợ cơ chế dự phòng (Vị trí > Ngôn ngữ > Toàn cầu).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Lớp này là tĩnh và không yêu cầu khởi tạo đối tượng. Cấu hình được áp dụng cho thực thể dịch thuật toàn cục.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// Cấu hình URL API cho thực thể toàn cục
Translate.setUrl('/api/v1/translate')

// Tải trước các văn bản cần thiết
await Translate.add(['welcome', 'auth.login'])
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config?: TranslateConfig): void`}),` — Áp dụng cấu hình được cung cấp; bỏ qua `,c.jsx(n.code,{children:`url`}),` và `,c.jsx(n.code,{children:`propsName`}),` rỗng, giữ nguyên `,c.jsx(n.code,{children:`readApi: false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): void`}),` — Thay đổi đường dẫn API để lấy bản dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPropsName(name: string): void`}),` — Thay đổi tên thuộc tính được sử dụng trong yêu cầu API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setReadApi(value: boolean): void`}),` — Bật hoặc tắt việc lấy bản dịch từ API.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`truy-xuất-bản-dịch`,children:`Truy xuất bản dịch`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): TranslateInstance`}),` — Trả về thực thể singleton toàn cục của `,c.jsx(n.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async get(name: string, replacement?: string[] | Record<string, string | number>): Promise<string>`}),` — Lấy văn bản bất đồng bộ. Nếu không có trong cache và không phải môi trường localhost, hệ thống sẽ cố gắng tải từ máy chủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSync(name: string, first?: boolean, replacement?: string[] | Record<string, string | number>): string`}),` — Trả về văn bản từ cache. Nếu `,c.jsx(n.code,{children:`first`}),` là `,c.jsx(n.code,{children:`true`}),`, trả về một khoảng trắng `,c.jsx(n.code,{children:` `}),` nếu thiếu văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async getList<T extends TranslateCode[]>(names: T): Promise<TranslateList<T>>`}),` — Lấy một nhóm các bản dịch (bất đồng bộ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListSync<T extends TranslateCode[]>(names: T, first?: boolean): TranslateList<T>`}),` — Lấy một nhóm các bản dịch từ cache (đồng bộ).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-theo-lô`,children:`Cập nhật theo lô`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async add(names: string | string[]): Promise<void>`}),` — Thêm nhiều mã vào hàng đợi để tải theo lô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addSync(data: Record<string, string>): void`}),` — Thêm trực tiếp các bản dịch vào bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async addNormalOrSync(data: Record<string, string>): Promise<void>`}),` — Thêm bản dịch trực tiếp trên localhost, ngược lại sẽ đưa vào hàng đợi để tải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addSyncByLocation(data: Record<string, Record<string, string>>): void`}),` — Thêm bản dịch cho các vị trí/ngôn ngữ cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addSyncByFile(data: TranslateDataFile): void`}),` — Thêm bản dịch từ định nghĩa tệp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`static-và-thực-thể-instance`,children:`Static và Thực thể (Instance)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách dùng`}),`: Truy cập toàn cục bằng `,c.jsx(n.code,{children:`Translate`}),` ở bất kỳ đâu trong ứng dụng hoặc sử dụng `,c.jsx(n.code,{children:`TranslateInstance`}),` cho các thực thể độc lập, theo từng khu vực cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái`}),`: Trạng thái `,c.jsx(n.code,{children:`Translate`}),` chia sẻ chung cho toàn bộ ứng dụng, trong khi `,c.jsx(n.code,{children:`TranslateInstance`}),` cung cấp trạng thái cô lập cho các thành phần hoặc mô-đun cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo`}),`: `,c.jsx(n.code,{children:`Translate`}),` không yêu cầu khởi tạo đối tượng (lớp bao tĩnh), trong khi `,c.jsx(n.code,{children:`TranslateInstance`}),` được tạo thông qua `,c.jsx(n.code,{children:`new TranslateInstance()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thực-thể-độc-lập`,children:`Các thực thể độc lập`}),`
`,c.jsxs(n.p,{children:[`Nếu bạn cần quản lý một tập hợp các bản dịch riêng biệt (ví dụ: cho một ứng dụng con cụ thể hoặc một widget chuyên dụng), hãy sử dụng `,c.jsx(n.code,{children:`TranslateInstance`}),` thay vì lớp `,c.jsx(n.code,{children:`Translate`}),` toàn cục.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { TranslateInstance, TranslateFile } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu-types`,children:`Kiểu dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`translatecode`,children:c.jsx(n.code,{children:`TranslateCode`})}),`
`,c.jsx(n.p,{children:`Một chuỗi (mã văn bản) hoặc một mảng các chuỗi. Mảng được dùng để thay thế mẫu (template):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — ví dụ: `,c.jsx(n.code,{children:`'welcome'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string[]`}),` — ví dụ: `,c.jsx(n.code,{children:`['welcome', 'Khách']`})]}),`
`]}),`
`,c.jsx(n.h3,{id:`translatelist`,children:c.jsx(n.code,{children:`TranslateList`})}),`
`,c.jsx(n.p,{children:`Một bản ghi (record) với khóa là mã bản dịch và giá trị là các chuỗi đã dịch tương ứng.`}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`làm-việc-với-mẫu-template`,children:`Làm việc với mẫu (Template)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Trong cơ sở dữ liệu: "Xin chào, {name}! Bạn có {count} thông báo."
const text = await Translate.get('user.notifications', { name: 'Sơn', count: 5 })
// Kết quả: "Xin chào, Sơn! Bạn có 5 thông báo."
`})}),`
`,c.jsx(n.h3,{id:`lấy-danh-sách-hàng-loạt`,children:`Lấy danh sách hàng loạt`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const labels = await Translate.getList([
  'home.title',
  ['home.welcome', 'Khách'], 
  'home.footer'
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};