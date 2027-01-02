import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/config/Classes/FileSystem - Bộ điều phối đường dẫn hệ thống tệp`}),`
`,c.jsx(t.h1,{id:`lớp-filesystem`,children:`Lớp FileSystem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FileSystem`}),` là một tiện ích tĩnh toàn diện được thiết kế để điều phối tất cả các tác vụ liên quan đến hệ thống tệp trong bộ công cụ. Nó cung cấp một giao diện không phụ thuộc vào nền tảng để thao tác đường dẫn, IO đồng bộ, nén gzip và quản lý thư mục đệ quy, đảm bảo tính nhất quán trên các hệ điều hành khác nhau.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa đường dẫn`}),` — Tự động phân giải các ký tự phân tách theo hệ điều hành và hợp nhất các phân đoạn `,c.jsx(t.code,{children:`string | readonly string[]`}),` thành chuỗi chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duyệt đệ quy`}),` — Cung cấp các phương thức chuyên biệt để khám phá sâu cấu trúc thư mục với tính năng rút gọn qua `,c.jsx(t.code,{children:`index.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IO đồng bộ và nén`}),` — Xử lý đọc tệp (JSON/Văn bản), ghi tệp với tự động tạo thư mục và nén/giải nén gzip.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá siêu dữ liệu`}),` — Truy xuất dấu thời gian của tệp và `,c.jsx(t.code,{children:`fs.Stats`}),` cho logic vô hiệu hóa bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoạt động an toàn`}),` — Bao gồm các kiểm tra tích hợp về sự tồn tại của mục nhập, loại (tệp hay thư mục) và trạng thái mô-đun.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Là một lớp tĩnh, `,c.jsx(t.code,{children:`FileSystem`}),` tự khởi tạo và sẵn sàng sử dụng ngay khi import.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FileSystem } from '@dxtmisha/config'

// Kiểm tra xem cấu hình có tồn tại không
if (FileSystem.is('design.config.json')) {
  const config = FileSystem.readFile('design.config.json')
}

// Hợp nhất đường dẫn an toàn (hỗ trợ readonly tuple)
const fullPath = FileSystem.joinPath(['src', 'tokens', 'colors.json'] as const)
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`filesystempath`,children:c.jsx(t.code,{children:`FileSystemPath`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | readonly string[]`}),` — Chuỗi đường dẫn hoặc mảng readonly các phân đoạn đường dẫn.`]}),`
`,c.jsx(t.h3,{id:`filesystemvaluet--unknown`,children:c.jsx(t.code,{children:`FileSystemValue<T = unknown>`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | Record<string, T> | Buffer`}),` — Các kiểu dữ liệu được hỗ trợ khi ghi tệp.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-và-hệ-thống`,children:`Kiểm tra và hệ thống`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(path: FileSystemPath): boolean`}),` — Kiểm tra đồng bộ sự tồn tại của tệp hoặc thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(path: FileSystemPath): boolean`}),` — Xác định xem đường dẫn có trỏ đến một thư mục hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModule(): boolean`}),` — Xác định xem gói có được kết nối dưới dạng mô-đun ngoài từ `,c.jsx(t.code,{children:`node_modules`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRoot(): string`}),` — Trả về đường dẫn thư mục gốc hiện tại (`,c.jsx(t.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stat(path: FileSystemPath): Stats | undefined`}),` — Trả về thông tin `,c.jsx(t.code,{children:`fs.Stats`}),` của tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTime(path: FileSystemPath): string | undefined`}),` — Trả về thời gian sửa đổi cuối cùng theo định dạng chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUrl(path: FileSystemPath): string`}),` — Chuyển đổi đường dẫn thành `,c.jsx(t.code,{children:`file://`}),` URL tuyệt đối cho dynamic import ESM.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý-đường-dẫn`,children:`Quản lý đường dẫn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`joinPath(path: FileSystemPath): string`}),` — Hợp nhất các phân đoạn đường dẫn thành chuỗi đường dẫn chuẩn theo hệ điều hành.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`joinPathByName(path: FileSystemPath, name: string, extension?: string): string`}),` — Hợp nhất đường dẫn thư mục với tên tệp dạng kebab-case và phần mở rộng (mặc định `,c.jsx(t.code,{children:`'json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(name: string, extension?: string): string`}),` — Định dạng tên tệp theo kebab-case với phần mở rộng tương ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathDir(path: FileSystemPath): string`}),` — Trả về đường dẫn thư mục, loại bỏ tên tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathFile(path: FileSystemPath, name: string, extension?: string): string[]`}),` — Trả về mảng các phân đoạn đường dẫn kết thúc bằng tên tệp đã định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`splitForDir(path: FileSystemPath): string[]`}),` — Chia đường dẫn thư mục thành các phân đoạn riêng lẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parse(path: FileSystemPath): ParsedPath`}),` — Phân tích đường dẫn thành các thành phần (`,c.jsx(t.code,{children:`root`}),`, `,c.jsx(t.code,{children:`dir`}),`, `,c.jsx(t.code,{children:`base`}),`, `,c.jsx(t.code,{children:`ext`}),`, `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sep(): string`}),` — Trả về ký tự phân tách thư mục của hệ điều hành.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSep(path: string): string`}),` — Thay thế các dấu `,c.jsx(t.code,{children:`/`}),` bằng ký tự phân tách của hệ điều hành hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`duyệt-thư-mục`,children:`Duyệt thư mục`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDir(path: FileSystemPath): string[]`}),` — Đọc các mục trong thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursive(path: FileSystemPath): string[]`}),` — Thu thập đệ quy tất cả đường dẫn tệp trong thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursiveWithIndex(path: FileSystemPath): string[]`}),` — Thu thập đệ quy đường dẫn tệp, dừng ở `,c.jsx(t.code,{children:`index.ts`}),` khi có trong thư mục con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirOnlyRecursive(path: FileSystemPath): string[]`}),` — Chỉ thu thập đệ quy đường dẫn thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[]`}),` — Thu thập đệ quy cả đường dẫn thư mục và tệp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọcghi-tệp-nén-và-chỉnh-sửa`,children:`Đọc/ghi tệp, nén và chỉnh sửa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile<R>(path: FileSystemPath): R | undefined`}),` — Đọc và phân tích tệp (JSON hoặc văn bản thô), trả về `,c.jsx(t.code,{children:`undefined`}),` nếu thiếu hoặc lỗi đọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFileOnly(path: FileSystemPath): string | undefined`}),` — Đọc nội dung văn bản thô mà không phân tích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createDir(path: FileSystemPath): void`}),` — Tạo đồng bộ các thư mục còn thiếu theo đường dẫn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void`}),` — Ghi dữ liệu vào tệp được đặt tên, tự động tạo thư mục cha và định dạng đối tượng thành JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void`}),` — Ghi chuỗi, đối tượng JSON hoặc `,c.jsx(t.code,{children:`Buffer`}),` vào đường dẫn chính xác với chuẩn hóa kết thúc dòng LF.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void`}),` — Nén nội dung bằng gzip và ghi ra đĩa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copy(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Sao chép tệp từ `,c.jsx(t.code,{children:`pathsSrc`}),` sang `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Giải nén tệp gzip từ `,c.jsx(t.code,{children:`pathsSrc`}),` và ghi vào `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeDir(path: FileSystemPath): void`}),` — Xóa đệ quy một thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeFile(path: FileSystemPath): void`}),` — Xóa tệp nếu tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rename(path: FileSystemPath, newPath: FileSystemPath): void`}),` — Đổi tên hoặc di chuyển tệp hoặc thư mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`chmod(path: FileSystemPath, mode?: string | number): void`}),` — Thay đổi quyền truy cập tệp (mặc định `,c.jsx(t.code,{children:`0o755`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};