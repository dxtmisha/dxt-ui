import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/TouchEventInclude - Trình xử lý cử chỉ chạm và chuột`}),`
`,c.jsx(t.h1,{id:`lớp-toucheventinclude`,children:`Lớp TouchEventInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`TouchEventInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` xử lý cử chỉ kéo chạm và chuột với phát hiện hướng vuốt đối xứng (ngưỡng `,c.jsx(t.code,{children:`±80px`}),`), đồng bộ hóa biến CSS (`,c.jsx(t.code,{children:`--sys-touch-start-x/y`}),`, `,c.jsx(t.code,{children:`--sys-touch-move-x/y`}),`), an toàn tránh xung đột bất đồng bộ và dọn dẹp bộ hẹn giờ sạch sẽ.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ xử lý chạm và chuột thống nhất`}),` — cung cấp các đối tượng `,c.jsx(t.code,{children:`onTouch`}),` (`,c.jsx(t.code,{children:`onTouchstart`}),`, `,c.jsx(t.code,{children:`onTouchmove`}),`, `,c.jsx(t.code,{children:`onTouchend`}),`, `,c.jsx(t.code,{children:`onTouchcancel`}),`) và `,c.jsx(t.code,{children:`onMouse`}),` (`,c.jsx(t.code,{children:`onMousedown`}),`, `,c.jsx(t.code,{children:`onMousemove`}),`, `,c.jsx(t.code,{children:`onMouseup`}),`) với kiểm tra thoát sớm khi di chuyển mà chưa nhấn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện hướng đối xứng`}),` — phân loại độ lệch ngang (`,c.jsx(t.code,{children:`'left'`}),` / `,c.jsx(t.code,{children:`'right'`}),` / `,c.jsx(t.code,{children:`'none'`}),`) và dọc (`,c.jsx(t.code,{children:`'top'`}),` / `,c.jsx(t.code,{children:`'bottom'`}),` / `,c.jsx(t.code,{children:`'none'`}),`) đối xứng tại ngưỡng `,c.jsx(t.code,{children:`±80px`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ đích HTML và SVG`}),` — phân giải theo `,c.jsx(t.code,{children:`Ref<HTMLElement | undefined>`}),` hoặc phần tử tổ tiên `,c.jsx(t.code,{children:`[data-touch]`}),` gần nhất từ mọi `,c.jsx(t.code,{children:`Element`}),` (bao gồm biểu tượng `,c.jsx(t.code,{children:`<svg>`}),` / `,c.jsx(t.code,{children:`<path>`}),`), đồng thời lưu đệm phần tử đang hoạt động để đặt lại sạch khi thả tay ngoài `,c.jsx(t.code,{children:`[data-touch]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn tranh chấp bất đồng bộ và đặt lại trễ`}),` — hỗ trợ hàm gọi lại `,c.jsx(t.code,{children:`move`}),` / `,c.jsx(t.code,{children:`end`}),` đồng bộ và bất đồng bộ qua `,c.jsx(t.code,{children:`executePromise`}),` cùng bộ đếm chuỗi cử chỉ đơn điệu để loại bỏ kết quả cũ; trì hoãn xóa biến CSS `,c.jsx(t.code,{children:`400ms`}),` khi `,c.jsx(t.code,{children:`end`}),` trả về `,c.jsx(t.code,{children:`false`}),` sau khi di chuyển.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Dọn dẹp tường minh (`,c.jsx(t.code,{children:`destroy()`}),`) và an toàn SSR`]}),` — bảo vệ kiểm tra DOM bằng `,c.jsx(t.code,{children:`isDomRuntime()`}),` và cung cấp `,c.jsx(t.code,{children:`destroy()`}),` để hủy bộ hẹn giờ, xóa trạng thái phản hồi và biến CSS ngay lập tức.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình xử lý cử chỉ chạm và chuột với các hàm gọi lại vòng đời và tham chiếu phần tử đích tùy chọn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start?: (mouse: TouchEventClient, touche?: Touch) => void`}),` — Hàm gọi lại tùy chọn khi bắt đầu cử chỉ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`move?: TouchEventCallback`}),` — Hàm gọi lại đồng bộ/bất đồng bộ tùy chọn khi di chuyển; trả về `,c.jsx(t.code,{children:`false`}),` sẽ bỏ qua cập nhật `,c.jsx(t.code,{children:`--sys-touch-move-x/y`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: TouchEventCallback`}),` — Hàm gọi lại đồng bộ/bất đồng bộ tùy chọn khi kết thúc cử chỉ; trả về `,c.jsx(t.code,{children:`false`}),` sẽ trì hoãn xóa biến CSS `,c.jsx(t.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: Ref<HTMLElement | undefined>`}),` — Tham chiếu phần tử đích tùy chọn (mặc định tìm phần tử tổ tiên `,c.jsx(t.code,{children:`[data-touch]`}),` gần nhất).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TouchEventInclude`}),` — Thực thể xử lý cử chỉ đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TouchEventInclude } from '@dxtmisha/constructor'

const touchEvent = new TouchEventInclude(
  undefined,
  (_typeX, _typeY, _clientX, clientY) => clientY >= 0,
  (_typeX, typeY) => typeY !== 'bottom'
)
`})}),`
`,c.jsx(t.h3,{id:`vòng-đời-và-dọn-dẹp`,children:`Vòng đời và dọn dẹp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Tăng bộ đếm chuỗi cử chỉ, hủy bộ hẹn giờ đặt lại đang chờ, xóa tọa độ phản hồi và gỡ bỏ các thuộc tính CSS `,c.jsx(t.code,{children:`--sys-touch-*`}),` khỏi phần tử đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-phản-hồi-và-bộ-xử-lý`,children:`Thuộc tính phản hồi và bộ xử lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly touche: Ref<Touch | undefined>`}),` — Điểm chạm `,c.jsx(t.code,{children:`Touch`}),` ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly toucheMove: Ref<Touch | undefined>`}),` — Điểm chạm `,c.jsx(t.code,{children:`Touch`}),` mới nhất khi đang kéo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly mouse: Ref<TouchEventClient | undefined>`}),` — Tọa độ con trỏ ban đầu `,c.jsx(t.code,{children:`{ x, y }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly mouseMove: Ref<TouchEventClient | undefined>`}),` — Tọa độ con trỏ mới nhất `,c.jsx(t.code,{children:`{ x, y }`}),` khi đang kéo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly onTouch`}),` — Đối tượng chứa `,c.jsx(t.code,{children:`onTouchstart`}),`, `,c.jsx(t.code,{children:`onTouchmove`}),`, `,c.jsx(t.code,{children:`onTouchend`}),` và `,c.jsx(t.code,{children:`onTouchcancel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly onMouse`}),` — Đối tượng chứa `,c.jsx(t.code,{children:`onMousedown`}),`, `,c.jsx(t.code,{children:`onMousemove`}),` và `,c.jsx(t.code,{children:`onMouseup`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`toucheventtypex--toucheventtypey`,children:`TouchEventTypeX / TouchEventTypeY`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TouchEventTypeX`}),`: `,c.jsx(t.code,{children:`'left' | 'right' | 'none'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TouchEventTypeY`}),`: `,c.jsx(t.code,{children:`'top' | 'bottom' | 'none'`})]}),`
`]}),`
`,c.jsx(t.h3,{id:`toucheventclient`,children:`TouchEventClient`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`x: number`}),` — Tọa độ hoặc độ lệch theo trục ngang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`y: number`}),` — Tọa độ hoặc độ lệch theo trục dọc.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`toucheventcallback`,children:`TouchEventCallback`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`(typeX: TouchEventTypeX, typeY: TouchEventTypeY, clientX: number, clientY: number, mouse?: TouchEventClient, mouseMove?: TouchEventClient, touche?: Touch, toucheMove?: Touch) => Promise<boolean> | boolean`})}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ActionSheet`}),` khởi tạo lười `,c.jsx(t.code,{children:`TouchEventInclude`}),` khi bật `,c.jsx(t.code,{children:`touchClose`}),` và gắn `,c.jsx(t.code,{children:`onTouch`}),` lên thanh kéo vuốt trong vùng chứa có `,c.jsx(t.code,{children:`data-touch="touch"`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:"const binds = touchEvent.onTouch\n// Gắn `{ ...binds }` lên phần tử thanh kéo bên trong vùng chứa `[data-touch]`\n"})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};