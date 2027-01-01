import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignWikiStormItem - Bộ phân giải siêu dữ liệu IDE cho thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-designwikistormitem`,children:`Lớp DesignWikiStormItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`DesignWikiStormItem`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignWikiStormItem`}),` là một bộ phân giải chi tiết (granular resolver) chịu trách nhiệm trích xuất, phân tích và định dạng siêu dữ liệu cho một thành phần UI duy nhất. Nó đóng vai trò là cầu nối giữa tài liệu nội bộ hướng đến Storybook và định dạng `,c.jsx(n.code,{children:`web-types.json`}),`, đảm bảo rằng mọi thuộc tính và mô tả đều được ánh xạ chính xác cho IntelliSense trong IDE.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ Storybook sang WebTypes`}),` — Tự động chuyển đổi các đối tượng `,c.jsx(n.code,{children:`WikiStorybook`}),` thành các định nghĩa thẻ (tags) tương thích với JetBrains.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải Module động`}),` — Tính toán chính xác các đường dẫn module cho các thành phần để hỗ trợ tính năng "Jump to Definition" trong các IDE.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tài liệu theo ngữ cảnh`}),` — Bảo tồn và định dạng các mô tả thành phần, kiểu dữ liệu thuộc tính và các giá trị mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy xuất dữ liệu theo chương trình`}),` — Nhập (import) và phân tích các tệp `,c.jsx(n.code,{children:`wikiData.ts`}),` theo chương trình để lấy siêu dữ liệu thực tế của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp thuộc tính`}),` — Xây dựng danh sách các thuộc tính bằng cách phân giải các kiểu dữ liệu phức tạp thành các chuỗi IDE dễ đọc cho con người.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Khởi tạo bộ phân giải bằng cách cung cấp ngữ cảnh dự án, đường dẫn cấu trúc và siêu dữ liệu thư viện của thành phần.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`project: string`}),` — Tên của dự án (ví dụ: `,c.jsx(n.code,{children:`'@dxtmisha/ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[]`}),` — Các đoạn đường dẫn trong hệ thống tệp dẫn đến thư mục thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: LibraryData`}),` — Siêu dữ liệu cốt lõi của thành phần (tên, bí danh, thư mục).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolver = new DesignWikiStormItem(
  '@dxtmisha/ui',
  ['packages', 'core', 'src', 'components'],
  componentData
)
await resolver.init()
const tagMetadata = resolver.get()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thu-thập-thông-tin`,children:`Thu thập thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Promise<WebTypesVueComponentItem | undefined>`}),` — Trả về định nghĩa thẻ hợp nhất chứa tên, mô tả, nguồn và các thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProp(item: WikiStorybookProp): WebTypesPropItem`}),` — Chuyển đổi một thuộc tính Storybook thành định nghĩa thuộc tính Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProps(): WebTypesPropItem[]`}),` — Biên dịch danh sách đầy đủ các thuộc tính (props) của component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSlots(): Promise<WebTypesSlots | undefined>`}),` — Trả về các slot của component cho Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEvents(): Promise<WebTypesEventItem[] | undefined>`}),` — Trả về các sự kiện (emits) của component cho Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirName(): string`}),` — Trả về tên thư mục của component.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): Promise<this>`}),` — Khởi tạo bất đồng bộ instance `,c.jsx(n.code,{children:`WikiStorybook`}),` nội bộ bằng cách tải dữ liệu tài liệu của thành phần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-trích-xuất-siêu-dữ-liệu`,children:`Quy trình trích xuất siêu dữ liệu`}),`
`,c.jsx(n.p,{children:`Khi bộ phân giải được khởi tạo và truy vấn, nó tuân theo một quy trình dữ liệu có cấu trúc:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tải dữ liệu Wiki (`,c.jsx(n.code,{children:`initWiki`}),`)`]}),`: Nó phân giải đường dẫn tệp đến `,c.jsx(n.code,{children:`wikiData.ts`}),` của thành phần và thực hiện import động để lấy siêu dữ liệu thực tế (props, defaults, design tokens).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tổng hợp thẻ (`,c.jsx(n.code,{children:`get`}),`)`]}),`: Nó xây dựng tên thẻ IDE bằng cách kết hợp bí danh của hệ thống thiết kế với tên thành phần nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ánh xạ nguồn (Source Mapping)`}),`: Nó xác định các thuộc tính `,c.jsx(n.code,{children:`module`}),` và `,c.jsx(n.code,{children:`symbol`}),`, cho phép các IDE liên kết siêu dữ liệu ngược lại mã nguồn thực tế.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Biên soạn thuộc tính (`,c.jsx(n.code,{children:`getAttributes`}),`)`]}),`: Nó duyệt qua mọi thuộc tính được định nghĩa trong wiki, phân giải chú thích tài liệu, kiểu dữ liệu TypeScript và giá trị mặc định của nó thành một cấu trúc JSON chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vai-trò-trong-động-cơ-ide`,children:`Vai trò trong Động cơ IDE`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignWikiStormItem`}),` là "ngựa thồ" (workhorse) của bộ công cụ tạo siêu dữ liệu. Trong khi `,c.jsx(n.code,{children:`DesignWikiStorm`}),` quản lý cấu trúc tệp tổng thể, lớp này xử lý sự phức tạp của việc phân tích từng thành phần riêng lẻ, đảm bảo rằng logic UI chuyên biệt được biểu diễn chính xác dưới định dạng mà các công cụ phát triển có thể hiểu được.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};