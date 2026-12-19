import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileLocal - Nhà cung cấp tệp cục bộ`}),`
`,c.jsx(n.h1,{id:`lớp-cmsfilelocal`,children:`Lớp CmsFileLocal`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsFileLocal`}),` kế thừa `,c.jsx(n.code,{children:`CmsFileAbstract`}),` để triển khai `,c.jsx(n.code,{children:`CmsFileProvider`}),`, lưu trữ các tệp nhị phân và phương tiện đã tải lên trong `,c.jsx(n.strong,{children:`thư mục và tệp cục bộ trên đĩa`}),` qua `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` được tải lười.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không cần gói phụ thuộc ngoài`}),` — nhập động `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` có sẵn của Node.js, giúp `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` có thể nhập an toàn ở các môi trường không phải Node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi tệp nguyên tử & thư mục lồng nhau`}),` — tự động tạo thư mục nhóm/tiền tố và ghi dữ liệu nhị phân nguyên tử qua tệp tạm duy nhất + `,c.jsx(n.code,{children:`rename()`}),`, tự dọn dẹp `,c.jsx(n.code,{children:`.tmp`}),` khi lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảo vệ nghiêm ngặt chống path traversal & cô lập `,c.jsx(n.code,{children:`prefix`})]}),` — kiểm tra giới hạn trong `,c.jsx(n.code,{children:`directory`}),`, chặn chuyển hướng POSIX/Windows và byte NUL trong `,c.jsx(n.code,{children:`resolveSafePath()`}),`, đồng thời kế thừa cô lập `,c.jsx(n.code,{children:`prefix`}),` từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`publicUrl`})]}),` — ánh xạ khóa đã lưu sang URL công khai qua `,c.jsx(n.code,{children:`publicUrl`}),` (ví dụ `,c.jsx(n.code,{children:`'/uploads'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly directory: string`}),` — đường dẫn thư mục gốc đã chuẩn hóa dùng để lưu trữ thư mục và tệp đã tải lên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected modulesPromise?: Promise<LocalFileModules>`}),` — promise nhập động đã lưu đệm cho `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeSequence: number`}),` — bộ đếm đơn điệu theo thực thể đảm bảo tên tệp `,c.jsx(n.code,{children:`.tmp`}),` duy nhất khi ghi đồng thời.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsfilelocal`,children:c.jsx(n.code,{children:`new CmsFileLocal`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp tệp cục bộ và xác thực `,c.jsx(n.code,{children:`options.directory`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileLocalOptions`}),` — đường dẫn thư mục gốc, `,c.jsx(n.code,{children:`prefix`}),` tùy chọn và `,c.jsx(n.code,{children:`publicUrl`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsFileLocal`}),` — thực thể nhà cung cấp lưu trữ tệp cục bộ đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileLocal({
  directory: './.cms-files',
  prefix: 'media',
  publicUrl: '/uploads'
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL có `,c.jsx(n.code,{children:`publicUrl`}),` hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — ghi nguyên tử tệp nhị phân/phương tiện lên đĩa và trả về khóa đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa tệp khỏi đĩa, bỏ qua `,c.jsx(n.code,{children:`ENOENT`}),` / `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(n.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(n.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-bảo-vệ-protected`,children:`Phương thức bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — mở rộng phát hiện lỗi 404 với mã hệ thống tệp Node.js `,c.jsx(n.code,{children:`ENOENT`}),` và `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getModules(): Promise<LocalFileModules>`}),` — nhập động và lưu đệm `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),` qua `,c.jsx(n.code,{children:`loadSdk()`}),`, xóa đệm khi lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — xóa tệp đã phân giải qua `,c.jsx(n.code,{children:`fs.unlink()`}),`, bỏ qua lỗi thiếu tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — phân giải khóa tương đối nằm hoàn toàn trong `,c.jsx(n.code,{children:`this.directory`}),`, từ chối byte NUL và path traversal POSIX/Windows.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array): Promise<void>`}),` — tạo đệ quy thư mục cha và ghi nguyên tử `,c.jsx(n.code,{children:`bytes`}),` qua `,c.jsx(n.code,{children:`.tmp`}),` + `,c.jsx(n.code,{children:`rename()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsfilelocaloptions`,children:`CmsFileLocalOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string`}),` — đường dẫn thư mục gốc để lưu trữ thư mục và tệp đã tải lên (bắt buộc, không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố thư mục con tùy chọn để cô lập tệp trong thư mục dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng cho `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileLocal`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};