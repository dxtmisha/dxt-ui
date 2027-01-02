import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Functions/toLower - Chuyển đổi giao thức và tên miền URL về chữ thường`}),`
`,c.jsx(t.h1,{id:`tolower`,children:c.jsx(t.code,{children:`toLower`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`toLower`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Hàm tiện ích hỗ trợ chuẩn hóa chuỗi và địa chỉ URL, thực hiện chuyển đổi phần giao thức (protocol) và tên miền (domain) về chữ thường, đồng thời giữ nguyên tuyệt đối định dạng chữ hoa/chữ thường của các đoạn đường dẫn, tham số truy vấn, đoạn hash và tên người dùng.`}),`
`,c.jsx(t.h2,{id:`tổng-quan`,children:`Tổng quan`}),`
`,c.jsxs(t.p,{children:[`Theo tiêu chuẩn `,c.jsx(t.strong,{children:`RFC 3986`}),`, lược đồ định danh URI (`,c.jsx(t.code,{children:`protocol`}),`) và máy chủ (`,c.jsx(t.code,{children:`domain`}),`) không phân biệt chữ hoa chữ thường (`,c.jsx(t.code,{children:`case-insensitive`}),`), trong khi các phân đoạn đường dẫn, tên người dùng và chuỗi truy vấn có thể phân biệt chữ hoa chữ thường tùy thuộc vào máy chủ đích (chẳng hạn như mã định danh video YouTube `,c.jsx(t.code,{children:`/watch?v=B_123AbC`}),` hoặc tên tài khoản GitHub).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`toLower`}),` ngăn ngừa việc làm sai lệch liên kết hồ sơ người dùng và các tài nguyên nhạy cảm với chữ hoa chữ thường bằng cách chỉ chuyển đổi có chọn lọc phần lược đồ và tên miền của URL về chữ thường.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa có chọn lọc:`}),` Chỉ chuyển đổi giao thức và tên miền sang chữ thường, giữ nguyên định dạng của đường dẫn, tham số truy vấn và hash.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ đa dạng lược đồ và mẫu URL:`}),` Nhận diện các lược đồ tuyệt đối (`,c.jsx(t.code,{children:`https:`}),`, `,c.jsx(t.code,{children:`http:`}),`), URL tương đối theo giao thức (`,c.jsx(t.code,{children:`//`}),`), tiền tố `,c.jsx(t.code,{children:`www.`}),`, giao thức không chứa dấu gạch chéo (`,c.jsx(t.code,{children:`skype:`}),`, `,c.jsx(t.code,{children:`mailto:`}),`, `,c.jsx(t.code,{children:`tel:`}),`), liên kết sâu (deep link ứng dụng như `,c.jsx(t.code,{children:`tg:`}),`, `,c.jsx(t.code,{children:`viber:`}),`) và tên miền đi kèm đường dẫn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ văn bản thuần túy:`}),` Tên miền không có dấu gạch chéo ở cuối (ví dụ `,c.jsx(t.code,{children:`GITHUB.COM`}),` hoặc chuỗi dạng `,c.jsx(t.code,{children:`FIRST.LAST`}),`) sẽ được giữ nguyên, tránh nhận diện nhầm văn bản thông thường thành địa chỉ trang web.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý an toàn giá trị rỗng và số:`}),` Tự động cắt bỏ khoảng trắng thừa ở hai đầu, trả về chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` một cách an toàn cho các giá trị `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc chuỗi rỗng, đồng thời chuyển đổi số sang chuỗi một cách chính xác (bảo toàn `,c.jsx(t.code,{children:`0`}),` và số âm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chống tấn công ReDoS & Hiệu suất tuyến tính:`}),` Sử dụng một biểu thức chính quy tuyến tính ($O(n)$) duy nhất không chứa bộ định lượng lồng nhau, loại bỏ hoàn toàn nguy cơ tấn công từ chối dịch vụ (ReDoS).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thuần túy & Tất định:`}),` Không lưu trạng thái, mang tính lũy đẳng (`,c.jsx(t.code,{children:`toLower(toLower(url)) === toLower(url)`}),`), không tạo ra tác dụng phụ (side-effects).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: InputSocialValue`}),` — URL, chuỗi, số, `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` cần chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Trả về chuỗi đã được loại bỏ khoảng trắng thừa với giao thức và tên miền URL ở dạng chữ thường, hoặc chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` nếu giá trị đầu vào là null hoặc undefined.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Địa chỉ URL thông thường (giao thức và tên miền chữ thường, giữ nguyên đường dẫn)
toLower('HTTPS://GITHUB.COM/DxTMiShA') // 'https://github.com/DxTMiShA'
toLower('HTTP://VK.COM/MyProfile') // 'http://vk.com/MyProfile'
toLower('https://INSTAGRAM.COM/p/B_123AbC/') // 'https://instagram.com/p/B_123AbC/'

// URL tương đối theo giao thức và tiền tố www
toLower('//CDN.EXAMPLE.COM/Assets/Logo.PNG') // '//cdn.example.com/Assets/Logo.PNG'
toLower('WWW.GITHUB.COM/DxTMiShA') // 'www.github.com/DxTMiShA'
toLower('WWW.SITE.COM') // 'www.site.com'

// Tên miền đi kèm dấu gạch chéo đường dẫn
toLower('GITHUB.COM/DxTMiShA') // 'github.com/DxTMiShA'
toLower('MY-DOMAIN.ORG/Path/To/Page') // 'my-domain.org/Path/To/Page'

// Tên miền không có dấu gạch chéo (được bảo toàn như văn bản)
toLower('GITHUB.COM') // 'GITHUB.COM'

// Giao thức không chứa dấu gạch chéo (chuyển giao thức về chữ thường, giữ nguyên giá trị)
toLower('SKYPE:DxTMiShA') // 'skype:DxTMiShA'
toLower('MAILTO:Support@Example.com') // 'mailto:Support@Example.com'
toLower('TEL:+84987654321') // 'tel:+84987654321'

// Liên kết sâu (deep link) và giao thức ứng dụng
toLower('TG://resolve?domain=DxTMiShA') // 'tg://resolve?domain=DxTMiShA'
toLower('VIBER://chat?number=%2B84987654321') // 'viber://chat?number=%2B84987654321'

// URL đi kèm cổng (port), tham số truy vấn và hash
toLower('HTTPS://LOCALHOST:3000/ApiPath') // 'https://localhost:3000/ApiPath'
toLower('HTTPS://GITHUB.COM/Search?Q=TypeScript&Sort=Stars')
// 'https://github.com/Search?Q=TypeScript&Sort=Stars'
toLower('HTTPS://GITHUB.COM/dxtmisha#MySection')
// 'https://github.com/dxtmisha#MySection'

// Chuỗi văn bản và tên người dùng thông thường (giữ nguyên chữ hoa chữ thường)
toLower('@DxTMiShA') // '@DxTMiShA'
toLower('userName123') // 'userName123'

// Ký tự Unicode và tiếng Việt có dấu trong đường dẫn
toLower('HTTPS://VK.COM/Михаил') // 'https://vk.com/Михаил'
toLower('HTTPS://ZALO.ME/TiếngViệt') // 'https://zalo.me/TiếngViệt'

// Giá trị rỗng, null và số
toLower(null) // ''
toLower(undefined) // ''
toLower() // ''
toLower('   ') // ''
toLower(0) // '0'
toLower(-42) // '-42'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};