import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesStandard - Chuẩn hóa thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesstandard`,children:`Lớp PropertiesStandard`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesStandard`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesStandard`}),` là cơ chế trung tâm để chuẩn hóa dữ liệu trong hệ thống thiết kế. Nhiệm vụ chính của nó là chuyển đổi dữ liệu đầu vào token "thô" (có thể được biểu diễn dưới dạng chuỗi, số hoặc đối tượng đơn giản hóa) thành một cấu trúc `,c.jsx(n.code,{children:`PropertyItem`}),` được định kiểu nghiêm ngặt mà các công cụ khác của hệ thống có thể làm việc cùng.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa dữ liệu`}),` — đảm bảo rằng mọi thuộc tính đều có một tập hợp các trường tiêu chuẩn (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`index`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý đệ quy`}),` — tự động chuẩn hóa các cấu trúc đối tượng lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động phát hiện kiểu`}),` — cố gắng xác định kiểu thuộc tính dựa trên tên của nó (thông qua `,c.jsx(n.code,{children:`PropertiesTypes`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích thông minh`}),` — phân biệt giữa các giá trị thông thường và các thuộc tính meta đặc biệt (bắt đầu bằng `,c.jsx(n.code,{children:`__`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất dữ liệu`}),` — hợp nhất chính xác dữ liệu mới với dữ liệu hiện có, duy trì tính toàn vẹn của cấu trúc.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp này cung cấp các phương thức tĩnh, vì vậy không cần phải khởi tạo thông qua `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Gọi một phương thức tĩnh
const standardized = PropertiesStandard.to(rawInput)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`Một phương thức tĩnh nhận dữ liệu thô hoặc danh sách thuộc tính và trả về một `,c.jsx(n.code,{children:`PropertyList`}),` đã được chuẩn hóa hoàn toàn. Phương thức này lặp qua tất cả các phần tử, xác định khóa, kiểu và giá trị của chúng, đồng thời xử lý đệ quy các đối tượng lồng nhau.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyListOrData`}),` — dữ liệu thuộc tính đầu vào ở bất kỳ định dạng nào được hỗ trợ.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — một đối tượng trong đó mọi phần tử đều được đưa về tiêu chuẩn `,c.jsx(n.code,{children:`PropertyItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesStandard.to({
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
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`thuật-toán-chuẩn-hóa-getitem`,children:`Thuật toán chuẩn hóa (getItem)`}),`
`,c.jsx(n.p,{children:`Khi xử lý từng phần tử, các bước sau được thực hiện:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi đối tượng`}),`: Phương thức `,c.jsx(n.code,{children:`toItem`}),` kiểm tra kiểu giá trị đầu vào. Nếu là chuỗi hoặc mảng, nó sẽ được bọc trong một đối tượng `,c.jsx(n.code,{children:`{ value: ... }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tách dữ liệu meta`}),`: Phương thức `,c.jsx(n.code,{children:`getValueAndSpecial`}),` tách giá trị hữu ích (`,c.jsx(n.code,{children:`value`}),`) khỏi các khóa điều khiển đặc biệt (ví dụ: `,c.jsx(n.code,{children:`__custom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định kiểu`}),`: Nếu kiểu không được chỉ định rõ ràng, phương thức `,c.jsx(n.code,{children:`addType`}),` cố gắng tính toán nó dựa trên tên khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra tính hoàn tất`}),`: Phương thức `,c.jsx(n.code,{children:`addFull`}),` thêm các thẻ `,c.jsx(n.code,{children:`fullName`}),` hoặc `,c.jsx(n.code,{children:`fullValue`}),` nếu dữ liệu không yêu cầu xử lý thêm (ví dụ: đối với các liên kết đã được phân giải).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi giá trị`}),`: Thông qua `,c.jsx(n.code,{children:`addValue`}),`, tất cả các giá trị số được chuyển đổi thành chuỗi, thêm đơn vị khi cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký chỉ mục (Index)`}),`: Mỗi phần tử được gán một `,c.jsx(n.code,{children:`index`}),` đã được làm sạch để phục vụ việc truy vết nhanh chóng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(n.h3,{id:`chuẩn-hóa-một-cấu-trúc-phức-tạp`,children:`Chuẩn hóa một cấu trúc phức tạp`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = {
  header: {
    height: 60,
    background: '{color.white}'
  }
}

const standardData = PropertiesStandard.to(data)
// Tất cả các trường trong standardData.header.value hiện có cấu trúc PropertyItem chính xác
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};