import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiPreparation - Chuẩn bị yêu cầu API`}),`
`,c.jsx(n.h1,{id:`lớp-apipreparation`,children:`Lớp ApiPreparation`}),`
`,c.jsx(n.p,{children:`Một lớp chuyên dụng được thiết kế để xử lý các tác vụ và hiệu ứng phụ ngay trước và sau khi thực thi một yêu cầu API. Nó phục vụ việc chặn các yêu cầu trên toàn cục thông qua các hook theo dõi, cho phép thao tác trạng thái hoặc kích hoạt logic toàn cục như làm mới token hoặc ghi log.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiPreparation`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý vòng đời yêu cầu. Trong hầu hết các trường hợp, bạn nên tương tác với các hook thông qua các phương thức `,c.jsx(n.code,{children:`setPreparation`}),` và `,c.jsx(n.code,{children:`setEnd`}),` của thực thể `,c.jsx(n.code,{children:`Api`}),` chính.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chờ có giới hạn`}),` — mỗi yêu cầu chờ các hook chuẩn bị đang chạy trong giới hạn riêng của mình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chặn luồng toàn cục`}),` — cung cấp một điểm vào và ra duy nhất cho tất cả lưu lượng mạng được khởi tạo bởi trình quản lý cha của nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát lại yêu cầu`}),` — các hook sau yêu cầu có thể báo hiệu hệ thống tự động thử lại một yêu cầu sau khi trạng thái thay đổi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Thực thi callback chuẩn bị đã đăng ký. Nếu có hook đang chạy, phương thức chờ chúng hoàn tất hoặc hết giới hạn chờ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: boolean`}),` — Hook có được bật cho yêu cầu hiện tại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Cấu hình cho yêu cầu sắp tới.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.h4,{id:`makeend`,children:c.jsx(n.code,{children:`makeEnd`})}),`
`,c.jsx(n.p,{children:`Thực thi callback phân tích đã đăng ký sau khi một yêu cầu hoàn thành.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: boolean`}),` — Hook có được bật cho yêu cầu hiện tại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query: Response`}),` — Đối tượng phản hồi Fetch API gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Cấu hình đã được sử dụng cho yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<ApiPreparationEnd>`}),` — Một đối tượng điều khiển các bước tiếp theo (ví dụ: reset, tiêm dữ liệu).`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(callback?: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Đăng ký hoặc xóa hàm sẽ chạy trước mọi yêu cầu được bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Đăng ký hoặc xóa hàm sẽ chạy sau mọi phản hồi được bật.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apipreparationend`,children:c.jsx(n.code,{children:`ApiPreparationEnd`})}),`
`,c.jsx(n.p,{children:`Kết quả thực thi của hook phân tích.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset?: boolean`}),` — Nếu true, yêu cầu sẽ bị hủy và khởi động lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: any`}),` — Dữ liệu tùy chỉnh để truyền đi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hướng-dẫn-cơ-chế-của-hook`,children:`Hướng dẫn: Cơ chế của Hook`}),`
`,c.jsx(n.p,{children:`Các quy tắc và điều kiện sau đây xác định cách hệ thống chuẩn bị đồng bộ hóa và quản lý các hook vòng đời:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa`}),` — mỗi yêu cầu kiểm tra các hook `,c.jsx(n.code,{children:`setPreparation`}),` đang chạy sau mỗi 160 ms, tối đa 32 lần. Khi hết giới hạn chờ, yêu cầu có thể bắt đầu hook của mình trong khi hook khác vẫn chạy. Yêu cầu mới tính thời gian chờ riêng khi còn bất kỳ hook nào đang chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêm ngữ cảnh`}),` — đối tượng `,c.jsx(n.code,{children:`apiFetch`}),` được truyền vào các hook theo dạng tham chiếu. Việc sửa đổi các thuộc tính của nó (như tiêu đề hoặc thân yêu cầu) bên trong `,c.jsx(n.code,{children:`setPreparation`}),` sẽ ảnh hưởng trực tiếp đến lệnh gọi mạng vật lý ngay sau đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều khiển luồng (Reset)`}),` — hook `,c.jsx(n.code,{children:`setEnd`}),` có thể trả về `,c.jsx(n.code,{children:`{ reset: true }`}),`. Khi cờ này được phát hiện, `,c.jsx(n.code,{children:`ApiInstance`}),` sẽ hủy chuỗi yêu cầu hiện tại và khởi động lại nó ngay lập tức từ giai đoạn chuẩn bị. Điều này chủ yếu được sử dụng để làm mới token tự động và thầm lặng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phạm vi thực thi`}),` — các hook chỉ chạy nếu chúng được bật rõ ràng trong cấu hình yêu cầu. Theo mặc định, `,c.jsx(n.code,{children:`globalPreparation`}),` và `,c.jsx(n.code,{children:`globalEnd`}),` được đặt thành true trong `,c.jsx(n.code,{children:`ApiFetch`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};