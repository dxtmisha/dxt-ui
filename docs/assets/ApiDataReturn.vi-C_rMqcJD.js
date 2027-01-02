import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiDataReturn - Xử lý dữ liệu phản hồi API`}),`
`,c.jsx(t.h1,{id:`lớp-apidatareturn`,children:`Lớp ApiDataReturn`}),`
`,c.jsx(t.p,{children:`Lớp dùng để xử lý và chuẩn bị dữ liệu nhận được từ yêu cầu API. Nó chuyển đổi dữ liệu phản hồi thô thành định dạng có cấu trúc, trích xuất metadata và ánh xạ nội dung theo cấu hình đã yêu cầu.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiDataReturn`}),` là một `,c.jsx(t.strong,{children:`lớp phụ trợ`}),`, được thiết kế để xử lý và định dạng dữ liệu phản hồi API. Trong hầu hết các trường hợp, khuyến khích tương tác với kết quả thông qua phản hồi được trả về bởi các phương thức của `,c.jsx(t.code,{children:`ApiInstance`}),` hoặc đối tượng `,c.jsx(t.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích tự động`}),` — phân tích `,c.jsx(t.code,{children:`application/json`}),` và các kiểu nội dung có hậu tố `,c.jsx(t.code,{children:`+json`}),` dưới dạng JSON, bao gồm `,c.jsx(t.code,{children:`application/vnd.api+json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa dữ liệu`}),` — đảm bảo rằng đối tượng trả về tuân theo một cấu trúc nhất quán, ngay cả khi phản hồi của máy chủ thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất Metadata`}),` — tự động trích xuất các trường chung như `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`code`}),` và `,c.jsx(t.code,{children:`message`}),` từ gốc của phản hồi và hợp nhất chúng vào đối tượng dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình linh hoạt`}),` — hỗ trợ logic xử lý tùy chỉnh thông qua `,c.jsx(t.code,{children:`queryReturn`}),` và kiểm soát việc giải nén trường `,c.jsx(t.code,{children:`data`}),` bằng `,c.jsx(t.code,{children:`toData`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phản-hồi-không-thành-công`,children:`Phản hồi không thành công`}),`
`,c.jsxs(t.p,{children:[`Nếu giá trị gốc sau khi phân tích là `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),` hoặc `,c.jsx(t.code,{children:`""`}),`, phương thức `,c.jsx(t.code,{children:`get()`}),` trả về `,c.jsx(t.code,{children:`{ success: false }`}),`. Yêu cầu qua `,c.jsx(t.code,{children:`ApiInstance`}),` trả về cờ này cùng với siêu dữ liệu HTTP thông thường. `,c.jsx(t.code,{children:`isApiSuccess()`}),` trả về `,c.jsx(t.code,{children:`false`}),` ngay cả khi mã trạng thái HTTP là 200.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async init(): Promise<this>`}),` — Khởi tạo lớp bằng cách đọc và phân tích dữ liệu từ đối tượng phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ApiData<T>`}),` — Trả về dữ liệu đã được xử lý và định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAndStatus(status: ApiStatus): ApiData<T>`}),` — Trả về dữ liệu đã xử lý được chèn thêm `,c.jsx(t.code,{children:`statusObject`}),` từ đối tượng status được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getData(): ApiData<T> | undefined`}),` — Trả về dữ liệu thô, chưa định dạng như lúc ban đầu được đọc từ phản hồi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`logic-nội-bộ-protected`,children:`Logic nội bộ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readData(): Promise<ApiData<T>>`}),` — Phương thức cấp thấp đọc thân phản hồi và phân tích nó dưới dạng JSON hoặc văn bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initData(): ApiData<T>`}),` — Định dạng dữ liệu thô theo cấu hình, xử lý việc giải nén các thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initItem(data: Record<string, unknown>): ApiData<T>`}),` — Hợp nhất các trường metadata từ gốc phản hồi vào đối tượng dữ liệu chính.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};