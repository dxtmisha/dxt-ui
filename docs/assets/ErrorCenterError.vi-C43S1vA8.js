import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenterError - Đối tượng lỗi`}),`
`,c.jsx(n.h1,{id:`lớp-errorcentererror`,children:`Lớp ErrorCenterError`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterError<D = unknown>`}),` là `,c.jsxs(n.strong,{children:[`lớp con tùy chỉnh của `,c.jsx(n.code,{children:`Error`})]}),` được thiết kế để xử lý lỗi chặt chẽ với TypeScript cùng với `,c.jsx(n.code,{children:`ErrorCenter`}),`. Lớp đóng gói dữ liệu có cấu trúc `,c.jsx(n.code,{children:`ErrorCenterCauseItem<D>`}),`, giúp mã gọi trong khối `,c.jsx(n.code,{children:`try / catch`}),` dễ dàng thu hẹp kiểu bằng `,c.jsx(n.code,{children:`instanceof`}),` và truy xuất an toàn các siêu dữ liệu (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu dữ liệu TypeScript chặt chẽ`}),` — tham số hóa `,c.jsx(n.code,{children:`details`}),` qua generic `,c.jsx(n.code,{children:`<D = unknown>`}),` mà không dùng `,c.jsx(n.code,{children:`any`}),` hay ép kiểu thiếu an toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`Error`}),` gốc và `,c.jsx(n.code,{children:`cause`}),` ES2022`]}),` — kế thừa `,c.jsx(n.code,{children:`Error`}),`, đặt `,c.jsx(n.code,{children:`name = 'ErrorCenterError'`}),`, xác định `,c.jsx(n.code,{children:`message`}),` (`,c.jsx(n.code,{children:`causeItem.message ?? causeItem.code`}),`) và gán `,c.jsx(n.code,{children:`error.cause`}),` (mặc định là `,c.jsx(n.code,{children:`causeItem`}),` hoặc giá trị từ `,c.jsx(n.code,{children:`ErrorOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Toàn vẹn chuỗi prototype`}),` — gọi `,c.jsx(n.code,{children:`Object.setPrototypeOf(this, new.target.prototype)`}),` để `,c.jsx(n.code,{children:`instanceof`}),` hoạt động tin cậy ngay cả khi kế thừa thêm hoặc biên dịch lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đóng gói dữ liệu`}),` — chỉ lưu trữ `,c.jsx(n.code,{children:`causeItem`}),` bên trong và cung cấp các phương thức truy xuất có kiểu cho từng trường.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để tạo đối tượng lỗi, truyền `,c.jsx(n.code,{children:`ErrorCenterCauseItem<D>`}),` và `,c.jsx(n.code,{children:`ErrorOptions`}),` (tùy chọn) vào constructor `,c.jsx(n.code,{children:`new ErrorCenterError(causeItem, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causeItem: ErrorCenterCauseItem<D>`}),` — dữ liệu nguyên nhân lỗi có cấu trúc (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — các tùy chọn chuẩn của `,c.jsx(n.code,{children:`Error`}),` (ví dụ `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

throw new ErrorCenterError<{ userId: number }>({
  group: 'api',
  code: 'notFound',
  label: 'Không tìm thấy tài nguyên',
  message: 'Người dùng không tồn tại',
  details: { userId: 42 }
})
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-truy-xuất`,children:`Phương thức truy xuất`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCauseItem(): ErrorCenterCauseItem<D>`}),` — Trả về toàn bộ đối tượng nguyên nhân lỗi có cấu trúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Trả về mã lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetails(): D | undefined`}),` — Trả về dữ liệu chi tiết bổ sung đã được định kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGroup(): ErrorCenterGroup`}),` — Trả về định danh nhóm lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLabel(): string | undefined`}),` — Trả về nhãn tiêu đề của lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string | undefined`}),` — Trả về thông báo lỗi gốc từ `,c.jsx(n.code,{children:`causeItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`errorcentercauseitemd`,children:`ErrorCenterCauseItem<D>`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — định danh nhóm lỗi (ví dụ `,c.jsx(n.code,{children:`'api'`}),`, `,c.jsx(n.code,{children:`'auth'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — mã lỗi duy nhất trong nhóm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — mức độ ưu tiên hợp nhất (mặc định `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: string`}),` — tiêu đề ngắn của lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo mô tả lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: D`}),` — dữ liệu bổ sung có kiểu chặt chẽ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsxs(n.h3,{id:`bắt-lỗi-và-thu-hẹp-kiểu-bằng-instanceof`,children:[`Bắt lỗi và thu hẹp kiểu bằng `,c.jsx(n.code,{children:`instanceof`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

try {
  // Thao tác ném ra ErrorCenterError
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getGroup())
    console.log(error.getCode())
    console.log(error.getDetails())
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};