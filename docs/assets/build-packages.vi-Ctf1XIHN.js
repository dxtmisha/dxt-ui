import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/5. Xây dựng gói (Build Packages)`}),`
`,c.jsx(n.h1,{id:`hướng-dẫn-xây-dựng-gói-monorepo-build-packages`,children:`Hướng dẫn Xây dựng Gói Monorepo (Build Packages)`}),`
`,c.jsxs(n.p,{children:[`Trong hệ thống thiết kế `,c.jsx(n.strong,{children:`DXT UI`}),`, quy trình biên dịch toàn bộ các gói liên kết trong monorepo được tự động hóa hoàn toàn nhờ công cụ dòng lệnh `,c.jsx(n.code,{children:`dxt-build-packages`}),`. Lập trình viên không còn phải quản lý thứ tự biên dịch thủ công hoặc mất thời gian biên dịch lại các gói không thay đổi.`]}),`
`,c.jsx(n.p,{children:`Công cụ đảm nhận toàn bộ quy trình biên dịch, tự động phân tích đồ thị phụ thuộc thông qua trọng số ưu tiên và áp dụng bộ nhớ đệm tăng dần thông minh.`}),`
`,c.jsx(n.h2,{id:`các-ưu-điểm-vượt-trội`,children:`Các ưu điểm vượt trội`}),`
`,c.jsx(n.h3,{id:`1-bộ-nhớ-đệm-thông-minh-và-biên-dịch-tăng-dần-tức-thì`,children:`1. Bộ nhớ đệm thông minh và biên dịch tăng dần tức thì`}),`
`,c.jsxs(n.p,{children:[`Công cụ `,c.jsx(n.code,{children:`dxt-build-packages`}),` theo dõi trạng thái các gói đã biên dịch thông qua tệp bộ nhớ đệm cục bộ `,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),`. Nếu mã nguồn và phiên bản của gói không thay đổi so với lần xây dựng trước, bước biên dịch sẽ được bỏ qua ngay lập tức.`]}),`
`,c.jsxs(n.h3,{id:`2-đảm-bảo-thứ-tự-biên-dịch-qua-độ-ưu-tiên-ui-priority`,children:[`2. Đảm bảo thứ tự biên dịch qua độ ưu tiên (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Mỗi gói trong `,c.jsx(n.code,{children:`package.json`}),` có thể khai báo độ ưu tiên biên dịch `,c.jsx(n.code,{children:`ui-priority`}),`. Bộ điều phối sắp xếp thứ tự biên dịch theo giá trị tăng dần, đảm bảo các thư viện nền tảng cơ sở (`,c.jsx(n.code,{children:`functional`}),`, `,c.jsx(n.code,{children:`styles`}),`, `,c.jsx(n.code,{children:`constructor`}),`) được xây dựng trước các thành phần giao diện (`,c.jsx(n.code,{children:`d1`}),`) và tài liệu.`]}),`
`,c.jsx(n.h3,{id:`3-tự-động-tìm-kiếm-tập-lệnh-biên-dịch`,children:`3. Tự động tìm kiếm tập lệnh biên dịch`}),`
`,c.jsxs(n.p,{children:[`Bộ điều phối tự động xác định câu lệnh biên dịch tối ưu cho từng gói theo thứ tự ưu tiên: `,c.jsx(n.code,{children:`prepublishOnly`}),` -> `,c.jsx(n.code,{children:`build-recovery`}),` -> `,c.jsx(n.code,{children:`build`}),`.`]}),`
`,c.jsx(n.h2,{id:`quy-trình-từng-bước-những-việc-cần-làm`,children:`Quy trình từng bước (Những việc cần làm)`}),`
`,c.jsx(n.h3,{id:`bước-1-thiết-lập-cấu-hình-packagejson`,children:`Bước 1. Thiết lập cấu hình package.json`}),`
`,c.jsxs(n.p,{children:[`Trong tệp `,c.jsx(n.code,{children:`package.json`}),` của mỗi gói, đảm bảo đã khai báo tập lệnh biên dịch và độ ưu tiên `,c.jsx(n.code,{children:`ui-priority`}),` nếu cần:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.0",
  "ui-priority": 400,
  "scripts": {
    "build": "vite build",
    "prepublishOnly": "npm run build"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`bước-2-khởi-chạy-lệnh-xây-dựng`,children:`Bước 2. Khởi chạy lệnh xây dựng`}),`
`,c.jsxs(n.p,{children:[`Chạy lệnh `,c.jsx(n.code,{children:`dxt-build-packages`}),` trong terminal của bạn:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-build-packages
`})}),`
`,c.jsxs(n.p,{children:[`Bộ điều phối sẽ quét thư mục `,c.jsx(n.code,{children:`packages/`}),`, sắp xếp các gói theo độ ưu tiên và chỉ biên dịch các gói có sự thay đổi về phiên bản:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Build packages(14)...
Build packages changed: 2
`})}),`
`,c.jsx(n.p,{children:`Nếu không có gói nào cần cập nhật, bộ điều phối sẽ kết thúc chỉ trong tích tắc:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Build packages(14)...
Build packages - no changes
`})}),`
`,c.jsx(n.h3,{id:`bước-3-kiểm-tra-tệp-nhật-ký-bộ-nhớ-đệm`,children:`Bước 3. Kiểm tra tệp nhật ký bộ nhớ đệm`}),`
`,c.jsxs(n.p,{children:[`Sau khi hoàn tất biên dịch, các phiên bản gói đã xây dựng được lưu tự động vào `,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "@dxtmisha/functional-basic": "1.0.0",
  "@dxtmisha/functional": "1.0.0",
  "@dxtmisha/styles": "1.0.0",
  "@dxtmisha/constructor": "1.0.0",
  "@dxtmisha/d1": "1.0.0"
}
`})}),`
`,c.jsx(n.h3,{id:`bước-4-tái-biên-dịch-khi-cập-nhật-mã`,children:`Bước 4. Tái biên dịch khi cập nhật mã`}),`
`,c.jsxs(n.p,{children:[`Khi bạn chỉnh sửa mã nguồn của gói và tăng số phiên bản trong `,c.jsx(n.code,{children:`package.json`}),`, việc chạy lại `,c.jsx(n.code,{children:`npx dxt-build-packages`}),` sẽ tự động phát hiện sự khác biệt phiên bản so với nhật ký và chỉ xây dựng lại gói đã sửa đổi.`]}),`
`,c.jsxs(n.h2,{id:`quản-lý-mức-độ-ưu-tiên-biên-dịch-ui-priority`,children:[`Quản lý mức độ ưu tiên biên dịch (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Thuộc tính số `,c.jsx(n.code,{children:`ui-priority`}),` trong `,c.jsx(n.code,{children:`package.json`}),` xác định trình tự biên dịch. Số càng nhỏ thì gói càng được biên dịch trước:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`100 – 200 (Tiện ích cơ sở và Styles)`}),`: Các thư viện nền tảng không phụ thuộc nội bộ (`,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`300 – 400 (Lớp trừu tượng và Hàm dựng)`}),`: Lõi thành phần và giao thức (`,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/mcp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`500 (Độ ưu tiên mặc định)`}),`: Các thư viện thành phần giao diện người dùng (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/figma`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`600 – 900 (Tích hợp và Tài liệu)`}),`: Các gói ứng dụng và tài liệu cấp cao (`,c.jsx(n.code,{children:`@dxtmisha/wiki`}),`, `,c.jsx(n.code,{children:`@dxtmisha/storybook`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-cờ-cấu-hình-trong-packagejson`,children:`Các cờ cấu hình trong package.json`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ui-priority`}),` (number)`]}),`: Trọng số ưu tiên trong hàng đợi biên dịch (mặc định là `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ui-test`}),` (boolean)`]}),`: Nếu đặt là `,c.jsx(n.code,{children:`true`}),`, gói được coi là gói thử nghiệm và bị loại trừ khỏi quy trình xây dựng tự động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thứ tự ưu tiên tập lệnh`}),`: Bộ điều phối kiểm tra `,c.jsx(n.code,{children:`scripts`}),` và thực thi lệnh đầu tiên tìm thấy: `,c.jsx(n.code,{children:`prepublishOnly`}),`, sau đó đến `,c.jsx(n.code,{children:`build-recovery`}),`, cuối cùng là `,c.jsx(n.code,{children:`build`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ưu-điểm-so-với-xây-dựng-thủ-công`,children:`Ưu điểm so với xây dựng thủ công`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiết kiệm tới 90% thời gian`}),`: Chỉ biên dịch các mô-đun thực sự có thay đổi phiên bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại bỏ lỗi phụ thuộc`}),`: Đảm bảo các thư viện cấp thấp luôn được biên dịch trước các thành phần phụ thuộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Minh bạch tuyệt đối`}),`: Ghi lại đầy đủ trạng thái các bản dựng trong tệp nhật ký cục bộ.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};