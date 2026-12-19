import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSimilar - Bộ kế thừa thuộc tính Token tương tự`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestosimilar`,children:`Lớp PropertiesToSimilar`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToSimilar`}),` tìm kiếm ở các cấp cha của cây cấu hình thiết kế để định vị các thuộc tính tương tự (có tên khớp nhau) và kế thừa kiểu cũng như các quy tắc đổi tên của chúng. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa thuộc tính`}),` — Cho phép các token con kế thừa định dạng đổi tên và các biến thuộc tính từ các đường dẫn gốc/cha khớp nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc ngoại lệ`}),` — Tự động chặn kế thừa từ các nút được chỉ định làm không gian tên `,c.jsx(n.code,{children:`classType`}),` hoặc `,c.jsx(n.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm ngược lên`}),` — Quét đệ quy các tổ tiên cha theo thứ tự ngược lại (từ dưới lên) để tìm các thuộc tính phù hợp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu cấu trúc token đã cập nhật vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`010-similar`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToSimilar, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToSimilar(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-kế-thừa`,children:`Thao tác kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua tất cả các thuộc tính và áp dụng các giá trị kế thừa từ các phần tử cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(name: string, item: PropertyItem, parents: PropertyItemsParent[]): PropertyItem | undefined`}),` — Đánh giá các cấu trúc cha khớp nhau để tìm một ứng cử viên thuộc tính nguồn cho việc kế thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(item: PropertyItem): boolean`}),` — Xác thực xem một phần tử token có phải là biến hoặc thuộc tính thích hợp để kế thừa hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isException(item?: PropertyItem): boolean`}),` — Trả về true nếu kiểu token khớp với một trong những ngoại lệ không gian tên bị chặn.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};