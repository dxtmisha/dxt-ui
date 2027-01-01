import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiResponse - Giả lập phản hồi API`}),`
`,c.jsx(n.h1,{id:`lớp-apiresponse`,children:`Lớp ApiResponse`}),`
`,c.jsx(n.p,{children:`Một lớp quản lý để chặn, lưu trữ và giả lập các phản hồi API. Nó cho phép bạn chặn các yêu cầu API đi và trả về dữ liệu mẫu (mock data) đã được định nghĩa trước thay vì kích hoạt lưu lượng mạng thực tế.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiResponse`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để giả lập và tạo mock API. Trong hầu hết các trường hợp, bạn nên đăng ký các phản hồi mock thông qua tham số `,c.jsx(n.code,{children:`response`}),` trong cấu hình `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chặn yêu cầu`}),` — khớp các yêu cầu đi một cách thông minh dựa trên đường dẫn mục tiêu, phương thức HTTP và đối tượng dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khả năng linh hoạt`}),` — hỗ trợ cả các đối tượng tĩnh được định nghĩa trước hoặc thực thi các logic callback động có khả năng diễn giải ngữ cảnh yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mô phỏng độ trễ mạng`}),` — hệ thống tích hợp được thiết kế riêng để mô phỏng các kịch bản độ trễ thực tế (bộ hẹn giờ bù ngẫu nhiên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chế độ nhà phát triển`}),` — in các thông tin gỡ lỗi hữu ích trong console trình duyệt cho biết dữ liệu nào đã khớp trực tiếp với một điểm mock cụ thể.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm dựng `,c.jsx(n.code,{children:`ApiResponse(requestDefault)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault: ApiDefault`}),` — lớp yêu cầu mặc định được sử dụng để cấu hình và lưu trữ.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiResponse } from '@dxtmisha/functional-basic'

const apiResponse = new ApiResponse(myApiDefault)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`emulator`,children:c.jsx(n.code,{children:`emulator`})}),`
`,c.jsx(n.p,{children:`Vòng lặp công cụ chính để xác thực các cấu hình yêu cầu và thực thi các phản hồi mock có độ trễ tương ứng. Phương thức này chỉ chạy trong môi trường DOM.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Các thuộc tính của yêu cầu cần giả lập.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Dữ liệu phản hồi đã giả lập.`]}),`
`,c.jsx(n.h4,{id:`emulatorasync`,children:c.jsx(n.code,{children:`emulatorAsync`})}),`
`,c.jsx(n.p,{children:`Phiên bản đồng bộ của trình giả lập. Nó trả về phản hồi mock ngay lập tức mà không có bất kỳ độ trễ hoặc trạng thái tải nào. Phương thức này chỉ chạy trong môi trường DOM.`}),`
`,c.jsxs(n.p,{children:[`Nếu phản hồi phù hợp đầu tiên là một hàm tạo dữ liệu, phương thức trả về `,c.jsx(n.code,{children:`undefined`}),` và giữ phản hồi mock đó cho `,c.jsx(n.code,{children:`emulator()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Các thuộc tính của yêu cầu cần giả lập.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — Dữ liệu phản hồi đã giả lập.`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(path: string = '', method: ApiMethod, request?: ApiFetch['request'], devMode?: boolean, toData?: boolean, staticOnly = false): ApiResponseItem | undefined`}),` — Tìm phản hồi phù hợp. Nếu cả lời gọi và bản ghi đều có `,c.jsx(n.code,{children:`toData`}),`, hai giá trị phải khớp. Khi bật `,c.jsx(n.code,{children:`staticOnly`}),`, hàm tạo phản hồi phù hợp sẽ được giữ lại để thực thi bất đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): (ApiResponseItem & Record<string, unknown>)[]`}),` — Trả về danh sách tất cả các cấu hình giả lập đã đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Thêm các đối tượng phản hồi mock vào bộ đăng ký cục bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDevMode(devMode: boolean): this`}),` — Bật/tắt chế độ nhật ký gỡ lỗi phát triển.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xóa`,children:`Xóa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(response: ApiResponseItem | ApiResponseItem[]): this`}),` — Xóa các phản hồi mock theo tham chiếu đối tượng ở chế độ nhà phát triển.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apiresponseitem`,children:c.jsx(n.code,{children:`ApiResponseItem`})}),`
`,c.jsx(n.p,{children:`Một đối tượng định nghĩa cấu hình phản hồi mock.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string | RegExp`}),` — Đường dẫn hoặc mẫu URL khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethod`}),` — Phương thức HTTP (GET, POST, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: any | ((request?: any) => any)`}),` — Dữ liệu mock hoặc hàm trả về dữ liệu đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request'] | '*any'`}),` — Dữ liệu yêu cầu tùy chọn để khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Chế độ tách trường `,c.jsx(n.code,{children:`data`}),` tùy chọn dùng để khớp phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lag?: boolean | number`}),` — Mô phỏng độ trễ mạng (`,c.jsx(n.code,{children:`true`}),` cho độ trễ ngẫu nhiên 0–2000ms, hoặc một số cho độ trễ cố định theo ms).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disable?: any`}),` — Điều kiện để vô hiệu hóa mock (boolean hoặc hàm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isForGlobal?: boolean`}),` — Đánh dấu là mock toàn cục (ẩn khỏi getList).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hướng-dẫn-giả-lập-api`,children:`Hướng dẫn: Giả lập API`}),`
`,c.jsx(n.p,{children:`Các quy tắc và điều kiện sau đây xác định cách hệ thống giả lập chặn và tạo mock cho các yêu cầu mạng:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký Mock`}),` — các phản hồi được thêm qua `,c.jsx(n.code,{children:`add()`}),` sẽ được ưu tiên và kiểm tra trước khi bất kỳ cuộc gọi mạng thực tế nào được khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu chí khớp`}),` — một mock chỉ được kích hoạt nếu đường dẫn (chuỗi hoặc RegExp), phương thức HTTP và nội dung yêu cầu đều khớp với cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ký tự đại diện cho Body`}),` — sử dụng `,c.jsx(n.code,{children:`*any`}),` làm giá trị yêu cầu cho phép mock khớp với bất kỳ payload nào, bỏ qua việc so sánh đối tượng chuyên sâu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dữ liệu động`}),` — thuộc tính `,c.jsx(n.code,{children:`response`}),` có thể là một hàm, cho phép bạn tạo dữ liệu mock động dựa trên các tham số yêu cầu đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mô phỏng độ trễ`}),` — thiết lập `,c.jsx(n.code,{children:`lag: true`}),` sẽ thêm một khoảng trễ ngẫu nhiên (0-2000ms), còn truyền một số (ví dụ `,c.jsx(n.code,{children:`lag: 500`}),`) sẽ sử dụng độ trễ cố định theo mili-giây; cả hai đều kích hoạt trạng thái tải chung (lớp `,c.jsx(n.code,{children:`d-response-loading`}),` trên body).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính duy trì của khớp`}),` — theo mặc định, một cấu hình giả lập chỉ khớp một lần trừ khi `,c.jsx(n.code,{children:`devMode`}),` được bật, điều này ngăn chặn việc kích hoạt mock trùng lặp cho cùng một trạng thái.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};