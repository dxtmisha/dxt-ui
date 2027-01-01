import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/convectorColor - Chuyển đổi màu sắc`}),`
`,c.jsx(n.h1,{id:`hàm-convectorcolor`,children:`Hàm convectorColor`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`convectorColor`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Hàm `,c.jsx(n.code,{children:`convectorColor`}),` là một phần của hệ thống convector để xử lý các token thuộc tính. Vai trò chính của nó là trích xuất siêu dữ liệu màu sắc cụ thể từ các phần mở rộng 'studio.tokens' và áp dụng chúng vào đối tượng thuộc tính. Hiện tại, hàm chuyên về xử lý các sửa đổi độ mờ (alpha).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Studio Tokens`}),` — hoạt động với các phần mở rộng `,c.jsx(n.code,{children:`$extensions['studio.tokens']`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sửa đổi độ mờ`}),` — trích xuất giá trị `,c.jsx(n.code,{children:`alpha`}),` từ các tham số sửa đổi và lưu trữ nó trong khóa hệ thống `,c.jsx(n.code,{children:`cssColorOpacity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hóa`}),` — được gọi trong quá trình chuẩn hóa thuộc tính khi phát hiện siêu dữ liệu tương ứng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsx(n.p,{children:`Hàm chấp nhận một đối số duy nhất:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — đối tượng dữ liệu đầu vào của thuộc tính, đối tượng này sẽ được thay đổi (mute) trong quá trình thực thi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-examples`,children:`Ví dụ (Examples)`}),`
`,c.jsx(n.h3,{id:`xử-lý-sửa-đổi-độ-mờ`,children:`Xử lý sửa đổi độ mờ`}),`
`,c.jsxs(n.p,{children:[`Nếu một token chứa thông tin sửa đổi màu sắc, `,c.jsx(n.code,{children:`convectorColor`}),` sẽ trích xuất thông tin đó:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertyKey } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`cơ-chế-xử-lý`,children:`Cơ chế xử lý`}),`
`,c.jsxs(n.p,{children:[`Quá trình xử lý dữ liệu trong `,c.jsx(n.code,{children:`convectorColor`}),` bao gồm các bước sau:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm phần mở rộng`}),`: Hàm tìm kiếm đường dẫn `,c.jsx(n.code,{children:`$extensions['studio.tokens'].modify`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định kiểu`}),`: Nếu kiểu sửa đổi được thiết lập là `,c.jsx(n.code,{children:`alpha`}),`, hàm sẽ bắt đầu xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu trữ dữ liệu`}),`: Giá trị độ mờ (`,c.jsx(n.code,{children:`value`}),`) được ghi vào thuộc tính của đối tượng `,c.jsx(n.code,{children:`item`}),` bằng khóa `,c.jsx(n.code,{children:`_o`}),` (được lưu trong `,c.jsx(n.code,{children:`PropertyKey.cssColorOpacity`}),`). Nếu không có giá trị nào được chỉ định, giá trị mặc định là `,c.jsx(n.code,{children:`'1'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phạm-vi-ứng-dụng`,children:`Phạm vi ứng dụng`}),`
`,c.jsxs(n.p,{children:[`Hàm này được dùng trong các lớp xử lý thuộc tính (ví dụ: `,c.jsx(n.code,{children:`PropertiesStandard`}),`) để làm phong phú dữ liệu token với thông tin về độ mờ được lấy từ các công cụ thiết kế.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};