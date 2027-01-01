import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/convectorColor - Chuyển đổi màu sắc`}),`
`,c.jsx(t.h1,{id:`hàm-convectorcolor`,children:`Hàm convectorColor`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`convectorColor`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hàm `,c.jsx(t.code,{children:`convectorColor`}),` là một phần của hệ thống convector để xử lý các token thuộc tính. Vai trò chính của nó là trích xuất siêu dữ liệu màu sắc cụ thể từ các phần mở rộng 'studio.tokens' và áp dụng chúng vào đối tượng thuộc tính. Hiện tại, hàm chuyên về xử lý các sửa đổi độ mờ (alpha).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Studio Tokens`}),` — hoạt động với các phần mở rộng `,c.jsx(t.code,{children:`$extensions['studio.tokens']`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sửa đổi độ mờ`}),` — trích xuất giá trị `,c.jsx(t.code,{children:`alpha`}),` từ các tham số sửa đổi và lưu trữ nó trong khóa hệ thống `,c.jsx(t.code,{children:`cssColorOpacity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động hóa`}),` — được gọi trong quá trình chuẩn hóa thuộc tính khi phát hiện siêu dữ liệu tương ứng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsx(t.p,{children:`Hàm chấp nhận một đối số duy nhất:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — đối tượng dữ liệu đầu vào của thuộc tính, đối tượng này sẽ được thay đổi (mute) trong quá trình thực thi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(t.h3,{id:`xử-lý-sửa-đổi-độ-mờ`,children:`Xử lý sửa đổi độ mờ`}),`
`,c.jsxs(t.p,{children:[`Nếu một token chứa thông tin sửa đổi màu sắc, `,c.jsx(t.code,{children:`convectorColor`}),` sẽ trích xuất thông tin đó:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertyKey } from '@dxtmisha/scripts'

const item = {
  value: '#ff0000',
  $extensions: {
    'studio.tokens': {
      modify: {
        type: 'alpha',
        value: '0.5'
      }
    }
  }
};

convectorColor(item);

console.log(item[PropertyKey.cssColorOpacity]); // '0.5'
`})}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`cơ-chế-xử-lý`,children:`Cơ chế xử lý`}),`
`,c.jsxs(t.p,{children:[`Quá trình xử lý dữ liệu trong `,c.jsx(t.code,{children:`convectorColor`}),` bao gồm các bước sau:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm phần mở rộng`}),`: Hàm tìm kiếm đường dẫn `,c.jsx(t.code,{children:`$extensions['studio.tokens'].modify`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định kiểu`}),`: Nếu kiểu sửa đổi được thiết lập là `,c.jsx(t.code,{children:`alpha`}),`, hàm sẽ bắt đầu xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu trữ dữ liệu`}),`: Giá trị độ mờ (`,c.jsx(t.code,{children:`value`}),`) được ghi vào thuộc tính của đối tượng `,c.jsx(t.code,{children:`item`}),` bằng khóa `,c.jsx(t.code,{children:`_o`}),` (được lưu trong `,c.jsx(t.code,{children:`PropertyKey.cssColorOpacity`}),`). Nếu không có giá trị nào được chỉ định, giá trị mặc định là `,c.jsx(t.code,{children:`'1'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phạm-vi-ứng-dụng`,children:`Phạm vi ứng dụng`}),`
`,c.jsxs(t.p,{children:[`Hàm này được dùng trong các lớp xử lý thuộc tính (ví dụ: `,c.jsx(t.code,{children:`PropertiesStandard`}),`) để làm phong phú dữ liệu token với thông tin về độ mờ được lấy từ các công cụ thiết kế.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};