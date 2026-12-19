import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/styles/color/1. Sử dụng Thuộc tính`}),`
`,c.jsx(n.h1,{id:`sử-dụng-thuộc-tính-cơ-bản`,children:`Sử dụng Thuộc tính Cơ bản`}),`
`,c.jsxs(n.p,{children:[`Các mixin thuộc tính cơ bản là công cụ chính của bạn để áp dụng màu sắc cho các thành phần (components) UI. Thay vì viết thuộc tính CSS thông thường như `,c.jsx(n.code,{children:`color: black;`}),`, bạn sẽ gọi:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-text {
  @include styles.color(#000000);
}
`})}),`
`,c.jsx(n.p,{children:`Cách tiếp cận này đảm bảo rằng màu sắc được phân tích chính xác thành các kênh RGB và các biến độ mờ hệ thống cần thiết được tạo cũng như áp dụng định dạng cho thành phần.`}),`
`,c.jsx(n.h2,{id:`các-base-mixin-hiện-có`,children:`Các Base Mixin hiện có`}),`
`,c.jsx(n.p,{children:`Các mixin chính hoạt động theo cùng một cơ chế. Tất cả các mixin này đều chấp nhận các tham số chung (màu sắc và độ mờ) được mô tả chi tiết dưới đây:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`color()`}),` — dành cho màu văn bản (`,c.jsx(n.code,{children:`color`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`backgroundColor()`}),` — dành cho màu nền (`,c.jsx(n.code,{children:`background-color`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-background`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`borderColor()`}),` — dành cho màu viền ngoài (`,c.jsx(n.code,{children:`border-color`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-border`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outlineColor()`}),` — dành cho màu viền bao (`,c.jsx(n.code,{children:`outline-color`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-outline`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fill()`}),` — dành cho màu tô của các phần tử vector (`,c.jsx(n.code,{children:`fill`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-fill`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stroke()`}),` — dành cho nét vẽ của các phần tử vector (`,c.jsx(n.code,{children:`stroke`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-stroke`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gradient()`}),` — dành cho màu rắn áp dụng cho các thuộc tính yêu cầu hình ảnh (`,c.jsx(n.code,{children:`background-image`}),`). Biến hệ thống: `,c.jsx(n.code,{children:`--sys-gradient`}),`.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`tham-số-color`,children:[`Tham số `,c.jsx(n.code,{children:`$color`})]}),`
`,c.jsx(n.p,{children:`Tất cả các mixin này đều chấp nhận một biến màu làm tham số đầu tiên, có thể thuộc một trong ba loại sau:`}),`
`,c.jsx(n.h4,{id:`1-màu-cụ-thể-hex-rgb-hoặc-biến-css`,children:`1. Màu cụ thể (HEX, RGB hoặc Biến CSS)`}),`
`,c.jsxs(n.p,{children:[`Thường xuyên nhất, bạn sẽ truyền vào màu từ hệ thống thiết kế của chúng ta bằng hàm `,c.jsx(n.code,{children:`styles.getColor('color-name')`}),`, các giá trị HEX cơ bản hoặc biến CSS tuỳ chỉnh `,c.jsx(n.code,{children:`var(--my-color)`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  @include styles.backgroundColor(styles.getColor('surface'));
  @include styles.color(#333333);
}
`})}),`
`,c.jsxs(n.h4,{id:`2-giá-trị-đặc-biệt-as-color`,children:[`2. Giá trị Đặc biệt `,c.jsx(n.code,{children:`'as-color'`})]}),`
`,c.jsxs(n.p,{children:[`Điều gì xảy ra nếu bạn cần viền, đường bao hoặc màu nền khớp chính xác với màu văn bản hệ thống hiện tại (`,c.jsx(n.code,{children:`--sys-color`}),`)? Bạn có thể truyền vào chuỗi `,c.jsx(n.code,{children:`'as-color'`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button-outline {
  // Văn bản trở thành màu xanh lam
  @include styles.color(styles.getColor('primary'));
  
  // Viền sẽ tự động đổi màu xanh lam từ --sys-color
  @include styles.borderColor('as-color');
}
`})}),`
`,c.jsxs(n.p,{children:[`Đây là một công cụ mạnh mẽ để tạo các thành phần thay đổi toàn bộ tông màu của chúng (văn bản + viền + biểu tượng) chỉ bằng cách sửa đổi biến `,c.jsx(n.code,{children:`--sys-color`}),`.`]}),`
`,c.jsxs(n.h4,{id:`3-giá-trị-đặc-biệt-init`,children:[`3. Giá trị Đặc biệt `,c.jsx(n.code,{children:`'init'`})]}),`
`,c.jsxs(n.p,{children:[`Truyền `,c.jsx(n.code,{children:`'init'`}),` được sử dụng khi bạn cần `,c.jsx(n.strong,{children:`ép cập nhật`}),` thuộc tính mà không thay đổi màu cơ bản. Ví dụ, nếu độ mờ (`,c.jsx(n.code,{children:`--sys-color-opacity`}),`) đã được thay đổi trực tiếp qua CSS và bạn muốn trình duyệt áp dụng lại thuộc tính `,c.jsx(n.code,{children:`color`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.text-reset {
  @include styles.color('init');
}
`})}),`
`,c.jsxs(n.h3,{id:`quản-lý-độ-mờ-opacity`,children:[`Quản lý Độ mờ (`,c.jsx(n.code,{children:`$opacity`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Tham số thứ hai của các mixin là `,c.jsx(n.code,{children:`$opacity`}),`. Nó cho phép bạn kiểm soát độ mờ lúc ban đầu của thành phần.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.text-faded {
  // Văn bản có độ mờ 50%
  @include styles.color(#000000, 0.5);
}
`})}),`
`,c.jsxs(n.p,{children:[`Nếu bạn truyền `,c.jsx(n.code,{children:`null`}),` (hoặc không truyền), độ mờ mặc định sẽ được lấy từ biến hệ thống tiêu chuẩn.
Bạn cũng có thể chèn một biến CSS nếu độ mờ cần thay đổi động:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.dynamic-fade {
  @include styles.backgroundColor(#ff0000, var(--custom-opacity));
}
`})}),`
`,c.jsxs(n.h2,{id:`làm-việc-với-biến-cục-bộ-colorsys`,children:[`Làm việc với Biến Cục bộ: `,c.jsx(n.code,{children:`colorSys`})]}),`
`,c.jsxs(n.p,{children:[`Đôi khi, bạn cần lưu trữ một màu vào một biến mà không áp dụng nó trực tiếp vào một thuộc tính (ví dụ, để chuyển màu cho một thành phần con). Bạn có thể dùng `,c.jsx(n.code,{children:`colorSys`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.parent {
  // Đặt giá trị --sys-color và --sys-color-opacity: 0.8
  @include styles.colorSys('color', #ff0000, 0.8);
}
`})}),`
`,c.jsxs(n.p,{children:[`Tham số đầu tiên là "tên thuộc tính", sẽ trở thành số đuôi trong biến `,c.jsx(n.code,{children:`--sys-[name]`}),`. Màu này sau đó có thể được áp dụng với các thành phần dạng nút con bằng cách sử dụng `,c.jsx(n.code,{children:`color('init')`}),` hoặc đưa vào dưới định dạng CSS như `,c.jsx(n.code,{children:`rgba(var(--sys-color), 1)`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};