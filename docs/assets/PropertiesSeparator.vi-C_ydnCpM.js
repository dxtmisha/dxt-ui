import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesSeparator - Phân tách thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesseparator`,children:`Lớp PropertiesSeparator`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesSeparator`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesSeparator`}),` được thiết kế để tự động chuyển đổi cấu trúc phẳng của các token có tên phức hợp (sử dụng dấu phân cách) thành cấu trúc phân cấp của các đối tượng lồng nhau. Điều này cho phép tổ chức thuộc tính một cách logic, ví dụ: biến `,c.jsx(n.code,{children:`button.primary.background`}),` thành `,c.jsx(n.code,{children:`{ button: { primary: { background: ... } } }`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lồng ghép tự động`}),` — chuyển đổi các khóa phẳng với dấu phân cách (mặc định là `,c.jsx(n.code,{children:`.`}),`) thành các đối tượng lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý đệ quy`}),` — hỗ trợ độ sâu lồng nhau không giới hạn (với khả năng giới hạn thông qua cấu hình).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất thông minh`}),` — hợp nhất chính xác các thuộc tính con mới với các đối tượng hiện có bằng cách thay thế đệ quy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch tên`}),` — tự động loại bỏ các tiền tố và hậu tố kỹ thuật (ví dụ: tên cơ bản của dấu phân cách) trước khi xử lý.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp này cung cấp các phương thức tĩnh, vì vậy không cần phải khởi tạo thông qua `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Sử dụng các phương thức tĩnh
const results = PropertiesSeparator.to(rawProperties)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`is`,children:c.jsx(n.code,{children:`is`})}),`
`,c.jsxs(n.p,{children:[`Một phương thức tĩnh để kiểm tra nhanh xem danh sách thuộc tính được cung cấp có chứa bất kỳ khóa nào yêu cầu phân tách hay không. Nó quét cấp độ cao nhất (và các cấp độ lồng nhau lên đến giới hạn `,c.jsx(n.code,{children:`limit`}),`) để tìm các ký tự phân cách trong tên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — danh sách các thuộc tính cần phân tích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — độ sâu tối đa của việc kiểm tra (mặc định được lấy từ `,c.jsx(n.code,{children:`PropertiesConfig`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu có ít nhất một khóa chứa dấu phân cách.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const needsSplitting = PropertiesSeparator.is(myProperties);
// Kết quả: true nếu tồn tại các khóa như "color.blue.50"
`})}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsx(n.p,{children:`Một phương thức tĩnh thực hiện quá trình chuyển đổi thực tế từ danh sách thuộc tính phẳng thành cấu trúc lồng nhau. Phương thức lặp lại đệ quy qua tất cả các phần tử và nếu tìm thấy một khóa có dấu phân cách, nó sẽ "bao bọc" thuộc tính vào một chuỗi các đối tượng lồng nhau theo các phân đoạn tên.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — danh sách các thuộc tính cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — một danh sách thuộc tính mới với cấu trúc phân cấp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nestedProperties = PropertiesSeparator.to({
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
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`cơ-chế-phân-tách-tên-the-name-splitting-mechanism`,children:`Cơ chế phân tách tên (The Name Splitting Mechanism)`}),`
`,c.jsxs(n.p,{children:[`Quá trình chuyển đổi trong `,c.jsx(n.code,{children:`PropertiesSeparator`}),` bao gồm các bước sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện dấu phân cách`}),`: Phương thức `,c.jsx(n.code,{children:`to`}),` kiểm tra từng tên thuộc tính thông qua `,c.jsx(n.code,{children:`PropertiesKeys.isSeparator`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân đoạn`}),`: Nếu tìm thấy dấu phân cách, tên sẽ được chia thành các phần (ví dụ: `,c.jsx(n.code,{children:`a.b.c`}),` -> `,c.jsx(n.code,{children:`['a', 'b', 'c']`}),`). Các ký tự kỹ thuật sẽ được loại bỏ trước đó thông qua `,c.jsx(n.code,{children:`removeBasicName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bao bọc (Wrapping)`}),`: Phương thức `,c.jsx(n.code,{children:`wrap`}),` tạo đệ quy các đối tượng `,c.jsx(n.code,{children:`value`}),` lồng nhau, đặt phần tử thuộc tính ban đầu ở cấp sâu nhất. Các đối tượng trung gian được đánh dấu bằng `,c.jsx(n.code,{children:`__wrap: true`}),` để chỉ định bản chất cấu trúc của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất đệ quy`}),`: "Nhánh" kết quả được hợp nhất với đối tượng `,c.jsx(n.code,{children:`data`}),` chính thông qua `,c.jsx(n.code,{children:`replaceRecursive`}),`, cho phép nhiều thuộc tính có cùng gốc (ví dụ: `,c.jsx(n.code,{children:`blue.50`}),` và `,c.jsx(n.code,{children:`blue.100`}),`) tập hợp chính xác dưới một đối tượng `,c.jsx(n.code,{children:`blue`}),` duy nhất.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(n.h3,{id:`nhóm-các-màu-sắc-bảng-màu-palette`,children:`Nhóm các màu sắc bảng màu (Palette)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const flatPalette = {
  'blue.50': { value: '#eef' },
  'blue.100': { value: '#ccf' }
}

const tree = PropertiesSeparator.to(flatPalette)
// Các thuộc tính hiện được nhóm trong đối tượng tree.blue.value
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};