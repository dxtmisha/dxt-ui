import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Lớp con (subclass)`}),`
`,c.jsx(r.h1,{id:`lớp-con-subclass`,children:`Lớp con (subclass)`}),`
`,c.jsxs(r.p,{children:[`Type cấu trúc `,c.jsx(r.code,{children:`subclass`}),` được sinh ra chuyên dụng để khởi tạo các thực thể mảng lồng nhau (nested element) tuân thủ quy chuẩn hình thái BEM (Block-Element-Modifier). Phân bổ Type này sẽ cưỡng chế bộ máy Compiler xuất bản dòng mã chuỗi class CSS con trực tiếp được gắn kèm đằng sau tên định danh cha gốc (Ví dụ: biên dịch vòng lặp qua cấu trúc `,c.jsx(r.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(r.p,{children:[`Giải pháp tối ưu và lả lướt nhất để sản sinh một class lồng con vĩnh viễn là sử dụng mã ký hiệu `,c.jsx(r.code,{children:`#`}),` ở tiền tố. Tuỳ nhiên đối với những cấu trúc rập khuôn cứng nhắc, thao tác cấu hình bung rộng tham số type explicit `,c.jsx(r.code,{children:`_type: "subclass"`}),` vẫn được trưng dụng đồng tâm hiệp lực. Cả hai giải pháp gen cùng một kết quả biên dịch hệ thống.`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "card": {
    "padding": "16px",
    
    "#icon": {                   // Áp dụng định danh lối tắt #
      "width": "24px"
    },
    
    "content": {                 // Phân rã cấu trúc type explicit
      "_type": "subclass",
      "display": "flex"
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`.card {
  padding: 16px;

  &__icon {
    width: 24px;
  }

  &__content {
    display: flex;
  }
}
`})}),`
`,c.jsxs(r.p,{children:[`Sức mạnh trọng tâm của dạng thức `,c.jsx(r.code,{children:`subclass`}),` đảm nhận nhiệm vụ cô lập tầm vực scope CSS. Toàn bộ code gắn Subclass đóng chốt hiện tượng tranh chấp lớp class CSS trên toàn cục, ráp chặt mối nối UI phụ tùng vào thẳng lõi gốc cha.`]})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};