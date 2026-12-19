import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/CacheStatic - Bộ nhớ đệm tĩnh (Global)`}),`
`,c.jsx(n.h1,{id:`lớp-cachestatic`,children:`Lớp CacheStatic`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Đã lỗi thời`}),` — Lớp này đã lỗi thời và không nên được sử dụng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Một lớp định dạng lớp bọc ngoài (wrapper class) đóng vai trò xây dựng lớp giao tiếp toàn cục sử dụng bộ nhớ cache tĩnh (static cache instance). Với `,c.jsx(n.code,{children:`CacheStatic`}),`, cơ chế hoạt động giúp bộ nhớ có tính linh hoạt xuyên suốt đoạn code ở mọi nơi trong phân lớp code được thực thi, thay thế và loại bỏ hoàn toàn quá trình tạo đối tượng object `,c.jsx(n.code,{children:`Cache`}),` chuyên biệt như cấu trúc gốc.`]}),`
`,c.jsxs(n.p,{children:[`Trên máy chủ, đối tượng `,c.jsx(n.code,{children:`Cache`}),` thuộc ngữ cảnh `,c.jsx(n.code,{children:`ServerStorage`}),` đang hoạt động: các yêu cầu khác nhau phải dùng các ngữ cảnh riêng do bộ cung cấp trả về. Truy cập tĩnh không có nghĩa là dùng chung cache giữa các yêu cầu máy chủ. Khi phụ thuộc thay đổi, callback của lời gọi hiện tại được sử dụng.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu Cục Bộ Toàn Phân (Global Accessibility)`}),` — mô hình kết nối hoạt động giống singleton thông qua thiết kế pattern là static method. Code định dạng luôn chung vùng bộ nhớ, đảm bảo kết nối giữa nhiều lớp dữ liệu đồng thời suốt hệ thống ứng dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cơ Chế Phân Định Ngầm`}),` — phần cốt lõi bên trong lớp bọc được nạp một phương thức tham chiếu kế thừa thẳng cấu trúc từ đối tượng `,c.jsx(n.code,{children:`Cache`}),` tiêu chuẩn. Toàn bộ hiệu ứng phụ của `,c.jsx(n.code,{children:`Cache`}),` bao gồm: Cập nhật dependency, lazy loading/lazy evaluation,... đều hoạt động trơn tru.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính Tiện Dụng`}),` — tiện lợi tuyệt đối, phù hợp với hệ module/chia sẻ component liên kết đơn giản mà không sinh ra phụ thuộc hay tính kế thừa vòng lặp phức tạp trong cây component.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Về cấu trúc class, tất cả hàm nội bộ gắn định danh `,c.jsx(n.code,{children:`static`}),`. Không cần tạo đối tượng bằng `,c.jsx(n.code,{children:`new CacheStatic()`}),`. Người code sử dụng những hàm này theo cấu trúc thực thi trực tiếp từ class gốc thông qua dấu châm (`,c.jsx(n.code,{children:`.`}),`).`]}),`
`,c.jsx(n.h2,{id:`lưu-trữ-cache-toàn-cục`,children:`Lưu trữ cache toàn cục`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Hàm chức năng `,c.jsx(n.code,{children:`get()`}),` có vai trò lặp tìm phần tử hiện có từ bộ đệm, nếu giá trị chưa có hoặc phụ thuộc đã thay đổi nó tự động chạy logic tải và sinh phần tử cache mới thay vào vị trí truy vấn hiện tại.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — biến gán để tạo lập index/luồng đối chiếu cho bộ nhớ định tuyến global hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — các khối lệnh đóng trong tham chiếu được xử lý thông qua biến này.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — danh sách các đối tượng thay đổi, hay dependency list. Khi chạy hàm, node `,c.jsx(n.code,{children:`CacheItem`}),` sẽ đánh mất tình trạng (invalidation) nếu phát hiện bất kì thông số phụ bị sửa bằng biến mảng thay thế (`,c.jsx(n.code,{children:`comparison`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`T`}),` — biến được gọi là static cache block.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { CacheStatic } from '@dxtmisha/functional-basic'

// Mảng A.js
function calculateHeavyData(id) {
  return CacheStatic.get(
    \`heavy_data_\${id}\`,
    () => {
      console.log('Calculating...')
      return id * 100
    },
    [id] // Biến phụ thuộc (Dependency)
  )
}

// Báo lệnh 'Calculating...' sinh kết quả 500
const res1 = calculateHeavyData(5) 

// Mảng B.js
// Trỏ vào chung dữ liệu id 5, chạy tiếp xúc trực tiếp global cache
// Không thực thi lại callback 'Calculating...', kết xuất liền giá trị 500.
const res2 = calculateHeavyData(5) 
`})}),`
`,c.jsx(n.h3,{id:`getasync`,children:c.jsx(n.code,{children:`getAsync`})}),`
`,c.jsxs(n.p,{children:[`Phiên bản bất đồng bộ của phương thức `,c.jsx(n.code,{children:`get()`}),`. Hữu ích khi hàm callback trả về một `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — định danh duy nhất cho mục nhập cache toàn cục cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => Promise<T> | T`}),` — hàm bất đồng bộ thực hiện tính toán giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — mảng phụ thuộc tùy chọn. Việc truyền một mảng mới (nơi các giá trị hoặc độ dài khác nhau) sẽ vô hiệu hóa bộ nhớ đệm và buộc tính toán lại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<T>`}),` — một promise trả về giá trị đã lưu trong bộ nhớ đệm hoặc giá trị vừa được tính toán.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};