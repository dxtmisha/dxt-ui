import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignFigma - Lớp tích hợp Layout Figma`}),`
`,c.jsx(t.h1,{id:`lớp-designfigma`,children:`Lớp DesignFigma`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignFigma`}),` cung cấp hành vi bộ điều khiển cốt lõi để kết nối với REST API của Figma và trích xuất các tọa độ layout cũng như cấu trúc hình ảnh vector. Nó trừu tượng hóa việc ủy quyền mã thông báo và đơn giản hóa các yêu cầu hình ảnh nút hàng loạt thành các quy trình bất đồng bộ sạch sẽ.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Lưu ý`}),`: Yêu cầu bắt buộc phải có gói đăng ký Figma doanh nghiệp (Figma Enterprise hoặc Organization) để sử dụng lớp này và giao tiếp với các điểm cuối Figma mục tiêu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ủy quyền API Tách biệt`}),` — Tự động tìm lại các thuộc tính hệ thống để truy xuất mã thông báo Figma đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tùy chọn Tạo sinh SVG`}),` — Yêu cầu các nút với thẻ ID được bảo toàn và tham số viền chữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi Mạng An toàn`}),` — Xử lý các lỗi mạng và giới hạn API một cách mượt mờ, trả về các giá trị dự phòng `,c.jsx(t.code,{children:`undefined`}),` an toàn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo một phiên bản `,c.jsx(t.code,{children:`DesignFigma`}),` mới với thông tin xác thực tệp Figma được yêu cầu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileKey: string`}),` — ID duy nhất của tệp Figma mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nodeId?: string`}),` — ID nút cụ thể bên trong tệp cần nhắm mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string`}),` — Mã thông báo Figma API tùy chọn. Mặc định là `,c.jsx(t.code,{children:`PropertiesConfig.getFigmaToken()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignFigma } from '@dxtmisha/scripts/figma'

const integrator = new DesignFigma('abc123xyz456', '1-24')
await integrator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Phương thức điều phối chính kích hoạt quá trình truy xuất tài nguyên vector và in bản đồ kết quả ra console.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await integrator.make()
`})}),`
`,c.jsx(t.h3,{id:`initimage`,children:c.jsx(t.code,{children:`initImage`})}),`
`,c.jsx(t.p,{children:`Yêu cầu các URL hình ảnh layout vector từ Figma API cho các ID nút được chỉ định dưới định dạng SVG.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<Record<string, string> | undefined>`}),` — Một hứa hẹn (promise) phân giải thành một đối tượng ánh xạ các ID nút tới các URL SVG tương ứng của chúng, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi xảy ra lỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const images = await integrator.initImage()
console.log(images) // { "1-24": "https://..." }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};