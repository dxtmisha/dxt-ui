import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/# Giới thiệu`}),`
`,c.jsx(t.h1,{id:`giới-thiệu-về-thư-viện`,children:`Giới thiệu về thư viện`}),`
`,c.jsxs(t.p,{children:[`Gói `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/constructor`})}),` là lõi logic và động cơ công nghệ của hệ thống thiết kế, cung cấp hơn 110 constructor thành phần có sẵn cho Vue 3 và TypeScript.`]}),`
`,c.jsxs(t.p,{children:[`Thư viện được xây dựng theo kiến trúc `,c.jsx(t.strong,{children:`Headless UI`}),`: toàn bộ logic nghiệp vụ, quản lý trạng thái phản hồi, xử lý sự kiện, khả năng tiếp cận (WAI-ARIA) và điều hướng bàn phím đều được đóng gói độc lập bên trong các lớp constructor, hoàn toàn tách biệt khỏi kiểu dáng trực quan.`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tương-tác-với-hệ-thống-thiết-kế`,children:`Kiến trúc tương tác với hệ thống thiết kế`}),`
`,c.jsxs(t.p,{children:[`Gói `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` đóng vai trò là nền tảng cốt lõi để tạo ra các thư viện thành phần hoàn chỉnh (như `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`┌─────────────────────────────────────────────────────────────────────────┐
│                 1. Động cơ logic (@dxtmisha/constructor)                │
│  • 110+ lớp trừu tượng (Button, Modal, Input, Table, Select...)         │
│  • Khả năng tiếp cận WAI-ARIA, điều hướng bàn phím & Focus Trap         │
│  • Trạng thái phản hồi (:focus, :active, :hover, loading, disabled)     │
│  • Quản lý nhập dữ liệu, xác thực và mặt nạ nhập liệu                   │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                   2. Công cụ hỗ trợ (@dxtmisha/scripts)                 │
│  • Trình tạo dxt-ui: liên kết constructor với các design token          │
│  • Tự động tạo props.ts, styleToken.scss và xuất bản module             │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│               3. Hệ thống thiết kế (Ví dụ từ @dxtmisha/d1)              │
│  • Cấu hình design token trong src/media/ (màu sắc, phông chữ, lưới)    │
│  • Thành phần D1*.vue: sử dụng constructor và các lớp BEM               │
│  • Định kiểu SCSS: áp dụng token qua mixin của @dxtmisha/styles         │
└─────────────────────────────────────────────────────────────────────────┘
`})}),`
`,c.jsx(t.h2,{id:`ưu-điểm-cốt-lõi-khi-sử-dụng-constructor`,children:`Ưu điểm cốt lõi khi sử dụng Constructor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khả năng mở rộng Đa thiết kế (Multi-Design)`}),`: Trên cùng một lõi Constructor, bạn có thể phát triển song song nhiều bộ UI kit khác nhau (như `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, chủ đề doanh nghiệp, giao diện di động). Việc tạo thiết kế mới không cần viết lại logic cho hơn 110 thành phần — chỉ cần định nghĩa token và mã mẫu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điểm sửa lỗi tập trung (Single Point of Fix)`}),`: Mọi bản vá lỗi (giữ tiêu điểm, lỗi trên trình duyệt di động iOS/Android, phím tắt hoặc mặt nạ nhập liệu) chỉ cần sửa một lần tại lõi Constructor và tự động cập nhật đến tất cả các hệ thống thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiến hóa an toàn không lỗi hồi quy (Zero Regression)`}),`: Bổ sung tính năng mới vào Constructor giúp mở rộng khả năng của toàn bộ UI kit mà không làm hỏng giao diện. Ngược lại, việc tái thiết kế kiểu dáng hoặc đổi token không thể làm hỏng logic hành vi bên dưới (a11y, modal, xác thực).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đảm bảo khả năng tiếp cận (a11y)`}),`: Mỗi constructor đều tuân thủ đầy đủ chuẩn WAI-ARIA ngay khi khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiết kiệm chi phí bảo trì (TCO)`}),`: Logic nghiệp vụ chỉ cần kiểm thử một lần ở cấp độ Constructor. Việc kiểm thử UI kit chỉ tập trung vào giao diện và token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mã nguồn tinh gọn và phát triển thần tốc`}),`: Loại bỏ hoàn toàn mã lặp và các hàm xử lý sự kiện phức tạp — thành phần mới được tạo nhanh chóng chỉ bằng việc kết nối lớp constructor có sẵn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng--khả-năng-của-dxtmishaconstructor`,children:`Các tính năng & Khả năng của @dxtmisha/constructor`}),`
`,c.jsx(t.p,{children:`Constructor đáp ứng mọi yêu cầu cốt lõi của quá trình phát triển frontend hiện đại:`}),`
`,c.jsx(t.h3,{id:`1-biểu-mẫu-và-nhập-dữ-liệu`,children:`1. Biểu mẫu và Nhập dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trường văn bản và Mặt nạ`}),`: `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (với mã quốc gia quốc tế và tự động định dạng), `,c.jsx(t.code,{children:`InputCode`}),` (xác thực SMS/2FA), `,c.jsx(t.code,{children:`InputImage`}),` và `,c.jsx(t.code,{children:`ImageCrop`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thành phần lựa chọn`}),`: `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`SegmentControl`}),`, `,c.jsx(t.code,{children:`Chip`}),`, `,c.jsx(t.code,{children:`ChipGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hộp chọn và Menu thả xuống`}),`: `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectValue`}),`, `,c.jsx(t.code,{children:`SelectableArea`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiện ích biểu mẫu`}),`: Bộ đếm ký tự tự động (`,c.jsx(t.code,{children:`FieldCounter`}),`), thông báo xác thực (`,c.jsx(t.code,{children:`FieldMessage`}),`), nhãn thích ứng (`,c.jsx(t.code,{children:`FieldLabel`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-lớp-phủ-hộp-thoại-và-cửa-sổ-nổi`,children:`2. Lớp phủ, Hộp thoại và Cửa sổ nổi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện Modal`}),`: `,c.jsx(t.code,{children:`Modal`}),`, `,c.jsx(t.code,{children:`Dialog`}),`, `,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`ActionSheet`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cửa sổ nổi & Menu`}),`: `,c.jsx(t.code,{children:`Tooltip`}),`, `,c.jsx(t.code,{children:`Menu`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuCountry`}),`, `,c.jsx(t.code,{children:`MenuLanguage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thông báo nổi`}),`: `,c.jsx(t.code,{children:`Snackbar`}),`, `,c.jsx(t.code,{children:`SnackbarItem`}),` với hệ thống quản lý hàng đợi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cơ chế lớp phủ tích hợp`}),`: Tự động giữ tiêu điểm (Focus Trap), khóa cuộn trang nền khi mở, đóng bằng phím `,c.jsx(t.code,{children:`Escape`}),` và bấm ra ngoài (Click Outside), định vị theo điểm neo (`,c.jsx(t.code,{children:`Anchor`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-điều-hướng-và-danh-sách`,children:`3. Điều hướng và Danh sách`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu trúc điều hướng`}),`: `,c.jsx(t.code,{children:`NavigationRail`}),`, `,c.jsx(t.code,{children:`Tabs`}),`, `,c.jsx(t.code,{children:`TabsNavigation`}),`, `,c.jsx(t.code,{children:`Breadcrumbs`}),`, `,c.jsx(t.code,{children:`Pagination`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Danh sách và Khối xếp gọn`}),`: `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`List`}),`, `,c.jsx(t.code,{children:`ListMenu`}),`, `,c.jsx(t.code,{children:`ListGroup`}),`, `,c.jsx(t.code,{children:`ListItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`4-hiển-thị-dữ-liệu-và-nội-dung`,children:`4. Hiển thị dữ liệu và Nội dung`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảng dữ liệu`}),`: `,c.jsx(t.code,{children:`Table`}),`, `,c.jsx(t.code,{children:`TableFlex`}),`, `,c.jsx(t.code,{children:`TableHeaderItem`}),`, `,c.jsx(t.code,{children:`TableRecord`}),` (hỗ trợ sắp xếp, chọn hàng, cột thích ứng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chỉ báo và Khung chờ`}),`: `,c.jsx(t.code,{children:`Skeleton`}),`, `,c.jsx(t.code,{children:`Progress`}),`, `,c.jsx(t.code,{children:`ProgressBar`}),`, `,c.jsx(t.code,{children:`Badge`}),`, `,c.jsx(t.code,{children:`Avatar`}),`, `,c.jsx(t.code,{children:`Bullet`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng dữ liệu`}),`: `,c.jsx(t.code,{children:`FormattedNumber`}),`, `,c.jsx(t.code,{children:`FormattedUnit`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`5-hoạt-ảnh-cuộn-trang-và-tương-tác`,children:`5. Hoạt ảnh, Cuộn trang và Tương tác`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý cuộn`}),`: `,c.jsx(t.code,{children:`Headroom`}),`, `,c.jsx(t.code,{children:`ScrollSticky`}),`, `,c.jsx(t.code,{children:`HorizontalScroll`}),`, `,c.jsx(t.code,{children:`Scrollbar`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoạt ảnh chuyển động`}),`: `,c.jsx(t.code,{children:`MotionAxis`}),`, `,c.jsx(t.code,{children:`MotionFlip`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`, `,c.jsx(t.code,{children:`MotionSticky`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiệu ứng tương tác`}),`: `,c.jsx(t.code,{children:`Ripple`}),`, `,c.jsx(t.code,{children:`DraggableWrapper`}),`, `,c.jsx(t.code,{children:`Dropzone`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-gói-hỗ-trợ-trong-hệ-sinh-thái`,children:`Các gói hỗ trợ trong hệ sinh thái`}),`
`,c.jsx(t.p,{children:`Để hỗ trợ quy trình làm việc với constructor, hệ sinh thái cung cấp các gói chuyên biệt:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/styles`})}),` — Khung SCSS với kiến trúc token, độ mờ 2 tầng, mixin đáp ứng và bảng màu động (`,c.jsx(t.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(t.code,{children:`paletteColor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/functional`})}),` — Các composable cho Vue 3 Composition API, cách ly SSR (`,c.jsx(t.code,{children:`ServerStorage`}),`), quốc tế hóa (i18n) và trình quản lý biểu tượng vector (`,c.jsx(t.code,{children:`Icons`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/scripts`})}),` — Công cụ CLI để scaffolding thành phần (`,c.jsx(t.code,{children:`dxt-ui`}),`), đóng gói thư viện (`,c.jsx(t.code,{children:`dxt-library`}),`) và tạo tài liệu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kho-lưu-trữ-dự-án`,children:`Kho lưu trữ dự án`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};