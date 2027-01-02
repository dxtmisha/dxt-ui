import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/styles/color/2. Sử dụng Palette`}),`
`,c.jsx(t.h1,{id:`sử-dụng-bảng-màu-palette`,children:`Sử dụng Bảng màu (Palette)`}),`
`,c.jsxs(t.p,{children:[`Các mixin Palette là vũ khí trọng tâm để làm việc với các hệ màu sắc ngữ nghĩa và màu hệ thống trong DxtUI. Mục tiêu tối thượng của chúng là `,c.jsx(t.strong,{children:`tự động hóa khả năng định tuyến chuỗi Biến CSS (CSS variable routing)`}),`. Vai trò cung cấp khả năng hoán đổi theme giao diện màu sắc của component ngay tức thì mà không hề làm phá vỡ đi tỷ lệ tương phản sắc độ ban đầu.`]}),`
`,c.jsxs(t.p,{children:[`Khi xây dựng component thuộc hệ thống thiết kế này, thay vì gọi hàm CSS thụ động `,c.jsx(t.code,{children:`backgroundColor()`}),` thông thường, bạn mang vào trong SCSS Mixin dòng định dạng gốc thuộc họ Palette:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`@use '@dxtmisha/styles';

.my-button {
  // Áp dụng gán màu 'primary' của hệ thống
  @include styles.paletteBackground('--d1-sys-palette-primary');
}
`})}),`
`,c.jsxs(t.p,{children:[`Sức mạnh của tiền tố mixin hệ `,c.jsx(t.code,{children:`palette`}),` là để cấp chứng chỉ bảo hiểm cho việc Component này sẽ biết tự động điều hướng màu sắc theo mọi can thiệp ngoại vi - điển hình như khi bạn gán class đổi bảng màu tổng từ cấu trúc Xanh Blue sang Vàng Yellow trên một div ở ngoài.`]}),`
`,c.jsx(t.h2,{id:`các-mixin-palette-thường-trực`,children:`Các Mixin Palette Thường trực`}),`
`,c.jsxs(t.p,{children:[`Bên dưới là danh mục các hàm Mixin trung tâm có chung cấu trúc nguyên lý vận hành giống hệt nhau. Lệnh sẽ thu nạp tham số duy nhất là `,c.jsx(t.strong,{children:`một chuỗi ký tự diễn tả đích danh Biến Hệ thống CSS`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteColor()`}),` — Kéo mã màu vào Text dòng chữ (`,c.jsx(t.code,{children:`color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteBackground()`}),` — Trát màu vào khối phông Nền (`,c.jsx(t.code,{children:`background-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteBorder()`}),` — Trát màu vào Đường viền khung (`,c.jsx(t.code,{children:`border-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteOutline()`}),` — Trát màu viền khung highlight báo nét (`,c.jsx(t.code,{children:`outline-color`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteFill()`}),` — Đổ màu kín vector lõi SVG (`,c.jsx(t.code,{children:`fill`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`paletteStroke()`}),` — Viền chỉ dệt đường theo vector SVG dẻo (`,c.jsx(t.code,{children:`stroke`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-mixin-gọi-hội-đồng`,children:`Ví dụ Mixin gọi hội đồng:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card-alert {
  // Nét chữ hấp thụ gam màu 'cảnh báo Lỗi' từ hệ thống
  @include styles.paletteColor('--d1-sys-palette-error');
  
  // Khối nền tảng lót đáy thụ hưởng màu mặt phẳng (Surface)
  @include styles.paletteBackground('--d1-sys-palette-surface');
  
  // Viền biên tự nhận màu khung chìm tự nhiên
  @include styles.paletteBorder('--d1-sys-palette-outline');
}
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`luồng-giao-thông-chạy-ngầm-bằng-cách-nào-cơ-chế-rooting`,children:`Luồng Giao thông Chạy Ngầm Bằng Cách Nào? (Cơ Chế Rooting)`}),`
`,c.jsxs(t.p,{children:[`Để thông được não khi áp dụng mixin `,c.jsx(t.code,{children:`palette`}),` trong ứng dụng của mình, bạn bắt buộc cần theo dõi cách SCSS compiler đọc mảng chữ chuỗi (string) như một cỗ máy thông minh ở phần biên dịch Code ra sao. Kiến trúc được gọt giũa tỉ mỉ có nghĩa bạn tuyệt đối không phải hì hục cắm đầu gõ thêm cả thúng code CSS để Override bắt giao diện chuyển bóng.`]}),`
`,c.jsx(t.h3,{id:`bước-1-khai-báo-biến-hệ-thống-và-trị-số-trọng-lực-sángtối-shade-weights`,children:`Bước 1: Khai báo Biến Hệ thống và Trị số Trọng lực Sáng/Tối (Shade Weights)`}),`
`,c.jsxs(t.p,{children:[`Tiền đề, cuốn sổ config (`,c.jsx(t.code,{children:`properties.scss`}),`) tuyên bố các Cụm từ ngữ nghĩa (như `,c.jsx(t.code,{children:`primary`}),`) ứng với một Trị số Đo lường độ Tương phản chuẩn xác giữa màn sáng/tối.`]}),`
`,c.jsxs(t.p,{children:[`Ví dụ, ngữ nghĩa mã `,c.jsx(t.code,{children:`primary`}),` của ánh sáng trắng mặc định bám rễ vĩnh viễn ở cấp cường độ `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`600`})}),`. Do chưa đổi màu mới, cấp cường độ này đương nhiên đổ bóng sang màu Xanh Lam Basic (`,c.jsx(t.code,{children:`--d1-ref-palette-blue-600`}),`).`]}),`
`,c.jsx(t.h3,{id:`bước-2-build-hàm-trình-biên-dịch`,children:`Bước 2: Build Hàm Trình Biên Dịch`}),`
`,c.jsxs(t.p,{children:[`Đúng khoảnh khắc bạn nhập lệnh gõ `,c.jsx(t.code,{children:`paletteBackground('--d1-sys-palette-primary')`}),`, trạm gác SCSS preprocessor chẹn đứng chuỗi String này để móc ra chiếu với Danh bạ nội quy.`]}),`
`,c.jsxs(t.p,{children:[`Thay vì trả ra luôn luôn mã HEX màu Xanh Lam trơ trụi. Nó vặn vẹo dòng biến xuất ra `,c.jsx(t.strong,{children:`một cụm mã chuỗi CSS biến Fallback tầng tầng lớp lớp`}),`. Lòng cốt để Móc lốp nối cứng cường độ background của mảng đó luôn phải chĩa chính diện về chốt cường tráng `,c.jsx(t.code,{children:`600`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`/* Tóm gọn lại cho bạn dễ hình dung đoạn code cuối cùng sau compiler: */
background-color: var(--d1-palette-basic600, var(--d1-sys-palette-primary));
`})}),`
`,c.jsx(t.h3,{id:`bước-3-đánh-chặn-bẻ-lái-ngay-trong-html-dom-override`,children:`Bước 3: Đánh Chặn Bẻ Lái ngay trong HTML (DOM Override)`}),`
`,c.jsx(t.p,{children:`Thử hình dung đoạn Button bọc trên được lọt gọn vào một mảng DOM Container to đùng treo nhãn báo bảng MÀU VÀNG:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<div class="d1-palette--yellow">
  <button class="my-button">Nhấn Vô</button>
</div>
`})}),`
`,c.jsxs(t.p,{children:[`Chính cái bộ Thẻ Class `,c.jsx(t.code,{children:`.d1-palette--yellow`}),` sinh ra để vặn nọc cục biến cơ sở bơ vơ mang tên `,c.jsx(t.code,{children:`--d1-palette-basic600`}),`. Giờ phút này, `,c.jsx(t.code,{children:`basic600`}),` chệch bánh ray, chạy vào tông Vàng cấp độ `,c.jsx(t.code,{children:`600`}),` (`,c.jsx(t.code,{children:`--d1-ref-palette-yellow-600`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Chỉ nhờ cái phím còi mà cục Component đã tự quấn thân với đầu trỏ lưới liên lạc `,c.jsx(t.code,{children:`basic600`}),` thông qua dòng Mixin gốc, nền Button lập tức bơi ngay trong sắc Vàng Hoàng Gia Yellow-600.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Đẳng Cấp Của Hệ Thống:`}),`
Cường độ Màu (Shade) ghim chặt ở neo cấp `,c.jsx(t.code,{children:`600`}),`. Ngụ ý rằng bài toán mâu thuẫn Trắng-Vàng, Trắng-Xanh lam không hề bị méo hay chói mắt, khoảng trống độ Tương phải của màu đã được máy toán tự thân khắc chế cân xứng tuyệt phẩm tinh tế mọi góc độ. Coder thảnh thơi nhàn nhã tay mà không cần viết lệnh củ chuối đại loại như `,c.jsx(t.code,{children:`.d1-palette--yellow .my-button { ... }`}),` bẻ màu thủ công rườm rà - Vì đã có Auto Routing chèo lái con tàu DxtUI.`]}),`
`,c.jsx(t.h2,{id:`sự-khác-biệt-giữa-mixin-cơ-bản-và-palette`,children:`Sự khác biệt giữa Mixin cơ bản và Palette`}),`
`,c.jsx(t.p,{children:`Điều quan trọng là phải hiểu sự khác biệt cơ bản trong logic của chúng:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Mixin cơ bản (`,c.jsx(t.code,{children:`backgroundColor`}),`, `,c.jsx(t.code,{children:`color`}),`, v.v.)`]}),`
Chúng chấp nhận một `,c.jsx(t.strong,{children:`giá trị cụ thể`}),` (HEX, RGB hoặc kết quả của hàm `,c.jsx(t.code,{children:`getColor`}),`). Các mixin này thiết lập màu "nguyên trạng". Mặc dù chúng hỗ trợ độ mờ hệ thống, bản thân màu sắc vẫn ở trạng thái tĩnh. Nếu bạn truyền màu xanh lam qua `,c.jsx(t.code,{children:`getColor ('primary')`}),`, nó sẽ vẫn là màu xanh lam ngay cả khi bạn thêm lớp bảng màu vàng vào thẻ cha.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Mixin Palette (`,c.jsx(t.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(t.code,{children:`paletteColor`}),`, v.v.)`]}),`
Chúng chấp nhận một `,c.jsx(t.strong,{children:`khóa chuỗi`}),` (tên của biến hệ thống, ví dụ: `,c.jsx(t.code,{children:`'--d1-sys-palette-primary'`}),`). Các mixin này không thiết lập màu trực tiếp; thay vào đó, chúng tạo ra một `,c.jsx(t.strong,{children:`lộ trình động`}),` tới các biến bảng màu (cấp độ `,c.jsx(t.code,{children:`basic`}),`). Đây chính xác là những gì cho phép thành phần ngay lập tức "tự đổi màu" khi lớp bảng màu được thay đổi trong DOM, trong khi vẫn duy trì mức độ tương phản cần thiết.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};