import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSort - Bộ sắp xếp cây Token`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestosort`,children:`Lớp PropertiesToSort`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToSort`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToSort`}),` sắp xếp và thứ tự hóa các phần tử trong cây token thiết kế theo các quy tắc, danh mục, biến và tên được xác định trước. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sắp xếp theo quy tắc`}),` — Sắp xếp các thuộc tính thiết kế bằng cách sử dụng các quy tắc sắp xếp được định nghĩa trong `,c.jsx(n.code,{children:`sortList`}),` dựa trên biến và danh mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sắp xếp lại theo cấp bậc`}),` — Sắp xếp đệ quy các giá trị lồng nhau và các nhánh con bên trong các nút chứa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp chỉ mục`}),` — Gán một điểm ưu tiên số được tính toán cho mỗi token để thực hiện sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu cây thuộc tính đã sắp xếp vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`048-sort`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSort(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-sắp-xếp`,children:`Thao tác sắp xếp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để bắt đầu sắp xếp cấu trúc token thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(properties?: PropertyItemsItem): PropertyList`}),` — Duyệt đệ quy các thuộc tính và sắp xếp các mảng con và giá trị thuộc tính của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCategoryName(item: PropertyItem): string`}),` — Trả về một chuỗi tham chiếu danh mục đã định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeys(item: PropertyItem): Item<number>`}),` — Trả về chuỗi khóa chỉ mục sắp xếp và tính toán thứ tự sắp xếp dựa trên các quy tắc của `,c.jsx(n.code,{children:`sortList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`join(data: PropertiesSortList): PropertyList`}),` — Thực hiện sắp xếp mảng cuối cùng theo trọng số/thứ tự và ánh xạ các phần tử trở lại danh sách đối tượng đã sắp xếp.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};