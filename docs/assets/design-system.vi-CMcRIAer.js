import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/1. Hệ thống thiết kế (Design System)`}),`
`,c.jsx(n.h1,{id:`kiến-trúc-và-ưu-điểm-của-hệ-thống-thiết-kế`,children:`Kiến trúc và Ưu điểm của Hệ thống thiết kế`}),`
`,c.jsxs(n.p,{children:[`Package `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` là hạt nhân hạ tầng và bộ sinh mã (code generator) của hệ thống thiết kế `,c.jsx(n.strong,{children:`DXT UI`}),`. Nó triển khai mô hình kiến trúc tiên tiến phân tách triệt để logic hành vi trừu tượng và giao diện trực quan, tự động hóa toàn bộ quy trình khởi tạo, liên kết, định kiểu dữ liệu (typing) và tạo tài liệu cho tất cả component trong thư viện.`]}),`
`,c.jsx(n.p,{children:`Mục tiêu cốt lõi của hệ thống là cung cấp cho các nhà phát triển một quy trình tự động hóa hoàn chỉnh, loại bỏ hoàn toàn mã lặp lại (boilerplate), ngăn ngừa lỗi do con người và đảm bảo tính nhất quán xuyên suốt giữa thiết kế, kiểu dáng SCSS, logic component và TypeScript types.`}),`
`,c.jsx(n.h2,{id:`sơ-đồ-kiến-trúc`,children:`Sơ đồ Kiến trúc`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`​
 ┌──────────────────────────────────────────────┐
 │ @dxtmisha/constructor (Lõi Headless)         │
 │ • Logic, WAI-ARIA truy cập, state, focus     │
 └──────────────────────┬───────────────────────┘
                        │
                        │ + properties.json (Design tokens)
                        ▼
 ┌──────────────────────────────────────────────┐
 │ @dxtmisha/scripts (CLI: dxt-ui)              │
 │ • Phân tích token & tự động sinh mã          │
 └──────────────────────┬───────────────────────┘
                        │
      ┌─────────────────┼─────────────────┐
      ▼                 ▼                 ▼
 ┌──────────┐     ┌───────────┐     ┌───────────┐
 │ props.ts │     │styleToken │     │ D1*.vue   │
 │ TS Types │     │CSS Tokens │     │ Bản đồ BEM│
 └────┬─────┘     └─────┬─────┘     └─────┬─────┘
      │                 │                 │
      └─────────────────┼─────────────────┘
                        ▼
 ┌──────────────────────────────────────────────┐
 │ UI Component Hoàn chỉnh                      │
 │ • 100% Type-Safe & Gợi ý IDE thông minh      │
 │ • Chuẩn WAI-ARIA & Zero-Boilerplate          │
 └──────────────────────────────────────────────┘
`})}),`
`,c.jsx(n.h2,{id:`các-ưu-điểm-triển-khai-vượt-trội`,children:`Các Ưu điểm Triển khai Vượt trội`}),`
`,c.jsx(n.h3,{id:`1-phân-tách-triệt-để-logic-và-giao-diện-headless--design-system`,children:`1. Phân tách Triệt để Logic và Giao diện (Headless + Design System)`}),`
`,c.jsxs(n.p,{children:[`Toàn bộ logic hành vi (xử lý bàn phím, bẫy focus, thuật toán vị trí, khả năng truy cập ARIA, đồng bộ trạng thái) được đóng gói hoàn toàn trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dễ dàng tạo mới các UI kit:`}),` Để xây dựng một bộ giao diện mới (ví dụ `,c.jsx(n.code,{children:`d2`}),` hoặc giao diện thương hiệu riêng), bạn không cần viết lại bất kỳ dòng logic phức tạp nào — chỉ cần khai báo file `,c.jsx(n.code,{children:`properties.json`}),` và file styles mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độ tin cậy được đảm bảo:`}),` Việc sửa lỗi trong constructor sẽ tự động cập nhật và sửa lỗi cho tất cả các hệ thống thiết kế đang sử dụng constructor đó.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-không-còn-mã-rập-khuôn-và-tăng-tốc-độ-phát-triển-gấp-10-lần-zero-boilerplate`,children:`2. Không còn mã rập khuôn và Tăng tốc độ phát triển gấp 10 lần (Zero-Boilerplate)`}),`
`,c.jsx(n.p,{children:`Trong cách tiếp cận truyền thống, việc thêm một prop mới đòi hỏi phải chỉnh sửa thủ công ở 5–7 vị trí khác nhau (types, Vue props, validators, template classes, SCSS selectors, tài liệu).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Trong DXT UI, lập trình viên chỉ cần thêm `,c.jsx(n.strong,{children:`một dòng`}),` vào `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-ui`}),` chỉ trong vài giây sẽ tự động cập nhật `,c.jsx(n.code,{children:`props.ts`}),`, mapping BEM trong `,c.jsx(n.code,{children:`.vue`}),`, biến SCSS trong `,c.jsx(n.code,{children:`styleToken.scss`}),` và metadata cho IDE.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-nguồn-chân-lý-duy-nhất--an-toàn-kiểu-dữ-liệu-100-100-type-safety`,children:`3. Nguồn Chân lý Duy nhất & An toàn Kiểu dữ liệu 100% (100% Type Safety)`}),`
`,c.jsxs(n.p,{children:[`File `,c.jsx(n.code,{children:`properties.json`}),` đóng vai trò là nguồn chân lý duy nhất cho toàn bộ không gian làm việc:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TypeScript`}),`: Định kiểu nghiêm ngặt cho tất cả các giá trị prop hợp lệ (`,c.jsx(n.code,{children:`size: 'sm' | 'md' | 'lg'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra Runtime`}),`: Tự động sinh mảng giá trị hợp lệ (`,c.jsx(n.code,{children:`propsValues`}),`) để kiểm tra nhanh bằng các helper `,c.jsx(n.code,{children:`inArray`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hoàn thành mã trong IDE`}),`: Tự động cập nhật `,c.jsx(n.code,{children:`web-types.json`}),`, cung cấp trải nghiệm IntelliSense mạnh mẽ trong WebStorm và VS Code.`]}),`
`,c.jsx(n.li,{children:`Loại bỏ hoàn toàn lỗi con người: không còn lỗi chính tả trong tên class BEM, không lệch giữa styles và types, không quên export.`}),`
`]}),`
`,c.jsx(n.h3,{id:`4-tái-cấu-trúc-toàn-cục-tức-thì-cho-toàn-bộ-hệ-thống-thiết-kế`,children:`4. Tái cấu trúc Toàn cục Tức thì cho Toàn bộ Hệ thống Thiết kế`}),`
`,c.jsx(n.p,{children:`Khi bạn cần đổi tiền tố class BEM, điều chỉnh quy tắc sinh biến CSS hoặc hỗ trợ chuẩn trình duyệt mới trên hơn 100 component:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Chỉ cần sửa đổi logic generator trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`.`]}),`
`,c.jsx(n.li,{children:`Chạy lệnh build sẽ tự động biên dịch lại toàn bộ các component trong monorepo chỉ trong vài giây.`}),`
`]}),`
`,c.jsx(n.h3,{id:`5-quản-lý-bảng-màu-và-theme-khai-báo-không-làm-phình-to-css`,children:`5. Quản lý Bảng màu và Theme Khai báo Không làm Phình to CSS`}),`
`,c.jsx(n.p,{children:`Bộ phân tích cú pháp token hỗ trợ các mô hình styling nâng cao:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`flag-theme`}),` & Bảng màu`]}),`: Chuyển đổi theme sáng/tối và thay đổi bảng màu động mà không cần nhân bản mã CSS, thông qua các biến CSS cấp bảng màu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tách rời Màu sắc và Độ mờ (Opacity)`}),`: Hỗ trợ tự nhiên các token với độ mờ độc lập (`,c.jsx(n.code,{children:`backgroundOpacity`}),`, `,c.jsx(n.code,{children:`colorOpacity`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`BEM Modifiers thông minh (`,c.jsx(n.code,{children:`flag-subclass`}),`, `,c.jsx(n.code,{children:`flag-replace`}),`)`]}),`: Các class modifier chỉ được thêm vào DOM khi các flag tương ứng được kích hoạt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`6-tự-động-tiêm-phụ-thuộc-dependency-injection-cho-subcomponent`,children:`6. Tự động Tiêm Phụ thuộc (Dependency Injection) cho Subcomponent`}),`
`,c.jsxs(n.p,{children:[`Component `,c.jsx(n.code,{children:`.vue`}),` được sinh ra tự động liên kết và truyền các thành phần phụ trợ (icon `,c.jsx(n.code,{children:`D1Icon`}),`, loader `,c.jsx(n.code,{children:`D1Progress`}),`, hiệu ứng ripple `,c.jsx(n.code,{children:`D1Ripple`}),`) trực tiếp vào lớp `,c.jsx(n.code,{children:`Design`}),`. Template component giữ được sự gọn gàng và tối giản tuyệt đối:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<script setup lang="ts">
// Liên kết được sinh tự động
const design = new ButtonDesign('d1.button', props, {
  emits,
  classes: classesToken,
  styles: stylesToken,
  components: { icon: D1Icon, progress: D1Progress, ripple: D1Ripple }
})
const render = design.render()
defineRender(render)
<\/script>
`})}),`
`,c.jsx(n.h3,{id:`7-hệ-sinh-thái-ai-native-và-tự-động-hóa-tài-liệu`,children:`7. Hệ sinh thái AI-Native và Tự động hóa Tài liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sinh `,c.jsx(n.code,{children:`ai-types.md`})]}),`: Biên dịch các tài liệu tham khảo kiểu dữ liệu siêu gọn, cho phép các mô hình LLM nhanh chóng hiểu toàn bộ API mà không cần quét hàng ngàn dòng mã nguồn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Docs & Storybook MDX`}),`: Tự động tạo mô tả thuộc tính và ví dụ sử dụng tương tác phong phú.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ Figma API`}),`: Trực tiếp trích xuất frames, design tokens và styles từ Figma vào mã nguồn dự án.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động-bên-dưới`,children:`Cơ chế Hoạt động Bên dưới`}),`
`,c.jsxs(n.h3,{id:`1-khai-báo-hợp-đồng-giao-diện-propertiesjson`,children:[`1. Khai báo Hợp đồng Giao diện (`,c.jsx(n.code,{children:`properties.json`}),`)`]}),`
`,c.jsx(n.p,{children:`Các thuộc tính hình ảnh của component được khai báo dưới định dạng JSON rõ ràng:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "size": {
    "type": "type-var",
    "value": ["sm", "md", "lg"],
    "default": "md"
  },
  "palette": {
    "type": "flag-theme",
    "value": ["primary", "secondary", "tertiary", "error"]
  },
  "outline": {
    "type": "flag-subclass"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`2-tự-động-sinh-mã-nguồn`,children:`2. Tự động Sinh Mã Nguồn`}),`
`,c.jsxs(n.p,{children:[`Công cụ `,c.jsx(n.code,{children:`dxt-ui`}),` biên dịch cấu hình JSON thành các tài nguyên đồng bộ:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`props.ts`})}),`: Kết hợp props từ constructor logic và tokens hình ảnh với các giá trị mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`styleToken.scss`})}),`: Sinh ra các mixin SCSS và biến CSS cho từng trạng thái token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1[Component].vue`})}),`: Thiết lập bản đồ BEM phản ứng (`,c.jsx(n.code,{children:`classesToken`}),`) và khởi tạo instance `,c.jsx(n.code,{children:`Design`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`index.ts`})}),`: Đóng gói và export component cùng với tất cả các types liên quan.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-lệnh-cli-chính-trong-hệ-sinh-thái`,children:`Các Lệnh CLI Chính trong Hệ sinh thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-ui [--name NAME]`})}),` — Bộ điều phối chính xây dựng UI. Quét `,c.jsx(n.code,{children:`properties.json`}),`, sinh template, bản đồ BEM, typed props và liên kết với lớp Constructor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-constructor`})}),` — Biên dịch lại các class và interface toàn cục cho logic constructor, giữ cho các types luôn đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-library`})}),` — Quét cây thư mục và tự động cập nhật các file export trong toàn bộ monorepo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-screenshot`})}),` — Môi trường kiểm thử hồi quy trực quan tự động dựa trên Puppeteer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-types-save`})}),` — Tạo tài liệu tham khảo `,c.jsx(n.code,{children:`ai-types.md`}),` tối ưu hóa cho AI và các công cụ LLM.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};