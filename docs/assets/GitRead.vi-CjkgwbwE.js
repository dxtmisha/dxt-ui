import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/GitRead - Trình đọc kho lưu trữ Git`}),`
`,c.jsx(t.h1,{id:`lớp-gitread`,children:`Lớp GitRead`}),`
`,c.jsx(t.p,{children:`Một lớp tiện ích mạnh mẽ để tương tác với kho lưu trữ Git. Nó cung cấp các phương pháp cấp cao để lấy danh sách tệp, ngày cam kết, thông tin trạng thái ở định dạng sứ và hơn thế thế.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá tệp`}),` — lấy tất cả các tệp được theo dõi trong kho lưu trữ hiện tại hoặc được lọc theo các thư mục cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Báo cáo trạng thái`}),` — phân tích cú pháp `,c.jsx(t.code,{children:`git status --porcelain`}),` để xác định các tệp đã sửa đổi, được thêm vào hoặc không được theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lịch sử cam kết`}),` — trích xuất ngày sửa đổi cuối cùng cho các tệp riêng lẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý đường dẫn`}),` — xử lý các đường dẫn tương đối và tiền tố thư mục trong cấu trúc kho lưu trữ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-chính`,children:`Các phương thức chính`}),`
`,c.jsx(t.h3,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsx(t.p,{children:`Truy xuất danh sách rút gọn của tất cả các tệp được theo dõi trong HEAD của kho lưu trữ, bao gồm các siêu dữ liệu cơ bản như ngày sửa đổi.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter?: (file: string) => boolean`}),` — Một hàm callback để chỉ bao gồm các tệp khớp với các tiêu chí cụ thể.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — Một mảng các đối tượng `,c.jsx(t.code,{children:`GitFileItem`}),` đại diện cho các tệp được theo dõi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const files = GitRead.getList((f) => f.endsWith('.ts'))
/**
 * [
 *   {
 *     path: 'src/index.ts',
 *     pathByOS: ['src', 'index.ts'],
 *     pathFull: 'packages/scripts/src/index.ts',
 *     date: '2024-03-20 12:00:00',
 *     status: undefined
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistporcelain`,children:c.jsx(t.code,{children:`getListPorcelain`})}),`
`,c.jsxs(t.p,{children:[`Truy xuất trạng thái hiện tại của các tệp trong kho lưu trữ bằng định dạng `,c.jsx(t.code,{children:`--porcelain`}),`. Điều này bao gồm các thay đổi trong cây làm việc và chỉ mục (index).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter?: (file: string) => boolean`}),` — Một hàm callback để lọc danh sách trạng thái kết quả.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — Một mảng các đối tượng `,c.jsx(t.code,{children:`GitFileItem`}),`, mỗi đối tượng chứa một trường `,c.jsx(t.code,{children:`status`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const status = GitRead.getListPorcelain()
/**
 * [
 *   {
 *     path: 'src/classes/GitRead.ts',
 *     pathByOS: ['src', 'classes', 'GitRead.ts'],
 *     pathFull: 'packages/scripts/src/classes/GitRead.ts',
 *     date: '2024-03-21 10:30:00',
 *     status: 'M'
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistunique`,children:c.jsx(t.code,{children:`getListUnique`})}),`
`,c.jsxs(t.p,{children:[`Điều phối việc hợp nhất giữa các tệp được theo dõi (`,c.jsx(t.code,{children:`getList`}),`) và trạng thái hiện tại (`,c.jsx(t.code,{children:`getListPorcelain`}),`). Nó đảm bảo mỗi tệp chỉ được đại diện một lần, ưu tiên thông tin trạng thái nếu có.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter: (file: string) => boolean`}),` — Hàm callback bắt buộc để lọc danh sách thống nhất.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — Một danh sách các tệp đã được loại bỏ trùng lặp, kết hợp trạng thái cơ bản và trạng thái thay đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const unique = GitRead.getListUnique((f) => f.includes('src/'))
/**
 * [
 *   {
 *     path: 'src/main.ts',
 *     pathByOS: ['src', 'main.ts'],
 *     pathFull: 'packages/scripts/src/main.ts',
 *     date: '2024-03-19 15:45:00',
 *     status: 'A'
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistbydirectory`,children:c.jsx(t.code,{children:`getListByDirectory`})}),`
`,c.jsxs(t.p,{children:[`Một phương thức thuận tiện để truy xuất danh sách tệp duy nhất cụ thể từ một thư mục nhất định, được lọc để chỉ bao gồm các tệp `,c.jsx(t.code,{children:`.ts`}),` và loại trừ các tệp `,c.jsx(t.code,{children:`.test.ts`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string | RegExp`}),` — Đường dẫn thư mục đích hoặc một mẫu để khớp với đường dẫn tệp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`GitFileList`})]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classes = GitRead.getListByDirectory('/classes/')
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     ...
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức-tiện-ích`,children:`Các phương thức tiện ích`}),`
`,c.jsx(t.h3,{id:`getclasseslist`,children:c.jsx(t.code,{children:`getClassesList`})}),`
`,c.jsxs(t.p,{children:[`Lấy tất cả các tệp TypeScript (trừ test) trong thư mục `,c.jsx(t.code,{children:`/classes/`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classes = GitRead.getClassesList()
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     pathByOS: ['classes', 'GitRead.ts'],
 *     pathFull: 'packages/scripts/src/classes/GitRead.ts',
 *     date: '2024-03-21 10:30:00',
 *     status: undefined
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getfunctionslist`,children:c.jsx(t.code,{children:`getFunctionsList`})}),`
`,c.jsxs(t.p,{children:[`Lấy tất cả các tệp TypeScript (trừ test) trong thư mục `,c.jsx(t.code,{children:`/functions/`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const funcs = GitRead.getFunctionsList()
/**
 * [
 *   {
 *     path: 'functions/myFunction.ts',
 *     pathByOS: ['functions', 'myFunction.ts'],
 *     pathFull: 'packages/scripts/src/functions/myFunction.ts',
 *     date: '2024-03-20 15:00:00',
 *     status: undefined
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getfilespath`,children:c.jsx(t.code,{children:`getFilesPath`})}),`
`,c.jsx(t.p,{children:`Trả về một mảng chứa tất cả các đường dẫn tệp được theo dõi trong kho lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const paths = GitRead.getFilesPath()
// ['src/index.ts', 'package.json', ...]
`})}),`
`,c.jsx(t.h3,{id:`getfilesporcelain`,children:c.jsx(t.code,{children:`getFilesPorcelain`})}),`
`,c.jsxs(t.p,{children:[`Trả về đầu ra thô của `,c.jsx(t.code,{children:`git status --porcelain`}),` dưới dạng một mảng các chuỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const porcelain = GitRead.getFilesPorcelain()
// [' M src/index.ts', '?? new-file.txt']
`})}),`
`,c.jsx(t.h3,{id:`getfiledate`,children:c.jsx(t.code,{children:`getFileDate`})}),`
`,c.jsx(t.p,{children:`Trả về ngày cam kết cuối cùng cho một tệp cụ thể.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filePath: string`}),` — Đường dẫn đến tệp đích.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const date = GitRead.getFileDate('src/index.ts')
// '2024-03-20 12:00:00 +0300'
`})}),`
`,c.jsx(t.h3,{id:`getdirprefix`,children:c.jsx(t.code,{children:`getDirPrefix`})}),`
`,c.jsx(t.p,{children:`Trả về tiền tố của thư mục hiện tại trong kho lưu trữ Git.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const prefix = GitRead.getDirPrefix()
// 'packages/scripts/'
`})}),`
`,c.jsx(t.h3,{id:`getdate`,children:c.jsx(t.code,{children:`getDate`})}),`
`,c.jsx(t.p,{children:`Định dạng một chuỗi ngày thành định dạng đầy đủ chuẩn hóa.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date?: string`}),` — Chuỗi ngày cần định dạng (tùy chọn).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = GitRead.getDate('2024-03-20')
// '2024-03-20 00:00:00'
`})}),`
`,c.jsx(t.h3,{id:`filterbydirectory`,children:c.jsx(t.code,{children:`filterByDirectory`})}),`
`,c.jsxs(t.p,{children:[`Lọc một `,c.jsx(t.code,{children:`GitFileList`}),` để chỉ bao gồm các mục thuộc về tiền tố thư mục hiện tại.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: GitFileList`}),` — Danh sách các tệp cần lọc.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const filtered = GitRead.filterByDirectory(myList)
`})}),`
`,c.jsx(t.h3,{id:`mergeunique`,children:c.jsx(t.code,{children:`mergeUnique`})}),`
`,c.jsxs(t.p,{children:[`Hợp nhất hai mảng `,c.jsx(t.code,{children:`GitFileList`}),`, đảm bảo mỗi đường dẫn tệp là duy nhất.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listA: GitFileList`}),` — Danh sách thứ nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listB: GitFileList`}),` — Danh sách thứ hai.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const merged = GitRead.mergeUnique(list1, list2)
`})}),`
`,c.jsx(t.h3,{id:`splitpath`,children:c.jsx(t.code,{children:`splitPath`})}),`
`,c.jsx(t.p,{children:`Tách một chuỗi đường dẫn tệp thành một mảng các phân đoạn đường dẫn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn cần tách.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const parts = GitRead.splitPath('src/classes/GitRead.ts')
// ['src', 'classes', 'GitRead.ts']
`})}),`
`,c.jsx(t.h2,{id:`cấu-trúc-dữ-liệu`,children:`Cấu trúc dữ liệu`}),`
`,c.jsx(t.h3,{id:`gitfileitem`,children:c.jsx(t.code,{children:`GitFileItem`})}),`
`,c.jsx(t.p,{children:`Đối tượng chính đại diện cho trạng thái của một tệp trong Git:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn tương đối đến tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathByOS: string[]`}),` — Đường dẫn tệp được chia thành các phân đoạn không phụ thuộc vào hệ điều hành.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull: string`}),` — Đường dẫn đầy đủ bao gồm mọi tiền tố thư mục trên toàn bộ kho lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: string`}),` — Ngày sửa đổi cuối cùng (đã được chuẩn hóa).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: GitStatus`}),` — Mã trạng thái Git (ví dụ: `,c.jsx(t.code,{children:`'M'`}),`, `,c.jsx(t.code,{children:`'A'`}),`, `,c.jsx(t.code,{children:`'??'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`gitstatus`,children:c.jsx(t.code,{children:`GitStatus`})}),`
`,c.jsx(t.p,{children:`Enum đại diện cho các mã trạng thái Git phổ biến:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`MODIFIED`}),` (`,c.jsx(t.code,{children:`'M'`}),`) — Tệp hiện có đã bị thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ADDED`}),` (`,c.jsx(t.code,{children:`'A'`}),`) — Tệp mới đã được thêm vào chỉ mục (index).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DELETED`}),` (`,c.jsx(t.code,{children:`'D'`}),`) — Tệp đã bị xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UNTRACKED`}),` (`,c.jsx(t.code,{children:`'??'`}),`) — Tệp mới chưa được Git theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`RENAMED`}),` (`,c.jsx(t.code,{children:`'R'`}),`) — Tệp đã bị di chuyển hoặc đổi tên.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`lấy-các-tệp-đã-sửa-đổi`,children:`Lấy các tệp đã sửa đổi`}),`
`,c.jsx(t.p,{children:`Lấy danh sách các tệp đã được sửa đổi hoặc thêm vào kho lưu trữ.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitRead } from '@dxtmisha/scripts'

const modifiedFiles = GitRead.getListPorcelain()
console.log(modifiedFiles)
`})}),`
`,c.jsx(t.h3,{id:`lọc-các-lớp`,children:`Lọc các lớp`}),`
`,c.jsx(t.p,{children:`Chỉ lấy các tệp lớp cho một mô-đun cụ thể.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const componentClasses = GitRead.getListUnique(
  (file) => file.includes('packages/ui/src/classes/')
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};