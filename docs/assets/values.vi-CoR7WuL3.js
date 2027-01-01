import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/4. Giá trị`}),`
`,c.jsx(t.h1,{id:`làm-việc-với-giá-trị-value`,children:`Làm việc với giá trị (Value)`}),`
`,c.jsxs(t.p,{children:[`Trường `,c.jsx(t.code,{children:`value`}),` trong `,c.jsx(t.code,{children:`properties.json`}),` xác định nội dung cuối cùng của một thuộc tính (màu sắc, kích thước, đường dẫn, v.v.). Nội dung của `,c.jsx(t.code,{children:`value`}),` có thể là các giá trị hằng số (literals), các tham chiếu động tới các token khác hoặc các dấu hiệu hệ thống (markers).`]}),`
`,c.jsx(t.h3,{id:`hằng-số-và-kiểu-dữ-liệu`,children:`Hằng số và Kiểu dữ liệu`}),`
`,c.jsx(t.p,{children:`Hệ thống hỗ trợ các kiểu dữ liệu JSON tiêu chuẩn:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi (Strings)`}),`: `,c.jsx(t.code,{children:`"12px"`}),`, `,c.jsx(t.code,{children:`"relative"`}),`, `,c.jsx(t.code,{children:`"none"`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Số (Numbers)`}),`: `,c.jsx(t.code,{children:`24`}),`, `,c.jsx(t.code,{children:`0.5`}),` (tự động chuyển thành chuỗi khi biên dịch).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Màu sắc`}),`: Hỗ trợ các định dạng HEX:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#FFF`}),` / `,c.jsx(t.code,{children:`#FFFFFF`}),` — màu tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#FFFFFF80`}),` — màu có kênh alpha (8 ký tự).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`tham-chiếu-và-nhãn-hệ-thống-`,children:[`Tham chiếu và nhãn hệ thống (`,c.jsx(t.code,{children:`{...}`}),`)`]}),`
`,c.jsx(t.p,{children:`Bạn có thể trích xuất giá trịของ các thuộc tính khác bằng cách sử dụng dấu ngoặc nhọn. Điều này cho phép tạo ra sự phụ thuộc giữa các token.`}),`
`,c.jsx(t.h4,{id:`quy-tắc-phân-giải-đường-dẫn`,children:`Quy tắc phân giải đường dẫn:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đường dẫn tuyệt đối`}),`: `,c.jsx(t.code,{children:`{design.component.property}`}),` — chỉ định đầy đủ từ gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đường dẫn tương đối (Tự động Design)`}),`: `,c.jsx(t.code,{children:`{primary-color}`}),`. Nếu phân đoạn đầu tiên của đường dẫn không phải là tên design đã đăng ký, hệ thống sẽ tự động thêm tên design hiện tại (`,c.jsx(t.code,{children:`{current-design.primary-color}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân cấp`}),`: Hỗ trợ phân cấp vô hạn thông qua dấu chấm: `,c.jsx(t.code,{children:`{base.spacing.small}`}),`.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`nhãn-đặc-biệt-shortcuts`,children:`Nhãn đặc biệt (Shortcuts):`}),`
`,c.jsx(t.p,{children:`Các trình giữ chỗ đặc biệt được sử dụng để rút ngắn đường dẫn trong các tham chiếu:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`?`}),` — được thay thế bằng `,c.jsx(t.code,{children:`[design_hiện_tại].`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`??`}),` — được thay thế bằng `,c.jsx(t.code,{children:`[design_hiện_tại].[component_hiện_tại].`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",          // Phân giải thành {d1.primary}
    "padding": "{??base-padding}"   // Phân giải thành {d1.button.base-padding}
  }
}
`})}),`
`,c.jsx(t.p,{children:`Các nhãn này giúp viết mã cấu hình có khả năng di động cao, không bị hỏng khi đổi tên thiết kế hoặc thành phần.`}),`
`,c.jsx(t.h4,{id:`biểu-thức-và-nội-dung-hỗn-hợp`,children:`Biểu thức và nội dung hỗn hợp:`}),`
`,c.jsxs(t.p,{children:[`Trường `,c.jsx(t.code,{children:`value`}),` có thể chứa văn bản tùy ý có chứa một hoặc nhiều tham chiếu `,c.jsx(t.code,{children:`{...}`}),` bên trong. Hệ thống sẽ tìm và giải quyết từng tham chiếu trong khi vẫn giữ nguyên phần văn bản còn lại.`]}),`
`,c.jsxs(t.p,{children:[`Điều này cho phép sử dụng các tham chiếu bên trong các hàm CSS (ví dụ: `,c.jsx(t.code,{children:`calc()`}),`) hoặc kết hợp chúng với các biến CSS gốc.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
  }
}
`})}),`
`,c.jsxs(t.h3,{id:`dấu-hiệu-giá-trị-đầy-đủ-`,children:[`Dấu hiệu "Giá trị đầy đủ" (`,c.jsx(t.code,{children:`=`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Nếu một giá trị bắt đầu bằng ký tự `,c.jsx(t.code,{children:`=`}),`, trình biên dịch sẽ coi đó là "giá trị đầy đủ" (full value). Giá trị sẽ được truyền vào SCSS "nguyên bản" mà không qua bất kỳ quá trình xử lý tự động nào khác.`]}),`
`,c.jsx(t.p,{children:`Điều này hữu ích cho các hàm CSS phức tạp hoặc khi cần truyền các đường dẫn thô.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",           // Tham chiếu qua nhãn design
    "padding": "{??base-padding}",   // Tham chiếu qua nhãn component
    "width": "=calc(100% - 20px)",   // Giá trị đầy đủ (không xử lý)
    "border": "1px solid #00000030"  // HEX có độ trong suốt
  }
}
`})}),`
`,c.jsx(t.h3,{id:`các-tham-số-meta-bổ-sung`,children:`Các tham số Meta bổ sung`}),`
`,c.jsxs(t.p,{children:[`Để kiểm soát giá trị chính xác hơn, có thể sử dụng các cờ dịch vụ đặc biệt (bắt đầu bằng `,c.jsx(t.code,{children:`_`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_important: boolean`}),` — thêm chỉ thị `,c.jsx(t.code,{children:`!important`}),` vào thuộc tính trong CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullValue: boolean`}),` — tương đương lập trình của dấu hiệu `,c.jsx(t.code,{children:`=`}),`. Vô hiệu hóa việc tự động thêm đơn vị (`,c.jsx(t.code,{children:`px`}),`) và giải quyết tham chiếu `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_replace: object`}),` — cho phép thực hiện thay thế văn bản trong giá trị cuối cùng bằng biểu thức chính quy. Chấp nhận một đối tượng `,c.jsx(t.code,{children:`{ pattern, flags, replace }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_modification: boolean`}),` — kiểm soát xem thuộc tính có thể được sửa đổi trong SCSS hay không (mặc định là `,c.jsx(t.code,{children:`true`}),`). Nếu đặt thành `,c.jsx(t.code,{children:`false`}),`, thuộc tính được coi là tĩnh.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "width": { 
      "value": "100%", 
      "_important": true      // Kết quả: width: 100% !important;
    },
    "padding": { 
      "value": "16px", 
      "_replace": {           // Kết quả: padding: 16rem;
        "pattern": "px", 
        "replace": "rem", 
        "flags": "g" 
      }
    },
    "height": { 
      "value": "calc(100vh - 20px)", 
      "_fullValue": true      // Kết quả: height: calc(100vh - 20px);
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};