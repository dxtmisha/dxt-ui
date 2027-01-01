import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesMain - Bộ điều phối Token toàn cầu`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesmain`,children:`Lớp PropertiesMain`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesMain`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesMain`}),` là bộ điều phối cấp cao chịu trách nhiệm tổng hợp cây token thiết kế toàn cầu. Nó quản lý toàn bộ vòng đời của các token "chính" (main) — từ việc khám phá hệ thống tệp và đọc dữ liệu thô đến việc chuyển đổi ngữ nghĩa nhiều giai đoạn và hợp nhất phân cấp. Bằng cách trừu tượng hóa các phức tạp của việc tải thuộc tính mô-đun, nó cung cấp một điểm nhập thống nhất để có được các cấu hình thiết kế đã được phân giải đầy đủ và chuẩn hóa.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối quy trình tự động`}),` — Tích hợp nhiều tiện ích (`,c.jsx(t.code,{children:`Import`}),`, `,c.jsx(t.code,{children:`Standard`}),`, `,c.jsx(t.code,{children:`Convector`}),`) vào một chuỗi tải gắn kết duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá tập trung vào Thiết kế`}),` — Cung cấp `,c.jsx(t.code,{children:`PropertiesPath`}),` để tự động định vị và xử lý các token cho tất cả các chủ đề thiết kế đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất cấu hình linh hoạt`}),` — Hỗ trợ thay thế nóng hoặc xếp lớp các cài đặt lên cây toàn cầu thông qua đồng bộ hóa đệ quy sâu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi tính toàn vẹn cấu trúc`}),` — Tự động áp dụng bao bọc cấu trúc và dấu phân cách để đảm bảo các token được phân loại và truy cập chính xác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa trạng thái nội bộ`}),` — Bảo toàn các cờ nội bộ của engine (các thuộc tính bắt đầu bằng `,c.jsx(t.code,{children:`_`}),`) trong quá trình cập nhật cấu hình.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`PropertiesMain(path)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesPath`}),` — một thực thể của lớp chịu trách nhiệm khám phá hệ thống tệp và phân giải đường dẫn.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Khởi tạo trình quản lý đường dẫn tiên quyết
const pathManager = new PropertiesPath(['packages', 'tokens'])

// 2. Tạo bộ điều phối token chính
const main = new PropertiesMain(pathManager)

// 3. Phân giải cây thuộc tính toàn cầu hoàn chỉnh
const globalTokens = main.get()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): PropertyList`}),` — thực hiện quy trình chuyển đổi đầy đủ và trả về tất cả các token chính đã được phân giải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySettings(list): PropertyList`}),` — hợp nhất một cụm cài đặt tùy chỉnh vào cây token toàn cầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-chuyển-đổi-toàn-cầu-global-transformation-pipeline`,children:`Quy trình Chuyển đổi Toàn cầu (Global Transformation Pipeline)`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`get()`}),` được gọi, `,c.jsx(t.code,{children:`PropertiesMain`}),` sẽ thực thi chuỗi hành động sau cho mọi thiết kế được khám phá:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đọc`}),`: Lấy dữ liệu thô từ hệ thống tệp bằng `,c.jsx(t.code,{children:`PropertiesTool`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi ngữ nghĩa`}),`: Truyền dữ liệu qua `,c.jsx(t.code,{children:`PropertiesConvector`}),` để chuyển đổi các giá trị thô thành các token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa`}),`: Chuẩn hóa cấu trúc thông qua `,c.jsx(t.code,{children:`PropertiesStandard`}),` để đảm bảo hình dạng đối tượng nhất quán.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải liên kết`}),`: Sử dụng `,c.jsx(t.code,{children:`PropertiesImport`}),` để lấy và hợp nhất đệ quy mọi tham chiếu tệp bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoàn thiện cấu trúc`}),`: Nếu cần, nó sẽ tách các khóa qua `,c.jsx(t.code,{children:`PropertiesSeparator`}),` và áp dụng `,c.jsx(t.code,{children:`PropertiesWrap`}),` để tổ chức các token vào các vùng chứa phân cấp cuối cùng của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp thống nhất`}),`: Kết hợp dữ liệu đã xử lý từ tất cả các thiết kế vào một `,c.jsx(t.code,{children:`PropertyList`}),` duy nhất, trong đó các khóa đại diện cho tên thiết kế cấp cao nhất.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};