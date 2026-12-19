import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiError - Tiện ích lỗi (Tĩnh)`}),`
`,c.jsx(n.h1,{id:`lớp-apierror`,children:`Lớp ApiError`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ApiError`}),` là một `,c.jsx(n.strong,{children:`Tiện ích chính (Tĩnh)`}),` để quản lý bộ lưu trữ lỗi API và xác định các thất bại. Nó cung cấp một giao diện singleton tập trung để đăng ký các mẫu lỗi và chuyển đổi các phản hồi mạng thô thành các đối tượng `,c.jsx(n.code,{children:`ApiErrorItem`}),` có cấu trúc.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện tĩnh`}),` — quản lý tiêu chí lỗi và phân tích phản hồi mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Singleton an toàn cho SSR`}),` — sử dụng `,c.jsx(n.code,{children:`ServerStorage`}),` để duy trì bộ lưu trữ lỗi riêng biệt giữa các yêu cầu khác nhau trong quá trình render phía máy chủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký quy tắc`}),` — thêm từng quy tắc hoặc danh sách quy tắc vào kho lỗi hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý-bộ-lưu-trữ`,children:`Quản lý bộ lưu trữ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStorage(): ApiErrorStorage`}),` — Trả về kho lỗi của yêu cầu hiện tại khi có ngữ cảnh SSR, hoặc kho lỗi dùng chung của trang trong trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void`}),` — Thêm một hoặc nhiều quy tắc vào kho lỗi hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phân-tích`,children:`Phân tích`}),`
`,c.jsx(n.h4,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsxs(n.p,{children:[`Phân tích một phản hồi Fetch thô và tạo một instance `,c.jsx(n.code,{children:`ApiErrorItem`}),` có cấu trúc. Đây là phương thức chính để xử lý các thất bại API.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — Phương thức HTTP của yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: Response`}),` — Đối tượng phản hồi Fetch thô.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<ApiErrorItem>`}),` — Một đối tượng lỗi có cấu trúc chứa các chi tiết đã được phân tích.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`try {
  const response = await fetch('/api/user');
  if (!response.ok) {
    const errorItem = await ApiError.getItem(ApiMethodItem.get, response);
    console.error(errorItem.getMessage());
  }
} catch (e) {
  // Xử lý lỗi mạng
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};