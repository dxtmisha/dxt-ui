import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useApiManagementAsyncRef - Khởi tạo quản lý API bất đồng bộ`}),`
`,c.jsx(n.h1,{id:`useapimanagementasyncref`,children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementAsyncRef`}),` là một wrapper bất đồng bộ cho `,c.jsx(n.a,{href:`./useApiManagementRef.vi.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`, thực hiện khởi tạo yêu cầu ngay lập tức.`]}),`
`,c.jsxs(n.p,{children:[`Khác với `,c.jsx(n.code,{children:`useApiManagementRef`}),` tiêu chuẩn, vốn khởi tạo "lười" (khi truy cập danh sách hoặc dữ liệu lần đầu), phương thức này gọi `,c.jsx(n.code,{children:`initSsr()`}),` ngay lập tức khi được tạo. Điều này làm cho nó trở thành lựa chọn lý tưởng để sử dụng trong môi trường SSR.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo ngay lập tức`}),` — bắt đầu quá trình khởi tạo GET request ngay khi hook được gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ SSR`}),` — đảm bảo dữ liệu được tải trên máy chủ trước khi trang được gửi đến máy khách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầy đủ chức năng quản lý`}),` — giữ lại tất cả các tính năng của `,c.jsx(n.code,{children:`useApiManagementRef`}),`, bao gồm formatter, tìm kiếm và mutation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.p,{children:[`Các tham số giống hệt với `,c.jsx(n.a,{href:`./useApiManagementRef.vi.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — cài đặt GET request chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formattersOptions?: FormattersOptions`}),` — quy tắc định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — cài đặt tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`postRequest / putRequest / deleteRequest`}),` — cài đặt mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: () => Promise<void> | void`}),` — Callback chung sau khi nhận bất kỳ phản hồi mutation nào, bất kể thành công hay lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Callback chung sau khi nhận phản hồi mutation thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: () => Promise<void> | void`}),` — Callback chung sau khi nhận phản hồi mutation lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — instance của API.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Cấu hình riêng `,c.jsx(n.code,{children:`action`}),`, `,c.jsx(n.code,{children:`actionSuccess`}),` và `,c.jsx(n.code,{children:`actionError`}),` trong `,c.jsx(n.code,{children:`postRequest`}),`, `,c.jsx(n.code,{children:`putRequest`}),` và `,c.jsx(n.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Các phương thức `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),` và `,c.jsx(n.code,{children:`sendDelete`}),` chờ `,c.jsx(n.code,{children:`action`}),` riêng của mutation, rồi chờ `,c.jsx(n.code,{children:`action`}),` chung. Trạng thái loading của mutation vẫn bật trong khi các callback chạy. Sau callback chung, phản hồi thành công sẽ bắt đầu làm mới GET ở chế độ nền; các phương thức `,c.jsx(n.code,{children:`send`}),` không chờ GET này hoàn tất. Nếu callback chung ném lỗi hoặc trả về Promise bị từ chối, `,c.jsx(n.code,{children:`send`}),` trả về `,c.jsx(n.code,{children:`undefined`}),` và kết thúc lời gọi đó. Loading vẫn bật khi còn các lời gọi song song khác đang thực thi.`]}),`
`,c.jsx(n.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(n.p,{children:[`Trả về một đối tượng quản lý API. Cấu trúc đối tượng trả về giống hệt với `,c.jsx(n.a,{href:`./useApiManagementRef.vi.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu dữ liệu khớp với kiểm tra `,c.jsx(n.code,{children:`typeData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu dữ liệu phản hồi khớp với hợp đồng đã xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — kết quả chi tiết của việc xác thực hợp đồng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef`}),` — mảng dữ liệu đã qua xử lý với sự hỗ trợ của Skeleton, formatter và tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — dữ liệu reactive thô từ `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — độ dài hiện tại của `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting / loading / reading`}),` — các cờ trạng thái yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingSearch / loadingPost / loadingPut / loadingDelete`}),` — trạng thái loading cho tìm kiếm và mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch / search`}),` — trạng thái tìm kiếm và chuỗi tìm kiếm reactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendPost / sendPut / sendDelete`}),` — các phương thức để thực thi mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset / abort`}),` — các phương thức điều khiển.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiManagementAsyncRef } from '@dxtmisha/functional'

// Khởi tạo (và chuẩn bị dữ liệu SSR) bắt đầu ngay lập tức
const { list, loading } = useApiManagementAsyncRef(
  { 
    path: 'api/products',
    skeleton: () => Array(3).fill({ id: 0, title: 'Đang tải...' })
  }
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};