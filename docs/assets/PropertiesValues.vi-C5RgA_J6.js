import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesValues - Giá trị thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesvalues`,children:`Lớp PropertiesValues`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesValues`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesValues`}),` cung cấp các phương thức hỗ trợ để xác thực và chuẩn hóa các giá trị thuộc tính (token). Nó chịu trách nhiệm nhận dạng các định dạng dữ liệu (màu sắc, giá trị đầy đủ) và đưa chúng về một tiêu chuẩn thống nhất trước khi sử dụng trong việc tạo kiểu.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhận dạng điểm đánh dấu`}),` — xác định các giá trị được đánh dấu là "đầy đủ" (không yêu cầu xử lý thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực màu sắc`}),` — kiểm tra các chuỗi theo định dạng HEX (bao gồm cả độ trong suốt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa kiểu`}),` — tự động chuyển đổi các giá trị số thành chuỗi để đảm bảo tính nhất quán.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch dữ liệu`}),` — loại bỏ các điểm đánh dấu hệ thống trước khi sử dụng giá trị cuối cùng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp này chỉ chứa các phương thức tĩnh, vì vậy không cần phải khởi tạo thông qua `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Truy cập các phương thức tĩnh
const isFull = PropertiesValues.isFull('=someValue')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`isfull`,children:c.jsx(n.code,{children:`isFull`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem một giá trị chuỗi có bắt đầu bằng điểm đánh dấu đặc biệt `,c.jsx(n.code,{children:`=`}),` (dấu bằng) hay không. Điểm đánh dấu này báo hiệu cho hệ thống rằng giá trị đó là cuối cùng và không yêu cầu xử lý tham chiếu hoặc các chuyển đổi khác.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['value']`}),` — giá trị thuộc tính cần xác minh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu giá trị được đánh dấu là đầy đủ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesValues.isFull('=100%');
// Kết quả: true
`})}),`
`,c.jsx(n.h3,{id:`iscolor`,children:c.jsx(n.code,{children:`isColor`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem chuỗi được cung cấp có phải là màu HEX hợp lệ hay không (bắt đầu bằng biểu tượng `,c.jsx(n.code,{children:`#`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['__c']`}),` — giá trị cần xác minh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu chuỗi giống với màu HEX.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isHex = PropertiesValues.isColor('#ff0000');
// Kết quả: true
`})}),`
`,c.jsx(n.h3,{id:`iscolorwithopacity`,children:c.jsx(n.code,{children:`isColorWithOpacity`})}),`
`,c.jsxs(n.p,{children:[`Một kiểm tra chuyên biệt cho các màu HEX có kênh alpha. Nó kiểm tra xem chuỗi có khớp với định dạng HEX tám chữ số hay không (ví dụ: `,c.jsx(n.code,{children:`#rrggbbaa`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['__c']`}),` — giá trị cần xác minh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu đó là màu có độ trong suốt.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isTrans = PropertiesValues.isColorWithOpacity('#ff000080');
// Kết quả: true
`})}),`
`,c.jsx(n.h3,{id:`revalue`,children:c.jsx(n.code,{children:`reValue`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa giá trị để sử dụng tiếp. Nếu giá trị được đánh dấu là "đầy đủ", điểm đánh dấu `,c.jsx(n.code,{children:`=`}),` sẽ bị loại bỏ. Nếu giá trị là một số, nó sẽ được chuyển đổi thành chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['value']`}),` — giá trị thuộc tính ban đầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`PropertyItemPartial['value']`}),` — giá trị chuỗi (hoặc đối tượng ban đầu) đã được chuẩn hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const val1 = PropertiesValues.reValue('=12px'); // '12px'
const val2 = PropertiesValues.reValue(24); // '24'
`})}),`
`,c.jsx(n.h3,{id:`getexpfull`,children:c.jsx(n.code,{children:`getExpFull`})}),`
`,c.jsx(n.p,{children:`Trả về biểu thức chính quy được sử dụng để xác định điểm đánh dấu giá trị đầy đủ.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`RegExp`}),` — biểu thức chính quy `,c.jsx(n.code,{children:`/^=/`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const regex = PropertiesValues.getExpFull();
`})}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-chuẩn-hóa-giá-trị-value-normalization-process`,children:`Quy trình chuẩn hóa giá trị (Value Normalization Process)`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra tính "đầy đủ"`}),`: Phương thức `,c.jsx(n.code,{children:`isFull`}),` xác định xem có nên bỏ qua giai đoạn xử lý tham chiếu hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định kiểu`}),`: Tất cả các số được chuyển đổi thành kiểu chuỗi thông qua `,c.jsx(n.code,{children:`reValue`}),` để tránh lỗi khi nối chuỗi trong CSS/SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc`}),`: Các điểm đánh dấu điều khiển (như `,c.jsx(n.code,{children:`=`}),`) được loại bỏ khỏi chuỗi cuối cùng để ngăn chúng xuất hiện trong mã CSS kết quả.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(n.h3,{id:`xác-thực-và-làm-sạch-dữ-liệu-đầu-vào`,children:`Xác thực và làm sạch dữ liệu đầu vào`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const rawValue = '=rgba(0,0,0,0.5)'

if (PropertiesValues.isFull(rawValue)) {
  const cleanValue = PropertiesValues.reValue(rawValue)
  console.log(cleanValue) // 'rgba(0,0,0,0.5)'
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};