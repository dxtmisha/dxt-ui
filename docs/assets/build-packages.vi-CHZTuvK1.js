import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-build-packages - Xây dựng gói`}),`
`,c.jsx(n.h1,{id:`dxt-build-packages`,children:`dxt-build-packages`}),`
`,c.jsxs(n.p,{children:[`Công cụ `,c.jsx(n.code,{children:`dxt-build-packages`}),` cung cấp khả năng tự động xây dựng tăng dần các gói npm trong không gian làm việc monorepo. Công cụ này sử dụng lớp `,c.jsx(n.code,{children:`BuildPackages`}),` và lớp bọc `,c.jsx(n.code,{children:`PackageFile`}),` để quét các thư mục gói, sắp xếp chúng theo mức độ ưu tiên, theo dõi các thay đổi phiên bản qua nhật ký bộ nhớ đệm cục bộ và chỉ biên dịch các gói có phiên bản được cập nhật.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động quét Monorepo`}),`: Quét thư mục gói (`,c.jsx(n.code,{children:`packages/`}),`) và phát hiện tất cả các gói hoạt động có chứa tệp `,c.jsx(n.code,{children:`package.json`}),` hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sắp xếp theo thứ tự ưu tiên (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`: Tự động sắp xếp các gói dựa trên trường `,c.jsx(n.code,{children:`ui-priority`}),` trong `,c.jsx(n.code,{children:`package.json`}),` (mặc định là `,c.jsx(n.code,{children:`500`}),`), đảm bảo các phần phụ thuộc được xây dựng theo đúng thứ tự từ các tiện ích cơ bản đến các thành phần cấp cao.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm tăng dần theo phiên bản`}),`: Ngăn chặn việc xây dựng lại các gói không thay đổi bằng cách theo dõi phiên bản trong tệp nhật ký cục bộ. Quá trình biên dịch chỉ được kích hoạt khi phiên bản của gói thay đổi hoặc chưa được lưu trong bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Mã xây dựng tùy chỉnh (`,c.jsx(n.code,{children:`--code`}),`)`]}),`: Cho phép ghi đè lệnh xây dựng (ví dụ: `,c.jsx(n.code,{children:`dxt-build-packages --code=types`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tệp nhật ký tùy chỉnh & Đồng bộ hóa `,c.jsx(n.code,{children:`.gitignore`}),` (`,c.jsx(n.code,{children:`--log`}),`)`]}),`: Cho phép chỉ định tên/đường dẫn tệp nhật ký (ví dụ: `,c.jsx(n.code,{children:`--log=ui-types`}),`), tự động đăng ký đường dẫn vào `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết tập lệnh thông minh`}),`: Tự động chọn lệnh xây dựng đầu tiên có sẵn trong `,c.jsx(n.code,{children:`package.json`}),` theo thứ tự ưu tiên nghiêm ngặt: `,c.jsx(n.code,{children:`prepublishOnly`}),`, sau đó đến `,c.jsx(n.code,{children:`build-recovery`}),`, sau đó đến `,c.jsx(n.code,{children:`build`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại trừ gói thử nghiệm`}),`: Tự động bỏ qua các gói được đánh dấu bằng `,c.jsx(n.code,{children:`"ui-test": true`}),` trong `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsx(n.p,{children:`Quy trình biên dịch gói chạy qua các bước sau:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét và khởi tạo bộ nhớ đệm`}),`: Lớp `,c.jsx(n.code,{children:`BuildPackages`}),` đọc bộ nhớ đệm (`,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),` hoặc tệp tùy chỉnh) và quét thư mục chứa các gói (`,c.jsx(n.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc gói`}),`: Một thể hiện của `,c.jsx(n.code,{children:`PackageFile`}),` được tạo cho mỗi thư mục, lọc bỏ các thư mục không phải gói và các gói thử nghiệm (`,c.jsx(n.code,{children:`"ui-test": true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sắp xếp theo thứ tự ưu tiên`}),`: Các gói hợp lệ được sắp xếp theo thứ tự tăng dần dựa trên giá trị `,c.jsx(n.code,{children:`ui-priority`}),` (mặc định là `,c.jsx(n.code,{children:`500`}),` nếu không được chỉ định).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra tính nhất quán của phiên bản`}),`: So sánh phiên bản hiện tại trong `,c.jsx(n.code,{children:`package.json`}),` với nhật ký phiên bản đã lưu trong bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi xây dựng`}),`: Nếu phiên bản gói khác biệt (hoặc chưa từng được xây dựng):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nếu có `,c.jsx(n.code,{children:`--code`}),`, thực thi lệnh được chỉ định hoặc `,c.jsx(n.code,{children:`npm run <code-name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ngược lại, tập lệnh xây dựng được giải quyết từ `,c.jsx(n.code,{children:`package.json`}),` theo mức ưu tiên (`,c.jsx(n.code,{children:`prepublishOnly`}),` -> `,c.jsx(n.code,{children:`build-recovery`}),` -> `,c.jsx(n.code,{children:`build`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cập nhật nhật ký`}),`: Khi xây dựng thành công, phiên bản gói được ghi lại trong bộ nhớ tạm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ bộ nhớ đệm & Cập nhật .gitignore`}),`: Nếu một hoặc nhiều gói được biên dịch (`,c.jsx(n.code,{children:`changed > 0`}),`), bộ nhớ đệm cập nhật sẽ được lưu lại vào đĩa và đường dẫn tệp nhật ký được thêm vào `,c.jsx(n.code,{children:`.gitignore`}),`. Nếu không có gói nào cần cập nhật, nó sẽ ghi nhật ký `,c.jsx(n.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`sử-dụng`,children:`Sử dụng`}),`
`,c.jsx(n.p,{children:`Chạy lệnh xây dựng qua CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`# Xây dựng tăng dần mặc định
npx dxt-build-packages

# Xây dựng kiểu dữ liệu với tệp nhật ký riêng
npx dxt-build-packages --code=types --log=ui-types
`})}),`
`,c.jsxs(n.p,{children:[`Hoặc định cấu hình trong các tập lệnh `,c.jsx(n.code,{children:`package.json`}),` ở thư mục gốc của monorepo:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "build:packages": "dxt-build-packages",
    "build:types": "dxt-build-packages --code=types --log=ui-types"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`các-tùy-chọn-cli-có-sẵn`,children:`Các tùy chọn CLI có sẵn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-c, --code <CODE>`}),`: Lệnh xây dựng tùy chỉnh hoặc tên tập lệnh npm (ví dụ: `,c.jsx(n.code,{children:`types`}),` hoặc `,c.jsx(n.code,{children:`npm run build:prod`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-d, --dir <DIR>`}),`: Đường dẫn thư mục gói (mặc định là `,c.jsx(n.code,{children:`packages`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-l, --log <LOG>`}),`: Tên hoặc đường dẫn tệp nhật ký tùy chỉnh (mặc định là `,c.jsx(n.code,{children:`ui-build.log.json`}),` trong thư mục `,c.jsx(n.code,{children:`logs/`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thông-tin-bổ-sung`,children:`Thông tin bổ sung`}),`
`,c.jsxs(n.h3,{id:`quản-lý-mức-độ-ưu-tiên-ui-priority`,children:[`Quản lý mức độ ưu tiên (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Để đảm bảo các thư viện cơ sở (ví dụ: các tiện ích cơ bản hoặc token thiết kế) được biên dịch trước các thành phần UI phụ thuộc, hãy chỉ định mức độ ưu tiên bằng số trong `,c.jsx(n.code,{children:`package.json`}),` của gói (số nhỏ hơn sẽ thực thi trước):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/functional-basic",
  "ui-priority": 100
}
`})}),`
`,c.jsxs(n.p,{children:[`Các gói có `,c.jsx(n.code,{children:`ui-priority: 100`}),` sẽ được xây dựng trước các gói có mức ưu tiên mặc định `,c.jsx(n.code,{children:`500`}),`.`]}),`
`,c.jsxs(n.h3,{id:`loại-trừ-gói-thử-nghiệm-ui-test`,children:[`Loại trừ gói thử nghiệm (`,c.jsx(n.code,{children:`ui-test`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Để loại trừ một gói khỏi quá trình xây dựng tự động, hãy thêm cờ sau vào `,c.jsx(n.code,{children:`package.json`}),` của gói:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "ui-test": true
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};