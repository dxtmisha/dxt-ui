import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenterHandler - Quản lý trình xử lý`}),`
`,c.jsx(n.h1,{id:`lớp-errorcenterhandler`,children:`Lớp ErrorCenterHandler`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterHandler`}),` là trình quản lý để quản lý các hàm callback (trình xử lý). Nó cho phép bạn liên kết logic với các nhóm lỗi cụ thể và thực thi nó khi có sự kiện tương ứng xảy ra.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký trình xử lý`}),` — thêm thuận tiện các hàm callback vào các nhóm cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình xử lý toàn cục`}),` — hỗ trợ nhóm `,c.jsx(n.code,{children:`undefined`}),`, nhóm này bắt bất kỳ lỗi nào không có trình xử lý cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập lỗi của bên đăng ký`}),` — gọi các trình xử lý của nhóm trước, rồi đến các callback toàn cục, theo thứ tự đăng ký trong mỗi danh sách. Ngoại lệ hoặc Promise bị từ chối tạo chẩn đoán `,c.jsx(n.code,{children:`subscriberFailed`}),` mà không làm gián đoạn việc gửi sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi log có thể cấu hình`}),` — console ghi mã, thông báo, chi tiết được cung cấp và dấu vết ngăn xếp trên máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để tạo một thực thể, sử dụng constructor `,c.jsx(n.code,{children:`ErrorCenterHandler(handlers, isConsole)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handlers?: ErrorCenterHandlerList`}),` — danh sách trình xử lý ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConsole?: ErrorCenterHandlerIsConsole`}),` — cờ hoặc hàm lọc cho console (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterHandler } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Kích hoạt chuỗi trình xử lý và ghi log ra console nếu được bật.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-minh`,children:`Xác minh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(group?: ErrorCenterGroup): boolean`}),` — Kiểm tra xem có trình xử lý cho một nhóm không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined`}),` — Trả về danh sách các hàm cho một nhóm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-và-vòng-đời`,children:`Cấu hình và Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Thêm một hàm vào một nhóm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Thêm một callback toàn cục thực thi trên bất kỳ lỗi nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(handlers: ErrorCenterHandlerList): this`}),` — Đăng ký hàng loạt các trình xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Xóa một trình xử lý cụ thể hoặc toàn bộ nhóm trình xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Xóa callback toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại toàn bộ trình xử lý và callback đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Thiết lập cờ hoặc hàm lọc xuất console.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`errorcentergroup`,children:c.jsx(n.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(n.p,{children:[`Tên nhóm (`,c.jsx(n.code,{children:`string`}),`) hoặc `,c.jsx(n.code,{children:`undefined`}),` để chặn toàn cục.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlercallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(n.p,{children:[`Hàm callback `,c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlerisconsole`,children:c.jsx(n.code,{children:`ErrorCenterHandlerIsConsole`})}),`
`,c.jsxs(n.p,{children:[`Tùy chọn cấu hình ghi log console: `,c.jsx(n.code,{children:`boolean | ((cause: ErrorCenterCauseItem) => boolean)`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlerisconsolecallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerIsConsoleCallback`})}),`
`,c.jsxs(n.p,{children:[`Hàm callback để kiểm tra xem có ghi log lỗi ra console hay không: `,c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => boolean`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandleritem`,children:c.jsx(n.code,{children:`ErrorCenterHandlerItem`})}),`
`,c.jsx(n.p,{children:`Liên kết giữa một nhóm và một mảng các hàm của nó.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — nhóm mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handlers: ErrorCenterHandlerCallback[]`}),` — danh sách các hàm.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`trình-quản-lý-cô-lập-với-bộ-lọc-console`,children:`Trình quản lý cô lập với bộ lọc console`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const uploadHandlers = new ErrorCenterHandler();

// Lọc xuất console: chỉ ghi log lỗi có nhóm 'upload'
uploadHandlers.setIsConsole((cause) => cause.group === 'upload');

uploadHandlers.add('upload', (cause) => {
  if (cause.code === 'retry') {
    restartUpload();
  }
});

uploadHandlers.on({ group: 'upload', code: 'retry' });
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};