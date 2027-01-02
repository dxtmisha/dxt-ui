import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Pseudo-classes và pseudo-elements (selector, virtual)`}),`
`,c.jsx(t.h1,{id:`pseudo-classes-và-pseudo-elements-selector-virtual`,children:`Pseudo-classes và pseudo-elements (selector, virtual)`}),`
`,c.jsxs(t.p,{children:[`Loại cấu trúc `,c.jsx(t.code,{children:`selector`}),` và `,c.jsx(t.code,{children:`virtual`}),` được dọn đường để xử lý tạo kiểu cho các trạng thái chuẩn của trình duyệt (cụ thể là các pseudo-class như `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:focus`}),` rẽ nhánh kèm chuỗi pseudo-element giả như `,c.jsx(t.code,{children:`::before`}),`, `,c.jsx(t.code,{children:`::after`}),`). Bộ Compiler sẽ ngầm ghim dính bộ thuộc tính này ngược vào block cha với cú pháp SCSS siêu kinh điển (`,c.jsx(t.code,{children:`&:`}),` và `,c.jsx(t.code,{children:`&::`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Lập trình viên có thể khai báo chúng qua shortcut cấp tốc `,c.jsx(t.code,{children:`:`}),` (dành cho selector) và `,c.jsx(t.code,{children:`::`}),` (dành cho virtual element). Hơn nữa, gần như toàn bộ kho từ khóa phổ thông của CSS (như `,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`before`}),`) đều được trí tuệ nhân tạo của code bộ biên dịch nhận diện tự động mà không cần mồi sẵn một prefix nào cả.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Đối với pseudo-elements (`,c.jsx(t.code,{children:`virtual`}),`), compiler sẽ tự động chèn sẵn tham số gốc `,c.jsx(t.code,{children:`content: ""`}),` vào tệp CSS, lập trình viên không cần mất công khai báo thủ công.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "12px",
    
    ":hover": {                  // Pseudo-class cắm cờ (selector, tiền tố :)
      "opacity": "0.8"
    },
    
    "::after": {                 // Pseudo-element cắm cờ (virtual, tiền tố ::)
      "position": "absolute",
      "inset": "0"
    },
    
    "active": {                  // Khai báo tàng hình (tự động nội suy)
      "transform": "scale(0.95)"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12px;

  &:hover { opacity: 0.8; }
  
  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  
  &:active { transform: scale(0.95); }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};