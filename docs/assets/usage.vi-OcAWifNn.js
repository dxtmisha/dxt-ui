import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/1. Sử dụng Thuộc tính`}),`
`,c.jsx(t.h1,{id:`sử-dụng-thuộc-tính-cơ-bản`,children:`Sử dụng Thuộc tính Cơ bản`}),`
`,c.jsxs(t.p,{children:[`Các mixin thuộc tính cơ bản là công cụ chính của bạn để áp dụng màu sắc cho các thành phần (components) UI. Thay vì viết thuộc tính CSS thông thường như `,c.jsx(t.code,{children:`color: black;`}),`, bạn sẽ gọi:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-text {
  @include styles.color(#000000);
}
`})}),`
`,c.jsx(t.p,{children:`Cách tiếp cận này đảm bảo rằng màu sắc được phân tích chính xác thành các kênh RGB và các biến độ mờ hệ thống cần thiết được tạo cũng như áp dụng định dạng cho thành phần.`}),`
`,c.jsx(t.h2,{id:`các-base-mixin-hiện-có`,children:`Các Base Mixin hiện có`}),`
`,c.jsx(t.p,{children:`Các mixin chính hoạt động theo cùng một cơ chế. Tất cả các mixin này đều chấp nhận các tham số chung (màu sắc và độ mờ) được mô tả chi tiết dưới đây:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`color()`}),` — dành cho màu văn bản (`,c.jsx(t.code,{children:`color`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`backgroundColor()`}),` — dành cho màu nền (`,c.jsx(t.code,{children:`background-color`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-background`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`borderColor()`}),` — dành cho màu viền ngoài (`,c.jsx(t.code,{children:`border-color`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-border`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outlineColor()`}),` — dành cho màu viền bao (`,c.jsx(t.code,{children:`outline-color`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-outline`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fill()`}),` — dành cho màu tô của các phần tử vector (`,c.jsx(t.code,{children:`fill`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-fill`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stroke()`}),` — dành cho nét vẽ của các phần tử vector (`,c.jsx(t.code,{children:`stroke`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-stroke`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gradient()`}),` — dành cho màu rắn áp dụng cho các thuộc tính yêu cầu hình ảnh (`,c.jsx(t.code,{children:`background-image`}),`). Biến hệ thống: `,c.jsx(t.code,{children:`--sys-gradient`}),`.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`tham-số-color`,children:[`Tham số `,c.jsx(t.code,{children:`$color`})]}),`
`,c.jsx(t.p,{children:`Tất cả các mixin này đều chấp nhận một biến màu làm tham số đầu tiên, có thể thuộc một trong ba loại sau:`}),`
`,c.jsx(t.h4,{id:`1-màu-cụ-thể-hex-rgb-hoặc-biến-css`,children:`1. Màu cụ thể (HEX, RGB hoặc Biến CSS)`}),`
`,c.jsxs(t.p,{children:[`Thường xuyên nhất, bạn sẽ truyền vào màu từ hệ thống thiết kế của chúng ta bằng hàm `,c.jsx(t.code,{children:`styles.getColor('color-name')`}),`, các giá trị HEX cơ bản hoặc biến CSS tuỳ chỉnh `,c.jsx(t.code,{children:`var(--my-color)`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  @include styles.backgroundColor(styles.getColor('surface'));
  @include styles.color(#333333);
}
`})}),`
`,c.jsxs(t.h4,{id:`2-giá-trị-đặc-biệt-as-color`,children:[`2. Giá trị Đặc biệt `,c.jsx(t.code,{children:`'as-color'`})]}),`
`,c.jsxs(t.p,{children:[`Điều gì xảy ra nếu bạn cần viền, đường bao hoặc màu nền khớp chính xác với màu văn bản hệ thống hiện tại (`,c.jsx(t.code,{children:`--sys-color`}),`)? Bạn có thể truyền vào chuỗi `,c.jsx(t.code,{children:`'as-color'`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button-outline {
  // Văn bản trở thành màu xanh lam
  @include styles.color(styles.getColor('primary'));
  
  // Viền sẽ tự động đổi màu xanh lam từ --sys-color
  @include styles.borderColor('as-color');
}
`})}),`
`,c.jsxs(t.p,{children:[`Đây là một công cụ mạnh mẽ để tạo các thành phần thay đổi toàn bộ tông màu của chúng (văn bản + viền + biểu tượng) chỉ bằng cách sửa đổi biến `,c.jsx(t.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(t.h4,{id:`3-giá-trị-đặc-biệt-init`,children:[`3. Giá trị Đặc biệt `,c.jsx(t.code,{children:`'init'`})]}),`
`,c.jsxs(t.p,{children:[`Truyền `,c.jsx(t.code,{children:`'init'`}),` được sử dụng khi bạn cần `,c.jsx(t.strong,{children:`ép cập nhật`}),` thuộc tính mà không thay đổi màu cơ bản. Ví dụ, nếu độ mờ (`,c.jsx(t.code,{children:`--sys-color-opacity`}),`) đã được thay đổi trực tiếp qua CSS và bạn muốn trình duyệt áp dụng lại thuộc tính `,c.jsx(t.code,{children:`color`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.text-reset {
  @include styles.color('init');
}
`})}),`
`,c.jsxs(t.h3,{id:`quản-lý-độ-mờ-opacity`,children:[`Quản lý Độ mờ (`,c.jsx(t.code,{children:`$opacity`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Tham số thứ hai của các mixin là `,c.jsx(t.code,{children:`$opacity`}),`. Nó cho phép bạn kiểm soát độ mờ lúc ban đầu của thành phần.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.text-faded {
  // Văn bản có độ mờ 50%
  @include styles.color(#000000, 0.5);
}
`})}),`
`,c.jsxs(t.p,{children:[`Nếu bạn truyền `,c.jsx(t.code,{children:`null`}),` (hoặc không truyền), độ mờ mặc định sẽ được lấy từ biến hệ thống tiêu chuẩn.
Bạn cũng có thể chèn một biến CSS nếu độ mờ cần thay đổi động:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.dynamic-fade {
  @include styles.backgroundColor(#ff0000, var(--custom-opacity));
}
`})}),`
`,c.jsxs(t.h2,{id:`làm-việc-với-biến-cục-bộ-colorsys`,children:[`Làm việc với Biến Cục bộ: `,c.jsx(t.code,{children:`colorSys`})]}),`
`,c.jsxs(t.p,{children:[`Đôi khi, bạn cần lưu trữ một màu vào một biến mà không áp dụng nó trực tiếp vào một thuộc tính (ví dụ, để chuyển màu cho một thành phần con). Bạn có thể dùng `,c.jsx(t.code,{children:`colorSys`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.parent {
  // Đặt giá trị --sys-color và --sys-color-opacity: 0.8
  @include styles.colorSys('color', #ff0000, 0.8);
}
`})}),`
`,c.jsxs(t.p,{children:[`Tham số đầu tiên là "tên thuộc tính", sẽ trở thành số đuôi trong biến `,c.jsx(t.code,{children:`--sys-[name]`}),`. Màu này sau đó có thể được áp dụng với các thành phần dạng nút con bằng cách sử dụng `,c.jsx(t.code,{children:`color('init')`}),` hoặc đưa vào dưới định dạng CSS như `,c.jsx(t.code,{children:`rgba(var(--sys-color), 1)`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};