import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/Icons - Quản lý Biểu tượng`}),`
`,c.jsx(n.h1,{id:`lớp-icons`,children:`Lớp Icons`}),`
`,c.jsx(n.p,{children:`Một lớp tĩnh để quản lý registry biểu tượng (icon) của ứng dụng. Cung cấp cơ chế đăng ký, tải chậm (lazy loading) và truy xuất SVG icon.`}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Registry an toàn`}),` — Sử dụng từ điển `,c.jsx(n.code,{children:`Object.create(null)`}),` biệt lập để lưu trữ icon mà không xung đột với thuộc tính prototype.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tải chậm (Lazy Loading)`}),` — Phương thức `,c.jsx(n.code,{children:`addLoad`}),` đánh dấu icon là "đang tải"; `,c.jsx(n.code,{children:`get`}),` sẽ chờ cho đến khi nó xuất hiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu linh hoạt`}),` — Một icon có thể là chuỗi, `,c.jsx(n.code,{children:`Promise`}),`, hoặc hàm trả về `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL tự động`}),` — Icon có tiền tố `,c.jsx(n.code,{children:`@`}),` được chuyển thành URL đầy đủ dựa trên `,c.jsx(n.code,{children:`url`}),` cơ sở.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp này là tĩnh và không yêu cầu khởi tạo đối tượng. URL cơ sở được cấu hình qua `,c.jsx(n.code,{children:`setUrl`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Thay đổi đường dẫn cơ sở đến icon
Icons.setUrl('/assets/svg/')
`})}),`
`,c.jsxs(n.p,{children:[`Trình tải bất đồng bộ có thể trả về chuỗi hoặc mô-đun có `,c.jsx(n.code,{children:`default: string`}),`, bao gồm kết quả của `,c.jsx(n.code,{children:`import()`}),`. `,c.jsx(n.code,{children:`get()`}),` lấy và lưu chuỗi vào bộ nhớ đệm. Khi trình tải bị lỗi hoặc trả về kết quả khác sẽ trả về `,c.jsx(n.code,{children:`''`}),` và báo tới `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`error`}),` hoặc `,c.jsx(n.code,{children:`icons`}),` / `,c.jsx(n.code,{children:`invalid`}),`).`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`đăng-ký-icon`,children:`Đăng ký icon`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(index: string, file: IconsItem): void`}),` — Đăng ký icon theo tên. `,c.jsx(n.code,{children:`file`}),` có thể là chuỗi đường dẫn, `,c.jsx(n.code,{children:`Promise`}),`, hoặc hàm factory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLoad(index: string): void`}),` — Đánh dấu icon là "đang tải" (marker `,c.jsx(n.code,{children:`--LOAD--`}),`). `,c.jsx(n.code,{children:`get`}),` sẽ chờ cho đến khi icon có mặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addGlobal(index: string, file: string): void`}),` — Đăng ký icon với URL toàn cục (URL cơ sở + `,c.jsx(n.code,{children:`file`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addByList(list: Record<string, IconsItem>): void`}),` — Đăng ký hàng loạt icon từ một đối tượng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`truy-xuất-icon`,children:`Truy xuất icon`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(index: string): boolean`}),` — Kiểm tra xem icon đã được đăng ký chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async get(index: string, url?: string, wait?: number): Promise<string>`}),` — Trả về nội dung hoặc đường dẫn của icon theo tên. Nếu icon đang "tải", sẽ chờ cho đến khi xuất hiện (mặc định 3 phút).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAsync(index: string, url?: string): string`}),` — Trả về đồng bộ icon nếu nó đã được tải dưới dạng chuỗi (ngược lại trả về `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNameList(): string[]`}),` — Trả về danh sách tên của tất cả icon đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrlGlobal(): string`}),` — Trả về URL cơ sở hiện tại của icon.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): void`}),` — Thay đổi đường dẫn cơ sở để lưu trữ icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config: IconsConfig): void`}),` — Cập nhật cấu hình biểu tượng (URL và/hoặc danh sách biểu tượng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Đặt lại registry biểu tượng và khôi phục URL cơ sở mặc định (`,c.jsx(n.code,{children:`'/icons/'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-tải`,children:`Hệ thống tải`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`Icons`}),` hỗ trợ cơ chế chờ bất đồng bộ. Điều này cho phép bạn yêu cầu một biểu tượng trước khi nó thực sự được tải hoặc đăng ký trong hệ thống.`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký chờ`}),`: Sử dụng phương thức `,c.jsx(n.code,{children:`addLoad(name)`}),`, một biểu tượng được đánh dấu bằng ký hiệu đặc biệt `,c.jsx(n.code,{children:`--LOAD--`}),`. Điều này thông báo cho hệ thống biết rằng biểu tượng sẽ có sẵn sau đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quá trình chờ`}),`: Nếu gọi `,c.jsx(n.code,{children:`get(name)`}),` cho một biểu tượng đang ở trạng thái tải, phương thức sẽ không trả về lỗi mà thay vào đó sẽ chuyển sang chế độ chờ. Nó sẽ kiểm tra registry sau mỗi 120 ms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoàn tất`}),`: Ngay khi biểu tượng được thêm qua `,c.jsx(n.code,{children:`add(name, ...)`}),`, tất cả các lệnh gọi `,c.jsx(n.code,{children:`get`}),` đang chờ sẽ tự động hoàn tất và trả về nội dung của biểu tượng đó.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Cơ chế này rất quan trọng đối với các hệ thống phân tán, nơi các thành phần có thể yêu cầu tài nguyên trước khi cơ sở dữ liệu truyền thông hoàn tất quá trình khởi tạo.`}),`
`,c.jsx(n.h2,{id:`các-loại-dữ-liệu-types`,children:`Các loại dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`iconsitem`,children:c.jsx(n.code,{children:`IconsItem`})}),`
`,c.jsx(n.p,{children:`Định nghĩa của một biểu tượng (icon). Có thể là:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — Nội dung SVG thô hoặc đường dẫn đến tệp SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Promise<string | { default: string }>`}),` — Một promise giải quyết thành nội dung SVG (hữu ích cho việc import động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`() => Promise<string | { default: string }>`}),` — Một hàm factory trả về một promise (hữu ích cho việc tải lười khi cần thiết).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`iconsconfig`,children:c.jsx(n.code,{children:`IconsConfig`})}),`
`,c.jsxs(n.p,{children:[`Đối tượng cấu hình cho phương thức `,c.jsx(n.code,{children:`setConfig`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — URL cơ sở để lưu trữ biểu tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: Record<string, IconsItem>`}),` — Danh sách các biểu tượng cần đăng ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.h3,{id:`đăng-ký-và-sử-dụng-biểu-tượng`,children:`Đăng ký và sử dụng biểu tượng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Icons } from '@dxtmisha/functional-basic'

// Đăng ký dưới dạng chuỗi
Icons.add('arrow', '<svg>...</svg>')

// Đăng ký qua Promise (import động)
Icons.add('user', import('./icons/user.svg'))

// Đăng ký qua hàm factory
Icons.add('star', () => import('./icons/star.svg'))

// Lấy dữ liệu
const svgContent = await Icons.get('arrow')

// Cấu hình hàng loạt qua setConfig
Icons.setConfig({
  url: '/custom-icons/',
  list: {
    check: '<svg>...</svg>',
    error: () => import('./icons/error.svg')
  }
})
`})}),`
`,c.jsx(n.h3,{id:`đăng-ký-hàng-loạt`,children:`Đăng ký hàng loạt`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`Icons.addByList({
  home: '<svg>...</svg>',
  search: () => import('./icons/search.svg'),
  bell: import('./icons/bell.svg')
})
`})}),`
`,c.jsx(n.h3,{id:`tải-lười-lazy-loading`,children:`Tải lười (Lazy Loading)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Đánh dấu là đang tải
Icons.addLoad('dynamic-icon')

// Tải và đăng ký sau đó
fetch('/api/icons/dynamic').then(res => res.text()).then(svg => {
  Icons.add('dynamic-icon', svg)
})

// get() sẽ đợi cho đến khi biểu tượng xuất hiện trong sổ đăng ký
const svg = await Icons.get('dynamic-icon')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};