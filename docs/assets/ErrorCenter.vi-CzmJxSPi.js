import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ErrorCenter - Quản lý lỗi`}),`
`,c.jsx(t.h1,{id:`lớp-errorcenter`,children:`Lớp ErrorCenter`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenter`}),` là công cụ trung tâm để quản lý tất cả các lỗi trong ứng dụng. Nó cho phép bạn đăng ký các nguyên nhân lỗi có thể xảy ra ở một nơi, cấu hình phản ứng với chúng (ví dụ: hiển thị thông báo) và kích hoạt chúng từ bất kỳ phần nào của mã.`]}),`
`,c.jsxs(t.p,{children:[`Lớp tĩnh dùng `,c.jsx(t.code,{children:`ServerStorage`}),` để tái sử dụng một `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` trong mỗi yêu cầu SSR. Trong trình duyệt và trong Node.js ngoài yêu cầu, lớp dùng bộ nhớ của môi trường hiện tại.`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Hợp nhất dữ liệu nguyên nhân đầu vào với mục khớp trong sổ đăng ký của thực thể hiện tại theo mức độ ưu tiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): void`}),` — Bắt đầu quá trình xử lý. Tìm kiếm dữ liệu trong sổ đăng ký, hợp nhất chúng và gọi các callback thích hợp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-minh-và-truy-cập`,children:`Xác minh và Truy cập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Kiểm tra xem lỗi đã được đăng ký chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Trả về dữ liệu lỗi từ sổ đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHandler(): ErrorCenterHandler`}),` — Trả về bộ điều phối trình xử lý nội bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ErrorCenterInstance`}),` — Trả về thực thể của ngữ cảnh lưu trữ hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-và-vòng-đời`,children:`Cấu hình và Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(cause: ErrorCenterCauseItem): void`}),` — Thêm một nguyên nhân lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(causes: ErrorCenterCauseList): void`}),` — Thêm một danh sách lỗi (đăng ký hàng loạt).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): void`}),` — Đăng ký callback cho mọi lỗi của thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): void`}),` — Đăng ký phản ứng cho một nhóm lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): void`}),` — Đăng ký hàng loạt nhiều trình xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(code: string, group?: ErrorCenterGroup): void`}),` — Xóa nguyên nhân lỗi khỏi sổ đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): void`}),` — Xóa trình xử lý hoặc một nhóm trình xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): void`}),` — Xóa callback toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Đặt lại toàn bộ trình xử lý và callback đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): void`}),` — Thiết lập cờ hoặc hàm lọc xuất console.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`errorcentergroup`,children:c.jsx(t.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(t.p,{children:[`Tên nhóm (ví dụ: 'api', 'auth') hoặc `,c.jsx(t.code,{children:`undefined`}),` cho trình xử lý chung.`]}),`
`,c.jsx(t.h4,{id:`errorcentercauseitem`,children:c.jsx(t.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsxs(t.p,{children:[`Đối tượng mô tả lỗi: `,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),` (bắt buộc), `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`.`]}),`
`,c.jsx(t.h2,{id:`hướng-dẫn-sử-dụng`,children:`Hướng dẫn sử dụng`}),`
`,c.jsx(t.h3,{id:`bước-1-đăng-ký-registry`,children:`Bước 1: Đăng ký (Registry)`}),`
`,c.jsx(t.p,{children:`Lập một từ điển lỗi để lưu trữ văn bản tách biệt với mã.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.add({
  group: 'auth',
  code: 'LOGIN_FAILED',
  label: 'Đăng nhập thất bại',
  message: 'Mật khẩu không hợp lệ.'
})
`})}),`
`,c.jsx(t.h3,{id:`bước-2-đăng-ký-nhận-lỗi-handlers`,children:`Bước 2: Đăng ký nhận lỗi (Handlers)`}),`
`,c.jsx(t.p,{children:`Chỉ định cách ứng dụng sẽ phản ứng với một nhóm lỗi.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.addHandler('auth', (cause) => {
  alert(cause.message);
});
`})}),`
`,c.jsx(t.h3,{id:`bước-3-kích-hoạt-execution`,children:`Bước 3: Kích hoạt (Execution)`}),`
`,c.jsx(t.p,{children:`Kích hoạt lỗi bằng mã và nhóm của nó.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' });
`})}),`
`,c.jsx(t.h2,{id:`nguyên-nhân-lỗi-tiêu-chuẩn`,children:`Nguyên nhân lỗi tiêu chuẩn`}),`
`,c.jsx(t.p,{children:`Lớp đã chứa các mô tả sẵn có cho các tình huống phổ biến.`}),`
`,c.jsxs(t.h4,{id:`nhóm-api-api`,children:[`Nhóm API (`,c.jsx(t.code,{children:`api`}),`)`]}),`
`,c.jsx(t.p,{children:`Được sử dụng cho các lỗi yêu cầu mạng.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`forbidden`}),` — Truy cập bị cấm (403).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`notFound`}),` — Không tìm thấy tài nguyên (404).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`offline`}),` — Không có kết nối internet.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`server`}),` — Lỗi máy chủ nội bộ (500).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`timeout`}),` — Hết thời gian yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`unauthorized`}),` — Lỗi xác thực (401).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`unknown`}),` — Lỗi không xác định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`cacheClear`}),`, `,c.jsx(t.strong,{children:`cacheGet`}),`, `,c.jsx(t.strong,{children:`cacheRemove`}),`, `,c.jsx(t.strong,{children:`cacheSet`}),` — Lỗi khi làm việc với bộ nhớ đệm.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`nhóm-intl-intl`,children:[`Nhóm Intl (`,c.jsx(t.code,{children:`intl`}),`)`]}),`
`,c.jsx(t.p,{children:`Lỗi trong quá trình định dạng dữ liệu (ngày tháng, số, v.v.).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`datetime`}),`, `,c.jsx(t.strong,{children:`display`}),`, `,c.jsx(t.strong,{children:`number`}),`, `,c.jsx(t.strong,{children:`plural`}),`, `,c.jsx(t.strong,{children:`relative`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalid`}),` — Ngày không hợp lệ hoặc định dạng sai.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`nhóm-storage-storage`,children:[`Nhóm Storage (`,c.jsx(t.code,{children:`storage`}),`)`]}),`
`,c.jsx(t.p,{children:`Lỗi khi tương tác với bộ lưu trữ cục bộ hoặc máy chủ.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`context`}),` — Thiếu ngữ cảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`error`}),` — Lỗi đọc/ghi chung.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`các-nhóm-khác`,children:`Các nhóm khác`}),`
`,c.jsxs(t.p,{children:[`Các nhóm này sử dụng mã lỗi chung `,c.jsx(t.code,{children:`error`}),`. Việc kích hoạt được thực hiện thông qua `,c.jsx(t.code,{children:`ErrorCenter.on({ group: 'tên_nhóm', code: 'error' })`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`broadcast`}),` — Lỗi trong việc trao đổi dữ liệu giữa các tab trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`hydration`}),` — Lỗi trong quá trình đồng bộ hóa dữ liệu giữa máy chủ và máy khách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`share`}),` — Lỗi khi cố gắng chia sẻ nội dung (Sharing API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`transformation`}),` — Lỗi trong quá trình chuyển đổi hoặc phân tích cú pháp dữ liệu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`tích-hợp-với-hệ-thống-thông-báo`,children:`Tích hợp với hệ thống thông báo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h3,{id:`làm-việc-với-các-nhóm-tùy-chỉnh`,children:`Làm việc với các nhóm tùy chỉnh`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Đăng ký tức thì
ErrorCenter.on({
  group: 'upload',
  code: 'SIZE_LIMIT',
  label: 'Tệp quá lớn',
  message: 'Tối đa 5MB'
});
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};