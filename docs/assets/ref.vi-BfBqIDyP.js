import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/5. Lớp Phản hồi (Ref)`}),`
`,c.jsx(t.h1,{id:`lớp-phản-hồi-ref`,children:`Lớp Phản hồi (Ref)`}),`
`,c.jsxs(t.p,{children:[`Các phiên bản phản hồi của các lớp cơ bản được tạo ra để tích hợp liền mạch với `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-đặc-điểm`,children:`Các đặc điểm`}),`
`,c.jsxs(t.p,{children:[`Ý tưởng cốt lõi là chính lớp đó sẽ giám sát các thay đổi dữ liệu đầu vào và cung cấp `,c.jsx(t.code,{children:`ComputedRef`}),` sẵn sàng sử dụng cho các mẫu. Điều này loại bỏ nhu cầu tính toán lại các giá trị theo cách thủ công khi địa phương hoặc các biến đầu vào thay đổi.`]}),`
`,c.jsx(t.h2,{id:`các-lớp-hiện-có`,children:`Các lớp hiện có`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoRef`}),` — Quản lý địa phương toàn cục (quốc gia, ngôn ngữ) và trạng thái phản hồi của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DatetimeRef`}),` — Thao tác ngày tháng phản hồi, định dạng và tính toán thành phần thời gian.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoIntlRef`}),` — Định dạng phản hồi các con số, tiền tệ, danh sách và thời gian tương đối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`EventRef`}),` — Quản lý trình lắng nghe sự kiện với khả năng tự động ràng buộc với các phần tử phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoFlagRef`}),` — Truy xuất phản hồi các liên kết cờ quốc gia và danh sách các quốc gia.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-làm-việc-với-chúng`,children:`Cách làm việc với chúng`}),`
`,c.jsxs(t.p,{children:[`Khác với các lớp cơ bản từ `,c.jsx(t.code,{children:`functional-basic`}),` làm việc với các giá trị trực tiếp, các lớp có hậu tố `,c.jsx(t.code,{children:`Ref`}),` chấp nhận cả dữ liệu thô và `,c.jsx(t.code,{children:`ref`}),` làm đầu vào. Bên trong, chúng thiết lập các trình quan sát (`,c.jsx(t.code,{children:`watch`}),`) sao cho bất kỳ thay đổi nào đối với nguồn sẽ tự động cập nhật tất cả các thuộc tính tính toán phụ thuộc.`]}),`
`,c.jsxs(t.p,{children:[`Trạng thái ứng dụng toàn cục được quản lý thông qua lớp `,c.jsx(t.code,{children:`GeoRef`}),` tĩnh. Các phương thức của nó trả về dữ liệu phản hồi về quốc gia và ngôn ngữ hiện tại, và việc gọi `,c.jsx(t.code,{children:`GeoRef.set()`}),` sẽ ngay lập tức cập nhật định dạng trên tất cả các lớp khác, chẳng hạn như `,c.jsx(t.code,{children:`GeoIntlRef`}),` или `,c.jsx(t.code,{children:`DatetimeRef`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { GeoRef, DatetimeRef, GeoIntlRef } from '@dxtmisha/functional'

// 1. Quản lý toàn cục (GeoRef)
const country = GeoRef.getCountry() // Luôn cập nhật mã quốc gia

// 2. Bộ bọc ngày phản hồi (DatetimeRef)
const dateRaw = ref('2024-03-21')
const date = new DatetimeRef(dateRaw)
const displayDate = date.locale() // Tự động cập nhật khi dateRaw hoặc địa phương thay đổi

// 3. Định dạng tức thì (GeoIntlRef)
const price = ref(12500)
const intl = new GeoIntlRef()
const displayPrice = intl.currency(price, 'VND')
`})}),`
`,c.jsxs(t.p,{children:[`Cách tiếp cận tương tự được sử dụng trong `,c.jsx(t.code,{children:`EventRef`}),` để xử lý các sự kiện. Nếu phần tử mục tiêu (`,c.jsx(t.code,{children:`ref`}),`) thay đổi hoặc tạm thời trở thành `,c.jsx(t.code,{children:`null`}),`, lớp sẽ tự động gắn lại các trình lặp một khi phần tử xuất hiện lại trong DOM. Bạn không cần phải theo dõi chu kỳ sống của phần tử theo cách thủ công — chỉ cần truyền một tham chiếu đến đối tượng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ref } from 'vue'
import { EventRef } from '@dxtmisha/functional'

const buttonRef = ref(null)

// Trình lắng nghe sẽ tự tìm thấy nút một khi Vue ràng buộc nó với buttonRef
new EventRef(buttonRef, null, 'click', () => {
  console.log('Nhấp chuột được xử lý một cách phản hồi')
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};