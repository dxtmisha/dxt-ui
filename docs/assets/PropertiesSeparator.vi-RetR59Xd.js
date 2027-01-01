import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesSeparator - Phân tách thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesseparator`,children:`Lớp PropertiesSeparator`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesSeparator`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesSeparator`}),` được thiết kế để tự động chuyển đổi cấu trúc phẳng của các token có tên phức hợp (sử dụng dấu phân cách) thành cấu trúc phân cấp của các đối tượng lồng nhau. Điều này cho phép tổ chức thuộc tính một cách logic, ví dụ: biến `,c.jsx(t.code,{children:`button.primary.background`}),` thành `,c.jsx(t.code,{children:`{ button: { primary: { background: ... } } }`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lồng ghép tự động`}),` — chuyển đổi các khóa phẳng với dấu phân cách (mặc định là `,c.jsx(t.code,{children:`.`}),`) thành các đối tượng lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý đệ quy`}),` — hỗ trợ độ sâu lồng nhau không giới hạn (với khả năng giới hạn thông qua cấu hình).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất thông minh`}),` — hợp nhất chính xác các thuộc tính con mới với các đối tượng hiện có bằng cách thay thế đệ quy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm sạch tên`}),` — tự động loại bỏ các tiền tố và hậu tố kỹ thuật (ví dụ: tên cơ bản của dấu phân cách) trước khi xử lý.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp này cung cấp các phương thức tĩnh, vì vậy không cần phải khởi tạo thông qua `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Sử dụng các phương thức tĩnh
const results = PropertiesSeparator.to(rawProperties)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`is`,children:c.jsx(t.code,{children:`is`})}),`
`,c.jsxs(t.p,{children:[`Một phương thức tĩnh để kiểm tra nhanh xem danh sách thuộc tính được cung cấp có chứa bất kỳ khóa nào yêu cầu phân tách hay không. Nó quét cấp độ cao nhất (và các cấp độ lồng nhau lên đến giới hạn `,c.jsx(t.code,{children:`limit`}),`) để tìm các ký tự phân cách trong tên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — danh sách các thuộc tính cần phân tích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit: number`}),` — độ sâu tối đa của việc kiểm tra (mặc định được lấy từ `,c.jsx(t.code,{children:`PropertiesConfig`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có ít nhất một khóa chứa dấu phân cách.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const needsSplitting = PropertiesSeparator.is(myProperties);
// Kết quả: true nếu tồn tại các khóa như "color.blue.50"
`})}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsx(t.p,{children:`Một phương thức tĩnh thực hiện quá trình chuyển đổi thực tế từ danh sách thuộc tính phẳng thành cấu trúc lồng nhau. Phương thức lặp lại đệ quy qua tất cả các phần tử và nếu tìm thấy một khóa có dấu phân cách, nó sẽ "bao bọc" thuộc tính vào một chuỗi các đối tượng lồng nhau theo các phân đoạn tên.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — danh sách các thuộc tính cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — một danh sách thuộc tính mới với cấu trúc phân cấp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nestedProperties = PropertiesSeparator.to({
  'palette.blue.50': { value: '#e3f2fd' }
});
/* Kết quả:
{
  palette: {
    value: {
      blue: {
        value: {
          '50': { value: '#e3f2fd', __wrap: true }
        }
      }
    }
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`cơ-chế-phân-tách-tên-the-name-splitting-mechanism`,children:`Cơ chế phân tách tên (The Name Splitting Mechanism)`}),`
`,c.jsxs(t.p,{children:[`Quá trình chuyển đổi trong `,c.jsx(t.code,{children:`PropertiesSeparator`}),` bao gồm các bước sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện dấu phân cách`}),`: Phương thức `,c.jsx(t.code,{children:`to`}),` kiểm tra từng tên thuộc tính thông qua `,c.jsx(t.code,{children:`PropertiesKeys.isSeparator`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân đoạn`}),`: Nếu tìm thấy dấu phân cách, tên sẽ được chia thành các phần (ví dụ: `,c.jsx(t.code,{children:`a.b.c`}),` -> `,c.jsx(t.code,{children:`['a', 'b', 'c']`}),`). Các ký tự kỹ thuật sẽ được loại bỏ trước đó thông qua `,c.jsx(t.code,{children:`removeBasicName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bao bọc (Wrapping)`}),`: Phương thức `,c.jsx(t.code,{children:`wrap`}),` tạo đệ quy các đối tượng `,c.jsx(t.code,{children:`value`}),` lồng nhau, đặt phần tử thuộc tính ban đầu ở cấp sâu nhất. Các đối tượng trung gian được đánh dấu bằng `,c.jsx(t.code,{children:`__wrap: true`}),` để chỉ định bản chất cấu trúc của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất đệ quy`}),`: "Nhánh" kết quả được hợp nhất với đối tượng `,c.jsx(t.code,{children:`data`}),` chính thông qua `,c.jsx(t.code,{children:`replaceRecursive`}),`, cho phép nhiều thuộc tính có cùng gốc (ví dụ: `,c.jsx(t.code,{children:`blue.50`}),` và `,c.jsx(t.code,{children:`blue.100`}),`) tập hợp chính xác dưới một đối tượng `,c.jsx(t.code,{children:`blue`}),` duy nhất.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(t.h3,{id:`nhóm-các-màu-sắc-bảng-màu-palette`,children:`Nhóm các màu sắc bảng màu (Palette)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const flatPalette = {
  'blue.50': { value: '#eef' },
  'blue.100': { value: '#ccf' }
}

const tree = PropertiesSeparator.to(flatPalette)
// Các thuộc tính hiện được nhóm trong đối tượng tree.blue.value
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};