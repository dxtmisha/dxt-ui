import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useApiRequest - Thực hiện các yêu cầu`}),`
`,c.jsx(n.h1,{id:`useapirequest`,children:c.jsx(n.code,{children:`useApiRequest`})}),`
`,c.jsxs(n.p,{children:[`Trả về một đối tượng với trạng thái tải và phương thức `,c.jsx(n.code,{children:`send`}),` để thực hiện các yêu cầu API. Nhận các thiết lập dưới dạng một đối tượng `,c.jsx(n.code,{children:`UseApiRequestSetup`}),` duy nhất.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setup: UseApiRequestSetup`}),` — Đối tượng thiết lập cấu hình:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Đường dẫn đến endpoint API (có thể phản ứng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethodItem`}),` — Phương thức HTTP cho yêu cầu. Mặc định là `,c.jsx(n.code,{children:`ApiMethodItem.post`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback sau khi nhận và xử lý dữ liệu phản hồi, bất kể thành công hay lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback cho phản hồi thành công theo kiểm tra `,c.jsx(n.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback cho phản hồi lỗi hoặc kết quả xác thực không hợp lệ. Lỗi mạng truyền `,c.jsx(n.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T) => Return`}),` — Hàm chuyển đổi dữ liệu phản hồi từ máy chủ trước khi trả về hoặc truyền vào `,c.jsx(n.code,{children:`action`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — Hàm xác thực hợp đồng yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — Hàm xác thực hợp đồng phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Việc trích xuất trường `,c.jsx(n.code,{children:`data`}),` từ phản hồi hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — Các tùy chọn bổ sung cho yêu cầu (đối tượng tham số `,c.jsx(n.code,{children:`ApiFetch`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — Phiên bản API sử dụng cho yêu cầu. Mặc định là `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
Một đối tượng với các thuộc tính sau:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` khi còn ít nhất một lời gọi `,c.jsx(n.code,{children:`send`}),` đang thực thi, bao gồm xác thực và các callback được chờ. Cho phép gọi song song; giá trị trở thành `,c.jsx(n.code,{children:`false`}),` sau khi tất cả lời gọi hoàn tất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(request?: Request): Promise<Return | undefined>`}),` — Xác thực yêu cầu và phản hồi, áp dụng phép biến đổi và khi nhận dữ liệu phản hồi sẽ chờ `,c.jsx(n.code,{children:`action`}),`, sau đó chờ callback kết quả tương ứng. Khi xác thực yêu cầu thất bại, chỉ gọi `,c.jsx(n.code,{children:`actionError`}),`; lỗi mạng gọi `,c.jsx(n.code,{children:`actionError(undefined, error)`}),` và trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`đối-tượng-apioptions`,children:`Đối tượng ApiOptions`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiOptions`}),` — có thể nhận một chuỗi tên `,c.jsx(n.code,{children:`method`}),` (ví dụ: `,c.jsx(n.code,{children:`'GET'`}),`) hoặc một đối tượng kiểu `,c.jsx(n.code,{children:`ApiFetch`}),`. Các trường của đối tượng `,c.jsx(n.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — đường dẫn đến endpoint script tương đối so với URL cơ bản (ví dụ: `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — URL đầy đủ của yêu cầu. Nếu được chỉ định, sẽ bỏ qua `,c.jsx(n.code,{children:`api`}),` and `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — có thêm URL cơ bản trước `,c.jsx(n.code,{children:`path`}),` hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — phương thức HTTP (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). Mặc định: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — thân yêu cầu (cho POST/PUT) hoặc các tham số truy vấn (cho GET). Được truyền dưới dạng JSON hoặc `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — các tiêu đề yêu cầu bổ sung. `,c.jsx(n.code,{children:`null`}),` — vô hiệu hóa tất cả các tiêu đề.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — giá trị `,c.jsx(n.code,{children:`Content-Type`}),`. Mặc định: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — có thêm các tiêu đề xác thực hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — nếu `,c.jsx(n.code,{children:`true`}),`, tự động giải nén `,c.jsx(n.code,{children:`data`}),` từ vỏ bọc `,c.jsx(n.code,{children:`{ data: ... }`}),`. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — ngăn chặn việc xuất lỗi ra `,c.jsx(n.code,{children:`console.error`}),` khi thất bại. Mặc định: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — có chạy hook toàn cục `,c.jsx(n.code,{children:`setPreparation`}),` trước yêu cầu này hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — có chạy hook toàn cục `,c.jsx(n.code,{children:`setEnd`}),` sau phản hồi hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — trình xử lý phản hồi thay vì đọc JSON tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — các tùy chọn bổ sung cho `,c.jsx(n.code,{children:`fetch()`}),` gốc (CORS, chế độ cache, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — bộ điều khiển để hủy yêu cầu.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiRequest } from '@dxtmisha/functional'
import { ApiMethodItem } from '@dxtmisha/functional-basic'

const { loading, send } = useApiRequest({
  path: '/api/submit',
  method: ApiMethodItem.post,
  action: (data) => console.log('Hành động hoàn tất:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true,
  options: { cache: false }
})

const handleSubmit = async () => {
  const result = await send({ name: 'User' })
  console.log('Kết quả cuối cùng:', result)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};