import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiPreparation - Chuẩn bị yêu cầu API`}),`
`,c.jsx(t.h1,{id:`lớp-apipreparation`,children:`Lớp ApiPreparation`}),`
`,c.jsx(t.p,{children:`Một lớp chuyên dụng được thiết kế để xử lý các tác vụ và hiệu ứng phụ ngay trước và sau khi thực thi một yêu cầu API. Nó phục vụ việc chặn các yêu cầu trên toàn cục thông qua các hook theo dõi, cho phép thao tác trạng thái hoặc kích hoạt logic toàn cục như làm mới token hoặc ghi log.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiPreparation`}),` là một `,c.jsx(t.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý vòng đời yêu cầu. Trong hầu hết các trường hợp, bạn nên tương tác với các hook thông qua các phương thức `,c.jsx(t.code,{children:`setPreparation`}),` và `,c.jsx(t.code,{children:`setEnd`}),` của thực thể `,c.jsx(t.code,{children:`Api`}),` chính.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chờ có giới hạn`}),` — mỗi yêu cầu chờ các hook chuẩn bị đang chạy trong giới hạn riêng của mình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chặn luồng toàn cục`}),` — cung cấp một điểm vào và ra duy nhất cho tất cả lưu lượng mạng được khởi tạo bởi trình quản lý cha của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát lại yêu cầu`}),` — các hook sau yêu cầu có thể báo hiệu hệ thống tự động thử lại một yêu cầu sau khi trạng thái thay đổi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Thực thi callback chuẩn bị đã đăng ký. Nếu có hook đang chạy, phương thức chờ chúng hoàn tất hoặc hết giới hạn chờ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: boolean`}),` — Hook có được bật cho yêu cầu hiện tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Cấu hình cho yêu cầu sắp tới.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.h4,{id:`makeend`,children:c.jsx(t.code,{children:`makeEnd`})}),`
`,c.jsx(t.p,{children:`Thực thi callback phân tích đã đăng ký sau khi một yêu cầu hoàn thành.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: boolean`}),` — Hook có được bật cho yêu cầu hiện tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query: Response`}),` — Đối tượng phản hồi Fetch API gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Cấu hình đã được sử dụng cho yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<ApiPreparationEnd>`}),` — Một đối tượng điều khiển các bước tiếp theo (ví dụ: reset, tiêm dữ liệu).`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(callback?: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Đăng ký hoặc xóa hàm sẽ chạy trước mọi yêu cầu được bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Đăng ký hoặc xóa hàm sẽ chạy sau mọi phản hồi được bật.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`apipreparationend`,children:c.jsx(t.code,{children:`ApiPreparationEnd`})}),`
`,c.jsx(t.p,{children:`Kết quả thực thi của hook phân tích.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset?: boolean`}),` — Nếu true, yêu cầu sẽ bị hủy và khởi động lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: any`}),` — Dữ liệu tùy chỉnh để truyền đi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hướng-dẫn-cơ-chế-của-hook`,children:`Hướng dẫn: Cơ chế của Hook`}),`
`,c.jsx(t.p,{children:`Các quy tắc và điều kiện sau đây xác định cách hệ thống chuẩn bị đồng bộ hóa và quản lý các hook vòng đời:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa`}),` — mỗi yêu cầu kiểm tra các hook `,c.jsx(t.code,{children:`setPreparation`}),` đang chạy sau mỗi 160 ms, tối đa 32 lần. Khi hết giới hạn chờ, yêu cầu có thể bắt đầu hook của mình trong khi hook khác vẫn chạy. Yêu cầu mới tính thời gian chờ riêng khi còn bất kỳ hook nào đang chạy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêm ngữ cảnh`}),` — đối tượng `,c.jsx(t.code,{children:`apiFetch`}),` được truyền vào các hook theo dạng tham chiếu. Việc sửa đổi các thuộc tính của nó (như tiêu đề hoặc thân yêu cầu) bên trong `,c.jsx(t.code,{children:`setPreparation`}),` sẽ ảnh hưởng trực tiếp đến lệnh gọi mạng vật lý ngay sau đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều khiển luồng (Reset)`}),` — hook `,c.jsx(t.code,{children:`setEnd`}),` có thể trả về `,c.jsx(t.code,{children:`{ reset: true }`}),`. Khi cờ này được phát hiện, `,c.jsx(t.code,{children:`ApiInstance`}),` sẽ hủy chuỗi yêu cầu hiện tại và khởi động lại nó ngay lập tức từ giai đoạn chuẩn bị. Điều này chủ yếu được sử dụng để làm mới token tự động và thầm lặng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phạm vi thực thi`}),` — các hook chỉ chạy nếu chúng được bật rõ ràng trong cấu hình yêu cầu. Theo mặc định, `,c.jsx(t.code,{children:`globalPreparation`}),` và `,c.jsx(t.code,{children:`globalEnd`}),` được đặt thành true trong `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};