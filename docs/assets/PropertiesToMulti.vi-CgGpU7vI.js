import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToMulti - Bộ chuyển đổi thuộc tính đa giá trị`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestomulti`,children:`Lớp PropertiesToMulti`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToMulti`}),` chuyển đổi các token thiết kế chứa nhiều thuộc tính hoặc trạng thái tùy chỉnh thành các cấu trúc chuẩn hóa, nơi các giá trị được gom nhóm phù hợp dưới tên khóa của chúng. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi đa giá trị`}),` — Tìm các thuộc tính kiểu `,c.jsx(n.code,{children:`property`}),` chứa các giá trị lồng nhau phức tạp và tái cấu trúc chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thăng cấp trạng thái`}),` — Giải quyết các giá trị cơ bản (như biến hoặc trạng thái) và ánh xạ chúng vào các cấu trúc bổ trợ trạng thái.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các cấu trúc đã chuyển đổi vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`012-multi`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToMulti, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToMulti(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-chuyển-đổi`,children:`Thao tác chuyển đổi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để lấy ra các thuộc tính đa giá trị và viết lại các phần tử con của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): PropertyItemsItem[]`}),` — Lọc tất cả các mục hoạt động, chỉ trả về các biến thuộc tính sở hữu các đối tượng giá trị phức tạp, không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(name: string, properties: PropertyList, isVar: boolean): void`}),` — Tái cấu trúc các giá trị con, thăng cấp các thuộc tính của chúng thành các cấu trúc trạng thái và điều chỉnh kiểu thuộc tính đầu ra dựa trên `,c.jsx(n.code,{children:`isVar`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};