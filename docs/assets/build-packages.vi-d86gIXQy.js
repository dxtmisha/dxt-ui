import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/5. Xây dựng gói (Build Packages)`}),`
`,c.jsx(t.h1,{id:`hướng-dẫn-xây-dựng-gói-monorepo-build-packages`,children:`Hướng dẫn Xây dựng Gói Monorepo (Build Packages)`}),`
`,c.jsxs(t.p,{children:[`Trong hệ thống thiết kế `,c.jsx(t.strong,{children:`DXT UI`}),`, quy trình biên dịch toàn bộ các gói liên kết trong monorepo được tự động hóa hoàn toàn nhờ công cụ dòng lệnh `,c.jsx(t.code,{children:`dxt-build-packages`}),`. Lập trình viên không còn phải quản lý thứ tự biên dịch thủ công hoặc mất thời gian biên dịch lại các gói không thay đổi.`]}),`
`,c.jsx(t.p,{children:`Công cụ đảm nhận toàn bộ quy trình biên dịch, tự động phân tích đồ thị phụ thuộc thông qua trọng số ưu tiên và áp dụng bộ nhớ đệm tăng dần thông minh.`}),`
`,c.jsx(t.h2,{id:`các-ưu-điểm-vượt-trội`,children:`Các ưu điểm vượt trội`}),`
`,c.jsx(t.h3,{id:`1-bộ-nhớ-đệm-thông-minh-và-biên-dịch-tăng-dần-tức-thì`,children:`1. Bộ nhớ đệm thông minh và biên dịch tăng dần tức thì`}),`
`,c.jsxs(t.p,{children:[`Công cụ `,c.jsx(t.code,{children:`dxt-build-packages`}),` theo dõi trạng thái các gói đã biên dịch thông qua tệp bộ nhớ đệm cục bộ `,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),`. Nếu mã nguồn và phiên bản của gói không thay đổi so với lần xây dựng trước, bước biên dịch sẽ được bỏ qua ngay lập tức.`]}),`
`,c.jsxs(t.h3,{id:`2-đảm-bảo-thứ-tự-biên-dịch-qua-độ-ưu-tiên-ui-priority`,children:[`2. Đảm bảo thứ tự biên dịch qua độ ưu tiên (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Mỗi gói trong `,c.jsx(t.code,{children:`package.json`}),` có thể khai báo độ ưu tiên biên dịch `,c.jsx(t.code,{children:`ui-priority`}),`. Bộ điều phối sắp xếp thứ tự biên dịch theo giá trị tăng dần, đảm bảo các thư viện nền tảng cơ sở (`,c.jsx(t.code,{children:`functional`}),`, `,c.jsx(t.code,{children:`styles`}),`, `,c.jsx(t.code,{children:`constructor`}),`) được xây dựng trước các thành phần giao diện (`,c.jsx(t.code,{children:`d1`}),`) và tài liệu.`]}),`
`,c.jsx(t.h3,{id:`3-tự-động-tìm-kiếm-tập-lệnh-biên-dịch`,children:`3. Tự động tìm kiếm tập lệnh biên dịch`}),`
`,c.jsxs(t.p,{children:[`Bộ điều phối tự động xác định câu lệnh biên dịch tối ưu cho từng gói theo thứ tự ưu tiên: `,c.jsx(t.code,{children:`prepublishOnly`}),` -> `,c.jsx(t.code,{children:`build-recovery`}),` -> `,c.jsx(t.code,{children:`build`}),`.`]}),`
`,c.jsx(t.h2,{id:`quy-trình-từng-bước-những-việc-cần-làm`,children:`Quy trình từng bước (Những việc cần làm)`}),`
`,c.jsx(t.h3,{id:`bước-1-thiết-lập-cấu-hình-packagejson`,children:`Bước 1. Thiết lập cấu hình package.json`}),`
`,c.jsxs(t.p,{children:[`Trong tệp `,c.jsx(t.code,{children:`package.json`}),` của mỗi gói, đảm bảo đã khai báo tập lệnh biên dịch và độ ưu tiên `,c.jsx(t.code,{children:`ui-priority`}),` nếu cần:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.0",
  "ui-priority": 400,
  "scripts": {
    "build": "vite build",
    "prepublishOnly": "npm run build"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`bước-2-khởi-chạy-lệnh-xây-dựng`,children:`Bước 2. Khởi chạy lệnh xây dựng`}),`
`,c.jsxs(t.p,{children:[`Chạy lệnh `,c.jsx(t.code,{children:`dxt-build-packages`}),` trong terminal của bạn:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-packages
`})}),`
`,c.jsxs(t.p,{children:[`Bộ điều phối sẽ quét thư mục `,c.jsx(t.code,{children:`packages/`}),`, sắp xếp các gói theo độ ưu tiên và chỉ biên dịch các gói có sự thay đổi về phiên bản:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Build packages(14)...
Build packages changed: 2
`})}),`
`,c.jsx(t.p,{children:`Nếu không có gói nào cần cập nhật, bộ điều phối sẽ kết thúc chỉ trong tích tắc:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Build packages(14)...
Build packages - no changes
`})}),`
`,c.jsx(t.h3,{id:`bước-3-kiểm-tra-tệp-nhật-ký-bộ-nhớ-đệm`,children:`Bước 3. Kiểm tra tệp nhật ký bộ nhớ đệm`}),`
`,c.jsxs(t.p,{children:[`Sau khi hoàn tất biên dịch, các phiên bản gói đã xây dựng được lưu tự động vào `,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "@dxtmisha/functional-basic": "1.0.0",
  "@dxtmisha/functional": "1.0.0",
  "@dxtmisha/styles": "1.0.0",
  "@dxtmisha/constructor": "1.0.0",
  "@dxtmisha/d1": "1.0.0"
}
`})}),`
`,c.jsx(t.h3,{id:`bước-4-tái-biên-dịch-khi-cập-nhật-mã`,children:`Bước 4. Tái biên dịch khi cập nhật mã`}),`
`,c.jsxs(t.p,{children:[`Khi bạn chỉnh sửa mã nguồn của gói và tăng số phiên bản trong `,c.jsx(t.code,{children:`package.json`}),`, việc chạy lại `,c.jsx(t.code,{children:`npx dxt-build-packages`}),` sẽ tự động phát hiện sự khác biệt phiên bản so với nhật ký và chỉ xây dựng lại gói đã sửa đổi.`]}),`
`,c.jsxs(t.h2,{id:`quản-lý-mức-độ-ưu-tiên-biên-dịch-ui-priority`,children:[`Quản lý mức độ ưu tiên biên dịch (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Thuộc tính số `,c.jsx(t.code,{children:`ui-priority`}),` trong `,c.jsx(t.code,{children:`package.json`}),` xác định trình tự biên dịch. Số càng nhỏ thì gói càng được biên dịch trước:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100 – 200 (Tiện ích cơ sở và Styles)`}),`: Các thư viện nền tảng không phụ thuộc nội bộ (`,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`300 – 400 (Lớp trừu tượng và Hàm dựng)`}),`: Lõi thành phần và giao thức (`,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(t.code,{children:`@dxtmisha/mcp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`500 (Độ ưu tiên mặc định)`}),`: Các thư viện thành phần giao diện người dùng (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(t.code,{children:`@dxtmisha/figma`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`600 – 900 (Tích hợp và Tài liệu)`}),`: Các gói ứng dụng và tài liệu cấp cao (`,c.jsx(t.code,{children:`@dxtmisha/wiki`}),`, `,c.jsx(t.code,{children:`@dxtmisha/storybook`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-cờ-cấu-hình-trong-packagejson`,children:`Các cờ cấu hình trong package.json`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-priority`}),` (number)`]}),`: Trọng số ưu tiên trong hàng đợi biên dịch (mặc định là `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-test`}),` (boolean)`]}),`: Nếu đặt là `,c.jsx(t.code,{children:`true`}),`, gói được coi là gói thử nghiệm và bị loại trừ khỏi quy trình xây dựng tự động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thứ tự ưu tiên tập lệnh`}),`: Bộ điều phối kiểm tra `,c.jsx(t.code,{children:`scripts`}),` và thực thi lệnh đầu tiên tìm thấy: `,c.jsx(t.code,{children:`prepublishOnly`}),`, sau đó đến `,c.jsx(t.code,{children:`build-recovery`}),`, cuối cùng là `,c.jsx(t.code,{children:`build`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ưu-điểm-so-với-xây-dựng-thủ-công`,children:`Ưu điểm so với xây dựng thủ công`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiết kiệm tới 90% thời gian`}),`: Chỉ biên dịch các mô-đun thực sự có thay đổi phiên bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loại bỏ lỗi phụ thuộc`}),`: Đảm bảo các thư viện cấp thấp luôn được biên dịch trước các thành phần phụ thuộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Minh bạch tuyệt đối`}),`: Ghi lại đầy đủ trạng thái các bản dựng trong tệp nhật ký cục bộ.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};