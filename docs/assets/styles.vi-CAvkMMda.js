import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/3. Figma/5. Làm việc với Style`}),`
`,c.jsx(n.h1,{id:`làm-việc-với-style`,children:`Làm việc với Style`}),`
`,c.jsx(n.p,{children:`Hệ thống truy xuất dữ liệu style mở rộng cho phép chuyển các thông tin chi tiết (CSS, cấu trúc JSON, nội dung văn bản) từ canvas Figma đến giao diện của plugin theo yêu cầu.`}),`
`,c.jsx(n.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(n.p,{children:`Ở phía mã plugin, bạn cần khởi tạo một trình xử lý để phản hồi các yêu cầu dữ liệu từ UI.`}),`
`,c.jsx(n.h4,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Gọi hàm `,c.jsx(n.code,{children:`setupFrameStyles()`}),` một lần khi plugin bắt đầu:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setupFrameStyles } from '@dxtmisha/figma-code'

// Khởi tạo trình xử lý yêu cầu style
setupFrameStyles()
`})}),`
`,c.jsx(n.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsx(n.p,{children:`Các công cụ để gửi yêu cầu lấy style và quan sát kết quả một cách phản ứng (reactive).`}),`
`,c.jsx(n.h4,{id:`sử-dụng-phản-ứng-vue`,children:`Sử dụng Phản ứng (Vue)`}),`
`,c.jsxs(n.p,{children:[`Cách được khuyến nghị là thông qua composable `,c.jsx(n.code,{children:`useFigmaFrameStyles`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { 
  styles, // Danh sách các style đã lấy (ComputedRef)
  send    // Phương thức gửi yêu cầu: send({ ids, children })
} = useFigmaFrameStyles()

// Ví dụ yêu cầu style cho các node cụ thể
const fetchDetails = () => {
  send({ ids: ['1:10', '1:25'], children: true })
}
`})}),`
`,c.jsx(n.h4,{id:`quản-lý-trực-tiếp-javascript`,children:`Quản lý Trực tiếp (JavaScript)`}),`
`,c.jsx(n.p,{children:`Nếu bạn không sử dụng Vue, bạn có thể sử dụng các hàm cơ bản để gửi yêu cầu và đăng ký nhận phản hồi:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sendFrameStyles, fetchFrameStyles } from '@dxtmisha/figma'

// Yêu cầu style
sendFrameStyles({ ids: '1:10', children: true })

// Đăng ký nhận dữ liệu
fetchFrameStyles((data) => {
  console.log('Đã nhận dữ liệu style:', data)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};