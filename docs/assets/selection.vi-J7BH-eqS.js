import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/3. Figma/3. Quản lý vùng chọn`}),`
`,c.jsx(n.h1,{id:`quản-lý-vùng-chọn`,children:`Quản lý vùng chọn`}),`
`,c.jsx(n.p,{children:`Hệ thống vùng chọn cung cấp sự kết nối giữa canvas Figma và giao diện plugin. Nó cho phép ứng dụng phản ứng với các hành động của người dùng trong trình chỉnh sửa và quản lý tiêu điểm theo chương trình.`}),`
`,c.jsx(n.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(n.p,{children:`Về phía mã của plugin, cần phải khởi tạo các cơ chế đồng bộ hóa và, nếu cần, sử dụng các hàm để lấy nét theo chương trình.`}),`
`,c.jsx(n.h4,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:`Gọi một trong các hàm tùy thuộc vào mức độ kiểm soát yêu cầu:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`setupFrameSelection()`})}),` — Được khuyến nghị. Thiết lập giao tiếp hai chiều (theo dõi + chọn theo chương trình từ UI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`makeFigmaFrameSelection()`})}),` — Chỉ thiết lập theo dõi các thay đổi trên canvas Figma (Backend -> UI).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Được gọi một lần khi khởi động plugin
setupFrameSelection()
`})}),`
`,c.jsx(n.h4,{id:`quản-lý-theo-chương-trình`,children:`Quản lý theo chương trình`}),`
`,c.jsx(n.p,{children:`Nếu bạn cần chọn một đối tượng và lấy nét camera vào đối tượng đó trực tiếp từ mã backend:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toFrameSelection } from '@dxtmisha/figma-code'

await toFrameSelection('12:34')
`})}),`
`,c.jsx(n.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsx(n.p,{children:`Các công cụ để lấy dữ liệu vùng chọn hiện tại và ra lệnh thay đổi từ giao diện plugin.`}),`
`,c.jsx(n.h4,{id:`sử-dụng-phản-hồi-vue`,children:`Sử dụng phản hồi (Vue)`}),`
`,c.jsxs(n.p,{children:[`Cách thuận tiện nhất là thông qua `,c.jsx(n.code,{children:`useFigmaFrameSelection`}),` composable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { 
  selection,    // Danh sách các frame được chọn (ComputedRef)
  setSelection, // Phương thức thay đổi vùng chọn: setSelection(id)
  loading       // Trạng thái tải
} = useFigmaFrameSelection()
`})}),`
`,c.jsx(n.h4,{id:`điều-khiển-trực-tiếp-javascript`,children:`Điều khiển trực tiếp (JavaScript)`}),`
`,c.jsx(n.p,{children:`Nếu bạn không sử dụng Vue, bạn có thể gửi lệnh hoặc đăng ký thay đổi thủ công:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sendFrameSelection, fetchFrameSelection } from '@dxtmisha/figma'

// Thay đổi vùng chọn
sendFrameSelection('12:34')

// Đăng ký thay đổi thủ công
fetchFrameSelection((selection) => {
  console.log('Vùng chọn hiện tại:', selection)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};