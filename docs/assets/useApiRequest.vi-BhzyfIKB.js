import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useApiRequest - Thực hiện các yêu cầu`}),`
`,c.jsx(t.h1,{id:`useapirequest`,children:c.jsx(t.code,{children:`useApiRequest`})}),`
`,c.jsxs(t.p,{children:[`Trả về một đối tượng với trạng thái tải và phương thức `,c.jsx(t.code,{children:`send`}),` để thực hiện các yêu cầu API. Nhận các thiết lập dưới dạng một đối tượng `,c.jsx(t.code,{children:`UseApiRequestSetup`}),` duy nhất.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setup: UseApiRequestSetup`}),` — Đối tượng thiết lập cấu hình:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Đường dẫn đến endpoint API (có thể phản ứng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethodItem`}),` — Phương thức HTTP cho yêu cầu. Mặc định là `,c.jsx(t.code,{children:`ApiMethodItem.post`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback sau khi nhận và xử lý dữ liệu phản hồi, bất kể thành công hay lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback cho phản hồi thành công theo kiểm tra `,c.jsx(t.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback cho phản hồi lỗi hoặc kết quả xác thực không hợp lệ. Lỗi mạng truyền `,c.jsx(t.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T) => Return`}),` — Hàm chuyển đổi dữ liệu phản hồi từ máy chủ trước khi trả về hoặc truyền vào `,c.jsx(t.code,{children:`action`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — Hàm xác thực hợp đồng yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — Hàm xác thực hợp đồng phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — Việc trích xuất trường `,c.jsx(t.code,{children:`data`}),` từ phản hồi hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — Các tùy chọn bổ sung cho yêu cầu (đối tượng tham số `,c.jsx(t.code,{children:`ApiFetch`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — Phiên bản API sử dụng cho yêu cầu. Mặc định là `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
Một đối tượng với các thuộc tính sau:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` khi còn ít nhất một lời gọi `,c.jsx(t.code,{children:`send`}),` đang thực thi, bao gồm xác thực và các callback được chờ. Cho phép gọi song song; giá trị trở thành `,c.jsx(t.code,{children:`false`}),` sau khi tất cả lời gọi hoàn tất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(request?: Request): Promise<Return | undefined>`}),` — Xác thực yêu cầu và phản hồi, áp dụng phép biến đổi và khi nhận dữ liệu phản hồi sẽ chờ `,c.jsx(t.code,{children:`action`}),`, sau đó chờ callback kết quả tương ứng. Khi xác thực yêu cầu thất bại, chỉ gọi `,c.jsx(t.code,{children:`actionError`}),`; lỗi mạng gọi `,c.jsx(t.code,{children:`actionError(undefined, error)`}),` và trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`đối-tượng-apioptions`,children:`Đối tượng ApiOptions`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiOptions`}),` — có thể nhận một chuỗi tên `,c.jsx(t.code,{children:`method`}),` (ví dụ: `,c.jsx(t.code,{children:`'GET'`}),`) hoặc một đối tượng kiểu `,c.jsx(t.code,{children:`ApiFetch`}),`. Các trường của đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — đường dẫn đến endpoint script tương đối so với URL cơ bản (ví dụ: `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — URL đầy đủ của yêu cầu. Nếu được chỉ định, sẽ bỏ qua `,c.jsx(t.code,{children:`api`}),` and `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — có thêm URL cơ bản trước `,c.jsx(t.code,{children:`path`}),` hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — phương thức HTTP (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). Mặc định: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — thân yêu cầu (cho POST/PUT) hoặc các tham số truy vấn (cho GET). Được truyền dưới dạng JSON hoặc `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — các tiêu đề yêu cầu bổ sung. `,c.jsx(t.code,{children:`null`}),` — vô hiệu hóa tất cả các tiêu đề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — giá trị `,c.jsx(t.code,{children:`Content-Type`}),`. Mặc định: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — có thêm các tiêu đề xác thực hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — nếu `,c.jsx(t.code,{children:`true`}),`, tự động giải nén `,c.jsx(t.code,{children:`data`}),` từ vỏ bọc `,c.jsx(t.code,{children:`{ data: ... }`}),`. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — ngăn chặn việc xuất lỗi ra `,c.jsx(t.code,{children:`console.error`}),` khi thất bại. Mặc định: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — có chạy hook toàn cục `,c.jsx(t.code,{children:`setPreparation`}),` trước yêu cầu này hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — có chạy hook toàn cục `,c.jsx(t.code,{children:`setEnd`}),` sau phản hồi hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — trình xử lý phản hồi thay vì đọc JSON tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — các tùy chọn bổ sung cho `,c.jsx(t.code,{children:`fetch()`}),` gốc (CORS, chế độ cache, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — bộ điều khiển để hủy yêu cầu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiRequest } from '@dxtmisha/functional'
import { ApiMethodItem } from '@dxtmisha/functional-basic'

const { loading, send } = useApiRequest({
  path: '/api/submit',
  method: ApiMethodItem.post,
  action: (data) => console.log('Hành động hoàn tất:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true
})

const handleSubmit = async () => {
  const result = await send({ name: 'User' })
  console.log('Kết quả cuối cùng:', result)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};