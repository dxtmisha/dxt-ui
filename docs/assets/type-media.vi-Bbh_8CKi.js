import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/types/Tính tương thích (media, container)`}),`
`,c.jsx(n.h1,{id:`tính-tương-thích-media-container`,children:`Tính tương thích (media, container)`}),`
`,c.jsxs(n.p,{children:[`Các loại cấu trúc `,c.jsx(n.code,{children:`media`}),` và `,c.jsx(n.code,{children:`container`}),` điều phối việc khởi tạo các quy tắc thích nghi (`,c.jsx(n.code,{children:`@media`}),` và `,c.jsx(n.code,{children:`@container`}),`). Chúng cho phép co giãn giao diện linh hoạt dựa trên kích thước khung nhìn (viewport) hoặc giới hạn của khối cha (parent block).`]}),`
`,c.jsx(n.p,{children:`Hệ thống phân tách làm bốn dạng thức thích nghi chủ đạo, được tích hợp sâu với các điểm dừng (breakpoints) của thiết kế:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`media`}),`: Khởi tạo điều kiện `,c.jsx(n.code,{children:`min-width`}),` (từ điểm chỉ định trở lên). Nếu truyền hai giá trị (ví dụ `,c.jsx(n.code,{children:`sm,md`}),`), hệ thống sẽ tạo dải giới hạn `,c.jsx(n.code,{children:`(min-width: ...) and (max-width: ...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`media-max`}),`: Khởi tạo điều kiện `,c.jsx(n.code,{children:`max-width`}),`. Hệ thống tự động trừ đi `,c.jsx(n.code,{children:`1px`}),` từ giá trị breakpoint để tránh xung đột render tại ranh giới chính xác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`container`}),` / `,c.jsx(n.strong,{children:`container-max`}),`: Vận hành tương tự media query nhưng xuất ra các quy tắc `,c.jsx(n.code,{children:`@container`}),`, cho phép phần tử co giãn theo kích thước của khối cha. Yêu cầu phần tử cha phải được thiết lập `,c.jsx(n.code,{children:`container-type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Truy vấn thích ứng có thể được thiết lập thông qua phím tắt sử dụng ký tự phân tách `,c.jsx(n.code,{children:`|`}),` (ví dụ: `,c.jsx(n.code,{children:`media-max|md`}),`) hoặc khai báo tường minh qua thuộc tính `,c.jsx(n.code,{children:`_type`}),`. Giá trị (`,c.jsx(n.code,{children:`value`}),`) chấp nhận cả các điểm dừng được định danh trong hệ thống thiết kế (md, lg) lẫn các đơn vị CSS thô (768px).`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "card": {
    "padding": "24px",
    
    "media-max|md": {            // Truy vấn dựa trên Viewport (media-max)
      "padding": "16px"
    },
    
    "mobile": {                  // Khai báo loại tường minh (explicit)
      "_type": "container-max",  // Truy vấn dựa trên Parent (container-max)
      "value": "400px",
      "padding": "8px"
    },
    
    "container-max|lg": {        // Phím tắt container-max
       "padding": "20px"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  padding: 24px;

  @media (max-width: 960px) {    // media-max|md
    padding: 16px;
  }

  @container (max-width: 400px) { // _type: container-max
    padding: 8px;
  }
  
  @container (max-width: 1200px) { // container-max|lg
    padding: 20px;
  }
}
`})}),`
`,c.jsx(n.h3,{id:`tạo-nhóm-thích-ứng-media-group`,children:`Tạo nhóm thích ứng (Media Group)`}),`
`,c.jsxs(n.p,{children:[`Các loại đặc biệt `,c.jsx(n.code,{children:`media-group`}),`, `,c.jsx(n.code,{children:`media-max-group`}),`, `,c.jsx(n.code,{children:`container-group`}),`, và `,c.jsx(n.code,{children:`container-max-group`}),` cho phép tự động tạo ra một tập hợp các quy tắc thích ứng cho tất cả các điểm dừng (breakpoints) có sẵn được định nghĩa trong hệ thống.`]}),`
`,c.jsx(n.p,{children:`Điều này giúp loại bỏ việc phải viết thủ công từng truy vấn media khi logic thích ứng giống nhau cho các kích thước khác nhau nhưng cần được đóng gói vào các bộ chọn (selectors) riêng biệt.`}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Ví dụ cấu hình (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "group|icon": {
      "_type": "media-group",
      "padding": "8px"
    }
  }
}
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Kết quả Biên dịch (SCSS):`}),`
Khi sử dụng `,c.jsx(n.code,{children:`media-group`}),`, hệ thống sẽ tạo ra các lớp lồng nhau cho mỗi breakpoint bằng cách thêm hậu tố (ví dụ: `,c.jsx(n.code,{children:`iconSm`}),`, `,c.jsx(n.code,{children:`iconMd`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  &--iconSm { @media (min-width: 640px) { padding: 8px; } }
  &--iconMd { @media (min-width: 768px) { padding: 8px; } }
  &--iconLg { @media (min-width: 1024px) { padding: 8px; } }
  // và cứ thế cho tất cả các breakpoints...
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};