import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenterHandler - Quản lý trình xử lý`}),`
`,c.jsx(t.h1,{id:`lớp-errorcenterhandler`,children:`Lớp ErrorCenterHandler`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterHandler`}),` là trình quản lý để quản lý các hàm callback (trình xử lý). Nó cho phép bạn liên kết logic với các nhóm lỗi cụ thể và thực thi nó khi có sự kiện tương ứng xảy ra.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký trình xử lý`}),` — thêm thuận tiện các hàm callback vào các nhóm cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình xử lý toàn cục`}),` — hỗ trợ nhóm `,c.jsx(t.code,{children:`undefined`}),`, nhóm này bắt bất kỳ lỗi nào không có trình xử lý cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập lỗi của bên đăng ký`}),` — gọi các trình xử lý của nhóm trước, rồi đến các callback toàn cục, theo thứ tự đăng ký trong mỗi danh sách. Ngoại lệ hoặc Promise bị từ chối tạo chẩn đoán `,c.jsx(t.code,{children:`subscriberFailed`}),` mà không làm gián đoạn việc gửi sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi log có thể cấu hình`}),` — console ghi mã, thông báo, chi tiết được cung cấp và dấu vết ngăn xếp trên máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để tạo một thực thể, sử dụng constructor `,c.jsx(t.code,{children:`ErrorCenterHandler(handlers, isConsole)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handlers?: ErrorCenterHandlerList`}),` — danh sách trình xử lý ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConsole?: ErrorCenterHandlerIsConsole`}),` — cờ hoặc hàm lọc cho console (mặc định là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterHandler } from '@dxtmisha/functional-basic'

const handlers = new ErrorCenterHandler(
  [
    {
      group: 'api',
      handlers: [(cause) => console.log('Lỗi API:', cause.code)]
    }
  ],
  false // Tắt ghi log ra console
);
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Kích hoạt chuỗi trình xử lý và ghi log ra console nếu được bật.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-minh`,children:`Xác minh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(group?: ErrorCenterGroup): boolean`}),` — Kiểm tra xem có trình xử lý cho một nhóm không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined`}),` — Trả về danh sách các hàm cho một nhóm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-và-vòng-đời`,children:`Cấu hình và Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Thêm một hàm vào một nhóm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Thêm một callback toàn cục thực thi trên bất kỳ lỗi nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(handlers: ErrorCenterHandlerList): this`}),` — Đăng ký hàng loạt các trình xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Xóa một trình xử lý cụ thể hoặc toàn bộ nhóm trình xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Xóa callback toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại toàn bộ trình xử lý và callback đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Thiết lập cờ hoặc hàm lọc xuất console.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`errorcentergroup`,children:c.jsx(t.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(t.p,{children:[`Tên nhóm (`,c.jsx(t.code,{children:`string`}),`) hoặc `,c.jsx(t.code,{children:`undefined`}),` để chặn toàn cục.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlercallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(t.p,{children:[`Hàm callback `,c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlerisconsole`,children:c.jsx(t.code,{children:`ErrorCenterHandlerIsConsole`})}),`
`,c.jsxs(t.p,{children:[`Tùy chọn cấu hình ghi log console: `,c.jsx(t.code,{children:`boolean | ((cause: ErrorCenterCauseItem) => boolean)`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlerisconsolecallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerIsConsoleCallback`})}),`
`,c.jsxs(t.p,{children:[`Hàm callback để kiểm tra xem có ghi log lỗi ra console hay không: `,c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => boolean`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandleritem`,children:c.jsx(t.code,{children:`ErrorCenterHandlerItem`})}),`
`,c.jsx(t.p,{children:`Liên kết giữa một nhóm và một mảng các hàm của nó.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — nhóm mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handlers: ErrorCenterHandlerCallback[]`}),` — danh sách các hàm.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`trình-quản-lý-cô-lập-với-bộ-lọc-console`,children:`Trình quản lý cô lập với bộ lọc console`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const uploadHandlers = new ErrorCenterHandler();

// Lọc xuất console: chỉ ghi log lỗi có nhóm 'upload'
uploadHandlers.setIsConsole((cause) => cause.group === 'upload');

uploadHandlers.add('upload', (cause) => {
  if (cause.code === 'retry') {
    restartUpload();
  }
});

uploadHandlers.on({ group: 'upload', code: 'retry' });
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};