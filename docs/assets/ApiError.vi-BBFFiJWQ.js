import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiError - Tiện ích lỗi (Tĩnh)`}),`
`,c.jsx(t.h1,{id:`lớp-apierror`,children:`Lớp ApiError`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ApiError`}),` là một `,c.jsx(t.strong,{children:`Tiện ích chính (Tĩnh)`}),` để quản lý bộ lưu trữ lỗi API và xác định các thất bại. Nó cung cấp một giao diện singleton tập trung để đăng ký các mẫu lỗi và chuyển đổi các phản hồi mạng thô thành các đối tượng `,c.jsx(t.code,{children:`ApiErrorItem`}),` có cấu trúc.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh`}),` — quản lý tiêu chí lỗi và phân tích phản hồi mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Singleton an toàn cho SSR`}),` — sử dụng `,c.jsx(t.code,{children:`ServerStorage`}),` để duy trì bộ lưu trữ lỗi riêng biệt giữa các yêu cầu khác nhau trong quá trình render phía máy chủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký quy tắc`}),` — thêm từng quy tắc hoặc danh sách quy tắc vào kho lỗi hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`quản-lý-bộ-lưu-trữ`,children:`Quản lý bộ lưu trữ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStorage(): ApiErrorStorage`}),` — Trả về kho lỗi của yêu cầu hiện tại khi có ngữ cảnh SSR, hoặc kho lỗi dùng chung của trang trong trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void`}),` — Thêm một hoặc nhiều quy tắc vào kho lỗi hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phân-tích`,children:`Phân tích`}),`
`,c.jsx(t.h4,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsxs(t.p,{children:[`Phân tích một phản hồi Fetch thô và tạo một instance `,c.jsx(t.code,{children:`ApiErrorItem`}),` có cấu trúc. Đây là phương thức chính để xử lý các thất bại API.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — Phương thức HTTP của yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: Response`}),` — Đối tượng phản hồi Fetch thô.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<ApiErrorItem>`}),` — Một đối tượng lỗi có cấu trúc chứa các chi tiết đã được phân tích.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`try {
  const response = await fetch('/api/user');
  if (!response.ok) {
    const errorItem = await ApiError.getItem(ApiMethodItem.get, response);
    console.error(errorItem.getMessage());
  }
} catch (e) {
  // Xử lý lỗi mạng
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};