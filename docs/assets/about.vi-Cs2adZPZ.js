import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/# Giới thiệu`}),`
`,c.jsx(t.h1,{id:`dxtmishanitro-basic`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`@dxtmisha/nitro-basic`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` là một thư viện tiện ích cơ bản được thiết kế để xây dựng các ứng dụng Server-Side Rendering (SSR) mạnh mẽ bằng Vue 3 và Nitro. Nó cung cấp một bộ công cụ để đồng bộ hóa trạng thái giữa server và client, quản lý định tuyến và đơn giản hóa quy trình phát triển ứng dụng SSR.`]}),`
`,c.jsx(t.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsx(t.p,{children:`Để bắt đầu sử dụng thư viện, hãy cài đặt nó qua npm:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/nitro-basic
`})}),`
`,c.jsx(t.h2,{id:`thư-viện-này-dùng-để-làm-gì`,children:`Thư viện này dùng để làm gì?`}),`
`,c.jsx(t.p,{children:`Phát triển các ứng dụng với SSR (Server-Side Rendering) đòi hỏi sự chú ý đặc biệt đến từng chi tiết: từ việc cô lập trạng thái cho những người dùng khác nhau trên server đến việc ngăn chặn lỗi không khớp khi hydrat hóa (hydration mismatch) trên client.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` xử lý các tác vụ thông thường để cấu hình môi trường Nitro và Vue, cung cấp một cơ chế thống nhất để khởi tạo bộ lưu trữ, API client và định tuyến. Nó đóng vai trò như một cầu nối giữa các khả năng mạnh mẽ của Nitro và tính phản ứng của Vue 3.`]}),`
`,c.jsx(t.h2,{id:`có-gì-bên-trong`,children:`Có gì bên trong?`}),`
`,c.jsx(t.p,{children:`Thư viện bao gồm các công cụ để giải quyết các tác vụ SSR chính:`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Khởi tạo môi trường`}),` — các hàm `,c.jsx(t.code,{children:`uiCreateServerApp`}),` và `,c.jsx(t.code,{children:`uiCreateClientApp`}),` cung cấp một cách tiêu chuẩn hóa để khởi chạy ứng dụng trong các môi trường khác nhau, tự động cấu hình các plugin và dịch vụ cần thiết.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Quản lý trạng thái và bộ lưu trữ`}),` — các công cụ để làm việc với bộ lưu trữ server (`,c.jsx(t.code,{children:`initServerStorage`}),`) và cookie (`,c.jsx(t.code,{children:`initCookieStorage`}),`). Chúng đảm bảo rằng dữ liệu nhận được trên server có thể truy cập được bởi các thành phần Vue thông qua cơ chế `,c.jsx(t.code,{children:`provide/inject`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa định tuyến`}),` — các tiện ích để tạo và khởi tạo router (`,c.jsx(t.code,{children:`uiCreateSsrRouter`}),`, `,c.jsx(t.code,{children:`initServerRouter`}),`), đảm bảo điều hướng URL chính xác ở phía server và chuyển giao mượt mà cho client.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Hydrat hóa dữ liệu`}),` — tự động tạo các kịch bản JSON (`,c.jsx(t.code,{children:`initScriptsJson`}),`) để chuyển trạng thái `,c.jsx(t.code,{children:`ServerStorage`}),` và dữ liệu `,c.jsx(t.code,{children:`Api`}),` từ server sang client, loại bỏ các yêu cầu API dư thừa trong quá trình tải trang.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tích hợp API`}),` — phương tiện để cấu hình các header và origin của yêu cầu, cho phép sử dụng URL tuyệt đối trong các cuộc gọi phía server và duy trì ủy quyền thông qua chuyển tiếp cookie.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Nitro Plugins`}),` — các hàm có sẵn để mở rộng khả năng của Nitro, chẳng hạn như lưu trữ đệm phản hồi API phía server.`]}),`
`,c.jsx(t.h2,{id:`nó-dành-cho-ai`,children:`Nó dành cho ai?`}),`
`,c.jsx(t.p,{children:`Thư viện được thiết kế cho các nhà phát triển đang xây dựng giải pháp của họ trên stack Vue 3 + Nitro (hoặc các kiến trúc giống Nuxt) và cần các công cụ cấp thấp nhưng linh hoạt để quản lý vòng đời của một ứng dụng SSR.`}),`
`,c.jsx(t.h2,{id:`nguyên-tắc`,children:`Nguyên tắc`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn SSR`}),` — tất cả các công cụ được thiết kế để loại bỏ rò rỉ dữ liệu giữa các yêu cầu từ những người dùng khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydrat hóa mượt mà`}),` — giảm thiểu sự khác biệt giữa trạng thái server và client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính mô-đun`}),` — khả năng sử dụng cả các hàm tạo ứng dụng toàn diện và các tiện ích khởi tạo nguyên tử riêng lẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp`}),` — khả năng tương thích sâu với hệ sinh thái `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};