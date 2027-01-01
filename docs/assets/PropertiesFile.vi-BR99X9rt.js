import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesFile - Bộ điều phối đường dẫn hệ thống tệp`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesfile`,children:`Lớp PropertiesFile`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesFile`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesFile`}),` là một tiện ích tĩnh toàn diện được thiết kế để điều phối tất cả các tác vụ liên quan đến hệ thống tệp trong bộ công cụ hệ thống thiết kế. Nó cung cấp một giao diện không phụ thuộc vào nền tảng để thao tác đường dẫn, IO đồng bộ và quản lý thư mục đệ quy, đảm bảo rằng việc khám phá tệp và lưu trữ dữ liệu luôn nhất quán trên các hệ điều hành và môi trường phát triển khác nhau.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa đường dẫn`}),` — Tự động phân giải các ký tự phân tách đường dẫn cụ thể của hệ điều hành và hợp nhất các phân đoạn thành các chuỗi tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Duyệt đệ quy`}),` — Cung cấp các phương thức chuyên biệt để khám phá sâu các cấu trúc thư mục với tính năng lập chỉ mục tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IO đồng bộ`}),` — Xử lý việc đọc tệp (JSON/Văn bản) và ghi tệp với tính năng tự động tổng hợp thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá siêu dữ liệu`}),` — Truy xuất dấu thời gian của tệp và dữ liệu thống kê cho logic vô hiệu hóa bộ nhớ đệm (cache invalidation).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoạt động an toàn`}),` — Bao gồm các kiểm tra tích hợp về sự tồn tại của mục nhập, loại (tệp so với thư mục) và trạng thái mô-đun.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Là một lớp tĩnh, `,c.jsx(n.code,{children:`PropertiesFile`}),` tự khởi tạo và sẵn sàng sử dụng ngay khi import.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Kiểm tra xem cấu hình có tồn tại không
if (PropertiesFile.is('design-ui.json')) {
  const config = PropertiesFile.readFile('design-ui.json')
}

// Hợp nhất các đường dẫn một cách an toàn
const fullPath = PropertiesFile.joinPath(['src', 'tokens', 'colors.json'])
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức-kiểm-tra`,children:`Các phương thức kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(path): boolean`}),` — Kiểm tra đồng bộ sự tồn tại của tệp hoặc thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(path): boolean`}),` — Xác định xem đường dẫn có trỏ đến một thư mục hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModule(): boolean`}),` — Xác định xem gói hiện tại có được kết nối dưới dạng mô-đun ngoài hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-hệ-thống-bổ-sung`,children:`Các phương thức hệ thống bổ sung`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — tìm kiếm thư mục gốc của dự án monorepo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`splitForDir(path: PropertiesFilePath): string[]`}),` — chia đường dẫn thành các phân đoạn thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parse(path: PropertiesFilePath): ParsedPath`}),` — phân tích đường dẫn thành các thành phần (root, dir, base, ext, name).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stat(path: PropertiesFilePath): Stats | undefined`}),` — trả về thông tin fs.Stats của tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTime(path: PropertiesFilePath): string | undefined`}),` — trả về thời gian sửa đổi cuối cùng theo định dạng ISO.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursiveWithIndex(path: PropertiesFilePath): string[]`}),` — đọc đệ quy thư mục bao gồm cả tệp index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirOnlyRecursive(path: PropertiesFilePath): string[]`}),` — chỉ trả về danh sách thư mục đệ quy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirAndFileRecursive(path: PropertiesFilePath, fullPath?: PropertiesFilePath, isIndex?: boolean): string[]`}),` — đọc đệ quy cả thư mục và tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rename(path: PropertiesFilePath, newPath: PropertiesFilePath): void`}),` — đổi tên hoặc di chuyển tệp/thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`chmod(path: PropertiesFilePath, mode?: string | number): void`}),` — thiết lập quyền truy cập (chmod) cho tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUrl(path: PropertiesFilePath): string`}),` — chuyển đổi đường dẫn thành file URL tuyệt đối cho các dynamic import ESM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-quản-lý-đường-dẫn`,children:`Các phương thức quản lý đường dẫn`}),`
`,c.jsx(n.h3,{id:`joinpath`,children:c.jsx(n.code,{children:`joinPath`})}),`
`,c.jsx(n.p,{children:`Hợp nhất nhiều phân đoạn đường dẫn thành một chuỗi đường dẫn chuẩn hóa duy nhất bằng cách sử dụng ký tự phân tách của hệ điều hành hiện tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — mảng các phân đoạn hoặc chuỗi đường dẫn.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const path = PropertiesFile.joinPath(['src', 'styles', 'main.css'])
// Trả về: "src/styles/main.css" (trên Mac/Linux) hoặc "src\\styles\\main.css" (trên Windows)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — đường dẫn đã hợp nhất và chuẩn hóa.`]}),`
`,c.jsx(n.h3,{id:`joinpathbyname`,children:c.jsx(n.code,{children:`joinPathByName`})}),`
`,c.jsx(n.p,{children:`Tạo đường dẫn đầy đủ đến tệp bằng cách hợp nhất đường dẫn thư mục, tên tệp và phần mở rộng.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — phần mở rộng tệp (mặc định là `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const filePath = PropertiesFile.joinPathByName('data', 'user-profile', 'json')
// Trả về: "data/user-profile.json"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getpathdir`,children:c.jsx(n.code,{children:`getPathDir`})}),`
`,c.jsx(n.p,{children:`Trích xuất đường dẫn thư mục từ một đường dẫn đầy đủ. Nếu đường dẫn thư mục được truyền vào, nó sẽ trả về nguyên vẹn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến tệp hoặc thư mục.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dirOnly = PropertiesFile.getPathDir('src/classes/App.ts')
// Trả về: "src/classes"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getpathfile`,children:c.jsx(n.code,{children:`getPathFile`})}),`
`,c.jsx(n.p,{children:`Tạo một mảng các phân đoạn đường dẫn đến tệp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn cơ sở.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — phần mở rộng (mặc định là `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const segments = PropertiesFile.getPathFile('dist', 'manifest')
// Trả về: ["dist", "manifest.json"]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`})]}),`
`,c.jsx(n.h3,{id:`getroot`,children:c.jsx(n.code,{children:`getRoot`})}),`
`,c.jsxs(n.p,{children:[`Trả về đường dẫn gốc hiện tại của dự án (`,c.jsx(n.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const root = PropertiesFile.getRoot()
// Trả về: "/Users/user/project"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getfilename`,children:c.jsx(n.code,{children:`getFileName`})}),`
`,c.jsx(n.p,{children:`Chuyển đổi tên sang kebab-case và thêm phần mở rộng được chỉ định.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — phần mở rộng (mặc định là `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const name = PropertiesFile.getFileName('UserProfile', 'ts')
// Trả về: "user-profile.ts"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`sep`,children:c.jsx(n.code,{children:`sep`})}),`
`,c.jsxs(n.p,{children:[`Trả về ký tự phân tách thư mục cụ thể của hệ thống (`,c.jsx(n.code,{children:`/`}),` hoặc `,c.jsx(n.code,{children:`\\`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const s = PropertiesFile.sep()
// Trả về: "/"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-đọc`,children:`Các phương thức đọc`}),`
`,c.jsx(n.h3,{id:`readfile`,children:c.jsx(n.code,{children:`readFile`})}),`
`,c.jsx(n.p,{children:`Đọc đồng bộ và tự động phân giải nội dung tệp. Trả về một đối tượng nếu là JSON, ngược lại là một chuỗi.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến tệp.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = PropertiesFile.readFile<{ name: string }>('config.json')
// Trả về: { name: "DXT" } (đối tượng)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`R | undefined`}),` — dữ liệu đã phân giải hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy tệp.`]}),`
`,c.jsx(n.h3,{id:`readfileonly`,children:c.jsx(n.code,{children:`readFileOnly`})}),`
`,c.jsx(n.p,{children:`Đọc nội dung tệp dưới dạng chuỗi thô mà không có bất kỳ chuyển đổi nào.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến tệp.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = PropertiesFile.readFileOnly('README.md')
// Trả về: "# Project Title..." (chuỗi)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.h3,{id:`readdir`,children:c.jsx(n.code,{children:`readDir`})}),`
`,c.jsx(n.p,{children:`Đọc nội dung của một thư mục (danh sách tên các mục con).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến thư mục.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = PropertiesFile.readDir('src')
// Trả về: ["index.ts", "classes", "types"]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`})]}),`
`,c.jsx(n.h3,{id:`readdirrecursive`,children:c.jsx(n.code,{children:`readDirRecursive`})}),`
`,c.jsx(n.p,{children:`Đọc đệ quy tất cả các tệp trong một thư mục và các thư mục con của nó.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến thư mục.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const allFiles = PropertiesFile.readDirRecursive('src')
// Trả về: ["index.ts", "classes/App.ts", "classes/DB.ts", ...]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`}),` — danh sách đường dẫn đến tất cả các tệp được tìm thấy.`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-chỉnh-sửa`,children:`Các phương thức chỉnh sửa`}),`
`,c.jsx(n.h3,{id:`write`,children:c.jsx(n.code,{children:`write`})}),`
`,c.jsx(n.p,{children:`Lưu dữ liệu vào một tệp, tự động tạo bất kỳ thư mục cha nào còn thiếu.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn thư mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — dữ liệu cần ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — phần mở rộng (mặc định là `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.write('dist/cache', 'data', { id: 1 })
// Tạo dist/cache/data.json với nội dung JSON
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`writebypath`,children:c.jsx(n.code,{children:`writeByPath`})}),`
`,c.jsx(n.p,{children:`Ghi dữ liệu vào một đường dẫn tệp chính xác.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đầy đủ đến tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transform: boolean`}),` — có chuyển đổi đối tượng thành JSON hay không (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.writeByPath('logs/error.log', 'Critical error', false)
// Ghi chuỗi thô vào tệp mà không chuyển đổi JSON
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`createdir`,children:c.jsx(n.code,{children:`createDir`})}),`
`,c.jsx(n.p,{children:`Tạo đệ quy một thư mục nếu nó chưa tồn tại.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn cần tạo.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.createDir('storage/images/2024')
// Tạo toàn bộ cây thư mục
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`copy`,children:c.jsx(n.code,{children:`copy`})}),`
`,c.jsx(n.p,{children:`Sao chép một tệp từ đường dẫn nguồn đến đường dẫn đích.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathsSrc: PropertiesFilePath`}),` — đường dẫn nguồn.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.copy('backup/config.json', 'config.json')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`removefile`,children:c.jsx(n.code,{children:`removeFile`})}),`
`,c.jsx(n.p,{children:`Xóa tệp được chỉ định.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến tệp.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.removeFile('temp.tmp')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`removedir`,children:c.jsx(n.code,{children:`removeDir`})}),`
`,c.jsx(n.p,{children:`Xóa đệ quy một thư mục và tất cả nội dung của nó.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — đường dẫn đến thư mục.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.removeDir('dist/old-version')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`luồng-đồng-bộ-hóa-đường-dẫn--io-the-paths--io-synchronization-flow`,children:`Luồng đồng bộ hóa Đường dẫn & IO (The Paths & IO Synchronization Flow)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesFile`}),` đóng vai trò là lớp đồng bộ hóa cấp thấp cho toàn bộ thư viện:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa đường dẫn`}),`: Mọi phương thức đều gọi nội bộ `,c.jsx(n.code,{children:`joinPath`}),` и `,c.jsx(n.code,{children:`toSep`}),`, chuyển đổi tất cả các dấu gạch chéo xuôi thành ký tự phân tách cụ thể của hệ điều hành (ví dụ: `,c.jsx(n.code,{children:`\\`}),` trên Windows).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi nguyên tử`}),`: Khi `,c.jsx(n.code,{children:`write()`}),` được gọi, lớp trước tiên sẽ xác định thư mục đích và thực thi `,c.jsx(n.code,{children:`createDir()`}),`, lệnh này sẽ xây dựng đệ quy bất kỳ thư mục nào còn thiếu trước khi ghi nội dung thông qua `,c.jsx(n.code,{children:`fs.writeFileSync`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngữ cảnh đệ quy`}),`: Các phương thức đệ quy chuyên biệt (`,c.jsx(n.code,{children:`readDirRecursive`}),`, v.v.) cho phép các công cụ tài liệu và token khám phá mọi tệp trong cây thành phần mà không cần quản lý thủ công độ sâu hoặc giới hạn đệ quy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân giải gốc (Root Resolution)`}),`: Nó duy trì một `,c.jsx(n.code,{children:`root`}),` nội bộ (dựa trên `,c.jsx(n.code,{children:`process.cwd()`}),`) để đảm bảo các phân đoạn đường dẫn tương đối luôn được phân giải từ thư mục gốc của dự án.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};