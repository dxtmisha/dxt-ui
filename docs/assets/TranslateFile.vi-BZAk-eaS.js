import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/TranslateFile - Quản Lý Tập Tin Dịch`}),`
`,c.jsx(n.h1,{id:`lớp-translatefile`,children:`Lớp TranslateFile`}),`
`,c.jsx(n.p,{children:`Lớp dùng để quản lý dữ liệu dịch thuật từ các tập tin bên ngoài. Nó hỗ trợ tải chậm (lazy loading) các bộ dịch, tự động khớp mã vùng và bộ nhớ đệm nội bộ để tối ưu hóa hiệu suất.`}),`
`,c.jsxs(n.p,{children:[`Khác với các công cụ tĩnh (static utilities), `,c.jsx(n.code,{children:`TranslateFile`}),` là một lớp có thể khởi tạo (instantiable), cho phép tạo nhiều bộ dịch với các thiết lập ngôn ngữ và khu vực độc lập.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các Tính Năng Chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tải chậm (Lazy Loading)`}),` — Hỗ trợ tải bất đồng bộ các tập tin dịch chỉ khi cần thiết cho mã vùng hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm thông minh`}),` — Tự động lưu trữ nội dung các tập tin đã tải, ngăn chặn việc đọc tập tin lặp lại hoặc các yêu cầu mạng không cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khử trùng lặp yêu cầu (Deduplication)`}),` — Các yêu cầu đồng thời cho cùng một mã vùng sẽ dùng chung một promise đang thực thi được theo dõi bằng mã định danh duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên Mã vùng`}),` — Tự động chọn tập tin phù hợp nhất dựa trên vị trí (Vị trí > Ngôn ngữ > Toàn cầu).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngữ cảnh Linh hoạt`}),` — Hỗ trợ các trình cung cấp vị trí và ngôn ngữ tùy chỉnh, mặc định sử dụng thiết lập toàn cục của `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm tạo `,c.jsx(n.code,{children:`TranslateFile(data, location, language)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: TranslateDataFile | null`}),` — ánh xạ ban đầu của mã vùng và các trình tải tập tin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location: string | (() => string) = () => Geo.getLocation()`}),` — vị trí hiện tại hoặc một hàm trả về giá trị đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language: string | (() => string) = () => Geo.getLanguage()`}),` — ngôn ngữ hiện tại hoặc một hàm trả về giá trị đó.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { TranslateFile, Geo } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các Phương thức`}),`
`,c.jsx(n.h3,{id:`lấy-dữ-liệu`,children:`Lấy Dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async getList(location?: string, language?: string): Promise<TranslateDataFileList | undefined>`}),` — Trả về bản dịch cho vị trí và ngôn ngữ được chỉ định. Nếu bỏ qua tham số, dùng các trình cung cấp hiện tại. Kiểm tra bộ nhớ đệm trước khi tải tập tin.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFile(location?: string, language?: string): boolean`}),` — Kiểm tra tập tin phù hợp với vị trí và ngôn ngữ được chỉ định; nếu bỏ qua tham số, dùng giá trị hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Trả về chuỗi vị trí hiện tại (phụ thuộc vào trình cung cấp nếu nó là một hàm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Trả về chuỗi ngôn ngữ hiện tại (phụ thuộc vào trình cung cấp nếu nó là một hàm).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý-dữ-liệu`,children:`Quản lý Dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data?: TranslateDataFile | null): void`}),` — Thêm ánh xạ mã vùng vào các trình tải tập tin dịch tương ứng (các hàm trả về Promise).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại bộ nhớ đệm của dữ liệu dịch đã tải và các promise đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các Kiểu Dữ liệu`}),`
`,c.jsx(n.h3,{id:`translatedatafile`,children:c.jsx(n.code,{children:`TranslateDataFile`})}),`
`,c.jsx(n.p,{children:`Một tập hợp các hàm tải bất đồng bộ được lập chỉ mục bởi các chuỗi mã vùng/khu vực:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khóa`}),`: Mã vùng (ví dụ: `,c.jsx(n.code,{children:`'en-US'`}),`, `,c.jsx(n.code,{children:`'vi'`}),`, `,c.jsx(n.code,{children:`'global'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị`}),`: Hàm trả về một `,c.jsx(n.code,{children:`Promise`}),` của `,c.jsx(n.code,{children:`TranslateDataFileList`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`translatedatafilelist`,children:c.jsx(n.code,{children:`TranslateDataFileList`})}),`
`,c.jsxs(n.p,{children:[`Một bản ghi khóa-giá trị đơn giản của các bản dịch: `,c.jsx(n.code,{children:`Record<string, string>`}),`.`]}),`
`,c.jsx(n.h3,{id:`translatepromiseitem`,children:c.jsx(n.code,{children:`TranslatePromiseItem`})}),`
`,c.jsx(n.p,{children:`Phần tử dùng để theo dõi các promise tải bản dịch đang hoạt động:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Mã định danh số duy nhất của yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promise: Promise<TranslateDataFileList | undefined>`}),` — Promise tải đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`tích-hợp-với-translateinstance`,children:`Tích hợp với TranslateInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TranslateInstance`}),` ghi lại ngôn ngữ và vị trí khi đưa yêu cầu vào hàng đợi. Các biến mã vùng trong đường dẫn API cũng được thay thế tại thời điểm đó. Các mã vùng khác nhau dùng các nhóm riêng; tập tin được chọn và khóa bộ nhớ đệm giữ nguyên mã vùng ban đầu sau khi tải bất đồng bộ. Phản hồi đến muộn của ngôn ngữ trước vẫn được lưu trong bộ nhớ đệm của ngôn ngữ đó.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { TranslateFile, TranslateInstance } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.p,{children:[`Một tập tin được chọn theo thứ tự location → language → global; các từ điển ở nhiều cấp không tự động được gộp. Trình tải trả về chính `,c.jsx(n.code,{children:`Record<string, string>`}),`, nên ví dụ import module lấy `,c.jsx(n.code,{children:`default`}),`. Gọi `,c.jsx(n.code,{children:`add()`}),` không có dữ liệu sẽ không làm gì. Thay khóa qua `,c.jsx(n.code,{children:`add()`}),` và gọi `,c.jsx(n.code,{children:`reset()`}),` ngăn lần tải cũ ghi vào cache mới; lời gọi đã bắt đầu vẫn nhận kết quả riêng. `,c.jsx(n.code,{children:`reset()`}),` giữ lại các trình tải.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};