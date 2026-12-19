import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/3. Figma/2. Làm việc với Frame`}),`
`,c.jsx(n.h1,{id:`làm-việc-với-frame`,children:`Làm việc với Frame`}),`
`,c.jsx(n.p,{children:`Thư viện cung cấp các công cụ để quản lý danh sách các frame trên trang Figma hiện tại và theo dõi các phần tử được chọn. Điều này cho phép bạn xây dựng các giao diện điều hướng phức tạp và hệ thống chọn hàng loạt bên trong plugin của mình.`}),`
`,c.jsx(n.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(n.p,{children:`Để đồng bộ hóa dữ liệu frame tự động, các trình xử lý tương ứng phải được khởi tạo ở phía plugin.`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames, FigmaFramesSelected } from '@dxtmisha/figma-code'

// Kích hoạt trình lắng nghe cho danh sách frame và quản lý vùng chọn
FigmaTopLevelFrames.send()
FigmaFramesSelected.send()
`})}),`
`,c.jsx(n.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsx(n.p,{children:`Dữ liệu về tất cả các frame trên trang và các công cụ để quản lý danh sách vùng chọn nội bộ của plugin có sẵn trong giao diện.`}),`
`,c.jsx(n.h3,{id:`danh-sách-frame-của-trang-vue`,children:`Danh sách Frame của trang (Vue)`}),`
`,c.jsx(n.p,{children:`Cho phép bạn lấy danh sách tất cả các frame và section tại thư mục gốc của trang hiện tại kèm theo ảnh chụp màn hình.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaUiFrames } from '@dxtmisha/figma-ref'

const { frames, loading } = useFigmaUiFrames()

/* frames.value chứa danh sách các đối tượng:
  {
    id: string,
    name: string,
    image: Uint8Array | string // Ảnh chụp màn hình JPG
  }
*/
`})}),`
`,c.jsx(n.h3,{id:`các-phần-tử-được-chọn-trong-plugin-vue`,children:`Các phần tử được chọn trong Plugin (Vue)`}),`
`,c.jsx(n.p,{children:`Một cơ chế để theo dõi và sửa đổi danh sách các phần tử "được chọn" trong giao diện của plugin. Trạng thái này được duy trì trên toàn cầu ở cấp độ phiên plugin.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { 
  selected,       // Danh sách ID các frame được chọn
  isSelected,     // Hàm kiểm tra: isSelected(id)
  toggleSelected, // Hàm chuyển đổi: toggleSelected(id, boolean)
} = useFigmaUiSelected()

// Ví dụ sử dụng:
const active = isSelected('1:123')
const toggle = () => toggleSelected('1:123', !active.value)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};