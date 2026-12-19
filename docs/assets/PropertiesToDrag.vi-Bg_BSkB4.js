import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToDrag - Bộ chuyển đổi chuyển dời nhánh thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestodrag`,children:`Lớp PropertiesToDrag`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToDrag`}),` quản lý việc dịch chuyển và di dời các thuộc tính từ một nhánh của cây cấu hình thiết kế sang một nhánh khác dựa trên chỉ thị `,c.jsx(n.code,{children:`drag`}),`. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy tắc di dời`}),` — Di dời phần tử thuộc tính theo các đường dẫn được định nghĩa trong thuộc tính `,c.jsx(n.code,{children:`drag`}),` (sử dụng các phân đoạn đường dẫn tương đối như `,c.jsx(n.code,{children:`.`}),` hoặc `,c.jsx(n.code,{children:`..`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp đích đến`}),` — Tự động tạo thư mục đích và cấu trúc bằng cách sử dụng các định nghĩa của `,c.jsx(n.code,{children:`dragSetting`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Di chuyển giá trị nguyên tử`}),` — Trộn các giá trị vào phần tử đích trong khi xóa chúng khỏi vị trí nguồn một cách an toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu cây thuộc tính đã dịch chuyển vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`007-03-drag`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToDrag, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToDrag(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-di-dời`,children:`Thao tác di dời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để bắt đầu đọc và dịch chuyển các nhánh thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDragSetting(property: PropertyItemsItem): Record<string, PropertyItem> | undefined`}),` — Đánh giá cấu hình `,c.jsx(n.code,{children:`dragSetting`}),` để tìm nạp các thuộc tính mẫu đại diện cho các vị trí đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(properties?: PropertyItemsItem): void`}),` — Duyệt đệ quy cây thuộc tính để xác định vị trí và xử lý các nút được nhắm mục tiêu bởi `,c.jsx(n.code,{children:`drag`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`drag(parents: PropertyItemsParent[], item: PropertyItem, setting: Record<string, PropertyItem>): PropertyItem | undefined`}),` — Thực hiện tìm kiếm đường dẫn (`,c.jsx(n.code,{children:`.`}),` cho gốc, `,c.jsx(n.code,{children:`..`}),` cho cha) để xác định nút đích chính xác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGo(item: PropertyItem, itemDrag: PropertyItem): boolean`}),` — Sao chép các thuộc tính và giá trị từ phần tử nguồn sang phần tử đích.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};