import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileLocal - Nhà cung cấp tệp cục bộ`}),`
`,c.jsx(t.h1,{id:`lớp-cmsfilelocal`,children:`Lớp CmsFileLocal`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsFileLocal`}),` kế thừa `,c.jsx(t.code,{children:`CmsFileAbstract`}),` để triển khai `,c.jsx(t.code,{children:`CmsFileProvider`}),`, lưu trữ các tệp nhị phân và phương tiện đã tải lên trong `,c.jsx(t.strong,{children:`thư mục và tệp cục bộ trên đĩa`}),` qua `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` được tải lười.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không cần gói phụ thuộc ngoài`}),` — nhập động `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` có sẵn của Node.js, giúp `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` có thể nhập an toàn ở các môi trường không phải Node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi tệp nguyên tử & thư mục lồng nhau`}),` — tự động tạo thư mục nhóm/tiền tố và ghi dữ liệu nhị phân nguyên tử qua tệp tạm duy nhất + `,c.jsx(t.code,{children:`rename()`}),`, tự dọn dẹp `,c.jsx(t.code,{children:`.tmp`}),` khi lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bảo vệ nghiêm ngặt chống path traversal & cô lập `,c.jsx(t.code,{children:`prefix`})]}),` — kiểm tra giới hạn trong `,c.jsx(t.code,{children:`directory`}),`, chặn chuyển hướng POSIX/Windows và byte NUL trong `,c.jsx(t.code,{children:`resolveSafePath()`}),`, đồng thời kế thừa cô lập `,c.jsx(t.code,{children:`prefix`}),` từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`publicUrl`})]}),` — ánh xạ khóa đã lưu sang URL công khai qua `,c.jsx(t.code,{children:`publicUrl`}),` (ví dụ `,c.jsx(t.code,{children:`'/uploads'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly directory: string`}),` — đường dẫn thư mục gốc đã chuẩn hóa dùng để lưu trữ thư mục và tệp đã tải lên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected modulesPromise?: Promise<LocalFileModules>`}),` — promise nhập động đã lưu đệm cho `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeSequence: number`}),` — bộ đếm đơn điệu theo thực thể đảm bảo tên tệp `,c.jsx(t.code,{children:`.tmp`}),` duy nhất khi ghi đồng thời.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsfilelocal`,children:c.jsx(t.code,{children:`new CmsFileLocal`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp tệp cục bộ và xác thực `,c.jsx(t.code,{children:`options.directory`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileLocalOptions`}),` — đường dẫn thư mục gốc, `,c.jsx(t.code,{children:`prefix`}),` tùy chọn và `,c.jsx(t.code,{children:`publicUrl`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsFileLocal`}),` — thực thể nhà cung cấp lưu trữ tệp cục bộ đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileLocal({
  directory: './.cms-files',
  prefix: 'media',
  publicUrl: '/uploads'
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL có `,c.jsx(t.code,{children:`publicUrl`}),` hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — ghi nguyên tử tệp nhị phân/phương tiện lên đĩa và trả về khóa đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa tệp khỏi đĩa, bỏ qua `,c.jsx(t.code,{children:`ENOENT`}),` / `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(t.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(t.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bảo-vệ-protected`,children:`Phương thức bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — mở rộng phát hiện lỗi 404 với mã hệ thống tệp Node.js `,c.jsx(t.code,{children:`ENOENT`}),` và `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getModules(): Promise<LocalFileModules>`}),` — nhập động và lưu đệm `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),` qua `,c.jsx(t.code,{children:`loadSdk()`}),`, xóa đệm khi lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — xóa tệp đã phân giải qua `,c.jsx(t.code,{children:`fs.unlink()`}),`, bỏ qua lỗi thiếu tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — phân giải khóa tương đối nằm hoàn toàn trong `,c.jsx(t.code,{children:`this.directory`}),`, từ chối byte NUL và path traversal POSIX/Windows.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array): Promise<void>`}),` — tạo đệ quy thư mục cha và ghi nguyên tử `,c.jsx(t.code,{children:`bytes`}),` qua `,c.jsx(t.code,{children:`.tmp`}),` + `,c.jsx(t.code,{children:`rename()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsfilelocaloptions`,children:`CmsFileLocalOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string`}),` — đường dẫn thư mục gốc để lưu trữ thư mục và tệp đã tải lên (bắt buộc, không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố thư mục con tùy chọn để cô lập tệp trong thư mục dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng cho `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileLocal`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};