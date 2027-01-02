import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/types/Biến (var)`}),`
`,c.jsx(t.h1,{id:`biến-var`,children:`Biến (var)`}),`
`,c.jsxs(t.p,{children:[`Engine phân giải và xuất code properties cung cấp hai cơ chế chủ đạo nhằm thao tác Mảng CSS Custom Properties (biến hệ thống): khai báo biến minh bạch qua định danh kiểu `,c.jsx(t.code,{children:`var`}),`, và kết xuất song song mã thuộc tính CSS đi kèm cùng biến ẩn qua thiết lập cờ `,c.jsx(t.code,{children:`_var: true`}),`.`]}),`
`,c.jsxs(t.h2,{id:`khai-báo-cấu-hình-tiêu-chuẩn-type-var`,children:[`Khai báo Cấu hình Tiêu chuẩn (Type `,c.jsx(t.code,{children:`var`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Lệnh gọi thiết lập Type `,c.jsx(t.code,{children:`var`}),` (hoặc thông qua phím tắt ký tự `,c.jsx(t.code,{children:`$`}),`) trực tiếp ra lệnh cho compiler loại bỏ hoàn toàn tiến trình sinh thành thuộc tính CSS tĩnh phổ thông. Node mục tiêu sẽ được ép khung đúc toàn diện thuần túy thành CSS variable, khu biệt gọn trong Scope Module Component sở hữu.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Kế thừa Di truyền:`}),` Đặc tính Type `,c.jsx(t.code,{children:`var`}),` có khả năng lan truyền. Nếu bạn cấu hình định danh node cấp cha là `,c.jsx(t.code,{children:`var`}),` (hoặc thông qua phím tắt tiền tố `,c.jsx(t.code,{children:`$`}),`), toàn bộ các node con lồng bên trong sẽ tự động kế thừa di truyền hệ Type tương ứng. Bạn không cần thiết lập thủ công lại cụm `,c.jsx(t.code,{children:`var`}),` cho từng nhánh con cấp dưới.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "card": {
    "padding": {
      "_type": "var",
      "value": "16px"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.em,{children:[`(Sử dụng lối tắt `,c.jsx(t.code,{children:`$padding: "16px"`}),` trả về kết quả mảng y hệt mà không cần khai báo type cụ thể).`]})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  --card-padding: 16px;
}
`})}),`
`,c.jsxs(t.h2,{id:`khai-báo-luồng-song-song-cờ-_var`,children:[`Khai báo Luồng Song song (Cờ `,c.jsx(t.code,{children:`_var`}),`)`]}),`
`,c.jsx(t.p,{children:`Kiến trúc UI Component thường xuyên đòi hỏi phải định hình giao diện theo quy chuẩn CSS properties thông thường nhưng lại phải nối sâu các thông số vào một bộ khung chứa CSS variable để tiện tùy biến (nhúng giao diện Theme hoặc thay đổi trạng thái động ở Vue).`}),`
`,c.jsxs(t.p,{children:[`Giải pháp là cờ cấu hình `,c.jsx(t.code,{children:`_var: true`}),`. Tham số này bảo lưu loại hình định danh kiến trúc gốc của node (mặc định thuộc base `,c.jsx(t.code,{children:`property`}),`), đồng thời bắt buộc compiler chạy lệnh phân giải thành hai khâu kết xuất:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Sinh biên dịch một biến Custom CSS lưu giữ chuỗi giá trị (literal string/value).`}),`
`,c.jsxs(t.li,{children:[`Dựng thiết lập Property thuộc tính CSS tĩnh nhưng được trỏ thẳng hàm để lấy dữ liệu cấp phát từ hàm `,c.jsx(t.code,{children:`var()`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "_var": true,
      "value": "blue"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  --button-background: blue;
  background: var(--button-background);
}
`})}),`
`,c.jsxs(t.p,{children:[`Triển khai cấu trúc cờ `,c.jsx(t.code,{children:`_var: true`}),` loại trừ sự lặp đi lặp lại quy trình sao chép code cứng rườm rà. Chốt chặn thiết lập đảm bảo quá trình đồng bộ code tự động khi xử lý Property tĩnh và vòng lặp gán biến nội vi ngay trong quy trình Properties.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};