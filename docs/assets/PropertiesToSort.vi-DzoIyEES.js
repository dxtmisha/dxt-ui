import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSort - Bộ sắp xếp cây Token`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestosort`,children:`Lớp PropertiesToSort`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToSort`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToSort`}),` sắp xếp và thứ tự hóa các phần tử trong cây token thiết kế theo các quy tắc, danh mục, biến và tên được xác định trước. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sắp xếp theo quy tắc`}),` — Sắp xếp các thuộc tính thiết kế bằng cách sử dụng các quy tắc sắp xếp được định nghĩa trong `,c.jsx(t.code,{children:`sortList`}),` dựa trên biến và danh mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sắp xếp lại theo cấp bậc`}),` — Sắp xếp đệ quy các giá trị lồng nhau và các nhánh con bên trong các nút chứa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp chỉ mục`}),` — Gán một điểm ưu tiên số được tính toán cho mỗi token để thực hiện sắp xếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu cây thuộc tính đã sắp xếp vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`048-sort`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSort(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-sắp-xếp`,children:`Thao tác sắp xếp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để bắt đầu sắp xếp cấu trúc token thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(properties?: PropertyItemsItem): PropertyList`}),` — Duyệt đệ quy các thuộc tính và sắp xếp các mảng con và giá trị thuộc tính của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCategoryName(item: PropertyItem): string`}),` — Trả về một chuỗi tham chiếu danh mục đã định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeys(item: PropertyItem): Item<number>`}),` — Trả về chuỗi khóa chỉ mục sắp xếp và tính toán thứ tự sắp xếp dựa trên các quy tắc của `,c.jsx(t.code,{children:`sortList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`join(data: PropertiesSortList): PropertyList`}),` — Thực hiện sắp xếp mảng cuối cùng theo trọng số/thứ tự và ánh xạ các phần tử trở lại danh sách đối tượng đã sắp xếp.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};