import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesBuildAbstract - Lớp biên dịch trừu tượng khai báo TypeScript`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesbuildabstract`,children:`Lớp DesignTypesBuildAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp cơ sở trừu tượng `,c.jsx(t.code,{children:`DesignTypesBuildAbstract`}),` định nghĩa giao diện và kiến trúc nền tảng cho việc biên dịch các tệp nguồn TypeScript và Vue thành các tệp khai báo kiểu (`,c.jsx(t.code,{children:`.d.ts`}),`) vào thư mục tạm trước khi xử lý và tối ưu hóa cho AI.`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`temporaryDirectory: string`}),` — đường dẫn thư mục tạm để lưu trữ các tệp khai báo. Mặc định lấy từ `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesBuildAbstract } from '@dxtmisha/scripts'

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
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`abstract-is-boolean`,children:c.jsx(t.code,{children:`abstract is(): boolean`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem thư mục biên dịch tạm có tồn tại trên đĩa hay không.`}),`
`,c.jsx(t.h3,{id:`abstract-clean-this`,children:c.jsx(t.code,{children:`abstract clean(): this`})}),`
`,c.jsx(t.p,{children:`Dọn dẹp hoặc xóa toàn bộ thư mục biên dịch tạm và các tệp khai báo đã tạo.`}),`
`,c.jsx(t.h3,{id:`abstract-build-this`,children:c.jsx(t.code,{children:`abstract build(): this`})}),`
`,c.jsx(t.p,{children:`Thực hiện biên dịch các khai báo TypeScript từ mã nguồn vào thư mục tạm.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};