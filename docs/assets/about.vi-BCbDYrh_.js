import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/nitro-basic/# Giới thiệu`}),`
`,c.jsx(n.h1,{id:`dxtmishanitro-basic`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`@dxtmisha/nitro-basic`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` là một thư viện tiện ích cơ bản được thiết kế để xây dựng các ứng dụng Server-Side Rendering (SSR) mạnh mẽ bằng Vue 3 và Nitro. Nó cung cấp một bộ công cụ để đồng bộ hóa trạng thái giữa server và client, quản lý định tuyến và đơn giản hóa quy trình phát triển ứng dụng SSR.`]}),`
`,c.jsx(n.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsx(n.p,{children:`Để bắt đầu sử dụng thư viện, hãy cài đặt nó qua npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/nitro-basic
`})}),`
`,c.jsx(n.h2,{id:`thư-viện-này-dùng-để-làm-gì`,children:`Thư viện này dùng để làm gì?`}),`
`,c.jsx(n.p,{children:`Phát triển các ứng dụng với SSR (Server-Side Rendering) đòi hỏi sự chú ý đặc biệt đến từng chi tiết: từ việc cô lập trạng thái cho những người dùng khác nhau trên server đến việc ngăn chặn lỗi không khớp khi hydrat hóa (hydration mismatch) trên client.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` xử lý các tác vụ thông thường để cấu hình môi trường Nitro và Vue, cung cấp một cơ chế thống nhất để khởi tạo bộ lưu trữ, API client và định tuyến. Nó đóng vai trò như một cầu nối giữa các khả năng mạnh mẽ của Nitro và tính phản ứng của Vue 3.`]}),`
`,c.jsx(n.h2,{id:`có-gì-bên-trong`,children:`Có gì bên trong?`}),`
`,c.jsx(n.p,{children:`Thư viện bao gồm các công cụ để giải quyết các tác vụ SSR chính:`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Khởi tạo môi trường`}),` — các hàm `,c.jsx(n.code,{children:`uiCreateServerApp`}),` và `,c.jsx(n.code,{children:`uiCreateClientApp`}),` cung cấp một cách tiêu chuẩn hóa để khởi chạy ứng dụng trong các môi trường khác nhau, tự động cấu hình các plugin và dịch vụ cần thiết.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Quản lý trạng thái và bộ lưu trữ`}),` — các công cụ để làm việc với bộ lưu trữ server (`,c.jsx(n.code,{children:`initServerStorage`}),`) và cookie (`,c.jsx(n.code,{children:`initCookieStorage`}),`). Chúng đảm bảo rằng dữ liệu nhận được trên server có thể truy cập được bởi các thành phần Vue thông qua cơ chế `,c.jsx(n.code,{children:`provide/inject`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa định tuyến`}),` — các tiện ích để tạo và khởi tạo router (`,c.jsx(n.code,{children:`uiCreateSsrRouter`}),`, `,c.jsx(n.code,{children:`initServerRouter`}),`), đảm bảo điều hướng URL chính xác ở phía server và chuyển giao mượt mà cho client.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Hydrat hóa dữ liệu`}),` — tự động tạo các kịch bản JSON (`,c.jsx(n.code,{children:`initScriptsJson`}),`) để chuyển trạng thái `,c.jsx(n.code,{children:`ServerStorage`}),` và dữ liệu `,c.jsx(n.code,{children:`Api`}),` từ server sang client, loại bỏ các yêu cầu API dư thừa trong quá trình tải trang.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tích hợp API`}),` — phương tiện để cấu hình các header và origin của yêu cầu, cho phép sử dụng URL tuyệt đối trong các cuộc gọi phía server và duy trì ủy quyền thông qua chuyển tiếp cookie.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Nitro Plugins`}),` — các hàm có sẵn để mở rộng khả năng của Nitro, chẳng hạn như lưu trữ đệm phản hồi API phía server.`]}),`
`,c.jsx(n.h2,{id:`nó-dành-cho-ai`,children:`Nó dành cho ai?`}),`
`,c.jsx(n.p,{children:`Thư viện được thiết kế cho các nhà phát triển đang xây dựng giải pháp của họ trên stack Vue 3 + Nitro (hoặc các kiến trúc giống Nuxt) và cần các công cụ cấp thấp nhưng linh hoạt để quản lý vòng đời của một ứng dụng SSR.`}),`
`,c.jsx(n.h2,{id:`nguyên-tắc`,children:`Nguyên tắc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR`}),` — tất cả các công cụ được thiết kế để loại bỏ rò rỉ dữ liệu giữa các yêu cầu từ những người dùng khác nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hydrat hóa mượt mà`}),` — giảm thiểu sự khác biệt giữa trạng thái server và client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính mô-đun`}),` — khả năng sử dụng cả các hàm tạo ứng dụng toàn diện và các tiện ích khởi tạo nguyên tử riêng lẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp`}),` — khả năng tương thích sâu với hệ sinh thái `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};