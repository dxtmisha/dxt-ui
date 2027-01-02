import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaFiles - Danh mục siêu dữ liệu tệp và xác thực đường dẫn`}),`
`,c.jsx(t.h1,{id:`lớp-mediafiles`,children:`Lớp MediaFiles`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaFiles`}),` là một `,c.jsx(t.strong,{children:`Lớp chính tĩnh (Static)`}),` cung cấp khả năng tra cứu danh mục tệp tập trung, khớp định dạng theo MIME type, phân giải biểu tượng danh mục trung tính và xác minh liên kết/đường dẫn. Lớp này đóng vai trò là nhà cung cấp siêu dữ liệu cốt lõi cho `,c.jsx(t.code,{children:`@dxtmisha/media`}),`, tích hợp chặt chẽ với `,c.jsx(t.code,{children:`MediaFileIcon`}),` để áp dụng biểu tượng tùy chỉnh.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Danh mục định dạng toàn diện`}),` — tích hợp sẵn cấu hình siêu dữ liệu cho hơn 85 phần mở rộng tệp, danh mục và MIME type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cơ chế dự phòng thông minh`}),` — tìm kiếm tệp theo mã, phần mở rộng hoặc MIME type, tự động dự phòng về biểu tượng trung tính của danh mục hoặc biểu tượng tệp mặc định chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biểu tượng trung tính cấp danh mục`}),` — truy xuất nhanh biểu tượng đại diện cho toàn bộ nhóm định dạng (ví dụ: `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`video`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`table`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực đường dẫn và liên kết`}),` — nhận biết chính xác chuỗi có phải là đường dẫn hệ thống tệp hay liên kết web từ xa (`,c.jsx(t.code,{children:`isLink`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp biểu tượng tùy chỉnh`}),` — tự động làm phong phú siêu dữ liệu trả về với các biểu tượng đã đăng ký trong `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp là tĩnh và không yêu cầu khởi tạo thực thể. Tất cả các phương thức được gọi trực tiếp thông qua `,c.jsx(t.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-đường-dẫn-và-kiểu-dữ-liệu`,children:`Kiểm tra đường dẫn và kiểu dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isLink(path: string): boolean`}),` — xác định xem chuỗi được chỉ định có phải là đường dẫn hệ thống tệp hoặc liên kết URL hay không (kiểm tra dấu gạch chéo `,c.jsx(t.code,{children:`/`}),`, `,c.jsx(t.code,{children:`\\`}),`, loại trừ kiểu MIME).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isMime(mime: string): boolean`}),` — kiểm tra xem chuỗi được chỉ định có phải là kiểu MIME đã đăng ký hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tra-cứu-và-sổ-đăng-ký`,children:`Tra cứu và sổ đăng ký`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: string): MediaFileItem`}),` — truy xuất cấu hình tệp theo phần mở rộng hoặc mã tệp, tự động tìm kiếm theo MIME type hoặc mục mặc định nếu không khớp, có áp dụng biểu tượng tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getByCategory(category: MediaFileCategoryOrCode): MediaFileItem | undefined`}),` — trả về cấu hình biểu tượng trung tính cấp danh mục phù hợp với danh mục hoặc mã tệp đã chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getByMime(mime: string): MediaFileItem | undefined`}),` — trả về cấu hình tệp phù hợp với kiểu MIME đã chỉ định, có áp dụng biểu tượng tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): MediaFileList`}),` — trả về toàn bộ mảng gồm tất cả các mục cấu hình tệp được hỗ trợ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getNeutral(): MediaFileItem`}),` — trả về mục cấu hình tệp trung tính mặc định, có áp dụng biểu tượng tùy chỉnh nếu tồn tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(t.p,{children:[`Enum đại diện cho các danh mục tệp: `,c.jsx(t.code,{children:`archive`}),`, `,c.jsx(t.code,{children:`audio`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`config`}),`, `,c.jsx(t.code,{children:`database`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`executable`}),`, `,c.jsx(t.code,{children:`folder`}),`, `,c.jsx(t.code,{children:`font`}),`, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`presentation`}),`, `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`table`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`vector`}),`, `,c.jsx(t.code,{children:`video`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsx(t.p,{children:`Enum đại diện cho các nhóm phân loại phần tử tệp:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`neutral`}),` — biểu tượng tệp trung tính mặc định chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category`}),` — biểu tượng trung tính đại diện cho danh mục (ví dụ: hình ảnh hoặc tài liệu chung).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`standard`}),` — biểu tượng định dạng hoặc phần mở rộng tệp tiêu chuẩn (ví dụ: PNG, PDF, ZIP).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — mã tệp duy nhất hoặc phần mở rộng chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên hiển thị trực quan của định dạng tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — danh sách các phần mở rộng tệp được hỗ trợ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — kiểu MIME tương ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — chuỗi mã SVG biểu tượng đã được giải quyết hoặc liên kết URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — giá trị enum danh mục tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — giá trị enum nhóm phân loại phần tử.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafilelist`,children:`MediaFileList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`MediaFileItem[]`}),` — mảng chứa tất cả các phần tử cấu hình tệp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

// Kiểm tra xem chuỗi có phải là đường dẫn hoặc liên kết hay không
MediaFiles.isLink('https://example.com/assets/report.pdf') // true
MediaFiles.isLink('report.pdf') // false

// Tra cứu siêu dữ liệu theo phần mở rộng hoặc mã định dạng
const pdf = MediaFiles.get('pdf')
console.log(pdf.name) // 'PDF Document'
console.log(pdf.category) // 'document'

// Lấy biểu tượng trung tính của danh mục
const imageCategory = MediaFiles.getByCategory(MediaFileCategory.image)
console.log(imageCategory?.name) // 'Image'

// Tra cứu theo MIME type
const jsonFile = MediaFiles.getByMime('application/json')
console.log(jsonFile?.code) // 'json'

// Biểu tượng trung tính mặc định
const neutral = MediaFiles.getNeutral()
console.log(neutral.code) // 'file'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};