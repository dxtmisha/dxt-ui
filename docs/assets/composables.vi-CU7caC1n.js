import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/4. Hook phản hồi (Composables)`}),`
`,c.jsx(t.h1,{id:`hook-phản-hồi-composables`,children:`Hook phản hồi (Composables)`}),`
`,c.jsxs(t.p,{children:[`Một tập hợp các công cụ để làm việc với các API trình duyệt, lưu trữ và quốc tế hóa theo phong cách phản hồi của `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`đặc-điểm`,children:`Đặc điểm`}),`
`,c.jsx(t.p,{children:`Ý tưởng cốt lõi của các hook này là cung cấp một giao diện đơn giản và đáng tin cậy để làm việc với dữ liệu và trạng thái bên ngoài. Chúng tự động đồng bộ hóa các giá trị với kho lưu trữ, theo dõi các thay đổi trong các tab khác và đảm bảo cập nhật giao diện người dùng tức thì khi các cài đặt toàn cầu (như ngôn ngữ hoặc đơn vị tiền tệ) thay đổi.`}),`
`,c.jsx(t.h2,{id:`các-hook-hiện-có`,children:`Các hook hiện có`}),`
`,c.jsx(t.h3,{id:`lưu-trữ-dữ-liệu`,children:`Lưu trữ dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useStorageRef`}),` — Lớp vỏ phản hồi cho `,c.jsx(t.code,{children:`localStorage`}),`. Hỗ trợ thời gian tồn tại (cache) và đồng bộ hóa giữa các tab.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useSessionRef`}),` — Để làm việc với `,c.jsx(t.code,{children:`sessionStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useCookieRef`}),` — Quản lý cookie phản hồi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quốc-tế-hóa-i18n`,children:`Quốc tế hóa (I18n)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useTranslateRef`}),` — Truy xuất phản hồi các chuỗi bản dịch. Tự động cập nhật khi ngôn ngữ được thay đổi trong `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useGeoIntlRef`}),` — Định dạng số, tiền tệ và ngày tháng dựa trên ngôn ngữ hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xử-lý-dữ-liệu-và-tìm-kiếm`,children:`Xử lý dữ liệu và tìm kiếm`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useSearchRef`}),` — Tìm kiếm phía máy khách cho các mảng dữ liệu với hỗ trợ lọc nhiều cột.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useFormattersRef`}),` — Định dạng hàng loạt danh sách đối tượng dựa trên các quy tắc được xác định trước.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`api-trình-duyệt-và-trạng-thái`,children:`API trình duyệt và Trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useBroadcastValueRef`}),` — Truyền và đồng bộ hóa dữ liệu giữa các cửa sổ/tab thông qua `,c.jsx(t.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useHashRef`}),` — Quản lý phản hồi mã băm URL (`,c.jsx(t.code,{children:`window.location.hash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useQueryRef`}),` — Quản lý phản hồi các tham số truy vấn URL (`,c.jsx(t.code,{children:`window.location.search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useLoadingRef`}),` — Quản lý dễ dàng các trạng thái tải (cục bộ và toàn cầu).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useScope`}),` — Quản lý vòng đời và thực thi các thao tác trong ngữ cảnh Vue 3 EffectScope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useTimerRef`}),` — Bộ đếm ngược phản hồi với định dạng thời gian và tự động dọn dẹp theo phạm vi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-làm-việc-với-chúng`,children:`Cách làm việc với chúng`}),`
`,c.jsxs(t.p,{children:[`Các hook được thiết kế để giảm thiểu mã mẫu. Ví dụ: khi làm việc với bộ lưu trữ cục bộ, bạn không cần gọi `,c.jsx(t.code,{children:`getItem`}),` và `,c.jsx(t.code,{children:`setItem`}),` một cách thủ công. Chỉ cần tạo một biến và mọi thay đổi đối với biến đó sẽ tự động được lưu vào `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

// Giá trị 'theme' sẽ được tự động lưu và tải
const theme = useStorageRef('theme', 'light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
`})}),`
`,c.jsxs(t.p,{children:[`Đối với quốc tế hóa, một sự kết hợp giữa các lớp quản lý và các hook được sử dụng. Nếu bạn thay đổi ngôn ngữ thông qua `,c.jsx(t.code,{children:`GeoRef.set()`}),`, tất cả các biến được tạo qua `,c.jsx(t.code,{children:`useTranslateRef`}),` sẽ ngay lập tức cập nhật giá trị của chúng trên toàn bộ ứng dụng mà không cần tải lại trang.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useTranslateRef, useGeoIntlRef } from '@dxtmisha/functional'

const title = useTranslateRef(['main.title'] as const)
const intl = useGeoIntlRef()

// Giá đã định dạng sẽ tự cập nhật khi tiền tệ hoặc ngôn ngữ thay đổi
const priceDisplay = intl.currency(12500, 'RUB')
`})}),`
`,c.jsxs(t.p,{children:[`Các hook tìm kiếm và định dạng (`,c.jsx(t.code,{children:`useSearchRef`}),`, `,c.jsx(t.code,{children:`useFormattersRef`}),`) thường được sử dụng như các khối xây dựng cho các công cụ phức tạp hơn như `,c.jsx(t.code,{children:`useApiManagementRef`}),`, nhưng chúng cũng có thể được sử dụng độc lập để xử lý các mảng dữ liệu cục bộ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useSearchRef } from '@dxtmisha/functional'

const items = ref([{ name: 'Táo' }, { name: 'Chuối' }])
const search = ref('')

const { listSearch } = useSearchRef(items, ['name'], search)
// listSearch sẽ luôn chỉ chứa các mục đã được lọc
`})}),`
`,c.jsx(t.p,{children:`Cách tiếp cận này cho phép bạn xây dựng giao diện một cách khai báo: bạn mô tả dữ liệu nào bạn cần và cách chúng được liên kết, và các hook sẽ đảm nhận tất cả công việc đồng bộ hóa và cập nhật.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};