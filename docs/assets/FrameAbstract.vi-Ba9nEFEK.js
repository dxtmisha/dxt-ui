import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FrameAbstract - Quản lý khung hình hoạt ảnh và vòng đời`}),`
`,c.jsx(t.h1,{id:`lớp-frameabstract`,children:`Lớp FrameAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FrameAbstract`}),` là `,c.jsx(t.strong,{children:`lớp cơ sở trừu tượng`}),` kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, được thiết kế để lập lịch, hợp nhất và hủy các hàm gọi lại `,c.jsx(t.code,{children:`requestAnimationFrame`}),` kèm cơ chế tự động dọn dẹp khi thành phần bị hủy gắn kết.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất khung hình đơn`}),` — tự động hủy khung hình đang chờ trước đó mỗi khi gọi `,c.jsx(t.code,{children:`startFrame()`}),`, đảm bảo chỉ hàm gọi lại mới nhất được thực thi khi sự kiện xảy ra liên tục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động dọn dẹp khi hủy gắn kết`}),` — triển khai `,c.jsx(t.code,{children:`onUnmounted`}),` từ `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` dưới dạng thuộc tính hàm mũi tên đã ràng buộc để hủy các khung hình đang chờ khi thành phần bị gỡ bỏ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn tái nhập (Re-Entrancy)`}),` — xóa `,c.jsx(t.code,{children:`frameId`}),` ngay trước khi thực thi hàm gọi lại, cho phép hàm gọi lại lập lịch đệ quy khung hình tiếp theo mà không ghi đè `,c.jsx(t.code,{children:`frameId`}),` mới hoặc hủy nhầm khung hình vừa chạy.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`An toàn biên ID bằng `,c.jsx(t.code,{children:`0`})]}),` — kiểm tra chặt `,c.jsx(t.code,{children:`frameId !== undefined`}),`, xử lý chính xác mã khung hình `,c.jsx(t.code,{children:`0`}),` mà không mắc lỗi kiểm tra falsy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — kiểm tra `,c.jsx(t.code,{children:`isDomRuntime()`}),` trước khi gọi `,c.jsx(t.code,{children:`requestAnimationFrame`}),` hoặc `,c.jsx(t.code,{children:`cancelAnimationFrame`}),`, tránh lỗi biến toàn cục trình duyệt khi kết xuất phía máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`override readonly onUnmounted: () => void`}),` — Hàm xử lý vòng đời được gọi sau khi hủy gắn kết thành phần, hủy khung hình đang chờ thông qua `,c.jsx(t.code,{children:`this.stopFrame()`}),`. Các lớp con ghi đè `,c.jsx(t.code,{children:`onUnmounted`}),` phải gọi `,c.jsx(t.code,{children:`this.stopFrame()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lập-lịch-khung-hình`,children:`Lập lịch khung hình`}),`
`,c.jsx(t.h4,{id:`startframe`,children:c.jsx(t.code,{children:`startFrame`})}),`
`,c.jsxs(t.p,{children:[`Lập lịch một hàm gọi lại khung hình hoạt ảnh sau khi hủy khung hình đang chờ trước đó. Bỏ qua an toàn trong môi trường SSR khi `,c.jsx(t.code,{children:`isDomRuntime()`}),` trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: FrameRequestCallback`}),` — Hàm được gọi ở khung hình hoạt ảnh tiếp theo, nhận tham số thời gian `,c.jsx(t.code,{children:`DOMHighResTimeStamp`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class ScrollTracker extends FrameAbstract {
  scheduleMeasure(onMeasure: (timestamp: number) => void): void {
    this.startFrame((time) => {
      onMeasure(time)
    })
  }
}
`})}),`
`,c.jsx(t.h4,{id:`stopframe`,children:c.jsx(t.code,{children:`stopFrame`})}),`
`,c.jsxs(t.p,{children:[`Hủy hàm gọi lại khung hình hoạt ảnh đang chờ hiện tại thông qua `,c.jsx(t.code,{children:`cancelAnimationFrame`}),` (khi `,c.jsx(t.code,{children:`isDomRuntime()`}),` là `,c.jsx(t.code,{children:`true`}),`) và đặt lại `,c.jsx(t.code,{children:`frameId`}),` về `,c.jsx(t.code,{children:`undefined`}),`. An toàn khi gọi nhiều lần lúc không có khung hình nào đang chờ.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class FieldMeasurement extends FrameAbstract {
  override readonly onUnmounted = (): void => {
    this.stopFrame()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc-và-kế-thừa`,children:`Kiến trúc và kế thừa`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FrameAbstract`}),` cung cấp trường được bảo vệ `,c.jsx(t.code,{children:`frameId?: number`}),` và phối hợp trực tiếp với bộ điều phối vòng đời `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động giải phóng`}),`: các lớp con không ghi đè `,c.jsx(t.code,{children:`onUnmounted`}),` (như `,c.jsx(t.code,{children:`ControlAbstract`}),`) tự động kế thừa `,c.jsx(t.code,{children:`FrameAbstract.onUnmounted`}),` để hủy các khung hình đang chờ khi hủy thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp bổ sung ở lớp con`}),`: các lớp con ghi đè `,c.jsx(t.code,{children:`onUnmounted`}),` để gỡ trình lắng nghe hoặc trình theo dõi bổ sung (như `,c.jsx(t.code,{children:`FieldSize`}),`) bắt buộc phải gọi `,c.jsx(t.code,{children:`this.stopFrame()`}),` bên trong hàm `,c.jsx(t.code,{children:`onUnmounted`}),` của mình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng lặp khung hình đệ quy`}),`: do `,c.jsx(t.code,{children:`frameId`}),` được xóa trước khi `,c.jsx(t.code,{children:`callback(time)`}),` chạy, lớp con có thể gọi an toàn `,c.jsx(t.code,{children:`this.startFrame(...)`}),` bên trong hàm gọi lại để ổn định bố cục qua nhiều khung hình.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};