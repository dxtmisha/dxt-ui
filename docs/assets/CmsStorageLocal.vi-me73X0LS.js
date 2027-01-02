import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorageLocal - Nhà cung cấp lưu trữ tệp cục bộ`}),`
`,c.jsx(t.h1,{id:`lớp-cmsstoragelocal`,children:`Lớp CmsStorageLocal`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsStorageLocal`}),` kế thừa `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` để triển khai `,c.jsx(t.code,{children:`CmsStorageProvider`}),` trên `,c.jsx(t.strong,{children:`hệ thống tệp cục bộ`}),` (tệp và thư mục) thông qua các mô-đun Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` được tải lười. Mỗi mục được lưu nguyên tử dưới dạng tệp JSON UTF-8 (`,c.jsx(t.code,{children:`{ value, expiresAt? }`}),`) trong các thư mục lồng nhau theo tiền tố và nhóm logic.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không cần gói phụ thuộc ngoài`}),` — dùng trực tiếp `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` có sẵn của Node.js với cơ chế nhập động qua `,c.jsx(t.code,{children:`loadSdk()`}),`, tránh lỗi tải mô-đun ở môi trường không phải Node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi tệp nguyên tử & phân cấp thư mục`}),` — tự động tạo thư mục lồng nhau (`,c.jsx(t.code,{children:`<directory>/<prefix>/g/<group>/<key>.json`}),` hoặc `,c.jsx(t.code,{children:`<directory>/<prefix>/root/<key>.json`}),`) và ghi qua tệp tạm + `,c.jsx(t.code,{children:`rename()`}),` để tránh đọc JSON bị hỏng khi ghi đồng thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ nghiêm ngặt chống path traversal`}),` — kiểm tra giới hạn đường dẫn bên trong `,c.jsx(t.code,{children:`directory`}),` qua `,c.jsx(t.code,{children:`resolveSafePath()`}),` bên cạnh cơ chế mã hóa phân đoạn của `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa an toàn`}),` — `,c.jsx(t.code,{children:`clear(group)`}),` chỉ xóa thư mục của nhóm đó, `,c.jsx(t.code,{children:`clear()`}),` có `,c.jsx(t.code,{children:`prefix`}),` chỉ xóa thư mục tiền tố, còn `,c.jsx(t.code,{children:`clear()`}),` không có `,c.jsx(t.code,{children:`prefix`}),` chỉ xóa hai thư mục `,c.jsx(t.code,{children:`g/`}),` và `,c.jsx(t.code,{children:`root/`}),` mà vẫn giữ nguyên các tệp khác trong `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly directory: string`}),` — đường dẫn thư mục gốc đã loại bỏ khoảng trắng và xác thực qua `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected modulesPromise?: Promise<LocalStorageModules>`}),` — promise nhập động được lưu đệm cho `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` (tự đặt lại khi tải thất bại).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeSequence: number`}),` — bộ đếm tăng dần theo từng thực thể đảm bảo tên tệp tạm duy nhất khi ghi nguyên tử.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsstoragelocal`,children:c.jsx(t.code,{children:`new CmsStorageLocal`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp lưu trữ tệp cục bộ và xác thực `,c.jsx(t.code,{children:`options.directory`}),` là chuỗi không rỗng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageLocalOptions`}),` — đường dẫn thư mục gốc và tiền tố khóa tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsStorageLocal`}),` — thực thể nhà cung cấp lưu trữ cục bộ đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({
  directory: './.cms-storage',
  prefix: 'cms-cache'
})

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsstorageabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — đọc và giải mã tệp JSON chưa hết hạn từ đĩa, xóa lười các tệp quá hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — tuần tự hóa và ghi nguyên tử tệp JSON kèm TTL tùy chọn, tự động tạo thư mục cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — xóa tệp JSON theo khóa và nhóm tùy chọn, bỏ qua khi tệp không tồn tại (`,c.jsx(t.code,{children:`ENOENT`}),` / `,c.jsx(t.code,{children:`ENOTDIR`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(group?: string | null): Promise<void>`}),` — xóa đệ quy thư mục nhóm chỉ định, thư mục tiền tố hoặc hai thư mục `,c.jsx(t.code,{children:`g/`}),` và `,c.jsx(t.code,{children:`root/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — trả về các hàm `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` đã ràng buộc cho `,c.jsx(t.code,{children:`CmsStorage.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-triển-khai-bảo-vệ-protected`,children:`Phương thức triển khai bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — mở rộng kiểm tra tài nguyên không tồn tại với mã lỗi `,c.jsx(t.code,{children:`ENOENT`}),` và `,c.jsx(t.code,{children:`ENOTDIR`}),` của Node.js.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getModules(): Promise<LocalStorageModules>`}),` — nhập động và lưu đệm `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` qua `,c.jsx(t.code,{children:`loadSdk()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — xóa đệ quy thư mục của `,c.jsx(t.code,{children:`prefix`}),`, hoặc cả `,c.jsx(t.code,{children:`g/`}),` và `,c.jsx(t.code,{children:`root/`}),` khi `,c.jsx(t.code,{children:`prefix`}),` rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — xóa tệp JSON qua `,c.jsx(t.code,{children:`fs.unlink()`}),`, bỏ qua lỗi không tìm thấy tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — đọc tệp JSON UTF-8 qua `,c.jsx(t.code,{children:`fs.readFile()`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` khi không tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — chuyển đổi khóa/tiền tố thành đường dẫn tuyệt đối nằm hoàn toàn trong `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeRaw(storageKey: string, payload: string): Promise<void>`}),` — ghi nguyên tử `,c.jsx(t.code,{children:`payload`}),` qua tệp tạm duy nhất và `,c.jsx(t.code,{children:`fs.rename()`}),`, tự dọn tệp tạm nếu xảy ra lỗi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsstoragelocaloptions`,children:`CmsStorageLocalOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string`}),` — đường dẫn thư mục gốc trên đĩa để lưu trữ thư mục và tệp JSON (bắt buộc, không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố thư mục con tùy chọn để cô lập mục lưu trữ bên trong thư mục gốc dùng chung.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};