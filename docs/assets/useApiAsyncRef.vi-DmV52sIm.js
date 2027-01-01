import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useApiAsyncRef - Khởi tạo bất đồng bộ`}),`
`,c.jsx(t.h1,{id:`useapiasyncref`,children:c.jsx(t.code,{children:`useApiAsyncRef`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiAsyncRef`}),` là một wrapper bất đồng bộ phía trên `,c.jsx(t.a,{href:`./useApiRef.vi.mdx`,children:c.jsx(t.code,{children:`useApiRef`})}),`, thực hiện việc khởi tạo yêu cầu ngay lập tức.`]}),`
`,c.jsxs(t.p,{children:[`Khác với `,c.jsx(t.code,{children:`useApiRef`}),` tiêu chuẩn, vốn được khởi tạo "lười" (chỉ khi truy cập dữ liệu lần đầu), phương thức này gọi `,c.jsx(t.code,{children:`initSsr()`}),` ngay lập tức.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo ngay lập tức`}),` — kích hoạt yêu cầu ngay khi composable được gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ SSR`}),` — đảm bảo có dữ liệu trước khi render trang trên máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(t.p,{children:[`Các tham số hoàn toàn giống với `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — đường dẫn endpoint.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — tùy chọn yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — có bật tính phản ứng hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: RefType<boolean>`}),` — điều kiện thực thi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — chuyển đổi dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — xác thực hợp đồng dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — có xóa khỏi cache khi unmount hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — instance của API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(t.p,{children:[`Trả về đối tượng `,c.jsx(t.code,{children:`UseApiRef<R>`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trạng thái phản ứng:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — dữ liệu reactive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — phần tử reactive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu hợp đồng phản hồi hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — kết quả chi tiết xác thực hợp đồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — số lượng phần tử trong danh sách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — cờ cho giai đoạn tải ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — trạng thái tải hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — cờ xử lý dữ liệu đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Phương thức:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStarting(): boolean`}),`, `,c.jsx(t.code,{children:`isLoading(): boolean`}),`, `,c.jsx(t.code,{children:`isReading(): boolean`}),` — các phương thức kiểm tra trạng thái.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiData<R> | undefined`}),` — lấy giá trị dữ liệu hiện tại không cần phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — khởi tạo thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr(): void`}),` — khởi tạo cho SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<void>`}),` — buộc chạy lại yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): void`}),` — dừng theo dõi và xóa dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(): void`}),` — hủy yêu cầu HTTP hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiAsyncRef } from '@dxtmisha/functional'

// khởi tạo kích hoạt ngay lập tức
const { data, loading } = useApiAsyncRef(
  'users/list',
  { method: 'GET' }
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};