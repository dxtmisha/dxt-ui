import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useApiGet - GET Request Execution`}),`
`,c.jsx(t.h1,{id:`useapiget`,children:c.jsx(t.code,{children:`useApiGet`})}),`
`,c.jsxs(t.p,{children:[`Trả về một đối tượng với trạng thái tải và phương thức `,c.jsx(t.code,{children:`send`}),` để thực hiện các yêu cầu API `,c.jsx(t.code,{children:`GET`}),`. Đây là một trình bao bọc tiện lợi trên `,c.jsx(t.code,{children:`useApiRequest`}),` được điền sẵn phương thức `,c.jsx(t.code,{children:`GET`}),`. Nhận các thiết lập dưới dạng một đối tượng `,c.jsx(t.code,{children:`UseApiGetSetup`}),` duy nhất.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setup: UseApiGetSetup`}),` — Đối tượng thiết lập cấu hình:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — Đường dẫn đến endpoint API (có thể phản ứng).`]}),`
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
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiGet } from '@dxtmisha/functional'

const { loading, send } = useApiGet({
  path: '/api/data',
  action: (data) => console.log('Hành động hoàn tất:', data),
  transformation: (raw) => ({ ...raw, processed: true }),
  validateResponseContract: (res) => ({ success: true, ...res }),
  toData: true,
  options: { cache: 60 } // seconds
})

const fetchData = async () => {
  const result = await send({ id: 1 })
  console.log('Kết quả cuối cùng:', result)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};