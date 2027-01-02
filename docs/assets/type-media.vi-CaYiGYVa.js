import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Tính tương thích (media, container)`}),`
`,c.jsx(t.h1,{id:`tính-tương-thích-media-container`,children:`Tính tương thích (media, container)`}),`
`,c.jsxs(t.p,{children:[`Các loại cấu trúc `,c.jsx(t.code,{children:`media`}),` và `,c.jsx(t.code,{children:`container`}),` điều phối việc khởi tạo các quy tắc thích nghi (`,c.jsx(t.code,{children:`@media`}),` và `,c.jsx(t.code,{children:`@container`}),`). Chúng cho phép co giãn giao diện linh hoạt dựa trên kích thước khung nhìn (viewport) hoặc giới hạn của khối cha (parent block).`]}),`
`,c.jsx(t.p,{children:`Hệ thống phân tách làm bốn dạng thức thích nghi chủ đạo, được tích hợp sâu với các điểm dừng (breakpoints) của thiết kế:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`media`}),`: Khởi tạo điều kiện `,c.jsx(t.code,{children:`min-width`}),` (từ điểm chỉ định trở lên). Nếu truyền hai giá trị (ví dụ `,c.jsx(t.code,{children:`sm,md`}),`), hệ thống sẽ tạo dải giới hạn `,c.jsx(t.code,{children:`(min-width: ...) and (max-width: ...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`media-max`}),`: Khởi tạo điều kiện `,c.jsx(t.code,{children:`max-width`}),`. Hệ thống tự động trừ đi `,c.jsx(t.code,{children:`1px`}),` từ giá trị breakpoint để tránh xung đột render tại ranh giới chính xác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`container`}),` / `,c.jsx(t.strong,{children:`container-max`}),`: Vận hành tương tự media query nhưng xuất ra các quy tắc `,c.jsx(t.code,{children:`@container`}),`, cho phép phần tử co giãn theo kích thước của khối cha. Yêu cầu phần tử cha phải được thiết lập `,c.jsx(t.code,{children:`container-type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Truy vấn thích ứng có thể được thiết lập thông qua phím tắt sử dụng ký tự phân tách `,c.jsx(t.code,{children:`|`}),` (ví dụ: `,c.jsx(t.code,{children:`media-max|md`}),`) hoặc khai báo tường minh qua thuộc tính `,c.jsx(t.code,{children:`_type`}),`. Giá trị (`,c.jsx(t.code,{children:`value`}),`) chấp nhận cả các điểm dừng được định danh trong hệ thống thiết kế (md, lg) lẫn các đơn vị CSS thô (768px).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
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
`,c.jsx(t.h3,{id:`tạo-nhóm-thích-ứng-media-group`,children:`Tạo nhóm thích ứng (Media Group)`}),`
`,c.jsxs(t.p,{children:[`Các loại đặc biệt `,c.jsx(t.code,{children:`media-group`}),`, `,c.jsx(t.code,{children:`media-max-group`}),`, `,c.jsx(t.code,{children:`container-group`}),`, và `,c.jsx(t.code,{children:`container-max-group`}),` cho phép tự động tạo ra một tập hợp các quy tắc thích ứng cho tất cả các điểm dừng (breakpoints) có sẵn được định nghĩa trong hệ thống.`]}),`
`,c.jsx(t.p,{children:`Điều này giúp loại bỏ việc phải viết thủ công từng truy vấn media khi logic thích ứng giống nhau cho các kích thước khác nhau nhưng cần được đóng gói vào các bộ chọn (selectors) riêng biệt.`}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Ví dụ cấu hình (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "group|icon": {
      "_type": "media-group",
      "padding": "8px"
    }
  }
}
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Kết quả Biên dịch (SCSS):`}),`
Khi sử dụng `,c.jsx(t.code,{children:`media-group`}),`, hệ thống sẽ tạo ra các lớp lồng nhau cho mỗi breakpoint bằng cách thêm hậu tố (ví dụ: `,c.jsx(t.code,{children:`iconSm`}),`, `,c.jsx(t.code,{children:`iconMd`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  &--iconSm { @media (min-width: 640px) { padding: 8px; } }
  &--iconMd { @media (min-width: 768px) { padding: 8px; } }
  &--iconLg { @media (min-width: 1024px) { padding: 8px; } }
  // và cứ thế cho tất cả các breakpoints...
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};