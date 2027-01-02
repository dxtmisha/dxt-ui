import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FocusDirectionCoordinates - Trình tính tọa độ điều hướng 2D`}),`
`,c.jsx(t.h1,{id:`lớp-focusdirectioncoordinates`,children:`Lớp FocusDirectionCoordinates`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` là `,c.jsx(t.strong,{children:`lớp tiện ích hình học không gian`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, được `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` sử dụng để tính tọa độ tâm phần tử và tìm phần tử ứng viên gần nhất theo hướng phím mũi tên.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm không gian 2D gần nhất`}),` — tính tâm các phần tử ứng viên qua `,c.jsx(t.code,{children:`getBoundingClientRect()`}),` và chọn phần tử gần nhất theo hướng mũi tên (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowRight`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên căn chỉnh theo trục`}),` — áp dụng hệ số trọng số `,c.jsx(t.code,{children:`4`}),` cho bình phương khoảng cách vuông góc để ưu tiên các phần tử cùng hàng hoặc cùng cột hơn phần tử chéo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngưỡng lệch hướng tối thiểu`}),` — yêu cầu độ lệch tối thiểu `,c.jsx(t.code,{children:`1px`}),` dọc theo trục mục tiêu để loại bỏ các phần tử chồng lấn hoặc lệch dưới một pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thoát sớm tối ưu`}),` — kiểm tra hướng mũi tên hợp lệ và bộ chọn khác rỗng trước khi truy vấn DOM hoặc đọc hình học bố cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — bỏ qua đo đạc DOM an toàn và trả về `,c.jsx(t.code,{children:`undefined`}),` khi `,c.jsx(t.code,{children:`active.get()`}),` hoặc `,c.jsx(t.code,{children:`active.getElement()`}),` là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình tính tọa độ 2D với trình quản lý phần tử đang hoạt động và bộ chọn ứng viên.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: FocusDirectionActive<E>`}),` — Trình quản lý trạng thái phần tử con đang hoạt động để lấy phần tử hiện tại và vùng chứa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — Bộ chọn CSS khớp với các phần tử ứng viên có thể nhận tiêu điểm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FocusDirectionCoordinates<E>`}),` — Thực thể trình tính tọa độ đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive, FocusDirectionCoordinates } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(container, '.grid__item')
const coordinates = new FocusDirectionCoordinates(active, '.grid__item')
`})}),`
`,c.jsx(t.h3,{id:`tìm-kiếm-ứng-viên`,children:`Tìm kiếm ứng viên`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findNearest(direction: string): HTMLElement | undefined`}),` — Tìm và trả về phần tử ứng viên gần nhất theo hướng mũi tên (`,c.jsx(t.code,{children:`'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'`}),`), hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không có ứng viên phù hợp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`focuscoordinates`,children:`FocusCoordinates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`x: number`}),` — Tọa độ ngang của tâm phần tử hoặc hiệu tọa độ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`y: number`}),` — Tọa độ dọc của tâm phần tử hoặc hiệu tọa độ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` được khởi tạo bên trong `,c.jsx(t.code,{children:`FocusDirectionInclude`}),`, truy cập qua `,c.jsx(t.code,{children:`getCoordinates()`}),`, và điều khiển việc di chuyển theo phím mũi tên trong `,c.jsx(t.code,{children:`move()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.grid__item'
)

const nextElement = focusDirection.getCoordinates().findNearest('ArrowRight')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};