import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useApiManagementAsyncRef - Khởi tạo quản lý API bất đồng bộ`}),`
`,c.jsx(t.h1,{id:`useapimanagementasyncref`,children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementAsyncRef`}),` là một wrapper bất đồng bộ cho `,c.jsx(t.a,{href:`./useApiManagementRef.vi.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`, thực hiện khởi tạo yêu cầu ngay lập tức.`]}),`
`,c.jsxs(t.p,{children:[`Khác với `,c.jsx(t.code,{children:`useApiManagementRef`}),` tiêu chuẩn, vốn khởi tạo "lười" (khi truy cập danh sách hoặc dữ liệu lần đầu), phương thức này gọi `,c.jsx(t.code,{children:`initSsr()`}),` ngay lập tức khi được tạo. Điều này làm cho nó trở thành lựa chọn lý tưởng để sử dụng trong môi trường SSR.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo ngay lập tức`}),` — bắt đầu quá trình khởi tạo GET request ngay khi hook được gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ SSR`}),` — đảm bảo dữ liệu được tải trên máy chủ trước khi trang được gửi đến máy khách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầy đủ chức năng quản lý`}),` — giữ lại tất cả các tính năng của `,c.jsx(t.code,{children:`useApiManagementRef`}),`, bao gồm formatter, tìm kiếm và mutation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(t.p,{children:[`Các tham số giống hệt với `,c.jsx(t.a,{href:`./useApiManagementRef.vi.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — cài đặt GET request chính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formattersOptions?: FormattersOptions`}),` — quy tắc định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — cài đặt tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`postRequest / putRequest / deleteRequest`}),` — cài đặt mutation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: () => Promise<void> | void`}),` — Callback chung sau khi nhận bất kỳ phản hồi mutation nào, bất kể thành công hay lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Callback chung sau khi nhận phản hồi mutation thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: () => Promise<void> | void`}),` — Callback chung sau khi nhận phản hồi mutation lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — instance của API.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Cấu hình riêng `,c.jsx(t.code,{children:`action`}),`, `,c.jsx(t.code,{children:`actionSuccess`}),` và `,c.jsx(t.code,{children:`actionError`}),` trong `,c.jsx(t.code,{children:`postRequest`}),`, `,c.jsx(t.code,{children:`putRequest`}),` và `,c.jsx(t.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Các phương thức `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),` và `,c.jsx(t.code,{children:`sendDelete`}),` chờ `,c.jsx(t.code,{children:`action`}),` riêng của mutation, rồi chờ `,c.jsx(t.code,{children:`action`}),` chung. Trạng thái loading của mutation vẫn bật trong khi các callback chạy. Sau callback chung, phản hồi thành công sẽ bắt đầu làm mới GET ở chế độ nền; các phương thức `,c.jsx(t.code,{children:`send`}),` không chờ GET này hoàn tất. Nếu callback chung ném lỗi hoặc trả về Promise bị từ chối, `,c.jsx(t.code,{children:`send`}),` trả về `,c.jsx(t.code,{children:`undefined`}),` và kết thúc lời gọi đó. Loading vẫn bật khi còn các lời gọi song song khác đang thực thi.`]}),`
`,c.jsx(t.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(t.p,{children:[`Trả về một đối tượng quản lý API. Cấu trúc đối tượng trả về giống hệt với `,c.jsx(t.a,{href:`./useApiManagementRef.vi.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu dữ liệu khớp với kiểm tra `,c.jsx(t.code,{children:`typeData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu dữ liệu phản hồi khớp với hợp đồng đã xác định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — kết quả chi tiết của việc xác thực hợp đồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef`}),` — mảng dữ liệu đã qua xử lý với sự hỗ trợ của Skeleton, formatter và tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — dữ liệu reactive thô từ `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — độ dài hiện tại của `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting / loading / reading`}),` — các cờ trạng thái yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingSearch / loadingPost / loadingPut / loadingDelete`}),` — trạng thái loading cho tìm kiếm và mutation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch / search`}),` — trạng thái tìm kiếm và chuỗi tìm kiếm reactive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendPost / sendPut / sendDelete`}),` — các phương thức để thực thi mutation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset / abort`}),` — các phương thức điều khiển.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiManagementAsyncRef } from '@dxtmisha/functional'

// Khởi tạo (và chuẩn bị dữ liệu SSR) bắt đầu ngay lập tức
const { list, loading } = useApiManagementAsyncRef(
  { 
    path: 'api/products',
    skeleton: () => Array(3).fill({ id: 0, title: 'Đang tải...' })
  }
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};