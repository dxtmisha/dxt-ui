import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiErrorStorage - Quản lý lỗi`}),`
`,c.jsx(n.h1,{id:`lớp-apierrorstorage`,children:`Lớp ApiErrorStorage`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ApiErrorStorage`}),` là một `,c.jsx(n.strong,{children:`Trình quản lý xử lý và nhận dạng các trạng thái lỗi API`}),`. Nó cung cấp một kho lưu trữ tập trung cho các tiêu chí lỗi API, cho phép hệ thống xác định các lỗi cụ thể bằng cách khớp mã trạng thái phản hồi, mã lỗi từ thân JSON, phương thức yêu cầu và URL.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ tập trung`}),` — tập hợp tất cả các mẫu lỗi API đã biết vào một nơi để xử lý nhất quán.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khớp mẫu`}),` — xác định lỗi bằng trạng thái HTTP, mã lỗi tùy chỉnh, phương thức yêu cầu hoặc mẫu URL (bao gồm cả RegExp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi cấu trúc`}),` — chuyển đổi các lỗi mạng thô thành các mục lỗi cấp ứng dụng có cấu trúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực tùy chỉnh`}),` — hỗ trợ các hàm xác thực tùy chỉnh cho các kịch bản nhận dạng lỗi phức tạp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this`}),` — Thêm một hoặc nhiều mục lỗi hoặc danh sách lỗi vào bộ lưu trữ nội bộ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`nhận-dạng`,children:`Nhận dạng`}),`
`,c.jsx(n.h4,{id:`find`,children:c.jsx(n.code,{children:`find`})}),`
`,c.jsx(n.p,{children:`Tìm một mục lỗi khớp trong bộ lưu trữ bằng cách phân tích phản hồi. Nó tự động cố gắng trích xuất mã lỗi và thông báo từ thân phản hồi.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — Phương thức HTTP được sử dụng cho yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: Response`}),` — Đối tượng phản hồi Fetch API.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<ApiErrorStorageItem>`}),` — Mục lỗi khớp hoặc một mục lỗi được tạo nếu không tìm thấy kết quả khớp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const errorItem = await errorStorage.find(ApiMethodItem.get, response);

if (errorItem.code === 'USER_NOT_FOUND') {
  // Xử lý lỗi cụ thể
}
`})}),`
`,c.jsx(n.h2,{id:`các-loại-dữ-liệu-types`,children:`Các loại dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`apierrorstorageitem`,children:`ApiErrorStorageItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string | RegExp`}),` — Chuỗi URL hoặc biểu thức chính quy để khớp với URL yêu cầu. Với cờ `,c.jsx(n.code,{children:`g`}),` hoặc `,c.jsx(n.code,{children:`y`}),`, mỗi lần kiểm tra bắt đầu ở vị trí `,c.jsx(n.code,{children:`0`}),` và giữ nguyên `,c.jsx(n.code,{children:`lastIndex`}),` của biểu thức gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — Phương thức HTTP bắt buộc để khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string | number`}),` — Mã lỗi tùy chọn để khớp với thân JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — Mã trạng thái HTTP tùy chọn để khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation?: (response: Response) => boolean`}),` — Hàm xác thực tùy chỉnh tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string | ((response?: Response) => string)`}),` — Thông báo lỗi tùy chọn hoặc hàm tạo thông báo.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};