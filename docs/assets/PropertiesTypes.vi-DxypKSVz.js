import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesTypes - Các kiểu thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestypes`,children:`Lớp PropertiesTypes`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesTypes`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesTypes`}),` đóng vai trò là một danh mục hệ thống và bộ phân tích cho các kiểu thuộc tính trong hệ thống thiết kế. Nhiệm vụ chính của nó là xác định danh mục thuộc tính (biến, bộ chọn, trạng thái, truy vấn truyền thông, v.v.) dựa trên các biểu tượng tiền tố đặc biệt hoặc các quy ước đặt tên khóa.`]}),`
`,c.jsx(t.h2,{id:`ánh-xạ-biểu-tượng-và-kiểu`,children:`Ánh xạ Biểu tượng và Kiểu`}),`
`,c.jsx(t.p,{children:`Hệ thống sử dụng các ánh xạ biểu tượng sang kiểu như sau:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` — `,c.jsx(t.strong,{children:`var`}),` (biến CSS)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`::`}),` — `,c.jsx(t.strong,{children:`virtual`}),` (phần tử ảo)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`:`}),` — `,c.jsx(t.strong,{children:`selector`}),` (bộ chọn SCSS)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` — `,c.jsx(t.strong,{children:`state`}),` (trạng thái, ví dụ: :hover)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#`}),` — `,c.jsx(t.strong,{children:`subclass`}),` (lớp con)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@@`}),` — `,c.jsx(t.strong,{children:`linkClass`}),` (liên kết đến một lớp)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@`}),` — `,c.jsx(t.strong,{children:`link`}),` (liên kết đến một token)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&&`}),` — `,c.jsx(t.strong,{children:`root`}),` (SCSS @at-root)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&`}),` — `,c.jsx(t.strong,{children:`scss`}),` (bộ chọn SCSS)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--`}),` — `,c.jsx(t.strong,{children:`none`}),` (thuộc tính bị bỏ qua)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp này chỉ chứa các phương thức tĩnh và không yêu cầu khởi tạo thông qua `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Sử dụng các phương thức tĩnh
const type = PropertiesTypes.getTypeInName('$primary-color')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`isintype`,children:c.jsx(t.code,{children:`isInType`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem kiểu thuộc tính hiện tại có nằm trong danh sách các kiểu được cho phép hay không. Được sử dụng để lọc các thuộc tính trong quá trình tạo các khối cụ thể (ví dụ: chỉ các truy vấn truyền thông).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: PropertyItem['_type']`}),` — kiểu thuộc tính cần xác minh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: PropertyType[]`}),` — một mảng các kiểu được cho phép.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu kiểu khớp với một kiểu trong danh sách.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isMedia = PropertiesTypes.isInType(type, ['media', 'media-max']);
`})}),`
`,c.jsx(t.h3,{id:`istypeinname`,children:c.jsx(t.code,{children:`isTypeInName`})}),`
`,c.jsx(t.p,{children:`Xác định xem chuỗi tên (khóa) được cung cấp có chứa bất kỳ biểu tượng kiểu dành riêng nào ở đầu hay không.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên khóa thuộc tính.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu xác định được biểu tượng kiểu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const hasSymbol = PropertiesTypes.isTypeInName('$myVar');
// Kết quả: true
`})}),`
`,c.jsx(t.h3,{id:`iscontainertype-propertyitem_type-boolean`,children:c.jsx(t.code,{children:`isContainer(type: PropertyItem['_type']): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem kiểu thuộc tính có thuộc kiểu container query hay không.`}),`
`,c.jsx(t.h3,{id:`isscssname-string-boolean`,children:c.jsx(t.code,{children:`isScss(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem tên thuộc tính có phải là biến SCSS đặc biệt hay không.`}),`
`,c.jsx(t.h3,{id:`isrootname-string-boolean`,children:c.jsx(t.code,{children:`isRoot(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem thuộc tính có áp dụng cho cấp gốc (:root) hay không.`}),`
`,c.jsx(t.h3,{id:`ismedia`,children:c.jsx(t.code,{children:`isMedia`})}),`
`,c.jsxs(t.p,{children:[`Một kiểm tra chuyên biệt để xác định xem kiểu thuộc tính có liên quan đến các truy vấn truyền thông hay không (`,c.jsx(t.code,{children:`media`}),` hoặc `,c.jsx(t.code,{children:`media-max`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: PropertyItem['_type']`}),` — kiểu thuộc tính.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu đó là kiểu truyền thông.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (PropertiesTypes.isMedia(item.type)) { /* ... */ }
`})}),`
`,c.jsx(t.h3,{id:`gettypeinname`,children:c.jsx(t.code,{children:`getTypeInName`})}),`
`,c.jsxs(t.p,{children:[`Phương thức chính để trích xuất kiểu từ một tên khóa. Nếu tìm thấy một biểu tượng đặc biệt ở đầu khóa, phương thức sẽ trả về kiểu tương ứng của nó. Nếu không tìm thấy biểu tượng nhưng khóa chứa dấu phân cách `,c.jsx(t.code,{children:`|`}),`, phần trước dấu phân cách sẽ được chuyển đổi sang kebab-case và được trả về làm kiểu.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên khóa thuộc tính.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`PropertyItem['_type']`}),` — ID kiểu đã xác định hoặc `,c.jsx(t.code,{children:`null`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const type1 = PropertiesTypes.getTypeInName('$color'); // 'var'
const type2 = PropertiesTypes.getTypeInName('custom|value'); // 'custom'
`})}),`
`,c.jsx(t.h3,{id:`getbysymbol`,children:c.jsx(t.code,{children:`getBySymbol`})}),`
`,c.jsx(t.p,{children:`Trả về tên kiểu được gán cho một biểu tượng hoặc chuỗi cụ thể.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — biểu tượng (ví dụ: `,c.jsx(t.code,{children:`$`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — tên kiểu (ví dụ: `,c.jsx(t.code,{children:`var`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const typeName = PropertiesTypes.getBySymbol('$'); // 'var'
`})}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`cơ-chế-nhận-dạng-qua-regexp`,children:`Cơ chế nhận dạng qua RegExp`}),`
`,c.jsxs(t.p,{children:[`Việc tìm kiếm biểu tượng trong `,c.jsx(t.code,{children:`PropertiesTypes`}),` được thực hiện thông qua một biểu thức chính quy động được tạo từ các khóa từ điển `,c.jsx(t.code,{children:`SYMBOLS`}),`. Phương thức `,c.jsx(t.code,{children:`getExpSymbols`}),` tạo ra một biểu thức để:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Tìm kiếm các biểu tượng dành riêng ở đầu chuỗi (ví dụ: `,c.jsx(t.code,{children:`@`}),`, `,c.jsx(t.code,{children:`&&`}),`, `,c.jsx(t.code,{children:`~`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Tìm kiếm các kiểu tự định nghĩa được đặt tên trước một dấu gạch đứng (ví dụ: `,c.jsx(t.code,{children:`media|...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Nhóm các kết quả để trích xuất kiểu hiệu quả bằng phương thức `,c.jsx(t.code,{children:`getTypeInName`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(t.h3,{id:`xác-định-các-kiểu-trong-quá-trình-phân-tích-token`,children:`Xác định các kiểu trong quá trình phân tích Token`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const keys = ['$primary', ':hover', '@link'];

keys.forEach(key => {
  console.log(\`\${key} is type: \${PropertiesTypes.getTypeInName(key)}\`);
});
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};