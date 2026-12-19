import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/3. Kiểu`}),`
`,c.jsx(n.h1,{id:`kiểu-_type`,children:`Kiểu (_type)`}),`
`,c.jsxs(n.p,{children:[`Cờ `,c.jsx(n.code,{children:`_type`}),` là một tham số siêu dữ liệu (meta-parameter) cốt lõi định nghĩa mô hình xử lý kiến trúc của một node. Nó chỉ lệnh cho Engine biên dịch cách ứng xử với node hiện hành (đóng vai trò là chuỗi CSS biến variable, media query, pseudo-element, hay trạng thái BEM...). Việc xác định chuẩn xác type là nhân tố quan trọng để thiết lập mã nguồn SCSS-mixins hay TypeScript interfaces an toàn.`]}),`
`,c.jsx(n.h2,{id:`hành-vi-mặc-định--trình-tự-động-nhận-diện`,children:`Hành vi Mặc định & Trình Tự động nhận diện`}),`
`,c.jsxs(n.p,{children:[`Khi tham số `,c.jsx(n.code,{children:`_type`}),` không được gán, hệ thống sẽ tự động kích hoạt tiến trình rà soát logic ngầm định (Automatcher):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bóc tách Prefix:`}),` Engine quét tên khóa (key) để tìm kiếm các Alias (ký hiệu tắt) hoặc cấu trúc chỉ định loại cú pháp `,c.jsx(n.code,{children:`[type]|[tên_thuộc_tính]`}),`. Khi nhận diện trùng khớp, node sẽ được cài đặt tự động giá trị type tương ứng vào thuộc tính ẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sự kiện Bị Bypass (Pass-through):`}),` Cụm node nào không kèm ký hiệu định danh, giá trị tham số `,c.jsx(n.code,{children:`_type`}),` của nó được thiết lập tại mức `,c.jsx(n.code,{children:`undefined`}),`. Chúng được máy TypeScript miễn trừ xử lý cấu trúc và được bảo lưu cấu hình lọt xuyên luồng nhúng thành CSS "key-value" Properties thô đơn giản dưới nền tảng cấu hình mảng Data SCSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`mảng-thông-số-types-propertytype`,children:`Mảng Thông Số Types (PropertyType)`}),`
`,c.jsxs(n.p,{children:[`Hệ thống cung cấp sẵn một chuỗi phân bộ loại thiết lập (`,c.jsx(n.code,{children:`_type`}),`) bao quát toàn diện các điểm rơi biên dịch SCSS/TS:`]}),`
`,c.jsx(n.h3,{id:`thuộc-tính-cơ-sở--biến-số`,children:`Thuộc tính Cơ Sở & Biến số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property`}),` — Định danh tham số sẽ sinh ra là một thuộc tính vật lý CSS thông thường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`var`}),` — Cưỡng chế node phải được dịch mã chuyên biệt thành cụm biến CSS (Custom Variable).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khung-cấu-trúc-node`,children:`Khung Cấu trúc Node`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`design`}),` — Đặt tên hệ thống thiết kế cho khối dự án (nằm tại cấp độ cấu hình khung đầu).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component`}),` — Xác định tên gốc rễ của Component UI để làm khung sinh đối tượng mảng cây SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`class`}),` — Gán áp đặt cứng một cụm tên class CSS tùy biến dành riêng cho Node đang được trỏ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`theme`}),` — Quyết định phần nhánh cây properties đảm đương vai trò biên dịch ra nhóm Classes riêng của Theme hiện hành.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phân-mảng-thành-phần--modifiers-bem`,children:`Phân mảng Thành phần & Modifiers (BEM)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subclass`}),` — Đại diện cho phân vùng Class con cấp dưới (BEM element) bọc lồng tịnh tiến vào trong Block chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`state`}),` — Xác định các biến thể và trạng thái phụ của phần tử (như các BEM modifiers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`virtual`}),` — Gọi tên khai báo kết xuất chuẩn ra cấp độ Pseudo-element ảo (`,c.jsx(n.code,{children:`::before`}),`, `,c.jsx(n.code,{children:`::after`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector`}),` — Định nghĩa các thuộc tính con và pseudo-class của phần tử (ví dụ: `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`:focus`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`responsive--container-quy-mô`,children:`Responsive & Container Quy mô`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media`}),` / `,c.jsx(n.code,{children:`media-max`}),` — Ràng buộc đóng khung chỉ số cấu hình CSS bọc ngay bên trong câu truy vấn `,c.jsx(n.code,{children:`@media`}),` màn hình (theo viền min-width / max-width).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`media-group`}),` / `,c.jsx(n.code,{children:`media-max-group`}),` — Group logic túm gom quy nạp hệ số dữ liệu quy mô lớn trải qua các truy vấn Media queries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`container`}),` / `,c.jsx(n.code,{children:`container-max`}),`... — Tính năng tái thiết giao diện tương đương nhóm Media, nhưng quy chiếu theo mảng theo dõi thuộc tính khung `,c.jsx(n.code,{children:`@container`}),` gốc.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lập-đồ-animation`,children:`Lập đồ Animation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`animate`}),` — Gọi lệnh biên dịch trỏ node làm gốc cài quy chuẩn hệ thuộc tính CSS Animation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`animate-frame`}),` — Đặc định node thiết lập khung frame nhỏ cấu trúc cho bảng thông báo khung bên trong lõi `,c.jsx(n.code,{children:`@keyframes`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xử-lý-logic--link-kế-thừa`,children:`Xử lý Logic & Link kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`link`}),` — Gắn chỉ thị bóc tách dữ liệu và hợp nhất sao chép toàn bộ Properties nhắm mốc từ một element/node ngầm định khác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`link-class`}),` — Ràng buộc đường truyền móc nối element khác nhắm vào việc duy nhất để mượn vay tên CSS Class của bên đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file`}),` — Chèn địa chỉ nhúng tham kiến cấu trúc từ một file gốc Properties `,c.jsx(n.code,{children:`.json`}),` ngoại lai để hợp nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mixin`}),` — Đi kèm vai trò block hỗ trợ dùng một lần (mixin module). Tham số sẽ không lọt cửa biên dịch vào nội lực CSS vật lý xuất ra sau cùng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`scss-thâm-nhập--exclusions`,children:`SCSS Thâm nhập & Exclusions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scss`}),` — Định danh khối node thuần gen mảng phục vụ trực tiếp thư viện code SCSS thuần trong cấu trúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`root`}),` — Định vị bắt chuỗi node mang đặc quyền Global, phá vỡ mọi cấp lồng ngầm tự bốc hơi bay thẳng lên Root thông qua `,c.jsx(n.code,{children:`@at-root`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`none`}),` — Phá bỏ toàn diện dữ liệu. Node bị đóng băng, cấm vĩnh viễn lọt vào tiến trình biên dịch file hệ thống output cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`other`}),` — Mã hệ thống không phân giải nội bộ, bắt theo quy trình chém file y như Type `,c.jsx(n.code,{children:`none`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cú-pháp-rút-gọn-aliases`,children:`Cú pháp Rút Gọn (Aliases)`}),`
`,c.jsxs(n.p,{children:[`Nhằm triệt tiêu việc phải code lồng khối quá sâu hoặc trùng lặp rườm rà chuỗi khai báo `,c.jsx(n.code,{children:`{"_type": "..."}`}),` ở mỗi node, hệ thống cung cấp lối tắt cấu hình bằng cơ chế tiền tố khóa (prefix). Trình biên dịch sẽ tự động nhận diện tiền tố và gắn chuẩn `,c.jsx(n.code,{children:`_type`}),` tương ứng cho node.`]}),`
`,c.jsx(n.h3,{id:`1-phím-tắt-tiền-tố-ký-tự-symbols`,children:`1. Phím tắt Tiền tố Ký tự (SYMBOLS)`}),`
`,c.jsx(n.p,{children:`Các kiến trúc Type trọng yếu được gắn liền cùng khoá mật danh Symbol. Phép màu bắt đầu chỉ bằng cách đặt chốt ký tự này ở đầu Node String:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`var`}),`)`]}),` — Biến hệ thống (Ví dụ: `,c.jsx(n.code,{children:`"$border"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`subclass`}),`)`]}),` — Module Class con chuẩn BEM (Ví dụ: `,c.jsx(n.code,{children:`"#icon"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`state`}),`)`]}),` — Các biến thể và trạng thái phụ của phần tử (Ví dụ: `,c.jsx(n.code,{children:`"~primary"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`:`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`selector`}),`)`]}),` — Thuộc tính con và pseudo-class (Ví dụ: `,c.jsx(n.code,{children:`":hover"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`::`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`virtual`}),`)`]}),` — Phân hóa thực thể ảo Pseudo-element (Ví dụ: `,c.jsx(n.code,{children:`"::after"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`link`}),`)`]}),` — Liên kết vòng mạng dữ liệu nội tại hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@@`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`link-class`}),`)`]}),` — Trỏ cấp độ kế thừa Class kiến trúc rễ lưới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`scss`}),`)`]}),` — Vòng quy chiếu bọc ghép mảng gốc SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&&`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`root`}),`)`]}),` — Trích ly đóng khung nẩy khỏi mạng lồng tiến cấp về `,c.jsx(n.code,{children:`@at-root`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--`}),` `,c.jsxs(n.em,{children:[`(tương đương `,c.jsx(n.code,{children:`none`}),`)`]}),` — Khoá vô hiệu loại triệt để Node String tránh lọt vào chu trình Build compile mã CSS Output.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`2-cú-pháp-phân-cách-dọc-dạng-thanh-`,children:[`2. Cú pháp Phân cách Dọc dạng Thanh (`,c.jsx(n.code,{children:`|`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Với các cụm tính năng không đi kèm phím tắt cứng gán sẵn (như `,c.jsx(n.code,{children:`media`}),`, `,c.jsx(n.code,{children:`container-group`}),`), Parser quét đáp ứng thông qua cú pháp vách ngăn đứng: `,c.jsx(n.code,{children:`[type]|[tên_thuộc_tính]`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Tiền tố trái vách ranh giới thanh `,c.jsx(n.code,{children:`|`}),` được càn quét trực diện làm tham số `,c.jsx(n.code,{children:`_type`}),` duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ví dụ:`}),` Vòng khóa cấu trúc `,c.jsx(n.code,{children:`"media-group|adaptive-block"`}),` sẽ nhận lệnh xác lập ngay lập tức Type thiết đặt hệ thống là `,c.jsx(n.code,{children:`media-group`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`minh-hoạ-code-mẫu--phiên-dịch-scss`,children:`Minh Hoạ Code Mẫu / Phiên dịch SCSS`}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`File Cấu hình Đầu vào (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "padding": "12px",             // Kiểu mặc định (thuộc tính CSS tĩnh)
  
  "sm": {                        // Khai báo thủ công Type (media)
    "_type": "media",
    "padding": "16px"
  },

  "$border": "8px",              // Lối tắt: var
  
  "#icon": {                     // Lối tắt: subclass
    "width": "24px"
  },
  
  ":hover": {                    // Lối tắt: selector
    "background-color": "#aaaaaa"
  },
  
  "~primary": {                  // Lối tắt: state
    "color": "#ff0000"
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả Biên dịch Dự kiến (SCSS Output):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.component-name {
  padding: 12px;
  --sys-[component]-border: 8px;

  @media (min-width: 576px) {  /* Nhánh sm (media) */
    padding: 16px;
  }

  &__icon {                    /* Nhánh #icon (subclass) */
    width: 24px;
  }

  &:hover {                    /* Nhánh :hover (selector) */
    background-color: #aaaaaa;
  }

  &--primary {                 /* Nhánh ~primary (state) */
    color: #ff0000;
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};