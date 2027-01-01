import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesMain - Bộ điều phối Token toàn cầu`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesmain`,children:`Lớp PropertiesMain`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesMain`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesMain`}),` là bộ điều phối cấp cao chịu trách nhiệm tổng hợp cây token thiết kế toàn cầu. Nó quản lý toàn bộ vòng đời của các token "chính" (main) — từ việc khám phá hệ thống tệp và đọc dữ liệu thô đến việc chuyển đổi ngữ nghĩa nhiều giai đoạn và hợp nhất phân cấp. Bằng cách trừu tượng hóa các phức tạp của việc tải thuộc tính mô-đun, nó cung cấp một điểm nhập thống nhất để có được các cấu hình thiết kế đã được phân giải đầy đủ và chuẩn hóa.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều phối quy trình tự động`}),` — Tích hợp nhiều tiện ích (`,c.jsx(n.code,{children:`Import`}),`, `,c.jsx(n.code,{children:`Standard`}),`, `,c.jsx(n.code,{children:`Convector`}),`) vào một chuỗi tải gắn kết duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá tập trung vào Thiết kế`}),` — Cung cấp `,c.jsx(n.code,{children:`PropertiesPath`}),` để tự động định vị và xử lý các token cho tất cả các chủ đề thiết kế đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất cấu hình linh hoạt`}),` — Hỗ trợ thay thế nóng hoặc xếp lớp các cài đặt lên cây toàn cầu thông qua đồng bộ hóa đệ quy sâu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi tính toàn vẹn cấu trúc`}),` — Tự động áp dụng bao bọc cấu trúc và dấu phân cách để đảm bảo các token được phân loại và truy cập chính xác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa trạng thái nội bộ`}),` — Bảo toàn các cờ nội bộ của engine (các thuộc tính bắt đầu bằng `,c.jsx(n.code,{children:`_`}),`) trong quá trình cập nhật cấu hình.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`PropertiesMain(path)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesPath`}),` — một thực thể của lớp chịu trách nhiệm khám phá hệ thống tệp và phân giải đường dẫn.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Khởi tạo trình quản lý đường dẫn tiên quyết
const pathManager = new PropertiesPath(['packages', 'tokens'])

// 2. Tạo bộ điều phối token chính
const main = new PropertiesMain(pathManager)

// 3. Phân giải cây thuộc tính toàn cầu hoàn chỉnh
const globalTokens = main.get()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): PropertyList`}),` — thực hiện quy trình chuyển đổi đầy đủ và trả về tất cả các token chính đã được phân giải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySettings(list): PropertyList`}),` — hợp nhất một cụm cài đặt tùy chỉnh vào cây token toàn cầu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-chuyển-đổi-toàn-cầu-global-transformation-pipeline`,children:`Quy trình Chuyển đổi Toàn cầu (Global Transformation Pipeline)`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`get()`}),` được gọi, `,c.jsx(n.code,{children:`PropertiesMain`}),` sẽ thực thi chuỗi hành động sau cho mọi thiết kế được khám phá:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đọc`}),`: Lấy dữ liệu thô từ hệ thống tệp bằng `,c.jsx(n.code,{children:`PropertiesTool`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi ngữ nghĩa`}),`: Truyền dữ liệu qua `,c.jsx(n.code,{children:`PropertiesConvector`}),` để chuyển đổi các giá trị thô thành các token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa`}),`: Chuẩn hóa cấu trúc thông qua `,c.jsx(n.code,{children:`PropertiesStandard`}),` để đảm bảo hình dạng đối tượng nhất quán.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải liên kết`}),`: Sử dụng `,c.jsx(n.code,{children:`PropertiesImport`}),` để lấy và hợp nhất đệ quy mọi tham chiếu tệp bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoàn thiện cấu trúc`}),`: Nếu cần, nó sẽ tách các khóa qua `,c.jsx(n.code,{children:`PropertiesSeparator`}),` và áp dụng `,c.jsx(n.code,{children:`PropertiesWrap`}),` để tổ chức các token vào các vùng chứa phân cấp cuối cùng của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp thống nhất`}),`: Kết hợp dữ liệu đã xử lý từ tất cả các thiết kế vào một `,c.jsx(n.code,{children:`PropertyList`}),` duy nhất, trong đó các khóa đại diện cho tên thiết kế cấp cao nhất.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};