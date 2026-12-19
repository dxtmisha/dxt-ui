import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useApiAsyncRef - Khởi tạo bất đồng bộ`}),`
`,c.jsx(n.h1,{id:`useapiasyncref`,children:c.jsx(n.code,{children:`useApiAsyncRef`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiAsyncRef`}),` là một wrapper bất đồng bộ phía trên `,c.jsx(n.a,{href:`./useApiRef.vi.mdx`,children:c.jsx(n.code,{children:`useApiRef`})}),`, thực hiện việc khởi tạo yêu cầu ngay lập tức.`]}),`
`,c.jsxs(n.p,{children:[`Khác với `,c.jsx(n.code,{children:`useApiRef`}),` tiêu chuẩn, vốn được khởi tạo "lười" (chỉ khi truy cập dữ liệu lần đầu), phương thức này gọi `,c.jsx(n.code,{children:`initSsr()`}),` ngay lập tức.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo ngay lập tức`}),` — kích hoạt yêu cầu ngay khi composable được gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ SSR`}),` — đảm bảo có dữ liệu trước khi render trang trên máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.p,{children:[`Các tham số hoàn toàn giống với `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — đường dẫn endpoint.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — tùy chọn yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — có bật tính phản ứng hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: RefType<boolean>`}),` — điều kiện thực thi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — chuyển đổi dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — xác thực hợp đồng dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — có xóa khỏi cache khi unmount hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — instance của API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(n.p,{children:[`Trả về đối tượng `,c.jsx(n.code,{children:`UseApiRef<R>`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trạng thái phản ứng:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — dữ liệu reactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — phần tử reactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu hợp đồng phản hồi hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — kết quả chi tiết xác thực hợp đồng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — số lượng phần tử trong danh sách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — cờ cho giai đoạn tải ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — trạng thái tải hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — cờ xử lý dữ liệu đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Phương thức:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStarting(): boolean`}),`, `,c.jsx(n.code,{children:`isLoading(): boolean`}),`, `,c.jsx(n.code,{children:`isReading(): boolean`}),` — các phương thức kiểm tra trạng thái.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiData<R> | undefined`}),` — lấy giá trị dữ liệu hiện tại không cần phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — khởi tạo thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr(): void`}),` — khởi tạo cho SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<void>`}),` — buộc chạy lại yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): void`}),` — dừng theo dõi và xóa dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(): void`}),` — hủy yêu cầu HTTP hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiAsyncRef } from '@dxtmisha/functional'

// khởi tạo kích hoạt ngay lập tức
const { data, loading } = useApiAsyncRef(
  'users/list',
  { method: 'GET' }
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};