import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiErrorStorage - Quản lý lỗi`}),`
`,c.jsx(t.h1,{id:`lớp-apierrorstorage`,children:`Lớp ApiErrorStorage`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ApiErrorStorage`}),` là một `,c.jsx(t.strong,{children:`Trình quản lý xử lý và nhận dạng các trạng thái lỗi API`}),`. Nó cung cấp một kho lưu trữ tập trung cho các tiêu chí lỗi API, cho phép hệ thống xác định các lỗi cụ thể bằng cách khớp mã trạng thái phản hồi, mã lỗi từ thân JSON, phương thức yêu cầu và URL.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ tập trung`}),` — tập hợp tất cả các mẫu lỗi API đã biết vào một nơi để xử lý nhất quán.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khớp mẫu`}),` — xác định lỗi bằng trạng thái HTTP, mã lỗi tùy chỉnh, phương thức yêu cầu hoặc mẫu URL (bao gồm cả RegExp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi cấu trúc`}),` — chuyển đổi các lỗi mạng thô thành các mục lỗi cấp ứng dụng có cấu trúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực tùy chỉnh`}),` — hỗ trợ các hàm xác thực tùy chỉnh cho các kịch bản nhận dạng lỗi phức tạp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this`}),` — Thêm một hoặc nhiều mục lỗi hoặc danh sách lỗi vào bộ lưu trữ nội bộ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`nhận-dạng`,children:`Nhận dạng`}),`
`,c.jsx(t.h4,{id:`find`,children:c.jsx(t.code,{children:`find`})}),`
`,c.jsx(t.p,{children:`Tìm một mục lỗi khớp trong bộ lưu trữ bằng cách phân tích phản hồi. Nó tự động cố gắng trích xuất mã lỗi và thông báo từ thân phản hồi.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — Phương thức HTTP được sử dụng cho yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: Response`}),` — Đối tượng phản hồi Fetch API.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<ApiErrorStorageItem>`}),` — Mục lỗi khớp hoặc một mục lỗi được tạo nếu không tìm thấy kết quả khớp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const errorItem = await errorStorage.find(ApiMethodItem.get, response);

if (errorItem.code === 'USER_NOT_FOUND') {
  // Xử lý lỗi cụ thể
}
`})}),`
`,c.jsx(t.h2,{id:`các-loại-dữ-liệu-types`,children:`Các loại dữ liệu (Types)`}),`
`,c.jsx(t.h3,{id:`apierrorstorageitem`,children:`ApiErrorStorageItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string | RegExp`}),` — Chuỗi URL hoặc biểu thức chính quy để khớp với URL yêu cầu. Với cờ `,c.jsx(t.code,{children:`g`}),` hoặc `,c.jsx(t.code,{children:`y`}),`, mỗi lần kiểm tra bắt đầu ở vị trí `,c.jsx(t.code,{children:`0`}),` và giữ nguyên `,c.jsx(t.code,{children:`lastIndex`}),` của biểu thức gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — Phương thức HTTP bắt buộc để khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string | number`}),` — Mã lỗi tùy chọn để khớp với thân JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — Mã trạng thái HTTP tùy chọn để khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation?: (response: Response) => boolean`}),` — Hàm xác thực tùy chỉnh tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string | ((response?: Response) => string)`}),` — Thông báo lỗi tùy chọn hoặc hàm tạo thông báo.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};