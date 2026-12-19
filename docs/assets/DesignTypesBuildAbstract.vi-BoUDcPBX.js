import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesBuildAbstract - Lớp biên dịch trừu tượng khai báo TypeScript`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesbuildabstract`,children:`Lớp DesignTypesBuildAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp cơ sở trừu tượng `,c.jsx(n.code,{children:`DesignTypesBuildAbstract`}),` định nghĩa giao diện và kiến trúc nền tảng cho việc biên dịch các tệp nguồn TypeScript và Vue thành các tệp khai báo kiểu (`,c.jsx(n.code,{children:`.d.ts`}),`) vào thư mục tạm trước khi xử lý và tối ưu hóa cho AI.`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`temporaryDirectory: string`}),` — đường dẫn thư mục tạm để lưu trữ các tệp khai báo. Mặc định lấy từ `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesBuildAbstract } from '@dxtmisha/scripts'

class CustomTypesBuild extends DesignTypesBuildAbstract {
  is(): boolean {
    // Kiểm tra sự tồn tại của thư mục
    return false
  }

  clean(): this {
    // Dọn dẹp thư mục tạm
    return this
  }

  build(): this {
    // Biên dịch khai báo kiểu
    return this
  }
}
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`abstract-is-boolean`,children:c.jsx(n.code,{children:`abstract is(): boolean`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem thư mục biên dịch tạm có tồn tại trên đĩa hay không.`}),`
`,c.jsx(n.h3,{id:`abstract-clean-this`,children:c.jsx(n.code,{children:`abstract clean(): this`})}),`
`,c.jsx(n.p,{children:`Dọn dẹp hoặc xóa toàn bộ thư mục biên dịch tạm và các tệp khai báo đã tạo.`}),`
`,c.jsx(n.h3,{id:`abstract-build-this`,children:c.jsx(n.code,{children:`abstract build(): this`})}),`
`,c.jsx(n.p,{children:`Thực hiện biên dịch các khai báo TypeScript từ mã nguồn vào thư mục tạm.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};