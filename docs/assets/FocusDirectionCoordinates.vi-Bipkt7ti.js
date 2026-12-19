import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FocusDirectionCoordinates - Trình tính tọa độ điều hướng 2D`}),`
`,c.jsx(n.h1,{id:`lớp-focusdirectioncoordinates`,children:`Lớp FocusDirectionCoordinates`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích hình học không gian`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, được `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` sử dụng để tính tọa độ tâm phần tử và tìm phần tử ứng viên gần nhất theo hướng phím mũi tên.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm không gian 2D gần nhất`}),` — tính tâm các phần tử ứng viên qua `,c.jsx(n.code,{children:`getBoundingClientRect()`}),` và chọn phần tử gần nhất theo hướng mũi tên (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowRight`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên căn chỉnh theo trục`}),` — áp dụng hệ số trọng số `,c.jsx(n.code,{children:`4`}),` cho bình phương khoảng cách vuông góc để ưu tiên các phần tử cùng hàng hoặc cùng cột hơn phần tử chéo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngưỡng lệch hướng tối thiểu`}),` — yêu cầu độ lệch tối thiểu `,c.jsx(n.code,{children:`1px`}),` dọc theo trục mục tiêu để loại bỏ các phần tử chồng lấn hoặc lệch dưới một pixel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thoát sớm tối ưu`}),` — kiểm tra hướng mũi tên hợp lệ và bộ chọn khác rỗng trước khi truy vấn DOM hoặc đọc hình học bố cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — bỏ qua đo đạc DOM an toàn và trả về `,c.jsx(n.code,{children:`undefined`}),` khi `,c.jsx(n.code,{children:`active.get()`}),` hoặc `,c.jsx(n.code,{children:`active.getElement()`}),` là `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trình tính tọa độ 2D với trình quản lý phần tử đang hoạt động và bộ chọn ứng viên.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: FocusDirectionActive<E>`}),` — Trình quản lý trạng thái phần tử con đang hoạt động để lấy phần tử hiện tại và vùng chứa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — Bộ chọn CSS khớp với các phần tử ứng viên có thể nhận tiêu điểm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FocusDirectionCoordinates<E>`}),` — Thực thể trình tính tọa độ đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive, FocusDirectionCoordinates } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(container, '.grid__item')
const coordinates = new FocusDirectionCoordinates(active, '.grid__item')
`})}),`
`,c.jsx(n.h3,{id:`tìm-kiếm-ứng-viên`,children:`Tìm kiếm ứng viên`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findNearest(direction: string): HTMLElement | undefined`}),` — Tìm và trả về phần tử ứng viên gần nhất theo hướng mũi tên (`,c.jsx(n.code,{children:`'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'`}),`), hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không có ứng viên phù hợp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`focuscoordinates`,children:`FocusCoordinates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`x: number`}),` — Tọa độ ngang của tâm phần tử hoặc hiệu tọa độ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`y: number`}),` — Tọa độ dọc của tâm phần tử hoặc hiệu tọa độ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` được khởi tạo bên trong `,c.jsx(n.code,{children:`FocusDirectionInclude`}),`, truy cập qua `,c.jsx(n.code,{children:`getCoordinates()`}),`, và điều khiển việc di chuyển theo phím mũi tên trong `,c.jsx(n.code,{children:`move()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.grid__item'
)

const nextElement = focusDirection.getCoordinates().findNearest('ArrowRight')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};