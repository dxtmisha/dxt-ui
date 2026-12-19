import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/DataStorage - Trình Bao bọc Local và Session Storage`}),`
`,c.jsx(n.h1,{id:`lớp-datastorage`,children:`Lớp DataStorage`}),`
`,c.jsxs(n.p,{children:[`Một lớp linh hoạt để tương tác với `,c.jsx(n.code,{children:`localStorage`}),` và `,c.jsx(n.code,{children:`sessionStorage`}),` của trình duyệt. Nó bao gồm các tiền tố được tích hợp sẵn, thời gian hết hạn bộ đệm (cache), lưu vào bộ nhớ đệm (memory caching) cho các bản sao hoạt động và chuyển đổi JSON tự động.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DataStorage`}),` là một `,c.jsx(n.strong,{children:`lớp phụ trợ`}),`, được thiết kế để tương tác cấp thấp với bộ nhớ trình duyệt. Trong hầu hết các trường hợp, bạn nên sử dụng các lớp cấp cao hơn như `,c.jsx(n.code,{children:`Cookie`}),` hoặc `,c.jsx(n.code,{children:`Api`}),` cho các nhu cầu dữ liệu cụ thể.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi Tự động`}),` — tự động xử lý phân tích và chuyển đổi chuỗi JSON cho các cấu hình và đối tượng được lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm Dựa trên Thời gian`}),` — cho phép lưu các đối tượng cùng với mốc thời gian và tôn trọng các ràng buộc về tuổi đời (age) của dữ liệu trong quá trình truy xuất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý Tiền tố`}),` — dùng tiền tố chung của ứng dụng để nhóm các khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu Bộ nhớ`}),` — tạo ra các singleton cho những khóa giống nhau nhằm tránh các thao tác đọc đĩa bị lặp lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ SSR`}),` — sử dụng cơ chế cách ly theo từng request trong quá trình render phía server để ngăn chặn rò rỉ dữ liệu giữa các phiên làm việc song song.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`DataStorage(name, isSession)`}),`.`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsx(n.p,{children:`Lớp hỗ trợ generic sau để đảm bảo kiểm soát kiểu dữ liệu nghiêm ngặt cho giá trị được lưu trữ:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T`}),` — Kiểu dữ liệu của giá trị được lưu trữ.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên của khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSession: boolean = false`}),` — có sử dụng `,c.jsx(n.code,{children:`sessionStorage`}),` hay không (mặc định là `,c.jsx(n.code,{children:`localStorage`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DataStorage } from '@dxtmisha/functional-basic'

// 1. Tạo một thực thể cho localStorage
const settings = new DataStorage('settings')

// 2. Tạo một thực thể cho sessionStorage
const session = new DataStorage('user_session', true)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-bộ-lưu-trữ`,children:`Truy cập Bộ lưu trữ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(defaultValue?: D, cache?: number): DataStorageGet<T, D>`}),` — Trả về giá trị đã lưu còn hiệu lực. Khi dữ liệu thiếu hoặc hết hạn, phương thức dùng giá trị mặc định đã truyền hoặc trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Thiết lập hoặc cập nhật giá trị trong cơ chế lưu trữ. Truyền `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` sẽ xóa mục đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIndex(): string`}),` — Lấy tên khóa lưu trữ kèm tiền tố.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Xóa khóa tương ứng khỏi môi trường lưu trữ và thực thể trong bộ nhớ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): this`}),` — Buộc thực thể bộ nhớ phải đồng bộ hóa với dữ liệu thô hiện tại bên trong các Storage API vật lý.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static setPrefix(newPrefix: string): void`}),` — Thay đổi tiền tố toàn cục dùng để tạo khóa lưu trữ. Tiền tố mặc định là `,c.jsx(n.code,{children:`ui-storage`}),`. Nên được gọi một lần khi khởi động ứng dụng.`]}),`
`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu ý về SSR`}),`: Tiền tố được chủ ý lưu trữ ở cấp độ module như một cấu hình dùng chung cho toàn bộ tiến trình ứng dụng. Trong môi trường SSR, nó áp dụng toàn cục cho toàn bộ tiến trình Node.js thay vì được cô lập theo từng request riêng lẻ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ssr-và-hydration`,children:`SSR và Hydration`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`DataStorage`}),` hoàn toàn tương thích với Server-Side Rendering (SSR). Nó sử dụng một registry đặc biệt để cách ly các instance giữa các HTTP request khác nhau trên server.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:`Trên máy chủ, các giá trị được giữ trong bộ nhớ của yêu cầu hiện tại. Nếu dữ liệu lưu trong trình duyệt ảnh hưởng đến HTML, hãy đọc dữ liệu sau khi thành phần được gắn.`}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`sử-dụng-giá-trị-mặc-định-và-cache`,children:`Sử dụng Giá trị Mặc định và Cache`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const settings = new DataStorage('user_settings')

// Lấy dữ liệu, trả về object rỗng nếu không tìm thấy
const currentSettings = settings.get({})

// Chỉ lấy dữ liệu nếu nó được lưu lại trong vòng 60 giây gần nhất
const cachedItem = settings.get(undefined, 60)
`})}),`
`,c.jsx(n.h3,{id:`đồng-bộ-hóa-thủ-công`,children:`Đồng bộ hóa Thủ công`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const storage = new DataStorage('shared_data')

// ... dữ liệu có thể đã thay đổi trong một tab khác hoặc phần khác của ứng dụng
storage.update() // Đồng bộ hóa bộ nhớ với ổ đĩa
console.log(storage.get())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};