import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorageLocal - Nhà cung cấp lưu trữ tệp cục bộ`}),`
`,c.jsx(n.h1,{id:`lớp-cmsstoragelocal`,children:`Lớp CmsStorageLocal`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsStorageLocal`}),` kế thừa `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` để triển khai `,c.jsx(n.code,{children:`CmsStorageProvider`}),` trên `,c.jsx(n.strong,{children:`hệ thống tệp cục bộ`}),` (tệp và thư mục) thông qua các mô-đun Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` được tải lười. Mỗi mục được lưu nguyên tử dưới dạng tệp JSON UTF-8 (`,c.jsx(n.code,{children:`{ value, expiresAt? }`}),`) trong các thư mục lồng nhau theo tiền tố và nhóm logic.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không cần gói phụ thuộc ngoài`}),` — dùng trực tiếp `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` có sẵn của Node.js với cơ chế nhập động qua `,c.jsx(n.code,{children:`loadSdk()`}),`, tránh lỗi tải mô-đun ở môi trường không phải Node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi tệp nguyên tử & phân cấp thư mục`}),` — tự động tạo thư mục lồng nhau (`,c.jsx(n.code,{children:`<directory>/<prefix>/g/<group>/<key>.json`}),` hoặc `,c.jsx(n.code,{children:`<directory>/<prefix>/root/<key>.json`}),`) và ghi qua tệp tạm + `,c.jsx(n.code,{children:`rename()`}),` để tránh đọc JSON bị hỏng khi ghi đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ nghiêm ngặt chống path traversal`}),` — kiểm tra giới hạn đường dẫn bên trong `,c.jsx(n.code,{children:`directory`}),` qua `,c.jsx(n.code,{children:`resolveSafePath()`}),` bên cạnh cơ chế mã hóa phân đoạn của `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xóa an toàn`}),` — `,c.jsx(n.code,{children:`clear(group)`}),` chỉ xóa thư mục của nhóm đó, `,c.jsx(n.code,{children:`clear()`}),` có `,c.jsx(n.code,{children:`prefix`}),` chỉ xóa thư mục tiền tố, còn `,c.jsx(n.code,{children:`clear()`}),` không có `,c.jsx(n.code,{children:`prefix`}),` chỉ xóa hai thư mục `,c.jsx(n.code,{children:`g/`}),` và `,c.jsx(n.code,{children:`root/`}),` mà vẫn giữ nguyên các tệp khác trong `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly directory: string`}),` — đường dẫn thư mục gốc đã loại bỏ khoảng trắng và xác thực qua `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected modulesPromise?: Promise<LocalStorageModules>`}),` — promise nhập động được lưu đệm cho `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` (tự đặt lại khi tải thất bại).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeSequence: number`}),` — bộ đếm tăng dần theo từng thực thể đảm bảo tên tệp tạm duy nhất khi ghi nguyên tử.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsstoragelocal`,children:c.jsx(n.code,{children:`new CmsStorageLocal`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp lưu trữ tệp cục bộ và xác thực `,c.jsx(n.code,{children:`options.directory`}),` là chuỗi không rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageLocalOptions`}),` — đường dẫn thư mục gốc và tiền tố khóa tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsStorageLocal`}),` — thực thể nhà cung cấp lưu trữ cục bộ đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCms } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({
  directory: './.cms-storage',
  prefix: 'cms-cache'
})

await initCms({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsstorageabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — đọc và giải mã tệp JSON chưa hết hạn từ đĩa, xóa lười các tệp quá hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — tuần tự hóa và ghi nguyên tử tệp JSON kèm TTL tùy chọn, tự động tạo thư mục cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — xóa tệp JSON theo khóa và nhóm tùy chọn, bỏ qua khi tệp không tồn tại (`,c.jsx(n.code,{children:`ENOENT`}),` / `,c.jsx(n.code,{children:`ENOTDIR`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(group?: string | null): Promise<void>`}),` — xóa đệ quy thư mục nhóm chỉ định, thư mục tiền tố hoặc hai thư mục `,c.jsx(n.code,{children:`g/`}),` và `,c.jsx(n.code,{children:`root/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — trả về các hàm `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` đã ràng buộc cho `,c.jsx(n.code,{children:`CmsStorage.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-triển-khai-bảo-vệ-protected`,children:`Phương thức triển khai bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — mở rộng kiểm tra tài nguyên không tồn tại với mã lỗi `,c.jsx(n.code,{children:`ENOENT`}),` và `,c.jsx(n.code,{children:`ENOTDIR`}),` của Node.js.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getModules(): Promise<LocalStorageModules>`}),` — nhập động và lưu đệm `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` qua `,c.jsx(n.code,{children:`loadSdk()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — xóa đệ quy thư mục của `,c.jsx(n.code,{children:`prefix`}),`, hoặc cả `,c.jsx(n.code,{children:`g/`}),` và `,c.jsx(n.code,{children:`root/`}),` khi `,c.jsx(n.code,{children:`prefix`}),` rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — xóa tệp JSON qua `,c.jsx(n.code,{children:`fs.unlink()`}),`, bỏ qua lỗi không tìm thấy tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — đọc tệp JSON UTF-8 qua `,c.jsx(n.code,{children:`fs.readFile()`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` khi không tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — chuyển đổi khóa/tiền tố thành đường dẫn tuyệt đối nằm hoàn toàn trong `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeRaw(storageKey: string, payload: string): Promise<void>`}),` — ghi nguyên tử `,c.jsx(n.code,{children:`payload`}),` qua tệp tạm duy nhất và `,c.jsx(n.code,{children:`fs.rename()`}),`, tự dọn tệp tạm nếu xảy ra lỗi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsstoragelocaloptions`,children:`CmsStorageLocalOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string`}),` — đường dẫn thư mục gốc trên đĩa để lưu trữ thư mục và tệp JSON (bắt buộc, không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố thư mục con tùy chọn để cô lập mục lưu trữ bên trong thư mục gốc dùng chung.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};