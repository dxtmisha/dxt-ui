import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenterThrow - Ghi nhận và ném lỗi`}),`
`,c.jsx(t.h1,{id:`lớp-errorcenterthrow`,children:`Lớp ErrorCenterThrow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterThrow`}),` là `,c.jsx(t.strong,{children:`lớp facade tĩnh`}),` bọc quanh `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),`, kết hợp việc ghi nhận lỗi tập trung và ném ngoại lệ trong một thao tác duy nhất. Khi gọi `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),`, lớp sẽ gửi lỗi qua `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` đang hoạt động (kích hoạt trình xử lý, callback toàn cục và xuất console), sau đó lập tức ném ra `,c.jsx(t.code,{children:`ErrorCenterError`}),` chứa siêu dữ liệu nguyên nhân đã được hợp nhất.`]}),`
`,c.jsxs(t.p,{children:[`Facade tĩnh sử dụng `,c.jsx(t.code,{children:`ServerStorage`}),` để tái sử dụng một `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` cho mỗi yêu cầu SSR. Trên trình duyệt và trong Node.js ngoài yêu cầu, lớp sử dụng bộ nhớ trong runtime hiện tại.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh`}),` — ghi nhận và ném lỗi mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập SSR`}),` — quản lý một `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` riêng cho từng ngữ cảnh yêu cầu thông qua `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất dữ liệu từ sổ đăng ký`}),` — tạo `,c.jsx(t.code,{children:`ErrorCenterError`}),` thông qua `,c.jsx(t.code,{children:`errorCenter.assign(cause)`}),`, tự động áp dụng `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),` và quy tắc `,c.jsx(t.code,{children:`priority`}),` đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hợp đồng kiểu `,c.jsx(t.code,{children:`never`}),` chặt chẽ trong TypeScript`]}),` — các phương thức `,c.jsx(t.code,{children:`on<D = unknown>(...)`}),` và `,c.jsx(t.code,{children:`handle<D = unknown>(...)`}),` đảm bảo không trả về bình thường và giữ nguyên kiểu dữ liệu `,c.jsx(t.code,{children:`details`}),` trên `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngăn chặn ghi nhận trùng lặp`}),` — phương thức `,c.jsx(t.code,{children:`handle()`}),` ném lại trực tiếp thực thể `,c.jsx(t.code,{children:`ErrorCenterError`}),` đã tồn tại mà không kích hoạt lại các trình xử lý của `,c.jsx(t.code,{children:`ErrorCenterInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` cho ngữ cảnh lưu trữ đang hoạt động.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` — thực thể đang hoạt động được cô lập theo yêu cầu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

const instance = ErrorCenterThrow.getItem()
`})}),`
`,c.jsx(t.h3,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Gửi nguyên nhân lỗi tới `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` đang hoạt động và ném ra ngoại lệ `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),` với dữ liệu nguyên nhân đã được hợp nhất.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — dữ liệu nguyên nhân lỗi có cấu trúc (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — các tùy chọn chuẩn của `,c.jsx(t.code,{children:`Error`}),` (ví dụ `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`never`}),` — không bao giờ trả về bình thường; luôn ném ra `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenterThrow.on<{ resourceId: number }>({
  group: 'api',
  code: 'notFound',
  details: { resourceId: 42 }
})
`})}),`
`,c.jsx(t.h3,{id:`handle`,children:c.jsx(t.code,{children:`handle`})}),`
`,c.jsxs(t.p,{children:[`Xử lý lỗi đã bắt được mà không ghi nhận trùng lặp các thực thể `,c.jsx(t.code,{children:`ErrorCenterError`}),`. Nếu `,c.jsx(t.code,{children:`error`}),` là một `,c.jsx(t.code,{children:`ErrorCenterError`}),`, ném lại trực tiếp lỗi đó; ngược lại sẽ ủy quyền cho `,c.jsx(t.code,{children:`on(cause, resolvedOptions)`}),`, tự động lưu `,c.jsx(t.code,{children:`error`}),` vào `,c.jsx(t.code,{children:`Error.cause`}),` khi `,c.jsx(t.code,{children:`error`}),` được xác định và `,c.jsx(t.code,{children:`options.cause`}),` không được truyền tường minh.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — dữ liệu nguyên nhân lỗi có cấu trúc (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — thực thể hoặc giá trị lỗi đã bắt được để kiểm tra (tự động chuyển vào `,c.jsx(t.code,{children:`Error.cause`}),` khi có giá trị và không truyền `,c.jsx(t.code,{children:`options.cause`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — các tùy chọn chuẩn của `,c.jsx(t.code,{children:`Error`}),` (ví dụ `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`never`}),` — không bao giờ trả về bình thường; ném lại `,c.jsx(t.code,{children:`error`}),` (nếu là `,c.jsx(t.code,{children:`ErrorCenterError`}),`) hoặc ném ra `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`try {
  // Thao tác có thể ném ra ErrorCenterError hoặc một lỗi bất ngờ khác
} catch (error) {
  ErrorCenterThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`sử-dụng-facade-tĩnh`,children:`Sử dụng facade tĩnh`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'

try {
  ErrorCenterThrow.on({
    group: 'api',
    code: 'unauthorized',
    details: { endpoint: '/profile' }
  })
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getCode())    // 'unauthorized'
    console.log(error.getMessage()) // Thông báo mặc định từ sổ đăng ký
    console.log(error.getDetails()) // { endpoint: '/profile' }
  }
}
`})}),`
`,c.jsx(t.h3,{id:`sử-dụng-với-errorcenterinstance-tùy-chỉnh`,children:`Sử dụng với ErrorCenterInstance tùy chỉnh`}),`
`,c.jsxs(t.p,{children:[`Đối với các thực thể `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` cô lập tùy chỉnh, hãy khởi tạo trực tiếp `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  ErrorCenterHandler,
  ErrorCenterInstance,
  ErrorCenterThrowInstance
} from '@dxtmisha/functional-basic'

const localInstance = new ErrorCenterInstance(
  [{ group: 'storage', code: 'readFailed', message: 'Không thể đọc cấu hình.' }],
  new ErrorCenterHandler([], false)
)

const localThrow = new ErrorCenterThrowInstance(localInstance)

try {
  throw new SyntaxError('Unexpected token')
} catch (originalError) {
  localThrow.on(
    { group: 'storage', code: 'readFailed', details: { key: 'settings' } },
    { cause: originalError }
  )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};