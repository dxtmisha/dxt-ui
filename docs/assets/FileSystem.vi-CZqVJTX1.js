import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/config/Classes/FileSystem - Bộ điều phối đường dẫn hệ thống tệp`}),`
`,c.jsx(n.h1,{id:`lớp-filesystem`,children:`Lớp FileSystem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FileSystem`}),` là một tiện ích tĩnh toàn diện được thiết kế để điều phối tất cả các tác vụ liên quan đến hệ thống tệp trong bộ công cụ. Nó cung cấp một giao diện không phụ thuộc vào nền tảng để thao tác đường dẫn, IO đồng bộ, nén gzip và quản lý thư mục đệ quy, đảm bảo tính nhất quán trên các hệ điều hành khác nhau.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa đường dẫn`}),` — Tự động phân giải các ký tự phân tách theo hệ điều hành và hợp nhất các phân đoạn `,c.jsx(n.code,{children:`string | readonly string[]`}),` thành chuỗi chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Duyệt đệ quy`}),` — Cung cấp các phương thức chuyên biệt để khám phá sâu cấu trúc thư mục với tính năng rút gọn qua `,c.jsx(n.code,{children:`index.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IO đồng bộ và nén`}),` — Xử lý đọc tệp (JSON/Văn bản), ghi tệp với tự động tạo thư mục và nén/giải nén gzip.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá siêu dữ liệu`}),` — Truy xuất dấu thời gian của tệp và `,c.jsx(n.code,{children:`fs.Stats`}),` cho logic vô hiệu hóa bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoạt động an toàn`}),` — Bao gồm các kiểm tra tích hợp về sự tồn tại của mục nhập, loại (tệp hay thư mục) và trạng thái mô-đun.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Là một lớp tĩnh, `,c.jsx(n.code,{children:`FileSystem`}),` tự khởi tạo và sẵn sàng sử dụng ngay khi import.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FileSystem } from '@dxtmisha/config'

// Kiểm tra xem cấu hình có tồn tại không
if (FileSystem.is('design.config.json')) {
  const config = FileSystem.readFile('design.config.json')
}

// Hợp nhất đường dẫn an toàn (hỗ trợ readonly tuple)
const fullPath = FileSystem.joinPath(['src', 'tokens', 'colors.json'] as const)
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`filesystempath`,children:c.jsx(n.code,{children:`FileSystemPath`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | readonly string[]`}),` — Chuỗi đường dẫn hoặc mảng readonly các phân đoạn đường dẫn.`]}),`
`,c.jsx(n.h3,{id:`filesystemvaluet--unknown`,children:c.jsx(n.code,{children:`FileSystemValue<T = unknown>`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | Record<string, T> | Buffer`}),` — Các kiểu dữ liệu được hỗ trợ khi ghi tệp.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-và-hệ-thống`,children:`Kiểm tra và hệ thống`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(path: FileSystemPath): boolean`}),` — Kiểm tra đồng bộ sự tồn tại của tệp hoặc thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(path: FileSystemPath): boolean`}),` — Xác định xem đường dẫn có trỏ đến một thư mục hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModule(): boolean`}),` — Xác định xem gói có được kết nối dưới dạng mô-đun ngoài từ `,c.jsx(n.code,{children:`node_modules`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRoot(): string`}),` — Trả về đường dẫn thư mục gốc hiện tại (`,c.jsx(n.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stat(path: FileSystemPath): Stats | undefined`}),` — Trả về thông tin `,c.jsx(n.code,{children:`fs.Stats`}),` của tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTime(path: FileSystemPath): string | undefined`}),` — Trả về thời gian sửa đổi cuối cùng theo định dạng chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUrl(path: FileSystemPath): string`}),` — Chuyển đổi đường dẫn thành `,c.jsx(n.code,{children:`file://`}),` URL tuyệt đối cho dynamic import ESM.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý-đường-dẫn`,children:`Quản lý đường dẫn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`joinPath(path: FileSystemPath): string`}),` — Hợp nhất các phân đoạn đường dẫn thành chuỗi đường dẫn chuẩn theo hệ điều hành.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`joinPathByName(path: FileSystemPath, name: string, extension?: string): string`}),` — Hợp nhất đường dẫn thư mục với tên tệp dạng kebab-case và phần mở rộng (mặc định `,c.jsx(n.code,{children:`'json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(name: string, extension?: string): string`}),` — Định dạng tên tệp theo kebab-case với phần mở rộng tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathDir(path: FileSystemPath): string`}),` — Trả về đường dẫn thư mục, loại bỏ tên tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathFile(path: FileSystemPath, name: string, extension?: string): string[]`}),` — Trả về mảng các phân đoạn đường dẫn kết thúc bằng tên tệp đã định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`splitForDir(path: FileSystemPath): string[]`}),` — Chia đường dẫn thư mục thành các phân đoạn riêng lẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parse(path: FileSystemPath): ParsedPath`}),` — Phân tích đường dẫn thành các thành phần (`,c.jsx(n.code,{children:`root`}),`, `,c.jsx(n.code,{children:`dir`}),`, `,c.jsx(n.code,{children:`base`}),`, `,c.jsx(n.code,{children:`ext`}),`, `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sep(): string`}),` — Trả về ký tự phân tách thư mục của hệ điều hành.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSep(path: string): string`}),` — Thay thế các dấu `,c.jsx(n.code,{children:`/`}),` bằng ký tự phân tách của hệ điều hành hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`duyệt-thư-mục`,children:`Duyệt thư mục`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDir(path: FileSystemPath): string[]`}),` — Đọc các mục trong thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursive(path: FileSystemPath): string[]`}),` — Thu thập đệ quy tất cả đường dẫn tệp trong thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursiveWithIndex(path: FileSystemPath): string[]`}),` — Thu thập đệ quy đường dẫn tệp, dừng ở `,c.jsx(n.code,{children:`index.ts`}),` khi có trong thư mục con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirOnlyRecursive(path: FileSystemPath): string[]`}),` — Chỉ thu thập đệ quy đường dẫn thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[]`}),` — Thu thập đệ quy cả đường dẫn thư mục và tệp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọcghi-tệp-nén-và-chỉnh-sửa`,children:`Đọc/ghi tệp, nén và chỉnh sửa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile<R>(path: FileSystemPath): R | undefined`}),` — Đọc và phân tích tệp (JSON hoặc văn bản thô), trả về `,c.jsx(n.code,{children:`undefined`}),` nếu thiếu hoặc lỗi đọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFileOnly(path: FileSystemPath): string | undefined`}),` — Đọc nội dung văn bản thô mà không phân tích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createDir(path: FileSystemPath): void`}),` — Tạo đồng bộ các thư mục còn thiếu theo đường dẫn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void`}),` — Ghi dữ liệu vào tệp được đặt tên, tự động tạo thư mục cha và định dạng đối tượng thành JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void`}),` — Ghi chuỗi, đối tượng JSON hoặc `,c.jsx(n.code,{children:`Buffer`}),` vào đường dẫn chính xác với chuẩn hóa kết thúc dòng LF.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void`}),` — Nén nội dung bằng gzip và ghi ra đĩa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copy(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Sao chép tệp từ `,c.jsx(n.code,{children:`pathsSrc`}),` sang `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — Giải nén tệp gzip từ `,c.jsx(n.code,{children:`pathsSrc`}),` và ghi vào `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeDir(path: FileSystemPath): void`}),` — Xóa đệ quy một thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeFile(path: FileSystemPath): void`}),` — Xóa tệp nếu tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rename(path: FileSystemPath, newPath: FileSystemPath): void`}),` — Đổi tên hoặc di chuyển tệp hoặc thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`chmod(path: FileSystemPath, mode?: string | number): void`}),` — Thay đổi quyền truy cập tệp (mặc định `,c.jsx(n.code,{children:`0o755`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};