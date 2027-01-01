import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/3. Figma/3. Quản lý vùng chọn`}),`
`,c.jsx(t.h1,{id:`quản-lý-vùng-chọn`,children:`Quản lý vùng chọn`}),`
`,c.jsx(t.p,{children:`Hệ thống vùng chọn cung cấp sự kết nối giữa canvas Figma và giao diện plugin. Nó cho phép ứng dụng phản ứng với các hành động của người dùng trong trình chỉnh sửa và quản lý tiêu điểm theo chương trình.`}),`
`,c.jsx(t.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`Về phía mã của plugin, cần phải khởi tạo các cơ chế đồng bộ hóa và, nếu cần, sử dụng các hàm để lấy nét theo chương trình.`}),`
`,c.jsx(t.h4,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Gọi một trong các hàm tùy thuộc vào mức độ kiểm soát yêu cầu:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`setupFrameSelection()`})}),` — Được khuyến nghị. Thiết lập giao tiếp hai chiều (theo dõi + chọn theo chương trình từ UI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`makeFigmaFrameSelection()`})}),` — Chỉ thiết lập theo dõi các thay đổi trên canvas Figma (Backend -> UI).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Được gọi một lần khi khởi động plugin
setupFrameSelection()
`})}),`
`,c.jsx(t.h4,{id:`quản-lý-theo-chương-trình`,children:`Quản lý theo chương trình`}),`
`,c.jsx(t.p,{children:`Nếu bạn cần chọn một đối tượng và lấy nét camera vào đối tượng đó trực tiếp từ mã backend:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toFrameSelection } from '@dxtmisha/figma-code'

await toFrameSelection('12:34')
`})}),`
`,c.jsx(t.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`Các công cụ để lấy dữ liệu vùng chọn hiện tại và ra lệnh thay đổi từ giao diện plugin.`}),`
`,c.jsx(t.h4,{id:`sử-dụng-phản-hồi-vue`,children:`Sử dụng phản hồi (Vue)`}),`
`,c.jsxs(t.p,{children:[`Cách thuận tiện nhất là thông qua `,c.jsx(t.code,{children:`useFigmaFrameSelection`}),` composable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { 
  selection,    // Danh sách các frame được chọn (ComputedRef)
  setSelection, // Phương thức thay đổi vùng chọn: setSelection(id)
  loading       // Trạng thái tải
} = useFigmaFrameSelection()
`})}),`
`,c.jsx(t.h4,{id:`điều-khiển-trực-tiếp-javascript`,children:`Điều khiển trực tiếp (JavaScript)`}),`
`,c.jsx(t.p,{children:`Nếu bạn không sử dụng Vue, bạn có thể gửi lệnh hoặc đăng ký thay đổi thủ công:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sendFrameSelection, fetchFrameSelection } from '@dxtmisha/figma'

// Thay đổi vùng chọn
sendFrameSelection('12:34')

// Đăng ký thay đổi thủ công
fetchFrameSelection((selection) => {
  console.log('Vùng chọn hiện tại:', selection)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};