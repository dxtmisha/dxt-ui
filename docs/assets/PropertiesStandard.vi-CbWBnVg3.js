import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesStandard - Chuẩn hóa thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesstandard`,children:`Lớp PropertiesStandard`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesStandard`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesStandard`}),` là cơ chế trung tâm để chuẩn hóa dữ liệu trong hệ thống thiết kế. Nhiệm vụ chính của nó là chuyển đổi dữ liệu đầu vào token "thô" (có thể được biểu diễn dưới dạng chuỗi, số hoặc đối tượng đơn giản hóa) thành một cấu trúc `,c.jsx(t.code,{children:`PropertyItem`}),` được định kiểu nghiêm ngặt mà các công cụ khác của hệ thống có thể làm việc cùng.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa dữ liệu`}),` — đảm bảo rằng mọi thuộc tính đều có một tập hợp các trường tiêu chuẩn (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`index`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý đệ quy`}),` — tự động chuẩn hóa các cấu trúc đối tượng lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động phát hiện kiểu`}),` — cố gắng xác định kiểu thuộc tính dựa trên tên của nó (thông qua `,c.jsx(t.code,{children:`PropertiesTypes`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích thông minh`}),` — phân biệt giữa các giá trị thông thường và các thuộc tính meta đặc biệt (bắt đầu bằng `,c.jsx(t.code,{children:`__`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất dữ liệu`}),` — hợp nhất chính xác dữ liệu mới với dữ liệu hiện có, duy trì tính toàn vẹn của cấu trúc.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp này cung cấp các phương thức tĩnh, vì vậy không cần phải khởi tạo thông qua `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Gọi một phương thức tĩnh
const standardized = PropertiesStandard.to(rawInput)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`Một phương thức tĩnh nhận dữ liệu thô hoặc danh sách thuộc tính và trả về một `,c.jsx(t.code,{children:`PropertyList`}),` đã được chuẩn hóa hoàn toàn. Phương thức này lặp qua tất cả các phần tử, xác định khóa, kiểu và giá trị của chúng, đồng thời xử lý đệ quy các đối tượng lồng nhau.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyListOrData`}),` — dữ liệu thuộc tính đầu vào ở bất kỳ định dạng nào được hỗ trợ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — một đối tượng trong đó mọi phần tử đều được đưa về tiêu chuẩn `,c.jsx(t.code,{children:`PropertyItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesStandard.to({
  'primary-color': '#007bff',
  'padding': { value: 16, type: 'size' }
});

/* Kết quả:
{
  'primary-color': { 
    value: '#007bff', 
    type: 'color', 
    index: 'primary-color' 
  },
  'padding': { 
    value: '16px', 
    type: 'size', 
    index: 'padding' 
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`thuật-toán-chuẩn-hóa-getitem`,children:`Thuật toán chuẩn hóa (getItem)`}),`
`,c.jsx(t.p,{children:`Khi xử lý từng phần tử, các bước sau được thực hiện:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi đối tượng`}),`: Phương thức `,c.jsx(t.code,{children:`toItem`}),` kiểm tra kiểu giá trị đầu vào. Nếu là chuỗi hoặc mảng, nó sẽ được bọc trong một đối tượng `,c.jsx(t.code,{children:`{ value: ... }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tách dữ liệu meta`}),`: Phương thức `,c.jsx(t.code,{children:`getValueAndSpecial`}),` tách giá trị hữu ích (`,c.jsx(t.code,{children:`value`}),`) khỏi các khóa điều khiển đặc biệt (ví dụ: `,c.jsx(t.code,{children:`__custom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định kiểu`}),`: Nếu kiểu không được chỉ định rõ ràng, phương thức `,c.jsx(t.code,{children:`addType`}),` cố gắng tính toán nó dựa trên tên khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra tính hoàn tất`}),`: Phương thức `,c.jsx(t.code,{children:`addFull`}),` thêm các thẻ `,c.jsx(t.code,{children:`fullName`}),` hoặc `,c.jsx(t.code,{children:`fullValue`}),` nếu dữ liệu không yêu cầu xử lý thêm (ví dụ: đối với các liên kết đã được phân giải).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi giá trị`}),`: Thông qua `,c.jsx(t.code,{children:`addValue`}),`, tất cả các giá trị số được chuyển đổi thành chuỗi, thêm đơn vị khi cần thiết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký chỉ mục (Index)`}),`: Mỗi phần tử được gán một `,c.jsx(t.code,{children:`index`}),` đã được làm sạch để phục vụ việc truy vết nhanh chóng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(t.h3,{id:`chuẩn-hóa-một-cấu-trúc-phức-tạp`,children:`Chuẩn hóa một cấu trúc phức tạp`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = {
  header: {
    height: 60,
    background: '{color.white}'
  }
}

const standardData = PropertiesStandard.to(data)
// Tất cả các trường trong standardData.header.value hiện có cấu trúc PropertyItem chính xác
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};