import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useApiPut - PUT Request Execution`}),`
`,c.jsx(n.h1,{id:`useapiput`,children:c.jsx(n.code,{children:`useApiPut`})}),`
`,c.jsxs(n.p,{children:[`Trả về một đối tượng với trạng thái tải và phương thức `,c.jsx(n.code,{children:`send`}),` để thực hiện các yêu cầu API `,c.jsx(n.code,{children:`PUT`}),`. Đây là một trình bao bọc tiện lợi trên `,c.jsx(n.code,{children:`useApiRequest`}),` được điền sẵn phương thức `,c.jsx(n.code,{children:`PUT`}),`. Nhận các thiết lập dưới dạng một đối tượng `,c.jsx(n.code,{children:`UseApiPutSetup`}),` duy nhất.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setup: UseApiPutSetup`}),` — Đối tượng thiết lập cấu hình:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Đường dẫn đến endpoint API (có thể phản ứng).`]}),`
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
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiPut } from '@dxtmisha/functional'

const { loading, send } = useApiPut({
  path: '/api/update',
  action: (data) => console.log('Hành động hoàn tất:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateRequestContract: (req) => ({ success: true, ...req }),
  toData: true,
  options: { cache: false }
})

const handleSubmit = async () => {
  const result = await send({ id: 1, name: 'Updated User' })
  console.log('Kết quả cuối cùng:', result)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};