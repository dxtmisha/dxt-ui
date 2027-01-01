import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/3. Singleton được quản lý`}),`
`,c.jsx(t.h1,{id:`singleton-được-quản-lý-executeuse`,children:`Singleton được quản lý (executeUse)`}),`
`,c.jsxs(t.p,{children:[`Hàm `,c.jsx(t.strong,{children:`executeUse`}),` là một nhà máy tiên tiến (factory) để tạo ra các singleton được quản lý trong hệ sinh thái `,c.jsx(t.strong,{children:`Vue 3`}),`. Nó giải quyết vấn đề khởi tạo và tái sử dụng các trạng thái phản hồi, dịch vụ toàn cầu (như thẻ meta) hoặc các logic thành phần bằng cách cung cấp quyền kiểm soát linh hoạt đối với ngữ cảnh thực thi (toàn cầu - global, cục bộ - local, hoặc thông qua `,c.jsx(t.code,{children:`provide/inject`}),`).`]}),`
`,c.jsx(t.h2,{id:`chế-độ-thực-thi`,children:`Chế độ thực thi`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`executeUse`}),` hỗ trợ ba chế độ khởi tạo (enum `,c.jsx(t.code,{children:`ExecuteUseType`}),`), mỗi chế độ được thiết kế cho những nhiệm vụ kiến trúc riêng biệt:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`global`}),` (`,c.jsx(t.code,{children:`executeUseGlobal`}),`) — một phiên bản duy nhất cho toàn bộ ứng dụng. Rất thích hợp để tạo các dịch vụ tồn tại bên ngoài một thành phần cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`provide`}),` (`,c.jsx(t.code,{children:`executeUseProvide`}),`) — chia sẻ trạng thái qua cây thành phần (`,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),`). Đảm bảo rằng các thành phần con sẽ nhận được cùng một phiên bản từ thành phần cha gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`local`}),` (`,c.jsx(t.code,{children:`executeUseLocal`}),`) — một phiên bản duy nhất trong một bao đóng (closure), được cách ly bên trong `,c.jsx(t.code,{children:`effectScope`}),` của riêng nó.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`sự-khác-biệt-giữa-global-và-local`,children:[`Sự khác biệt giữa `,c.jsx(t.code,{children:`global`}),` và `,c.jsx(t.code,{children:`local`})]}),`
`,c.jsxs(t.p,{children:[`Sự khác biệt chính về mặt kiến trúc giữa các chế độ `,c.jsx(t.code,{children:`global`}),` và `,c.jsx(t.code,{children:`local`}),` nằm ở `,c.jsx(t.strong,{children:`thời điểm khởi tạo`}),` (thời điểm chính xác mà phiên bản được tạo):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`global`}),` (Khởi tạo sớm / Hàng loạt):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Tất cả các lệnh gọi hàm được bọc trong `,c.jsx(t.code,{children:`global`}),` sẽ được thu thập vào một mảng toàn cục. Chúng được `,c.jsx(t.strong,{children:`thực thi ngay lập tức cùng nhau`}),` khi hàm `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` được gọi tại điểm xâm nhập của ứng dụng (ví dụ: trong `,c.jsx(t.code,{children:`main.ts`}),` hoặc trong quá trình chạy SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cú pháp sử dụng (Kịch bản):`}),` Các dịch vụ thiết yếu và quan trọng (Cài đặt, Thẻ meta, Bản dịch ngôn ngữ, Phiên của người dùng) phải SẴN SÀNG hoạt động `,c.jsx(t.em,{children:`trước`}),` khi render thành phần đầu tiên, hoặc các dịch vụ cần được khởi tạo lại tập trung khi ứng dụng thiết lập lại.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`local`}),` (Khởi tạo lười biếng - Lazy Initialization):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Phiên bản được tạo `,c.jsx(t.strong,{children:`chỉ vào đúng thời điểm được gọi lần đầu tiên`}),` bên trong một thành phần hoặc dịch vụ khác. Ở đây, nhờ việc khởi tạo được bọc bên trong một `,c.jsx(t.code,{children:`effectScope`}),` toàn cầu, singleton này – tương tự như `,c.jsx(t.code,{children:`global`}),` – sẽ "sống vĩnh viễn" và không bị hủy ngay cả khi thành phần gọi nó bị gỡ bỏ (unmount).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cú pháp sử dụng (Kịch bản):`}),` Các dịch vụ nặng hoặc đặc thù theo ngữ cảnh (ví dụ: bộ xử lý bộ lọc phức tạp, một trang chat websocket riêng biệt, phân tích thống kê) mà:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Có thể không bao giờ được dùng tới trong phiên làm việc hiện tại của người dùng.`}),`
`,c.jsx(t.li,{children:`Chỉ nên khởi tạo khi người dùng đi tới một trang cụ thể cần đến chức năng đó.`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cú-pháp-sử-dụng-ví-dụ-dịch-vụ-toàn-cầu`,children:`Cú pháp sử dụng (Ví dụ dịch vụ toàn cầu)`}),`
`,c.jsx(t.p,{children:`Kịch bản phổ biến nhất là khởi tạo một kho lưu trữ toàn cầu hoặc dịch vụ (ví dụ: để làm việc với các thẻ meta).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeUseGlobal } from '@dxtmisha/functional'

// 1. Khai báo singleton
const item = executeUseGlobal(() => {
  const title = ref('Tiêu đề của tôi')
  
  const updateTitle = (newTitle: string) => {
    title.value = newTitle
  }

  return { title, updateTitle }
})

// 2. Xuất (export) hàm composable (theo quy ước của Vue)
export const useMeta = () => item()
`})}),`
`,c.jsx(t.p,{children:`Bên trong bất kỳ thành phần Vue nào:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMeta } from './useMeta'

const { title, updateTitle } = useMeta() // title sẽ được dùng chung cho tất cả các lệnh gọi
`})}),`
`,c.jsx(t.h2,{id:`sử-dụng-provide--inject`,children:`Sử dụng Provide / Inject`}),`
`,c.jsxs(t.p,{children:[`Nếu bạn cần trạng thái chỉ tồn tại trong một cây thành phần cụ thể (ví dụ: một biểu mẫu và các trường bên trong nó), hãy sử dụng `,c.jsx(t.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'

const useFormState = executeUseProvide((initialData: any) => {
  // ... logic khởi tạo trạng thái phản hồi
  return { /* ... */ }
})
`})}),`
`,c.jsxs(t.p,{children:[`Trong lần gọi `,c.jsx(t.code,{children:`useFormState(data)`}),` đầu tiên ở thành phần cha, trạng thái sẽ được khởi tạo và truyền xuống (qua `,c.jsx(t.code,{children:`provide`}),`). Bất kỳ thành phần con nào gọi `,c.jsx(t.code,{children:`useFormState()`}),` sau đó sẽ nhận được chính phiên bản này thông qua `,c.jsx(t.code,{children:`inject`}),`.`]}),`
`,c.jsx(t.h2,{id:`quản-lý-phiên-bản`,children:`Quản lý phiên bản`}),`
`,c.jsxs(t.p,{children:[`Các hàm `,c.jsx(t.code,{children:`executeUse`}),` bọc kết quả từ factory của bạn và bổ sung thêm các phương thức đặc biệt để quản lý vòng đời (tùy thuộc vào chế độ).`]}),`
`,c.jsx(t.h3,{id:`phương-thức-init`,children:`Phương thức init()`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`init()`}),` chỉ đơn giản là một lệnh giữ chỗ (stub) trả về chính đối tượng. Nó được sử dụng độc quyền để làm nổi bật rõ ràng lệnh gọi ban đầu của composable trong mã của một thành phần.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMeta()

// Xác định rõ ràng điểm vào ban đầu
service.init()
`})}),`
`,c.jsx(t.h3,{id:`đặt-lại-và-khởi-tạo-lại`,children:`Đặt lại và Khởi tạo lại`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMeta()

// Đặt lại (reset) phiên bản được lưu trữ trong bộ nhớ đệm chế độ cục bộ (local) và toàn cầu (global).
// Trong lần gọi composable tiếp theo, một phiên bản mới sẽ được tạo ra.
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(t.p,{children:[`Ngoài ra, đối với các singleton toàn cầu, hàm `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` có sẵn để buộc kích hoạt lại tất cả các phương thức `,c.jsx(t.code,{children:`callback`}),` đã đăng ký (có ích trong trường hợp khởi tạo SSR hoặc đặt lại toàn bộ ứng dụng).`]}),`
`,c.jsxs(t.p,{children:[`Nếu ứng dụng của bạn sử dụng `,c.jsx(t.code,{children:`dxtFunctionalPlugin`}),`, bạn `,c.jsx(t.strong,{children:`không cần phải`}),` gọi `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` một cách thủ công lúc khởi động — plugin đã tự động xử lý việc này ở hậu trường.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};