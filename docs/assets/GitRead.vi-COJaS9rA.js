import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/GitRead - Trình đọc kho lưu trữ Git`}),`
`,c.jsx(n.h1,{id:`lớp-gitread`,children:`Lớp GitRead`}),`
`,c.jsx(n.p,{children:`Một lớp tiện ích mạnh mẽ để tương tác với kho lưu trữ Git. Nó cung cấp các phương pháp cấp cao để lấy danh sách tệp, ngày cam kết, thông tin trạng thái ở định dạng sứ và hơn thế thế.`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá tệp`}),` — lấy tất cả các tệp được theo dõi trong kho lưu trữ hiện tại hoặc được lọc theo các thư mục cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Báo cáo trạng thái`}),` — phân tích cú pháp `,c.jsx(n.code,{children:`git status --porcelain`}),` để xác định các tệp đã sửa đổi, được thêm vào hoặc không được theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lịch sử cam kết`}),` — trích xuất ngày sửa đổi cuối cùng cho các tệp riêng lẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý đường dẫn`}),` — xử lý các đường dẫn tương đối và tiền tố thư mục trong cấu trúc kho lưu trữ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-chính`,children:`Các phương thức chính`}),`
`,c.jsx(n.h3,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsx(n.p,{children:`Truy xuất danh sách rút gọn của tất cả các tệp được theo dõi trong HEAD của kho lưu trữ, bao gồm các siêu dữ liệu cơ bản như ngày sửa đổi.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter?: (file: string) => boolean`}),` — Một hàm callback để chỉ bao gồm các tệp khớp với các tiêu chí cụ thể.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — Một mảng các đối tượng `,c.jsx(n.code,{children:`GitFileItem`}),` đại diện cho các tệp được theo dõi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const files = GitRead.getList((f) => f.endsWith('.ts'))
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
`,c.jsx(n.h3,{id:`getlistporcelain`,children:c.jsx(n.code,{children:`getListPorcelain`})}),`
`,c.jsxs(n.p,{children:[`Truy xuất trạng thái hiện tại của các tệp trong kho lưu trữ bằng định dạng `,c.jsx(n.code,{children:`--porcelain`}),`. Điều này bao gồm các thay đổi trong cây làm việc và chỉ mục (index).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter?: (file: string) => boolean`}),` — Một hàm callback để lọc danh sách trạng thái kết quả.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — Một mảng các đối tượng `,c.jsx(n.code,{children:`GitFileItem`}),`, mỗi đối tượng chứa một trường `,c.jsx(n.code,{children:`status`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const status = GitRead.getListPorcelain()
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
`,c.jsx(n.h3,{id:`getlistunique`,children:c.jsx(n.code,{children:`getListUnique`})}),`
`,c.jsxs(n.p,{children:[`Điều phối việc hợp nhất giữa các tệp được theo dõi (`,c.jsx(n.code,{children:`getList`}),`) và trạng thái hiện tại (`,c.jsx(n.code,{children:`getListPorcelain`}),`). Nó đảm bảo mỗi tệp chỉ được đại diện một lần, ưu tiên thông tin trạng thái nếu có.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter: (file: string) => boolean`}),` — Hàm callback bắt buộc để lọc danh sách thống nhất.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — Một danh sách các tệp đã được loại bỏ trùng lặp, kết hợp trạng thái cơ bản và trạng thái thay đổi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const unique = GitRead.getListUnique((f) => f.includes('src/'))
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
`,c.jsx(n.h3,{id:`getlistbydirectory`,children:c.jsx(n.code,{children:`getListByDirectory`})}),`
`,c.jsxs(n.p,{children:[`Một phương thức thuận tiện để truy xuất danh sách tệp duy nhất cụ thể từ một thư mục nhất định, được lọc để chỉ bao gồm các tệp `,c.jsx(n.code,{children:`.ts`}),` và loại trừ các tệp `,c.jsx(n.code,{children:`.test.ts`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string | RegExp`}),` — Đường dẫn thư mục đích hoặc một mẫu để khớp với đường dẫn tệp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`GitFileList`})]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classes = GitRead.getListByDirectory('/classes/')
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     ...
 *   }
 * ]
 */
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức-tiện-ích`,children:`Các phương thức tiện ích`}),`
`,c.jsx(n.h3,{id:`getclasseslist`,children:c.jsx(n.code,{children:`getClassesList`})}),`
`,c.jsxs(n.p,{children:[`Lấy tất cả các tệp TypeScript (trừ test) trong thư mục `,c.jsx(n.code,{children:`/classes/`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classes = GitRead.getClassesList()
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
`,c.jsx(n.h3,{id:`getfunctionslist`,children:c.jsx(n.code,{children:`getFunctionsList`})}),`
`,c.jsxs(n.p,{children:[`Lấy tất cả các tệp TypeScript (trừ test) trong thư mục `,c.jsx(n.code,{children:`/functions/`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const funcs = GitRead.getFunctionsList()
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
`,c.jsx(n.h3,{id:`getfilespath`,children:c.jsx(n.code,{children:`getFilesPath`})}),`
`,c.jsx(n.p,{children:`Trả về một mảng chứa tất cả các đường dẫn tệp được theo dõi trong kho lưu trữ.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const paths = GitRead.getFilesPath()
// ['src/index.ts', 'package.json', ...]
`})}),`
`,c.jsx(n.h3,{id:`getfilesporcelain`,children:c.jsx(n.code,{children:`getFilesPorcelain`})}),`
`,c.jsxs(n.p,{children:[`Trả về đầu ra thô của `,c.jsx(n.code,{children:`git status --porcelain`}),` dưới dạng một mảng các chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const porcelain = GitRead.getFilesPorcelain()
// [' M src/index.ts', '?? new-file.txt']
`})}),`
`,c.jsx(n.h3,{id:`getfiledate`,children:c.jsx(n.code,{children:`getFileDate`})}),`
`,c.jsx(n.p,{children:`Trả về ngày cam kết cuối cùng cho một tệp cụ thể.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filePath: string`}),` — Đường dẫn đến tệp đích.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const date = GitRead.getFileDate('src/index.ts')
// '2024-03-20 12:00:00 +0300'
`})}),`
`,c.jsx(n.h3,{id:`getdirprefix`,children:c.jsx(n.code,{children:`getDirPrefix`})}),`
`,c.jsx(n.p,{children:`Trả về tiền tố của thư mục hiện tại trong kho lưu trữ Git.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const prefix = GitRead.getDirPrefix()
// 'packages/scripts/'
`})}),`
`,c.jsx(n.h3,{id:`getdate`,children:c.jsx(n.code,{children:`getDate`})}),`
`,c.jsx(n.p,{children:`Định dạng một chuỗi ngày thành định dạng đầy đủ chuẩn hóa.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date?: string`}),` — Chuỗi ngày cần định dạng (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = GitRead.getDate('2024-03-20')
// '2024-03-20 00:00:00'
`})}),`
`,c.jsx(n.h3,{id:`filterbydirectory`,children:c.jsx(n.code,{children:`filterByDirectory`})}),`
`,c.jsxs(n.p,{children:[`Lọc một `,c.jsx(n.code,{children:`GitFileList`}),` để chỉ bao gồm các mục thuộc về tiền tố thư mục hiện tại.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: GitFileList`}),` — Danh sách các tệp cần lọc.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const filtered = GitRead.filterByDirectory(myList)
`})}),`
`,c.jsx(n.h3,{id:`mergeunique`,children:c.jsx(n.code,{children:`mergeUnique`})}),`
`,c.jsxs(n.p,{children:[`Hợp nhất hai mảng `,c.jsx(n.code,{children:`GitFileList`}),`, đảm bảo mỗi đường dẫn tệp là duy nhất.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listA: GitFileList`}),` — Danh sách thứ nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listB: GitFileList`}),` — Danh sách thứ hai.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const merged = GitRead.mergeUnique(list1, list2)
`})}),`
`,c.jsx(n.h3,{id:`splitpath`,children:c.jsx(n.code,{children:`splitPath`})}),`
`,c.jsx(n.p,{children:`Tách một chuỗi đường dẫn tệp thành một mảng các phân đoạn đường dẫn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Đường dẫn cần tách.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const parts = GitRead.splitPath('src/classes/GitRead.ts')
// ['src', 'classes', 'GitRead.ts']
`})}),`
`,c.jsx(n.h2,{id:`cấu-trúc-dữ-liệu`,children:`Cấu trúc dữ liệu`}),`
`,c.jsx(n.h3,{id:`gitfileitem`,children:c.jsx(n.code,{children:`GitFileItem`})}),`
`,c.jsx(n.p,{children:`Đối tượng chính đại diện cho trạng thái của một tệp trong Git:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Đường dẫn tương đối đến tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathByOS: string[]`}),` — Đường dẫn tệp được chia thành các phân đoạn không phụ thuộc vào hệ điều hành.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull: string`}),` — Đường dẫn đầy đủ bao gồm mọi tiền tố thư mục trên toàn bộ kho lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: string`}),` — Ngày sửa đổi cuối cùng (đã được chuẩn hóa).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: GitStatus`}),` — Mã trạng thái Git (ví dụ: `,c.jsx(n.code,{children:`'M'`}),`, `,c.jsx(n.code,{children:`'A'`}),`, `,c.jsx(n.code,{children:`'??'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`gitstatus`,children:c.jsx(n.code,{children:`GitStatus`})}),`
`,c.jsx(n.p,{children:`Enum đại diện cho các mã trạng thái Git phổ biến:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`MODIFIED`}),` (`,c.jsx(n.code,{children:`'M'`}),`) — Tệp hiện có đã bị thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ADDED`}),` (`,c.jsx(n.code,{children:`'A'`}),`) — Tệp mới đã được thêm vào chỉ mục (index).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DELETED`}),` (`,c.jsx(n.code,{children:`'D'`}),`) — Tệp đã bị xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UNTRACKED`}),` (`,c.jsx(n.code,{children:`'??'`}),`) — Tệp mới chưa được Git theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`RENAMED`}),` (`,c.jsx(n.code,{children:`'R'`}),`) — Tệp đã bị di chuyển hoặc đổi tên.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`lấy-các-tệp-đã-sửa-đổi`,children:`Lấy các tệp đã sửa đổi`}),`
`,c.jsx(n.p,{children:`Lấy danh sách các tệp đã được sửa đổi hoặc thêm vào kho lưu trữ.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitRead } from '@dxtmisha/scripts'

const modifiedFiles = GitRead.getListPorcelain()
console.log(modifiedFiles)
`})}),`
`,c.jsx(n.h3,{id:`lọc-các-lớp`,children:`Lọc các lớp`}),`
`,c.jsx(n.p,{children:`Chỉ lấy các tệp lớp cho một mô-đun cụ thể.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const componentClasses = GitRead.getListUnique(
  (file) => file.includes('packages/ui/src/classes/')
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};