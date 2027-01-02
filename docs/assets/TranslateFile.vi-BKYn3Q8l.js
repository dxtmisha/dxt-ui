import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/TranslateFile - Quản Lý Tập Tin Dịch`}),`
`,c.jsx(t.h1,{id:`lớp-translatefile`,children:`Lớp TranslateFile`}),`
`,c.jsx(t.p,{children:`Lớp dùng để quản lý dữ liệu dịch thuật từ các tập tin bên ngoài. Nó hỗ trợ tải chậm (lazy loading) các bộ dịch, tự động khớp mã vùng và bộ nhớ đệm nội bộ để tối ưu hóa hiệu suất.`}),`
`,c.jsxs(t.p,{children:[`Khác với các công cụ tĩnh (static utilities), `,c.jsx(t.code,{children:`TranslateFile`}),` là một lớp có thể khởi tạo (instantiable), cho phép tạo nhiều bộ dịch với các thiết lập ngôn ngữ và khu vực độc lập.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các Tính Năng Chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tải chậm (Lazy Loading)`}),` — Hỗ trợ tải bất đồng bộ các tập tin dịch chỉ khi cần thiết cho mã vùng hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm thông minh`}),` — Tự động lưu trữ nội dung các tập tin đã tải, ngăn chặn việc đọc tập tin lặp lại hoặc các yêu cầu mạng không cần thiết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khử trùng lặp yêu cầu (Deduplication)`}),` — Các yêu cầu đồng thời cho cùng một mã vùng sẽ dùng chung một promise đang thực thi được theo dõi bằng mã định danh duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên Mã vùng`}),` — Tự động chọn tập tin phù hợp nhất dựa trên vị trí (Vị trí > Ngôn ngữ > Toàn cầu).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngữ cảnh Linh hoạt`}),` — Hỗ trợ các trình cung cấp vị trí và ngôn ngữ tùy chỉnh, mặc định sử dụng thiết lập toàn cục của `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm tạo `,c.jsx(t.code,{children:`TranslateFile(data, location, language)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: TranslateDataFile | null`}),` — ánh xạ ban đầu của mã vùng và các trình tải tập tin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location: string | (() => string) = () => Geo.getLocation()`}),` — vị trí hiện tại hoặc một hàm trả về giá trị đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language: string | (() => string) = () => Geo.getLanguage()`}),` — ngôn ngữ hiện tại hoặc một hàm trả về giá trị đó.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateFile, Geo } from '@dxtmisha/functional-basic'

// 1. Khởi tạo đơn giản
const files = new TranslateFile({
  'en-US': () => import('./locales/en-US.json').then(module => module.default),
  'vi': () => import('./locales/vi.json').then(module => module.default),
  'global': () => import('./locales/global.json').then(module => module.default)
})

// 2. Sử dụng các trình cung cấp ngữ cảnh tùy chỉnh
const customFiles = new TranslateFile(
  {}, 
  () => 'fr-FR', 
  () => 'fr'
)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các Phương thức`}),`
`,c.jsx(t.h3,{id:`lấy-dữ-liệu`,children:`Lấy Dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async getList(location?: string, language?: string): Promise<TranslateDataFileList | undefined>`}),` — Trả về bản dịch cho vị trí và ngôn ngữ được chỉ định. Nếu bỏ qua tham số, dùng các trình cung cấp hiện tại. Kiểm tra bộ nhớ đệm trước khi tải tập tin.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFile(location?: string, language?: string): boolean`}),` — Kiểm tra tập tin phù hợp với vị trí và ngôn ngữ được chỉ định; nếu bỏ qua tham số, dùng giá trị hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Trả về chuỗi vị trí hiện tại (phụ thuộc vào trình cung cấp nếu nó là một hàm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Trả về chuỗi ngôn ngữ hiện tại (phụ thuộc vào trình cung cấp nếu nó là một hàm).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý-dữ-liệu`,children:`Quản lý Dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data?: TranslateDataFile | null): void`}),` — Thêm ánh xạ mã vùng vào các trình tải tập tin dịch tương ứng (các hàm trả về Promise).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại bộ nhớ đệm của dữ liệu dịch đã tải và các promise đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các Kiểu Dữ liệu`}),`
`,c.jsx(t.h3,{id:`translatedatafile`,children:c.jsx(t.code,{children:`TranslateDataFile`})}),`
`,c.jsx(t.p,{children:`Một tập hợp các hàm tải bất đồng bộ được lập chỉ mục bởi các chuỗi mã vùng/khu vực:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khóa`}),`: Mã vùng (ví dụ: `,c.jsx(t.code,{children:`'en-US'`}),`, `,c.jsx(t.code,{children:`'vi'`}),`, `,c.jsx(t.code,{children:`'global'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giá trị`}),`: Hàm trả về một `,c.jsx(t.code,{children:`Promise`}),` của `,c.jsx(t.code,{children:`TranslateDataFileList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translatedatafilelist`,children:c.jsx(t.code,{children:`TranslateDataFileList`})}),`
`,c.jsxs(t.p,{children:[`Một bản ghi khóa-giá trị đơn giản của các bản dịch: `,c.jsx(t.code,{children:`Record<string, string>`}),`.`]}),`
`,c.jsx(t.h3,{id:`translatepromiseitem`,children:c.jsx(t.code,{children:`TranslatePromiseItem`})}),`
`,c.jsx(t.p,{children:`Phần tử dùng để theo dõi các promise tải bản dịch đang hoạt động:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Mã định danh số duy nhất của yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promise: Promise<TranslateDataFileList | undefined>`}),` — Promise tải đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`tích-hợp-với-translateinstance`,children:`Tích hợp với TranslateInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TranslateInstance`}),` ghi lại ngôn ngữ và vị trí khi đưa yêu cầu vào hàng đợi. Các biến mã vùng trong đường dẫn API cũng được thay thế tại thời điểm đó. Các mã vùng khác nhau dùng các nhóm riêng; tập tin được chọn và khóa bộ nhớ đệm giữ nguyên mã vùng ban đầu sau khi tải bất đồng bộ. Phản hồi đến muộn của ngôn ngữ trước vẫn được lưu trong bộ nhớ đệm của ngôn ngữ đó.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateFile, TranslateInstance } from '@dxtmisha/functional-basic'

const translationFiles = new TranslateFile({
  'en-US': () => Promise.resolve({ hello: 'Hello US' }),
  'vi': () => Promise.resolve({ hello: 'Xin chào' })
})

const translate = new TranslateInstance(
  '/api/translate',
  'list',
  translationFiles
)

const message = await translate.get('hello')
`})}),`
`,c.jsxs(t.p,{children:[`Một tập tin được chọn theo thứ tự location → language → global; các từ điển ở nhiều cấp không tự động được gộp. Trình tải trả về chính `,c.jsx(t.code,{children:`Record<string, string>`}),`, nên ví dụ import module lấy `,c.jsx(t.code,{children:`default`}),`. Gọi `,c.jsx(t.code,{children:`add()`}),` không có dữ liệu sẽ không làm gì. Thay khóa qua `,c.jsx(t.code,{children:`add()`}),` và gọi `,c.jsx(t.code,{children:`reset()`}),` ngăn lần tải cũ ghi vào cache mới; lời gọi đã bắt đầu vẫn nhận kết quả riêng. `,c.jsx(t.code,{children:`reset()`}),` giữ lại các trình tải.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};