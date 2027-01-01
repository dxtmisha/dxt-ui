import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypesMakeFile - Tệp trong quá trình sinh khai báo kiểu`}),`
`,c.jsx(n.h1,{id:`lớp-designtypesmakefile`,children:`Lớp DesignTypesMakeFile`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DesignTypesMakeFile`}),` đảm nhận `,c.jsx(n.strong,{children:`phần thao tác tệp khi sinh kiểu`}),`: quét thư mục tạm và thư mục phân phối, lưu bản cache kèm header MD5 và ghi kết quả.`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new DesignTypesMakeFile(ai, dir?, dirDist?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — đối tượng hỗ trợ AI của quá trình sinh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — thư mục kiểu tạm, mặc định lấy từ `,c.jsx(n.code,{children:`PropertiesConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — thư mục phân phối, mặc định lấy từ `,c.jsx(n.code,{children:`PropertiesConfig`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`đọc`,children:`Đọc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListByFilter(): DesignTypesList`}),` — các tệp `,c.jsx(n.code,{children:`.d.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListByFilterJs(): DesignTypesList`}),` — các tệp `,c.jsx(n.code,{children:`.js`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListCache(): DesignTypesList`}),` — các tệp `,c.jsx(n.code,{children:`.d.ts`}),` trong thư mục cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListAi(files: DesignTypesList): DesignTypesList`}),` — các tệp với nội dung đã làm sạch từ cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile(path: string, directory?: string): string | undefined`}),` — đọc một tệp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ghi`,children:`Ghi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toOneFile(list: DesignTypesList): string`}),` — gộp các tệp thành một chuỗi, mỗi tệp có chú thích đường dẫn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`save(content: string): void`}),` — lưu nội dung đã sinh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveFile(item: DesignTypesItem, isProcessed?: boolean): void`}),` — lưu cache một tệp kèm header MD5.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveList(files: DesignTypesList): DesignTypesList`}),` — lưu cache và trả về các tệp mới, đã đổi hoặc chưa được AI xử lý.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesMakeFile } from '@dxtmisha/scripts'

const file = new DesignTypesMakeFile(ai)
const changed = file.saveList(file.getListByFilter())

file.save(file.toOneFile(file.getListAi(changed)))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};