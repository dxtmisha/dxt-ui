import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FrameAbstract - Quản lý khung hình hoạt ảnh và vòng đời`}),`
`,c.jsx(n.h1,{id:`lớp-frameabstract`,children:`Lớp FrameAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FrameAbstract`}),` là `,c.jsx(n.strong,{children:`lớp cơ sở trừu tượng`}),` kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, được thiết kế để lập lịch, hợp nhất và hủy các hàm gọi lại `,c.jsx(n.code,{children:`requestAnimationFrame`}),` kèm cơ chế tự động dọn dẹp khi thành phần bị hủy gắn kết.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất khung hình đơn`}),` — tự động hủy khung hình đang chờ trước đó mỗi khi gọi `,c.jsx(n.code,{children:`startFrame()`}),`, đảm bảo chỉ hàm gọi lại mới nhất được thực thi khi sự kiện xảy ra liên tục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động dọn dẹp khi hủy gắn kết`}),` — triển khai `,c.jsx(n.code,{children:`onUnmounted`}),` từ `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` dưới dạng thuộc tính hàm mũi tên đã ràng buộc để hủy các khung hình đang chờ khi thành phần bị gỡ bỏ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn tái nhập (Re-Entrancy)`}),` — xóa `,c.jsx(n.code,{children:`frameId`}),` ngay trước khi thực thi hàm gọi lại, cho phép hàm gọi lại lập lịch đệ quy khung hình tiếp theo mà không ghi đè `,c.jsx(n.code,{children:`frameId`}),` mới hoặc hủy nhầm khung hình vừa chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`An toàn biên ID bằng `,c.jsx(n.code,{children:`0`})]}),` — kiểm tra chặt `,c.jsx(n.code,{children:`frameId !== undefined`}),`, xử lý chính xác mã khung hình `,c.jsx(n.code,{children:`0`}),` mà không mắc lỗi kiểm tra falsy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — kiểm tra `,c.jsx(n.code,{children:`isDomRuntime()`}),` trước khi gọi `,c.jsx(n.code,{children:`requestAnimationFrame`}),` hoặc `,c.jsx(n.code,{children:`cancelAnimationFrame`}),`, tránh lỗi biến toàn cục trình duyệt khi kết xuất phía máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`override readonly onUnmounted: () => void`}),` — Hàm xử lý vòng đời được gọi sau khi hủy gắn kết thành phần, hủy khung hình đang chờ thông qua `,c.jsx(n.code,{children:`this.stopFrame()`}),`. Các lớp con ghi đè `,c.jsx(n.code,{children:`onUnmounted`}),` phải gọi `,c.jsx(n.code,{children:`this.stopFrame()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lập-lịch-khung-hình`,children:`Lập lịch khung hình`}),`
`,c.jsx(n.h4,{id:`startframe`,children:c.jsx(n.code,{children:`startFrame`})}),`
`,c.jsxs(n.p,{children:[`Lập lịch một hàm gọi lại khung hình hoạt ảnh sau khi hủy khung hình đang chờ trước đó. Bỏ qua an toàn trong môi trường SSR khi `,c.jsx(n.code,{children:`isDomRuntime()`}),` trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: FrameRequestCallback`}),` — Hàm được gọi ở khung hình hoạt ảnh tiếp theo, nhận tham số thời gian `,c.jsx(n.code,{children:`DOMHighResTimeStamp`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class ScrollTracker extends FrameAbstract {
  scheduleMeasure(onMeasure: (timestamp: number) => void): void {
    this.startFrame((time) => {
      onMeasure(time)
    })
  }
}
`})}),`
`,c.jsx(n.h4,{id:`stopframe`,children:c.jsx(n.code,{children:`stopFrame`})}),`
`,c.jsxs(n.p,{children:[`Hủy hàm gọi lại khung hình hoạt ảnh đang chờ hiện tại thông qua `,c.jsx(n.code,{children:`cancelAnimationFrame`}),` (khi `,c.jsx(n.code,{children:`isDomRuntime()`}),` là `,c.jsx(n.code,{children:`true`}),`) và đặt lại `,c.jsx(n.code,{children:`frameId`}),` về `,c.jsx(n.code,{children:`undefined`}),`. An toàn khi gọi nhiều lần lúc không có khung hình nào đang chờ.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class FieldMeasurement extends FrameAbstract {
  override readonly onUnmounted = (): void => {
    this.stopFrame()
  }
}
`})}),`
`,c.jsx(n.h2,{id:`kiến-trúc-và-kế-thừa`,children:`Kiến trúc và kế thừa`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FrameAbstract`}),` cung cấp trường được bảo vệ `,c.jsx(n.code,{children:`frameId?: number`}),` và phối hợp trực tiếp với bộ điều phối vòng đời `,c.jsx(n.code,{children:`DesignLogicAbstract`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động giải phóng`}),`: các lớp con không ghi đè `,c.jsx(n.code,{children:`onUnmounted`}),` (như `,c.jsx(n.code,{children:`ControlAbstract`}),`) tự động kế thừa `,c.jsx(n.code,{children:`FrameAbstract.onUnmounted`}),` để hủy các khung hình đang chờ khi hủy thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp bổ sung ở lớp con`}),`: các lớp con ghi đè `,c.jsx(n.code,{children:`onUnmounted`}),` để gỡ trình lắng nghe hoặc trình theo dõi bổ sung (như `,c.jsx(n.code,{children:`FieldSize`}),`) bắt buộc phải gọi `,c.jsx(n.code,{children:`this.stopFrame()`}),` bên trong hàm `,c.jsx(n.code,{children:`onUnmounted`}),` của mình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng lặp khung hình đệ quy`}),`: do `,c.jsx(n.code,{children:`frameId`}),` được xóa trước khi `,c.jsx(n.code,{children:`callback(time)`}),` chạy, lớp con có thể gọi an toàn `,c.jsx(n.code,{children:`this.startFrame(...)`}),` bên trong hàm gọi lại để ổn định bố cục qua nhiều khung hình.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};