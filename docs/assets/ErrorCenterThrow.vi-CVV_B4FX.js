import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenterThrow - Ghi nhận và ném lỗi`}),`
`,c.jsx(n.h1,{id:`lớp-errorcenterthrow`,children:`Lớp ErrorCenterThrow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterThrow`}),` là `,c.jsx(n.strong,{children:`lớp facade tĩnh`}),` bọc quanh `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),`, kết hợp việc ghi nhận lỗi tập trung và ném ngoại lệ trong một thao tác duy nhất. Khi gọi `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),`, lớp sẽ gửi lỗi qua `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` đang hoạt động (kích hoạt trình xử lý, callback toàn cục và xuất console), sau đó lập tức ném ra `,c.jsx(n.code,{children:`ErrorCenterError`}),` chứa siêu dữ liệu nguyên nhân đã được hợp nhất.`]}),`
`,c.jsxs(n.p,{children:[`Facade tĩnh sử dụng `,c.jsx(n.code,{children:`ServerStorage`}),` để tái sử dụng một `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` cho mỗi yêu cầu SSR. Trên trình duyệt và trong Node.js ngoài yêu cầu, lớp sử dụng bộ nhớ trong runtime hiện tại.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện tĩnh`}),` — ghi nhận và ném lỗi mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập SSR`}),` — quản lý một `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` riêng cho từng ngữ cảnh yêu cầu thông qua `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất dữ liệu từ sổ đăng ký`}),` — tạo `,c.jsx(n.code,{children:`ErrorCenterError`}),` thông qua `,c.jsx(n.code,{children:`errorCenter.assign(cause)`}),`, tự động áp dụng `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),` và quy tắc `,c.jsx(n.code,{children:`priority`}),` đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hợp đồng kiểu `,c.jsx(n.code,{children:`never`}),` chặt chẽ trong TypeScript`]}),` — các phương thức `,c.jsx(n.code,{children:`on<D = unknown>(...)`}),` và `,c.jsx(n.code,{children:`handle<D = unknown>(...)`}),` đảm bảo không trả về bình thường và giữ nguyên kiểu dữ liệu `,c.jsx(n.code,{children:`details`}),` trên `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn chặn ghi nhận trùng lặp`}),` — phương thức `,c.jsx(n.code,{children:`handle()`}),` ném lại trực tiếp thực thể `,c.jsx(n.code,{children:`ErrorCenterError`}),` đã tồn tại mà không kích hoạt lại các trình xử lý của `,c.jsx(n.code,{children:`ErrorCenterInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` cho ngữ cảnh lưu trữ đang hoạt động.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` — thực thể đang hoạt động được cô lập theo yêu cầu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

const instance = ErrorCenterThrow.getItem()
`})}),`
`,c.jsx(n.h3,{id:`on`,children:c.jsx(n.code,{children:`on`})}),`
`,c.jsxs(n.p,{children:[`Gửi nguyên nhân lỗi tới `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` đang hoạt động và ném ra ngoại lệ `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),` với dữ liệu nguyên nhân đã được hợp nhất.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — dữ liệu nguyên nhân lỗi có cấu trúc (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — các tùy chọn chuẩn của `,c.jsx(n.code,{children:`Error`}),` (ví dụ `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`never`}),` — không bao giờ trả về bình thường; luôn ném ra `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenterThrow.on<{ resourceId: number }>({
  group: 'api',
  code: 'notFound',
  details: { resourceId: 42 }
})
`})}),`
`,c.jsx(n.h3,{id:`handle`,children:c.jsx(n.code,{children:`handle`})}),`
`,c.jsxs(n.p,{children:[`Xử lý lỗi đã bắt được mà không ghi nhận trùng lặp các thực thể `,c.jsx(n.code,{children:`ErrorCenterError`}),`. Nếu `,c.jsx(n.code,{children:`error`}),` là một `,c.jsx(n.code,{children:`ErrorCenterError`}),`, ném lại trực tiếp lỗi đó; ngược lại sẽ ủy quyền cho `,c.jsx(n.code,{children:`on(cause, resolvedOptions)`}),`, tự động lưu `,c.jsx(n.code,{children:`error`}),` vào `,c.jsx(n.code,{children:`Error.cause`}),` khi `,c.jsx(n.code,{children:`error`}),` được xác định và `,c.jsx(n.code,{children:`options.cause`}),` không được truyền tường minh.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — dữ liệu nguyên nhân lỗi có cấu trúc (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — thực thể hoặc giá trị lỗi đã bắt được để kiểm tra (tự động chuyển vào `,c.jsx(n.code,{children:`Error.cause`}),` khi có giá trị và không truyền `,c.jsx(n.code,{children:`options.cause`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — các tùy chọn chuẩn của `,c.jsx(n.code,{children:`Error`}),` (ví dụ `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`never`}),` — không bao giờ trả về bình thường; ném lại `,c.jsx(n.code,{children:`error`}),` (nếu là `,c.jsx(n.code,{children:`ErrorCenterError`}),`) hoặc ném ra `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`try {
  // Thao tác có thể ném ra ErrorCenterError hoặc một lỗi bất ngờ khác
} catch (error) {
  ErrorCenterThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`sử-dụng-facade-tĩnh`,children:`Sử dụng facade tĩnh`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`sử-dụng-với-errorcenterinstance-tùy-chỉnh`,children:`Sử dụng với ErrorCenterInstance tùy chỉnh`}),`
`,c.jsxs(n.p,{children:[`Đối với các thực thể `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` cô lập tùy chỉnh, hãy khởi tạo trực tiếp `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};