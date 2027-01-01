import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenterError - Đối tượng lỗi`}),`
`,c.jsx(t.h1,{id:`lớp-errorcentererror`,children:`Lớp ErrorCenterError`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterError<D = unknown>`}),` là `,c.jsxs(t.strong,{children:[`lớp con tùy chỉnh của `,c.jsx(t.code,{children:`Error`})]}),` được thiết kế để xử lý lỗi chặt chẽ với TypeScript cùng với `,c.jsx(t.code,{children:`ErrorCenter`}),`. Lớp đóng gói dữ liệu có cấu trúc `,c.jsx(t.code,{children:`ErrorCenterCauseItem<D>`}),`, giúp mã gọi trong khối `,c.jsx(t.code,{children:`try / catch`}),` dễ dàng thu hẹp kiểu bằng `,c.jsx(t.code,{children:`instanceof`}),` và truy xuất an toàn các siêu dữ liệu (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểu dữ liệu TypeScript chặt chẽ`}),` — tham số hóa `,c.jsx(t.code,{children:`details`}),` qua generic `,c.jsx(t.code,{children:`<D = unknown>`}),` mà không dùng `,c.jsx(t.code,{children:`any`}),` hay ép kiểu thiếu an toàn.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`Error`}),` gốc và `,c.jsx(t.code,{children:`cause`}),` ES2022`]}),` — kế thừa `,c.jsx(t.code,{children:`Error`}),`, đặt `,c.jsx(t.code,{children:`name = 'ErrorCenterError'`}),`, xác định `,c.jsx(t.code,{children:`message`}),` (`,c.jsx(t.code,{children:`causeItem.message ?? causeItem.code`}),`) và gán `,c.jsx(t.code,{children:`error.cause`}),` (mặc định là `,c.jsx(t.code,{children:`causeItem`}),` hoặc giá trị từ `,c.jsx(t.code,{children:`ErrorOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Toàn vẹn chuỗi prototype`}),` — gọi `,c.jsx(t.code,{children:`Object.setPrototypeOf(this, new.target.prototype)`}),` để `,c.jsx(t.code,{children:`instanceof`}),` hoạt động tin cậy ngay cả khi kế thừa thêm hoặc biên dịch lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đóng gói dữ liệu`}),` — chỉ lưu trữ `,c.jsx(t.code,{children:`causeItem`}),` bên trong và cung cấp các phương thức truy xuất có kiểu cho từng trường.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để tạo đối tượng lỗi, truyền `,c.jsx(t.code,{children:`ErrorCenterCauseItem<D>`}),` và `,c.jsx(t.code,{children:`ErrorOptions`}),` (tùy chọn) vào constructor `,c.jsx(t.code,{children:`new ErrorCenterError(causeItem, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causeItem: ErrorCenterCauseItem<D>`}),` — dữ liệu nguyên nhân lỗi có cấu trúc (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — các tùy chọn chuẩn của `,c.jsx(t.code,{children:`Error`}),` (ví dụ `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

throw new ErrorCenterError<{ userId: number }>({
  group: 'api',
  code: 'notFound',
  label: 'Không tìm thấy tài nguyên',
  message: 'Người dùng không tồn tại',
  details: { userId: 42 }
})
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-truy-xuất`,children:`Phương thức truy xuất`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCauseItem(): ErrorCenterCauseItem<D>`}),` — Trả về toàn bộ đối tượng nguyên nhân lỗi có cấu trúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Trả về mã lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetails(): D | undefined`}),` — Trả về dữ liệu chi tiết bổ sung đã được định kiểu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGroup(): ErrorCenterGroup`}),` — Trả về định danh nhóm lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLabel(): string | undefined`}),` — Trả về nhãn tiêu đề của lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string | undefined`}),` — Trả về thông báo lỗi gốc từ `,c.jsx(t.code,{children:`causeItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`errorcentercauseitemd`,children:`ErrorCenterCauseItem<D>`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — định danh nhóm lỗi (ví dụ `,c.jsx(t.code,{children:`'api'`}),`, `,c.jsx(t.code,{children:`'auth'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — mã lỗi duy nhất trong nhóm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — mức độ ưu tiên hợp nhất (mặc định `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: string`}),` — tiêu đề ngắn của lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo mô tả lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`details?: D`}),` — dữ liệu bổ sung có kiểu chặt chẽ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(t.h3,{id:`bắt-lỗi-và-thu-hẹp-kiểu-bằng-instanceof`,children:[`Bắt lỗi và thu hẹp kiểu bằng `,c.jsx(t.code,{children:`instanceof`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

try {
  // Thao tác ném ra ErrorCenterError
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getGroup())
    console.log(error.getCode())
    console.log(error.getDetails())
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};