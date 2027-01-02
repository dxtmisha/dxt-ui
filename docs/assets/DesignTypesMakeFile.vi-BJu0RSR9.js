import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMakeFile - Tệp trong quá trình sinh khai báo kiểu`}),`
`,c.jsx(t.h1,{id:`lớp-designtypesmakefile`,children:`Lớp DesignTypesMakeFile`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypesMakeFile`}),` đảm nhận `,c.jsx(t.strong,{children:`phần thao tác tệp khi sinh kiểu`}),`: quét thư mục tạm và thư mục phân phối, lưu bản cache kèm header MD5 và ghi kết quả.`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new DesignTypesMakeFile(ai, dir?, dirDist?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — đối tượng hỗ trợ AI của quá trình sinh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — thư mục kiểu tạm, mặc định lấy từ `,c.jsx(t.code,{children:`PropertiesConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — thư mục phân phối, mặc định lấy từ `,c.jsx(t.code,{children:`PropertiesConfig`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`đọc`,children:`Đọc`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListByFilter(): DesignTypesList`}),` — các tệp `,c.jsx(t.code,{children:`.d.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListByFilterJs(): DesignTypesList`}),` — các tệp `,c.jsx(t.code,{children:`.js`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListCache(): DesignTypesList`}),` — các tệp `,c.jsx(t.code,{children:`.d.ts`}),` trong thư mục cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListAi(files: DesignTypesList): DesignTypesList`}),` — các tệp với nội dung đã làm sạch từ cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile(path: string, directory?: string): string | undefined`}),` — đọc một tệp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ghi`,children:`Ghi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toOneFile(list: DesignTypesList): string`}),` — gộp các tệp thành một chuỗi, mỗi tệp có chú thích đường dẫn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`save(content: string): void`}),` — lưu nội dung đã sinh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveFile(item: DesignTypesItem, isProcessed?: boolean): void`}),` — lưu cache một tệp kèm header MD5.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveList(files: DesignTypesList): DesignTypesList`}),` — lưu cache và trả về các tệp mới, đã đổi hoặc chưa được AI xử lý.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesMakeFile } from '@dxtmisha/scripts'

const file = new DesignTypesMakeFile(ai)
const changed = file.saveList(file.getListByFilter())

file.save(file.toOneFile(file.getListAi(changed)))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};