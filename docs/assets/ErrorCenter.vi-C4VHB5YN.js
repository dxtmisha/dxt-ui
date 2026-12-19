import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenter - Quản lý lỗi`}),`
`,c.jsx(n.h1,{id:`lớp-errorcenter`,children:`Lớp ErrorCenter`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenter`}),` là công cụ trung tâm để quản lý tất cả các lỗi trong ứng dụng. Nó cho phép bạn đăng ký các nguyên nhân lỗi có thể xảy ra ở một nơi, cấu hình phản ứng với chúng (ví dụ: hiển thị thông báo) và kích hoạt chúng từ bất kỳ phần nào của mã.`]}),`
`,c.jsxs(n.p,{children:[`Lớp tĩnh dùng `,c.jsx(n.code,{children:`ServerStorage`}),` để tái sử dụng một `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` trong mỗi yêu cầu SSR. Trong trình duyệt và trong Node.js ngoài yêu cầu, lớp dùng bộ nhớ của môi trường hiện tại.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Hợp nhất dữ liệu nguyên nhân đầu vào với mục khớp trong sổ đăng ký của thực thể hiện tại theo mức độ ưu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): void`}),` — Bắt đầu quá trình xử lý. Tìm kiếm dữ liệu trong sổ đăng ký, hợp nhất chúng và gọi các callback thích hợp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-minh-và-truy-cập`,children:`Xác minh và Truy cập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Kiểm tra xem lỗi đã được đăng ký chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Trả về dữ liệu lỗi từ sổ đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHandler(): ErrorCenterHandler`}),` — Trả về bộ điều phối trình xử lý nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ErrorCenterInstance`}),` — Trả về thực thể của ngữ cảnh lưu trữ hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-và-vòng-đời`,children:`Cấu hình và Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(cause: ErrorCenterCauseItem): void`}),` — Thêm một nguyên nhân lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(causes: ErrorCenterCauseList): void`}),` — Thêm một danh sách lỗi (đăng ký hàng loạt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): void`}),` — Đăng ký callback cho mọi lỗi của thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): void`}),` — Đăng ký phản ứng cho một nhóm lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): void`}),` — Đăng ký hàng loạt nhiều trình xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(code: string, group?: ErrorCenterGroup): void`}),` — Xóa nguyên nhân lỗi khỏi sổ đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): void`}),` — Xóa trình xử lý hoặc một nhóm trình xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): void`}),` — Xóa callback toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Đặt lại toàn bộ trình xử lý và callback đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): void`}),` — Thiết lập cờ hoặc hàm lọc xuất console.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`errorcentergroup`,children:c.jsx(n.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(n.p,{children:[`Tên nhóm (ví dụ: 'api', 'auth') hoặc `,c.jsx(n.code,{children:`undefined`}),` cho trình xử lý chung.`]}),`
`,c.jsx(n.h4,{id:`errorcentercauseitem`,children:c.jsx(n.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsxs(n.p,{children:[`Đối tượng mô tả lỗi: `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),` (bắt buộc), `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`.`]}),`
`,c.jsx(n.h2,{id:`hướng-dẫn-sử-dụng`,children:`Hướng dẫn sử dụng`}),`
`,c.jsx(n.h3,{id:`bước-1-đăng-ký-registry`,children:`Bước 1: Đăng ký (Registry)`}),`
`,c.jsx(n.p,{children:`Lập một từ điển lỗi để lưu trữ văn bản tách biệt với mã.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.add({
  group: 'auth',
  code: 'LOGIN_FAILED',
  label: 'Đăng nhập thất bại',
  message: 'Mật khẩu không hợp lệ.'
})
`})}),`
`,c.jsx(n.h3,{id:`bước-2-đăng-ký-nhận-lỗi-handlers`,children:`Bước 2: Đăng ký nhận lỗi (Handlers)`}),`
`,c.jsx(n.p,{children:`Chỉ định cách ứng dụng sẽ phản ứng với một nhóm lỗi.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.addHandler('auth', (cause) => {
  alert(cause.message);
});
`})}),`
`,c.jsx(n.h3,{id:`bước-3-kích-hoạt-execution`,children:`Bước 3: Kích hoạt (Execution)`}),`
`,c.jsx(n.p,{children:`Kích hoạt lỗi bằng mã và nhóm của nó.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' });
`})}),`
`,c.jsx(n.h2,{id:`nguyên-nhân-lỗi-tiêu-chuẩn`,children:`Nguyên nhân lỗi tiêu chuẩn`}),`
`,c.jsx(n.p,{children:`Lớp đã chứa các mô tả sẵn có cho các tình huống phổ biến.`}),`
`,c.jsxs(n.h4,{id:`nhóm-api-api`,children:[`Nhóm API (`,c.jsx(n.code,{children:`api`}),`)`]}),`
`,c.jsx(n.p,{children:`Được sử dụng cho các lỗi yêu cầu mạng.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`forbidden`}),` — Truy cập bị cấm (403).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`notFound`}),` — Không tìm thấy tài nguyên (404).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`offline`}),` — Không có kết nối internet.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`server`}),` — Lỗi máy chủ nội bộ (500).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`timeout`}),` — Hết thời gian yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`unauthorized`}),` — Lỗi xác thực (401).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`unknown`}),` — Lỗi không xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`cacheClear`}),`, `,c.jsx(n.strong,{children:`cacheGet`}),`, `,c.jsx(n.strong,{children:`cacheRemove`}),`, `,c.jsx(n.strong,{children:`cacheSet`}),` — Lỗi khi làm việc với bộ nhớ đệm.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`nhóm-intl-intl`,children:[`Nhóm Intl (`,c.jsx(n.code,{children:`intl`}),`)`]}),`
`,c.jsx(n.p,{children:`Lỗi trong quá trình định dạng dữ liệu (ngày tháng, số, v.v.).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`datetime`}),`, `,c.jsx(n.strong,{children:`display`}),`, `,c.jsx(n.strong,{children:`number`}),`, `,c.jsx(n.strong,{children:`plural`}),`, `,c.jsx(n.strong,{children:`relative`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalid`}),` — Ngày không hợp lệ hoặc định dạng sai.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`nhóm-storage-storage`,children:[`Nhóm Storage (`,c.jsx(n.code,{children:`storage`}),`)`]}),`
`,c.jsx(n.p,{children:`Lỗi khi tương tác với bộ lưu trữ cục bộ hoặc máy chủ.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`context`}),` — Thiếu ngữ cảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`error`}),` — Lỗi đọc/ghi chung.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`các-nhóm-khác`,children:`Các nhóm khác`}),`
`,c.jsxs(n.p,{children:[`Các nhóm này sử dụng mã lỗi chung `,c.jsx(n.code,{children:`error`}),`. Việc kích hoạt được thực hiện thông qua `,c.jsx(n.code,{children:`ErrorCenter.on({ group: 'tên_nhóm', code: 'error' })`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`broadcast`}),` — Lỗi trong việc trao đổi dữ liệu giữa các tab trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`hydration`}),` — Lỗi trong quá trình đồng bộ hóa dữ liệu giữa máy chủ và máy khách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`share`}),` — Lỗi khi cố gắng chia sẻ nội dung (Sharing API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`transformation`}),` — Lỗi trong quá trình chuyển đổi hoặc phân tích cú pháp dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`tích-hợp-với-hệ-thống-thông-báo`,children:`Tích hợp với hệ thống thông báo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

// Thiết lập một lần khi khởi động ứng dụng
ErrorCenter.addHandler('api', (cause) => {
  Toast.show(cause.label || 'Lỗi', cause.message);
});

// Sử dụng trong bất kỳ dịch vụ nào
async function loadData() {
  try {
    const data = await fetch('/api');
  } catch (e) {
    ErrorCenter.on({ group: 'api', code: 'server', details: e });
  }
}
`})}),`
`,c.jsx(n.h3,{id:`làm-việc-với-các-nhóm-tùy-chỉnh`,children:`Làm việc với các nhóm tùy chỉnh`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Đăng ký tức thì
ErrorCenter.on({
  group: 'upload',
  code: 'SIZE_LIMIT',
  label: 'Tệp quá lớn',
  message: 'Tối đa 5MB'
});
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};