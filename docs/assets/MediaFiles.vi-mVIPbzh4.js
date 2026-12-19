import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaFiles - Danh mục siêu dữ liệu tệp và xác thực đường dẫn`}),`
`,c.jsx(n.h1,{id:`lớp-mediafiles`,children:`Lớp MediaFiles`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaFiles`}),` là một `,c.jsx(n.strong,{children:`Lớp chính tĩnh (Static)`}),` cung cấp khả năng tra cứu danh mục tệp tập trung, khớp định dạng theo MIME type, phân giải biểu tượng danh mục trung tính và xác minh liên kết/đường dẫn. Lớp này đóng vai trò là nhà cung cấp siêu dữ liệu cốt lõi cho `,c.jsx(n.code,{children:`@dxtmisha/media`}),`, tích hợp chặt chẽ với `,c.jsx(n.code,{children:`MediaFileIcon`}),` để áp dụng biểu tượng tùy chỉnh.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Danh mục định dạng toàn diện`}),` — tích hợp sẵn cấu hình siêu dữ liệu cho hơn 85 phần mở rộng tệp, danh mục và MIME type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cơ chế dự phòng thông minh`}),` — tìm kiếm tệp theo mã, phần mở rộng hoặc MIME type, tự động dự phòng về biểu tượng trung tính của danh mục hoặc biểu tượng tệp mặc định chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biểu tượng trung tính cấp danh mục`}),` — truy xuất nhanh biểu tượng đại diện cho toàn bộ nhóm định dạng (ví dụ: `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`video`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`table`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực đường dẫn và liên kết`}),` — nhận biết chính xác chuỗi có phải là đường dẫn hệ thống tệp hay liên kết web từ xa (`,c.jsx(n.code,{children:`isLink`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp biểu tượng tùy chỉnh`}),` — tự động làm phong phú siêu dữ liệu trả về với các biểu tượng đã đăng ký trong `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp là tĩnh và không yêu cầu khởi tạo thực thể. Tất cả các phương thức được gọi trực tiếp thông qua `,c.jsx(n.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-đường-dẫn-và-kiểu-dữ-liệu`,children:`Kiểm tra đường dẫn và kiểu dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isLink(path: string): boolean`}),` — xác định xem chuỗi được chỉ định có phải là đường dẫn hệ thống tệp hoặc liên kết URL hay không (kiểm tra dấu gạch chéo `,c.jsx(n.code,{children:`/`}),`, `,c.jsx(n.code,{children:`\\`}),`, loại trừ kiểu MIME).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isMime(mime: string): boolean`}),` — kiểm tra xem chuỗi được chỉ định có phải là kiểu MIME đã đăng ký hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tra-cứu-và-sổ-đăng-ký`,children:`Tra cứu và sổ đăng ký`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: string): MediaFileItem`}),` — truy xuất cấu hình tệp theo phần mở rộng hoặc mã tệp, tự động tìm kiếm theo MIME type hoặc mục mặc định nếu không khớp, có áp dụng biểu tượng tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getByCategory(category: MediaFileCategoryOrCode): MediaFileItem | undefined`}),` — trả về cấu hình biểu tượng trung tính cấp danh mục phù hợp với danh mục hoặc mã tệp đã chỉ định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getByMime(mime: string): MediaFileItem | undefined`}),` — trả về cấu hình tệp phù hợp với kiểu MIME đã chỉ định, có áp dụng biểu tượng tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): MediaFileList`}),` — trả về toàn bộ mảng gồm tất cả các mục cấu hình tệp được hỗ trợ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getNeutral(): MediaFileItem`}),` — trả về mục cấu hình tệp trung tính mặc định, có áp dụng biểu tượng tùy chỉnh nếu tồn tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(n.p,{children:[`Enum đại diện cho các danh mục tệp: `,c.jsx(n.code,{children:`archive`}),`, `,c.jsx(n.code,{children:`audio`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`config`}),`, `,c.jsx(n.code,{children:`database`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`executable`}),`, `,c.jsx(n.code,{children:`folder`}),`, `,c.jsx(n.code,{children:`font`}),`, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`presentation`}),`, `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`table`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`vector`}),`, `,c.jsx(n.code,{children:`video`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsx(n.p,{children:`Enum đại diện cho các nhóm phân loại phần tử tệp:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`neutral`}),` — biểu tượng tệp trung tính mặc định chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category`}),` — biểu tượng trung tính đại diện cho danh mục (ví dụ: hình ảnh hoặc tài liệu chung).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`standard`}),` — biểu tượng định dạng hoặc phần mở rộng tệp tiêu chuẩn (ví dụ: PNG, PDF, ZIP).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — mã tệp duy nhất hoặc phần mở rộng chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên hiển thị trực quan của định dạng tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — danh sách các phần mở rộng tệp được hỗ trợ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — kiểu MIME tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — chuỗi mã SVG biểu tượng đã được giải quyết hoặc liên kết URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — giá trị enum danh mục tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — giá trị enum nhóm phân loại phần tử.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafilelist`,children:`MediaFileList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`MediaFileItem[]`}),` — mảng chứa tất cả các phần tử cấu hình tệp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};