import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/7. Lệnh/dxt-build-publish-packages - Công Bố Gói`}),`
`,c.jsx(t.h1,{id:`dxt-build-publish-packages`,children:`dxt-build-publish-packages`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-build-publish-packages`}),` cung cấp khả năng tự động công bố (publish) tăng dần các gói npm trong không gian làm việc monorepo. Công cụ này sử dụng lớp `,c.jsx(t.code,{children:`BuildPublishPackages`}),` và trình bao bọc `,c.jsx(t.code,{children:`PackageFile`}),` để quét các thư mục gói, xác minh các bản cập nhật phiên bản qua bộ nhớ đệm nhật ký cục bộ và công bố các bản phát hành mới lên sổ đăng ký npm.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động quét Monorepo`}),`: Phát hiện các thư mục gói hoạt động dưới `,c.jsx(t.code,{children:`/packages/`}),` có chứa tệp `,c.jsx(t.code,{children:`package.json`}),` hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm tăng dần theo phiên bản`}),`: Tránh các hoạt động công bố dư thừa bằng cách duy trì sổ đăng ký phiên bản cục bộ trong `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`. Quá trình công bố chỉ được kích hoạt khi phiên bản của gói trong `,c.jsx(t.code,{children:`package.json`}),` khác với giá trị đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết tập lệnh thông minh`}),`: Tự động thực thi tập lệnh `,c.jsx(t.code,{children:`"publish-to-npm"`}),` nếu được định nghĩa trong `,c.jsx(t.code,{children:`package.json`}),`, chuyển về mặc định `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa phiên bản cơ sở`}),`: Tự động ghi lại các gói chưa theo dõi vào bộ nhớ đệm trong lần chạy đầu tiên mà không gửi các lệnh công bố không mong muốn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loại trừ công bố`}),`: Tự động bỏ qua các gói được đánh dấu là riêng tư (`,c.jsx(t.code,{children:`"private": true`}),` trong `,c.jsx(t.code,{children:`package.json`}),`) hoặc được gắn cờ `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi nhật ký luồng theo thời gian thực`}),`: Chuyển tiếp toàn bộ luồng stdout và stderr của các lệnh công bố trực tiếp ra bảng điều khiển.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nó-hoạt-động-như-thế-nào`,children:`Nó hoạt động như thế nào?`}),`
`,c.jsx(t.p,{children:`Quy trình công bố gói tự động hóa việc xác minh phiên bản và gửi phát hành:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét và khởi tạo bộ nhớ đệm`}),`: Lớp `,c.jsx(t.code,{children:`BuildPublishPackages`}),` đọc bộ nhớ đệm công bố `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` và quét thư mục gói (`,c.jsx(t.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc & Xác thực`}),`: Đối với mỗi thư mục, nó khởi tạo trình bao bọc `,c.jsx(t.code,{children:`PackageFile`}),` để xác minh rằng `,c.jsx(t.code,{children:`package.json`}),` tồn tại và không bị loại trừ (`,c.jsx(t.code,{children:`!packageFile.isNoPublish()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra trạng thái công bố`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký cơ sở`}),`: Nếu gói chưa có trong bộ nhớ đệm nhật ký (`,c.jsx(t.code,{children:`this.log[name] === undefined`}),`), phiên bản hiện tại của gói sẽ được ghi vào bộ nhớ đệm mà không chạy lệnh công bố.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nâng cấp phiên bản`}),`: Nếu gói đã được ghi nhật ký và phiên bản của nó trong `,c.jsx(t.code,{children:`package.json`}),` khác với bộ nhớ đệm (`,c.jsx(t.code,{children:`isUpdate`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nếu tồn tại tập lệnh `,c.jsx(t.code,{children:`"publish-to-npm"`}),`, nó sẽ thực thi `,c.jsx(t.code,{children:`npm run publish-to-npm`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ngược lại, nó sẽ thực thi `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa nhật ký`}),`: Sau khi công bố thành công một gói, phiên bản của nó được cập nhật trong bộ nhớ tạm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ nhật ký`}),`: Nếu một hoặc nhiều gói được đăng ký hoặc công bố (`,c.jsx(t.code,{children:`changed > 0`}),`), bộ nhớ đệm cập nhật sẽ được lưu lại vào `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`. Nếu không có gói nào cần thay đổi, nó sẽ ghi nhật ký `,c.jsx(t.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`sử-dụng`,children:`Sử dụng`}),`
`,c.jsx(t.p,{children:`Chạy lệnh công bố thông qua CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsxs(t.p,{children:[`Hoặc cấu hình trong phần scripts của tệp `,c.jsx(t.code,{children:`package.json`}),` gốc:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "publish:packages": "dxt-build-publish-packages"
  }
}
`})}),`
`,c.jsx(t.h2,{id:`thông-tin-chi-tiết-bổ-sung`,children:`Thông tin chi tiết bổ sung`}),`
`,c.jsxs(t.h3,{id:`tệp-bộ-nhớ-đệm-nhật-ký-ui-publishlogjson`,children:[`Tệp bộ nhớ đệm nhật ký (`,c.jsx(t.code,{children:`ui-publish.log.json`}),`)`]}),`
`,c.jsx(t.p,{children:`Bộ nhớ đệm phiên bản cục bộ được lưu trữ tại:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`./logs/ui-publish.log.json
`})}),`
`,c.jsxs(t.p,{children:[`Nếu bạn muốn buộc công bố lại tất cả các gói bất kể tính nhất quán của phiên bản, bạn có thể xóa tệp này hoặc đặt lại nội dung của nó thành `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.h3,{id:`loại-trừ-các-gói-khỏi-quy-trình-công-bố`,children:`Loại trừ các gói khỏi quy trình công bố`}),`
`,c.jsxs(t.p,{children:[`Nếu bạn muốn một gói được bỏ qua bởi trình công bố, hãy thêm một trong các thuộc tính sau vào tệp `,c.jsx(t.code,{children:`package.json`}),` của gói đó:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "private": true
}
`})}),`
`,c.jsx(t.p,{children:`hoặc:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ui-no-publish": true
}
`})}),`
`,c.jsx(t.h3,{id:`lệnh-công-bố-tùy-chỉnh`,children:`Lệnh công bố tùy chỉnh`}),`
`,c.jsxs(t.p,{children:[`Bạn có thể xác định một tập lệnh công bố tùy chỉnh bên trong phần `,c.jsx(t.code,{children:`scripts`}),` của tệp `,c.jsx(t.code,{children:`package.json`}),` của gói:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "publish-to-npm": "npm publish --access public --tag next"
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};