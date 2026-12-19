import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiDataReturn - Xử lý dữ liệu phản hồi API`}),`
`,c.jsx(n.h1,{id:`lớp-apidatareturn`,children:`Lớp ApiDataReturn`}),`
`,c.jsx(n.p,{children:`Lớp dùng để xử lý và chuẩn bị dữ liệu nhận được từ yêu cầu API. Nó chuyển đổi dữ liệu phản hồi thô thành định dạng có cấu trúc, trích xuất metadata và ánh xạ nội dung theo cấu hình đã yêu cầu.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiDataReturn`}),` là một `,c.jsx(n.strong,{children:`lớp phụ trợ`}),`, được thiết kế để xử lý và định dạng dữ liệu phản hồi API. Trong hầu hết các trường hợp, khuyến khích tương tác với kết quả thông qua phản hồi được trả về bởi các phương thức của `,c.jsx(n.code,{children:`ApiInstance`}),` hoặc đối tượng `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích tự động`}),` — phân tích `,c.jsx(n.code,{children:`application/json`}),` và các kiểu nội dung có hậu tố `,c.jsx(n.code,{children:`+json`}),` dưới dạng JSON, bao gồm `,c.jsx(n.code,{children:`application/vnd.api+json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa dữ liệu`}),` — đảm bảo rằng đối tượng trả về tuân theo một cấu trúc nhất quán, ngay cả khi phản hồi của máy chủ thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất Metadata`}),` — tự động trích xuất các trường chung như `,c.jsx(n.code,{children:`success`}),`, `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`code`}),` và `,c.jsx(n.code,{children:`message`}),` từ gốc của phản hồi và hợp nhất chúng vào đối tượng dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình linh hoạt`}),` — hỗ trợ logic xử lý tùy chỉnh thông qua `,c.jsx(n.code,{children:`queryReturn`}),` và kiểm soát việc giải nén trường `,c.jsx(n.code,{children:`data`}),` bằng `,c.jsx(n.code,{children:`toData`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phản-hồi-không-thành-công`,children:`Phản hồi không thành công`}),`
`,c.jsxs(n.p,{children:[`Nếu giá trị gốc sau khi phân tích là `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),` hoặc `,c.jsx(n.code,{children:`""`}),`, phương thức `,c.jsx(n.code,{children:`get()`}),` trả về `,c.jsx(n.code,{children:`{ success: false }`}),`. Yêu cầu qua `,c.jsx(n.code,{children:`ApiInstance`}),` trả về cờ này cùng với siêu dữ liệu HTTP thông thường. `,c.jsx(n.code,{children:`isApiSuccess()`}),` trả về `,c.jsx(n.code,{children:`false`}),` ngay cả khi mã trạng thái HTTP là 200.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async init(): Promise<this>`}),` — Khởi tạo lớp bằng cách đọc và phân tích dữ liệu từ đối tượng phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ApiData<T>`}),` — Trả về dữ liệu đã được xử lý và định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAndStatus(status: ApiStatus): ApiData<T>`}),` — Trả về dữ liệu đã xử lý được chèn thêm `,c.jsx(n.code,{children:`statusObject`}),` từ đối tượng status được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getData(): ApiData<T> | undefined`}),` — Trả về dữ liệu thô, chưa định dạng như lúc ban đầu được đọc từ phản hồi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`logic-nội-bộ-protected`,children:`Logic nội bộ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readData(): Promise<ApiData<T>>`}),` — Phương thức cấp thấp đọc thân phản hồi và phân tích nó dưới dạng JSON hoặc văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initData(): ApiData<T>`}),` — Định dạng dữ liệu thô theo cấu hình, xử lý việc giải nén các thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initItem(data: Record<string, unknown>): ApiData<T>`}),` — Hợp nhất các trường metadata từ gốc phản hồi vào đối tượng dữ liệu chính.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};