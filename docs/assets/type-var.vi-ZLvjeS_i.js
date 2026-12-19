import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/types/Biến (var)`}),`
`,c.jsx(n.h1,{id:`biến-var`,children:`Biến (var)`}),`
`,c.jsxs(n.p,{children:[`Engine phân giải và xuất code properties cung cấp hai cơ chế chủ đạo nhằm thao tác Mảng CSS Custom Properties (biến hệ thống): khai báo biến minh bạch qua định danh kiểu `,c.jsx(n.code,{children:`var`}),`, và kết xuất song song mã thuộc tính CSS đi kèm cùng biến ẩn qua thiết lập cờ `,c.jsx(n.code,{children:`_var: true`}),`.`]}),`
`,c.jsxs(n.h2,{id:`khai-báo-cấu-hình-tiêu-chuẩn-type-var`,children:[`Khai báo Cấu hình Tiêu chuẩn (Type `,c.jsx(n.code,{children:`var`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Lệnh gọi thiết lập Type `,c.jsx(n.code,{children:`var`}),` (hoặc thông qua phím tắt ký tự `,c.jsx(n.code,{children:`$`}),`) trực tiếp ra lệnh cho compiler loại bỏ hoàn toàn tiến trình sinh thành thuộc tính CSS tĩnh phổ thông. Node mục tiêu sẽ được ép khung đúc toàn diện thuần túy thành CSS variable, khu biệt gọn trong Scope Module Component sở hữu.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Kế thừa Di truyền:`}),` Đặc tính Type `,c.jsx(n.code,{children:`var`}),` có khả năng lan truyền. Nếu bạn cấu hình định danh node cấp cha là `,c.jsx(n.code,{children:`var`}),` (hoặc thông qua phím tắt tiền tố `,c.jsx(n.code,{children:`$`}),`), toàn bộ các node con lồng bên trong sẽ tự động kế thừa di truyền hệ Type tương ứng. Bạn không cần thiết lập thủ công lại cụm `,c.jsx(n.code,{children:`var`}),` cho từng nhánh con cấp dưới.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "card": {
    "padding": {
      "_type": "var",
      "value": "16px"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.em,{children:[`(Sử dụng lối tắt `,c.jsx(n.code,{children:`$padding: "16px"`}),` trả về kết quả mảng y hệt mà không cần khai báo type cụ thể).`]})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  --card-padding: 16px;
}
`})}),`
`,c.jsxs(n.h2,{id:`khai-báo-luồng-song-song-cờ-_var`,children:[`Khai báo Luồng Song song (Cờ `,c.jsx(n.code,{children:`_var`}),`)`]}),`
`,c.jsx(n.p,{children:`Kiến trúc UI Component thường xuyên đòi hỏi phải định hình giao diện theo quy chuẩn CSS properties thông thường nhưng lại phải nối sâu các thông số vào một bộ khung chứa CSS variable để tiện tùy biến (nhúng giao diện Theme hoặc thay đổi trạng thái động ở Vue).`}),`
`,c.jsxs(n.p,{children:[`Giải pháp là cờ cấu hình `,c.jsx(n.code,{children:`_var: true`}),`. Tham số này bảo lưu loại hình định danh kiến trúc gốc của node (mặc định thuộc base `,c.jsx(n.code,{children:`property`}),`), đồng thời bắt buộc compiler chạy lệnh phân giải thành hai khâu kết xuất:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`Sinh biên dịch một biến Custom CSS lưu giữ chuỗi giá trị (literal string/value).`}),`
`,c.jsxs(n.li,{children:[`Dựng thiết lập Property thuộc tính CSS tĩnh nhưng được trỏ thẳng hàm để lấy dữ liệu cấp phát từ hàm `,c.jsx(n.code,{children:`var()`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "_var": true,
      "value": "blue"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  --button-background: blue;
  background: var(--button-background);
}
`})}),`
`,c.jsxs(n.p,{children:[`Triển khai cấu trúc cờ `,c.jsx(n.code,{children:`_var: true`}),` loại trừ sự lặp đi lặp lại quy trình sao chép code cứng rườm rà. Chốt chặn thiết lập đảm bảo quá trình đồng bộ code tự động khi xử lý Property tĩnh và vòng lặp gán biến nội vi ngay trong quy trình Properties.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};