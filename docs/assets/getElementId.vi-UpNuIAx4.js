import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/getElementId - Lấy hoặc gán ID phần tử`}),`
`,c.jsx(n.h1,{id:`getelementid`,children:c.jsx(n.code,{children:`getElementId`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`id`}),` của một phần tử DOM được chỉ định. Nếu phần tử tồn tại nhưng không có thuộc tính `,c.jsx(n.code,{children:`id`}),`, hàm sẽ tự động tạo một mã định danh duy nhất, gán nó cho phần tử và trả về mã đó. Khi truyền vào đối tượng `,c.jsx(n.code,{children:`Window`}),`, mã định danh sẽ được lấy từ hoặc gán cho `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Ngoài ra, hàm cho phép đính kèm một bộ chọn CSS vào chuỗi trả về, để bạn có thể sử dụng ngay kết quả dưới dạng một bộ chọn kết hợp (ví dụ: `,c.jsx(n.code,{children:`"#id-123456 .child-class"`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Trong chế độ CSS này, chỉ ID phần tử được escape bằng `,c.jsx(n.code,{children:`CSS.escape`}),`; hậu tố bộ chọn được giữ nguyên. Khi không có hậu tố, hàm trả về ID gốc không thay đổi cho tham chiếu DOM và ARIA.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Phần tử DOM, đối tượng `,c.jsx(n.code,{children:`Window`}),`, chuỗi chọn hoặc `,c.jsx(n.code,{children:`null`}),` để lấy ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector?: string`}),` — Chuỗi tùy chọn sẽ được gắn vào giá trị ID trả về (chẳng hạn như các lớp giả hoặc bộ chọn phần tử con).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi ID của phần tử, hoặc một chuỗi ID mới được tạo ra nếu không tìm thấy phần tử.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementId } from '@dxtmisha/functional-basic'

// Phần tử không có ID
const div = document.createElement('div')
console.log(div.id) // ''

const id = getElementId(div)
console.log(id) // Ví dụ: 'id-100000'
console.log(div.id) // 'id-100000' (được gán tự động)

// Sử dụng bộ chọn bổ sung
const selector = getElementId(div, ' > span.active')
console.log(selector) // '#id-100000 > span.active'
`})}),`
`,c.jsx(n.h2,{id:`initgetelementid`,children:c.jsx(n.code,{children:`initGetElementId`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo hàm để sử dụng trong môi trường SSR với hàm lắng nghe tạo ID tùy chỉnh (`,c.jsx(n.code,{children:`newListener: () => string | number | Undefined`}),`). Điều này là cần thiết để đảm bảo tính đồng bộ của các ID được tạo ra giữa máy chủ và máy khách. Nếu không có listener nào được đăng ký, bộ đếm cách ly qua `,c.jsx(n.code,{children:`ServerStorage`}),` (`,c.jsx(n.code,{children:`id-100000`}),`) sẽ được sử dụng.`]}),`
`,c.jsxs(n.p,{children:[`Khi sử dụng `,c.jsx(n.strong,{children:`Vue 3.5+`}),`, khuyến nghị sử dụng hàm `,c.jsx(n.code,{children:`useId()`}),` có sẵn.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useId } from 'vue'
import { initGetElementId, resetGetElementId } from '@dxtmisha/functional-basic'

// Khởi tạo (ví dụ: trong một plugin hoặc thành phần gốc)
initGetElementId(() => useId())

// Đặt lại listener khi cần (ví dụ: trong kiểm thử)
resetGetElementId()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};