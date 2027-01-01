import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/FigmaApi - Figma REST API Client`}),`
`,c.jsx(n.h1,{id:`lớp-figmaapi`,children:`Lớp FigmaApi`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`FigmaApi`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FigmaApi`}),` là một lớp bọc hoàn chỉnh được thiết kế để tương tác trực tiếp với `,c.jsx(n.strong,{children:`Figma REST API`}),`. Lớp này đơn giản hóa quy trình gửi yêu cầu HTTP để lấy thông tin tệp, các nút (layer) cụ thể trên canvas, xuất hình ảnh, kiểu dáng (styles) cũng như các tài nguyên thư mục dùng chung của nhóm.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến Yêu cầu API Thống nhất`}),` — tự động xây dựng các điểm cuối (endpoints) yêu cầu an toàn theo đúng cấu trúc của Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất Cấu trúc Lớp & Thành phần`}),` — lấy dữ liệu chi tiết của nút (metadata), khung bao giới hạn (bounding boxes) và kiểu dáng của các lớp canvas cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xuất Tài nguyên Hình ảnh`}),` — tích hợp với công cụ kết xuất của Figma để lấy các URL tạm thời của hình ảnh kết xuất từ các nút canvas ở nhiều định dạng khác nhau (SVG, PNG, JPG, PDF).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý Kiểu dáng`}),` — lấy danh mục các kiểu dáng được định nghĩa trong tệp hoặc các kiểu dáng cụ thể theo khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện Fluent linh hoạt`}),` — các phương thức thiết lập (setters) hỗ trợ nối chuỗi (chaining) để thay đổi động các ngữ cảnh về token, tệp hoặc nút đích.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FigmaApi`}),` yêu cầu một token truy cập cá nhân và một khóa tệp Figma đích khi khởi tạo.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token: string`}),` — Token truy cập cá nhân Figma Personal Access Token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileKey: string`}),` — Khóa của tệp Figma đích (được tìm thấy trong URL của tệp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nodeId?: string`}),` — (Tùy chọn) ID của lớp/nút canvas đích.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const api = new FigmaApi(
  'figd_xxxxxxxxxxxxxxxxxxxxx',
  'abcde12345XYZ'
)
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-gửi-yêu-cầu-điểm-cuối`,children:`Phương thức Gửi yêu cầu Điểm cuối`}),`
`,c.jsx(n.h4,{id:`files`,children:c.jsx(n.code,{children:`files`})}),`
`,c.jsx(n.p,{children:`Lấy siêu dữ liệu tài liệu và cây cấu trúc JSON đầy đủ của tệp Figma đích.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFilesParams`}),` — (Tùy chọn) Các tham số truy vấn bổ sung như độ sâu, phiên bản hoặc thông số hình học.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFilesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const fileData = await api.files({ depth: 2 })
`})}),`
`,c.jsx(n.h4,{id:`filenodes`,children:c.jsx(n.code,{children:`fileNodes`})}),`
`,c.jsx(n.p,{children:`Lấy cây cấu trúc của một hoặc nhiều nút canvas cụ thể bên trong tệp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFileNodesParams`}),` — Danh sách các ID nút đích cùng với các bộ sửa đổi phiên bản hoặc hình học.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileNodesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = await api.fileNodes({ ids: '0:1' })
`})}),`
`,c.jsx(n.h4,{id:`fileimages`,children:c.jsx(n.code,{children:`fileImages`})}),`
`,c.jsx(n.p,{children:`Kích hoạt kết xuất các nút canvas đích và trả về danh sách các URL của các tệp hình ảnh được tạo ra.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parameters: FigmaFileImagesParams`}),` — Danh sách ID các nút, tỉ lệ và định dạng ảnh xuất ra (ví dụ: `,c.jsx(n.code,{children:`'svg'`}),`, `,c.jsx(n.code,{children:`'png'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileImagesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const images = await api.fileImages({
  ids: '12:34',
  format: 'svg'
})
`})}),`
`,c.jsx(n.h4,{id:`filestyles`,children:c.jsx(n.code,{children:`fileStyles`})}),`
`,c.jsx(n.p,{children:`Lấy danh sách các kiểu dáng được định nghĩa trực tiếp bên trong tệp Figma đích.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<FigmaFileStylesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const stylesList = await api.fileStyles()
`})}),`
`,c.jsx(n.h4,{id:`styles`,children:c.jsx(n.code,{children:`styles`})}),`
`,c.jsx(n.p,{children:`Lấy siêu dữ liệu chi tiết của một kiểu dáng cụ thể bằng khóa kiểu dáng duy nhất của nó.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Khóa duy nhất của kiểu dáng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<FigmaStylesResult | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const styleMeta = await api.styles('1234abcd5678')
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`thiết-lập-cấu-hình`,children:`Thiết lập Cấu hình`}),`
`,c.jsxs(n.p,{children:[`Tất cả các phương thức thiết lập đều hỗ trợ nối chuỗi (chaining) và trả về `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToken(token: string): this`}),` — Thay đổi token truy cập đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFileKey(fileKey: string): this`}),` — Thay đổi khóa tệp Figma đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setNodeId(nodeId?: string): this`}),` — Thay đổi ID nút canvas đích mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(method: FigmaApiEndpoint, parameters?: Record<string, any>, key?: string): string`}),` — Xây dựng URL yêu cầu API tuyệt đối.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`figmaapiendpoint`,children:`FigmaApiEndpoint`}),`
`,c.jsx(n.p,{children:`Xác định các điểm cuối REST API của Figma được nhắm tới:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`files`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileNodes`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key/nodes"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileImages`}),` — `,c.jsx(n.code,{children:`"/v1/images/:file_key"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileStyles`}),` — `,c.jsx(n.code,{children:`"/v1/files/:file_key/styles"`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles`}),` — `,c.jsx(n.code,{children:`"/v1/styles/:key"`})]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};