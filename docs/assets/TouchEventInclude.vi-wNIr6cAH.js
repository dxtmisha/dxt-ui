import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/TouchEventInclude - Trình xử lý cử chỉ chạm và chuột`}),`
`,c.jsx(n.h1,{id:`lớp-toucheventinclude`,children:`Lớp TouchEventInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`TouchEventInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` xử lý cử chỉ kéo chạm và chuột với phát hiện hướng vuốt đối xứng (ngưỡng `,c.jsx(n.code,{children:`±80px`}),`), đồng bộ hóa biến CSS (`,c.jsx(n.code,{children:`--sys-touch-start-x/y`}),`, `,c.jsx(n.code,{children:`--sys-touch-move-x/y`}),`), an toàn tránh xung đột bất đồng bộ và dọn dẹp bộ hẹn giờ sạch sẽ.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ xử lý chạm và chuột thống nhất`}),` — cung cấp các đối tượng `,c.jsx(n.code,{children:`onTouch`}),` (`,c.jsx(n.code,{children:`onTouchstart`}),`, `,c.jsx(n.code,{children:`onTouchmove`}),`, `,c.jsx(n.code,{children:`onTouchend`}),`, `,c.jsx(n.code,{children:`onTouchcancel`}),`) và `,c.jsx(n.code,{children:`onMouse`}),` (`,c.jsx(n.code,{children:`onMousedown`}),`, `,c.jsx(n.code,{children:`onMousemove`}),`, `,c.jsx(n.code,{children:`onMouseup`}),`) với kiểm tra thoát sớm khi di chuyển mà chưa nhấn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện hướng đối xứng`}),` — phân loại độ lệch ngang (`,c.jsx(n.code,{children:`'left'`}),` / `,c.jsx(n.code,{children:`'right'`}),` / `,c.jsx(n.code,{children:`'none'`}),`) và dọc (`,c.jsx(n.code,{children:`'top'`}),` / `,c.jsx(n.code,{children:`'bottom'`}),` / `,c.jsx(n.code,{children:`'none'`}),`) đối xứng tại ngưỡng `,c.jsx(n.code,{children:`±80px`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đích HTML và SVG`}),` — phân giải theo `,c.jsx(n.code,{children:`Ref<HTMLElement | undefined>`}),` hoặc phần tử tổ tiên `,c.jsx(n.code,{children:`[data-touch]`}),` gần nhất từ mọi `,c.jsx(n.code,{children:`Element`}),` (bao gồm biểu tượng `,c.jsx(n.code,{children:`<svg>`}),` / `,c.jsx(n.code,{children:`<path>`}),`), đồng thời lưu đệm phần tử đang hoạt động để đặt lại sạch khi thả tay ngoài `,c.jsx(n.code,{children:`[data-touch]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn tranh chấp bất đồng bộ và đặt lại trễ`}),` — hỗ trợ hàm gọi lại `,c.jsx(n.code,{children:`move`}),` / `,c.jsx(n.code,{children:`end`}),` đồng bộ và bất đồng bộ qua `,c.jsx(n.code,{children:`executePromise`}),` cùng bộ đếm chuỗi cử chỉ đơn điệu để loại bỏ kết quả cũ; trì hoãn xóa biến CSS `,c.jsx(n.code,{children:`400ms`}),` khi `,c.jsx(n.code,{children:`end`}),` trả về `,c.jsx(n.code,{children:`false`}),` sau khi di chuyển.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Dọn dẹp tường minh (`,c.jsx(n.code,{children:`destroy()`}),`) và an toàn SSR`]}),` — bảo vệ kiểm tra DOM bằng `,c.jsx(n.code,{children:`isDomRuntime()`}),` và cung cấp `,c.jsx(n.code,{children:`destroy()`}),` để hủy bộ hẹn giờ, xóa trạng thái phản hồi và biến CSS ngay lập tức.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trình xử lý cử chỉ chạm và chuột với các hàm gọi lại vòng đời và tham chiếu phần tử đích tùy chọn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start?: (mouse: TouchEventClient, touche?: Touch) => void`}),` — Hàm gọi lại tùy chọn khi bắt đầu cử chỉ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`move?: TouchEventCallback`}),` — Hàm gọi lại đồng bộ/bất đồng bộ tùy chọn khi di chuyển; trả về `,c.jsx(n.code,{children:`false`}),` sẽ bỏ qua cập nhật `,c.jsx(n.code,{children:`--sys-touch-move-x/y`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: TouchEventCallback`}),` — Hàm gọi lại đồng bộ/bất đồng bộ tùy chọn khi kết thúc cử chỉ; trả về `,c.jsx(n.code,{children:`false`}),` sẽ trì hoãn xóa biến CSS `,c.jsx(n.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: Ref<HTMLElement | undefined>`}),` — Tham chiếu phần tử đích tùy chọn (mặc định tìm phần tử tổ tiên `,c.jsx(n.code,{children:`[data-touch]`}),` gần nhất).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TouchEventInclude`}),` — Thực thể xử lý cử chỉ đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TouchEventInclude } from '@dxtmisha/constructor'

const touchEvent = new TouchEventInclude(
  undefined,
  (_typeX, _typeY, _clientX, clientY) => clientY >= 0,
  (_typeX, typeY) => typeY !== 'bottom'
)
`})}),`
`,c.jsx(n.h3,{id:`vòng-đời-và-dọn-dẹp`,children:`Vòng đời và dọn dẹp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Tăng bộ đếm chuỗi cử chỉ, hủy bộ hẹn giờ đặt lại đang chờ, xóa tọa độ phản hồi và gỡ bỏ các thuộc tính CSS `,c.jsx(n.code,{children:`--sys-touch-*`}),` khỏi phần tử đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-phản-hồi-và-bộ-xử-lý`,children:`Thuộc tính phản hồi và bộ xử lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly touche: Ref<Touch | undefined>`}),` — Điểm chạm `,c.jsx(n.code,{children:`Touch`}),` ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly toucheMove: Ref<Touch | undefined>`}),` — Điểm chạm `,c.jsx(n.code,{children:`Touch`}),` mới nhất khi đang kéo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly mouse: Ref<TouchEventClient | undefined>`}),` — Tọa độ con trỏ ban đầu `,c.jsx(n.code,{children:`{ x, y }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly mouseMove: Ref<TouchEventClient | undefined>`}),` — Tọa độ con trỏ mới nhất `,c.jsx(n.code,{children:`{ x, y }`}),` khi đang kéo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly onTouch`}),` — Đối tượng chứa `,c.jsx(n.code,{children:`onTouchstart`}),`, `,c.jsx(n.code,{children:`onTouchmove`}),`, `,c.jsx(n.code,{children:`onTouchend`}),` và `,c.jsx(n.code,{children:`onTouchcancel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly onMouse`}),` — Đối tượng chứa `,c.jsx(n.code,{children:`onMousedown`}),`, `,c.jsx(n.code,{children:`onMousemove`}),` và `,c.jsx(n.code,{children:`onMouseup`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`toucheventtypex--toucheventtypey`,children:`TouchEventTypeX / TouchEventTypeY`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TouchEventTypeX`}),`: `,c.jsx(n.code,{children:`'left' | 'right' | 'none'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TouchEventTypeY`}),`: `,c.jsx(n.code,{children:`'top' | 'bottom' | 'none'`})]}),`
`]}),`
`,c.jsx(n.h3,{id:`toucheventclient`,children:`TouchEventClient`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`x: number`}),` — Tọa độ hoặc độ lệch theo trục ngang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`y: number`}),` — Tọa độ hoặc độ lệch theo trục dọc.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`toucheventcallback`,children:`TouchEventCallback`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`(typeX: TouchEventTypeX, typeY: TouchEventTypeY, clientX: number, clientY: number, mouse?: TouchEventClient, mouseMove?: TouchEventClient, touche?: Touch, toucheMove?: Touch) => Promise<boolean> | boolean`})}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ActionSheet`}),` khởi tạo lười `,c.jsx(n.code,{children:`TouchEventInclude`}),` khi bật `,c.jsx(n.code,{children:`touchClose`}),` và gắn `,c.jsx(n.code,{children:`onTouch`}),` lên thanh kéo vuốt trong vùng chứa có `,c.jsx(n.code,{children:`data-touch="touch"`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:"const binds = touchEvent.onTouch\n// Gắn `{ ...binds }` lên phần tử thanh kéo bên trong vùng chứa `[data-touch]`\n"})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};