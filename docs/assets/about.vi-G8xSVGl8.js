import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/# Giới thiệu`}),`
`,c.jsx(n.h1,{id:`dxtmishamedia`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`@dxtmisha/media`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` là gói tài nguyên đa phương tiện, biểu tượng vector và tập dữ liệu địa lý gọn nhẹ cho hệ thống thiết kế DXT UI và các ứng dụng web hiện đại. Gói cung cấp khả năng phân loại định dạng tệp, siêu dữ liệu mạng xã hội, cờ các quốc gia vector và dữ liệu địa lý ISO 3166-1 theo cấu trúc module tối ưu hóa tree-shaking và hoàn toàn không phụ thuộc vào thư viện ngoài.`]}),`
`,c.jsx(n.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsx(n.p,{children:`Cài đặt thư viện qua npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/media
`})}),`
`,c.jsx(n.h2,{id:`tại-sao-nên-dùng-thư-viện-này`,children:`Tại sao nên dùng thư viện này?`}),`
`,c.jsx(n.p,{children:`Hầu hết các ứng dụng web đều gặp các tác vụ xử lý tệp tin, liên kết mạng xã hội và định danh quốc tế (mã vùng điện thoại, chọn quốc gia, hiển thị cờ). Việc tự quản lý các thư mục SVG rời rạc hoặc sao chép mã phân loại MIME giữa các dự án dễ gây ra lỗi không đồng nhất và làm nặng dự án.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` giải quyết triệt để các vấn đề này:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không có phụ thuộc runtime bên ngoài`}),` — chỉ bao gồm các tài sản SVG tối ưu, dữ liệu thuần và các lớp TypeScript gọn nhẹ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Tree-shaking`}),` — chỉ nạp những tệp, cờ hoặc biểu tượng mạng xã hội thực sự cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độc lập với framework & An toàn cho SSR`}),` — hoạt động trơn tru trong Vue 3, Nuxt, React, Vite và Node.js.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsx(n.h3,{id:`1-phân-loại-tệp--biểu-tượng-vector`,children:`1. Phân loại tệp & Biểu tượng Vector`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFile`})}),` — phân tích đường dẫn URL, tên tệp, phần mở rộng và đối tượng `,c.jsx(n.code,{children:`File`}),` của trình duyệt. Trích xuất tên cơ sở, xác định danh mục tệp (hình ảnh, video, tài liệu, lưu trữ, v.v.) và phân giải biểu tượng vector SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFiles`})}),` — sổ đăng ký siêu dữ liệu tĩnh hỗ trợ tra cứu hơn 85 phần mở rộng tệp, khớp định dạng MIME và biểu tượng trung tính cấp danh mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaFileIcon`})}),` — sổ đăng ký tập trung cho phép thêm hoặc ghi đè biểu tượng SVG tùy chỉnh trên phạm vi toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`fileIcons`}),` & `,c.jsx(n.code,{children:`registerFileIcons`})]}),` — truy cập toàn bộ từ điển biểu tượng qua `,c.jsx(n.code,{children:`fileIcons`}),` hoặc đăng ký tất cả biểu tượng mặc định vào `,c.jsx(n.code,{children:`MediaFileIcon`}),` chỉ bằng một lệnh gọi `,c.jsx(n.code,{children:`registerFileIcons`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-mạng-xã-hội--đường-dẫn-hồ-sơ`,children:`2. Mạng xã hội & Đường dẫn hồ sơ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`MediaSocial`})}),` — cấu hình và hỗ trợ hơn 35 nền tảng mạng xã hội phổ biến (GitHub, Telegram, LinkedIn, X, WeChat, Zalo, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý URL & Tên người dùng`}),` — tự động tạo liên kết hồ sơ chuẩn (`,c.jsx(n.code,{children:`getUrl`}),`) và trích xuất tên người dùng thuần từ URL (`,c.jsx(n.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`socialIcons`}),` & `,c.jsx(n.code,{children:`registerSocialIcons`})]}),` — truy cập từ điển biểu tượng thương hiệu vector qua `,c.jsx(n.code,{children:`socialIcons`}),` hoặc đăng ký toàn bộ vào `,c.jsx(n.code,{children:`MediaSocial`}),` qua `,c.jsx(n.code,{children:`registerSocialIcons`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/media/socials`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-quốc-kỳ--dữ-liệu-địa-lý`,children:`3. Quốc kỳ & Dữ liệu địa lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hơn 250 Quốc kỳ`}),` — tệp vector SVG cho tất cả các quốc gia và vùng lãnh thổ theo chuẩn ISO 3166-1 alpha-2 qua `,c.jsx(n.code,{children:`@dxtmisha/media/flags`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sprite WebP hiệu năng cao`}),` — tích hợp sẵn ảnh sprite raster (`,c.jsx(n.code,{children:`flags.webp`}),`) kèm kiểu dáng CSS (`,c.jsx(n.code,{children:`style.css`}),`) giúp tải nhanh danh sách cờ dài mà không tốn tài nguyên mạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bộ dữ liệu địa lý (`,c.jsx(n.code,{children:`geo.json`}),`)`]}),` — tên quốc gia, mã ISO, mã số điện thoại quốc tế, định dạng mặt nạ số điện thoại và múi giờ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-đường-dẫn-xuất-subpath-exports`,children:`Các đường dẫn xuất (Subpath Exports)`}),`
`,c.jsx(n.p,{children:`Thư viện được chia nhỏ thành các đường dẫn độc lập để tối ưu hóa kích thước gói:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Điểm truy cập chính của thư viện (lớp, danh mục, dữ liệu địa lý)
import { MediaFile, MediaFiles, MediaSocial, geo } from '@dxtmisha/media'

// Từ điển biểu tượng tệp và hàm đăng ký hàng loạt
import { fileIcons, registerFileIcons } from '@dxtmisha/media/files'

// Nhập trực tiếp quốc kỳ vector
import { UsSvg, VnSvg, JpSvg } from '@dxtmisha/media/flags'

// Từ điển biểu tượng mạng xã hội và hàm đăng ký hàng loạt
import { socialIcons, registerSocialIcons } from '@dxtmisha/media/socials'
`})}),`
`,c.jsx(n.h2,{id:`nguyên-tắc-thiết-kế`,children:`Nguyên tắc thiết kế`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Dependencies`}),` — hoàn toàn độc lập, không phát sinh chi phí runtime của bên thứ ba.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu dữ liệu chặt chẽ`}),` — hỗ trợ TypeScript hoàn chỉnh với các enum (`,c.jsx(n.code,{children:`MediaFileCategory`}),`, `,c.jsx(n.code,{children:`MediaFileGroup`}),`, `,c.jsx(n.code,{children:`InputSocialType`}),`) và interface rõ ràng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hiệu năng vượt trội`}),` — chia nhỏ tài nguyên giúp giảm tối đa dung lượng tệp khi đóng gói ứng dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sẵn sàng cho SSR`}),` — vận hành an toàn và đồng nhất trên cả client và server.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/media`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};