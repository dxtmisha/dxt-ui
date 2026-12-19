import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaFileIcon - Sổ đăng ký biểu tượng tệp tùy chỉnh`}),`
`,c.jsx(n.h1,{id:`lớp-mediafileicon`,children:`Lớp MediaFileIcon`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaFileIcon`}),` là một `,c.jsx(n.strong,{children:`Lớp chính tĩnh (Static)`}),` được thiết kế để đăng ký, lưu trữ, chuẩn hóa và áp dụng các biểu tượng SVG tùy chỉnh cho các phần mở rộng và mã loại tệp. Lớp này đóng vai trò như một sổ đăng ký biểu tượng tập trung được `,c.jsx(n.code,{children:`MediaFiles`}),` và `,c.jsx(n.code,{children:`MediaFile`}),` sử dụng nhằm ghi đè các biểu tượng vector mặc định trong hệ thống thiết kế.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sổ đăng ký tĩnh`}),` — duy trì từ điển lưu trữ mã SVG tùy chỉnh độc lập với prototype trong bộ nhớ (`,c.jsx(n.code,{children:`Object.create(null)`}),`), gắn với các mã tệp đã chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuỗi phương thức linh hoạt (Fluent Chaining)`}),` — các phương thức `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),` và `,c.jsx(n.code,{children:`reset`}),` trả về lớp `,c.jsx(n.code,{children:`typeof MediaFileIcon`}),`, hỗ trợ gọi chuỗi thuận tiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa mã toàn diện`}),` — tự động loại bỏ khoảng trắng và dấu chấm ở hai đầu, lược bỏ các tham số MIME (sau dấu `,c.jsx(n.code,{children:`;`}),`) và chuyển về chữ thường (`,c.jsx(n.code,{children:`toCode`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký đơn lẻ và hàng loạt`}),` — cung cấp các phương thức thuận tiện để đăng ký từng biểu tượng với tính năng tự động cắt tỉa khoảng trắng (`,c.jsx(n.code,{children:`add`}),`) hoặc nhập một từ điển hàng loạt (`,c.jsx(n.code,{children:`addList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bổ sung siêu dữ liệu an toàn`}),` — tạo bản sao phòng vệ của đối tượng `,c.jsx(n.code,{children:`MediaFileItem`}),` kèm sao chép mảng `,c.jsx(n.code,{children:`extensions`}),` và áp dụng biểu tượng tùy chỉnh qua phương thức `,c.jsx(n.code,{children:`toItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa thoát nhanh`}),` — cờ nội bộ `,c.jsx(n.code,{children:`hasCustomIcons`}),` đảm bảo độ phức tạp O(1) khi sổ đăng ký trống mà không gây hao tốn hiệu năng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không có phụ thuộc runtime`}),` — hoàn toàn thao tác trên chuỗi và từ điển dữ liệu, hỗ trợ môi trường isomorphic và SSR an toàn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp là tĩnh và không yêu cầu khởi tạo thực thể. Tất cả các phương thức được gọi trực tiếp thông qua `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý-sổ-đăng-ký`,children:`Quản lý sổ đăng ký`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get icons(): Readonly<MediaFileIcons>`}),` — trả về bản sao từ điển chỉ đọc của tất cả biểu tượng tùy chỉnh đã đăng ký (không chứa thuộc tính từ `,c.jsx(n.code,{children:`Object.prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static has(code: string): boolean`}),` — kiểm tra xem biểu tượng tùy chỉnh đã được đăng ký cho mã tệp hoặc phần mở rộng đã chỉ định hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: string): string | undefined`}),` — trả về chuỗi biểu tượng SVG tùy chỉnh cho mã hoặc phần mở rộng cụ thể, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu chưa đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static add(code: string, icon: string): typeof MediaFileIcon`}),` — đăng ký chuỗi biểu tượng SVG tùy chỉnh (tự động cắt tỉa khoảng trắng thừa) cho mã tệp hoặc phần mở rộng. Trả về lớp để hỗ trợ gọi chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addList(icons: MediaFileIcons): typeof MediaFileIcon`}),` — đăng ký hàng loạt nhiều biểu tượng SVG tùy chỉnh từ một từ điển. Trả về lớp để hỗ trợ gọi chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static remove(code: string): boolean`}),` — xóa biểu tượng tùy chỉnh theo mã tệp hoặc phần mở rộng, trả về `,c.jsx(n.code,{children:`true`}),` nếu biểu tượng tồn tại và đã được xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): typeof MediaFileIcon`}),` — xóa toàn bộ và đặt lại tất cả các biểu tượng tùy chỉnh đã đăng ký trong sổ đăng ký. Trả về lớp để hỗ trợ gọi chuỗi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`chuẩn-hóa-và-chuyển-đổi-phần-tử`,children:`Chuẩn hóa và chuyển đổi phần tử`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toCode(code: string): string`}),` — chuẩn hóa mã tệp hoặc phần mở rộng bằng cách cắt tỉa khoảng trắng, dấu chấm ở hai đầu, lược bỏ tham số MIME sau dấu `,c.jsx(n.code,{children:`;`}),` và chuyển sang chữ thường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toItem<T extends MediaFileItem | undefined = undefined>(item?: T): MediaFileItemReturn<T>`}),` — tạo bản sao phòng vệ của phần tử tệp và mảng phần mở rộng, áp dụng biểu tượng tùy chỉnh theo thứ tự ưu tiên phân tầng (`,c.jsx(n.code,{children:`code`}),` -> `,c.jsx(n.code,{children:`extensions`}),` -> `,c.jsx(n.code,{children:`mime`}),` -> `,c.jsx(n.code,{children:`category`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`mediafileicons`,children:`MediaFileIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, string>`}),` — từ điển ánh xạ các mã hoặc phần mở rộng tệp đã chuẩn hóa sang chuỗi mã SVG.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — mã loại tệp hoặc phần mở rộng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên hiển thị trực quan của định dạng tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — chuỗi mã SVG biểu tượng đã được giải quyết hoặc tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — danh sách các phần mở rộng tệp được hỗ trợ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — kiểu MIME tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — danh mục phân loại cấp cao của tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — nhóm phân loại (`,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitemreturnt`,children:c.jsx(n.code,{children:`MediaFileItemReturn<T>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T extends MediaFileItem ? MediaFileItem : undefined`}),` — kiểu dữ liệu có điều kiện phản ánh sự hiện diện của phần tử đầu vào.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Đăng ký biểu tượng thông qua chuỗi phương thức (method chaining)
MediaFileIcon
  .reset()
  .add('sketch', '<svg class="icon-sketch">...</svg>')
  .addList({
    psd: '<svg class="icon-psd">...</svg>',
    ai: '<svg class="icon-ai">...</svg>'
  })

// Kiểm tra sự tồn tại và lấy biểu tượng
if (MediaFileIcon.has('sketch')) {
  const iconMarkup = MediaFileIcon.get('sketch')
  console.log(iconMarkup)
}

// Lấy bản sao từ điển của tất cả biểu tượng đã đăng ký
const allIcons = MediaFileIcon.icons
console.log(allIcons.sketch)

// Chuẩn hóa chuỗi mã tệp (loại bỏ khoảng trắng, dấu chấm hai đầu và tham số MIME)
console.log(MediaFileIcon.toCode('  ..DOCX..  ')) // 'docx'
console.log(MediaFileIcon.toCode('text/plain; charset=utf-8')) // 'text/plain'

// Xóa một biểu tượng cụ thể
MediaFileIcon.remove('sketch')

// Đặt lại toàn bộ các biểu tượng tùy chỉnh đã đăng ký
MediaFileIcon.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};