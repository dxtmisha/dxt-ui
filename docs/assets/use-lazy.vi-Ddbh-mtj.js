import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/8. Tải Lười (Lazy Loading)`}),`
`,c.jsx(t.h1,{id:`theo-dõi-tầm-nhìn-và-tải-lười-phần-tử`,children:`Theo Dõi Tầm Nhìn Và Tải Lười Phần Tử`}),`
`,c.jsxs(t.p,{children:[`Bộ nhóm các hook này mang đến một lớp bọc hiệu năng vượt trội để làm việc với API `,c.jsx(t.code,{children:`IntersectionObserver`}),` nguyên bản của trình duyệt. Chúng được dùng chủ yếu để thu nhận sự kiện khi phần tử DOM bắt đầu đi vào khung hình nhìn thấy (hoặc trong một khoảng từ màn hình được định trước).`]}),`
`,c.jsx(t.p,{children:`Các ứng dụng thực tiễn điển hình:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tải lười (Lazy load) hình ảnh`}),`: Chỉ tải tài nguyên đồ họa nặng khi người dùng chuẩn bị cuộn tới sát chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cuộn vô tận (Infinite Scroll)`}),`: Tự động nạp thêm dữ liệu danh sách ngay lúc người dùng lướt đến điểm cuối mốc cuộn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Diễn hoạt đồ họa (Animations)`}),`: Kích hoạt các hiệu ứng đúng ngay khi phần tử DOM xuất hiện trên tầm mắt người quan sát.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`những-đặc-tính-khác-biệt-và-nên-dùng-hàm-nào`,children:`Những Đặc Tính Khác Biệt Và Nên Dùng Hàm Nào?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`useLazyItemByMarginRef`}),` (Khuyên dùng)`]}),`: Đây là một hook thông minh. Việc duy nhất nó làm là `,c.jsx(t.strong,{children:`tái sử dụng`}),` chính xác một đối tượng `,c.jsx(t.code,{children:`IntersectionObserver`}),` cho tất thảy phần tử thẻ nào khai báo thông số `,c.jsx(t.code,{children:`rootMargin`}),` tương đồng. Phép phân luồng ngầm này giảm thiểu khổng lồ bộ nhớ và sức mạnh CPU. Lấy ví dụ bạn đang tải một danh sách 1,000 thẻ — hệ thống chỉ khởi tạo bảo vệ đúng 1 cái quan sát (thay vì lạm phát lên 1,000).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`useLazyRef`}),` (Cho thiết lập tùy chọn sâu)`]}),`: Một dạng hàm base nguyên thủy cấu thành từ đầu. Tự sinh ra một `,c.jsx(t.strong,{children:`IntersectionObserver duy nhất`}),` đi theo yêu cầu cục bộ của bạn. Cực kì lý tưởng cho lúc bạn hứng những thông số thiết lập dằn vặt (như mảng array cho phép đo `,c.jsx(t.code,{children:`threshold`}),`, tùy sửa `,c.jsx(t.code,{children:`root`}),`) hay thao tác dập quyền tuyệt đối hủy `,c.jsx(t.code,{children:`disconnect`}),` trình quan sát.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-cách-sử-dụng-ngắn-gọn`,children:`Ví Dụ Cách Sử Dụng Ngắn Gọn`}),`
`,c.jsxs(t.h3,{id:`1-phủ-sóng-mọi-mặt-trận-uselazyitembymarginref`,children:[`1. Phủ Sóng Mọi Mặt Trận (`,c.jsx(t.code,{children:`useLazyItemByMarginRef`}),`)`]}),`
`,c.jsx(t.p,{children:`Biện pháp căn bản nhất. Định đoạn đối tượng Ref của bạn gửi kèm biên giới khung viền (rootMargin - ví dụ cách bao xa thì trạng thái nảy lên true). Kết quả trả về một biến trạng thái phản ứng boolean.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const imageRef = ref<HTMLElement>()

// Chỉ dấu '128px' ám chỉ là hệ biến status sẽ lật sang True
// trước lúc bức ảnh xê dịch tiến tới sát màn hình đúng 128px
const { lazyItemStatus } = useLazyItemByMarginRef(imageRef, '128px')
<\/script>

<template>
  <!-- Render thứ đồ nặng nề một lúc khi đã tới quá gần -->
  <img 
    ref="imageRef" 
    :src="lazyItemStatus ? 'heavy-image.jpg' : 'placeholder.jpg'" 
  />
</template>
`})}),`
`,c.jsxs(t.h3,{id:`2-thu-trắc-liên-lẻ-uselazyref`,children:[`2. Thu Trắc Liên Lẻ (`,c.jsx(t.code,{children:`useLazyRef`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Giáp nối vào khi thông số API `,c.jsx(t.code,{children:`IntersectionObserver`}),` trở nên cần tính chi li hơn.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const myContainer = ref<HTMLElement>()

// 1. Dựng trạm dò tìm đặc quyền 
const observer = useLazyRef({
  root: document.getElementById('scrollable-area'),
  rootMargin: '0px',
  threshold: [0, 0.5, 1.0] // Báo tín hiệu ở các mốc 0, 50% và hiển thị 100% lần
})

// 2. Bắt nó nhìn theo một mục tiêu
const isVisible = observer.addLazyItem(myContainer)

// 3. Lấy trực tiếp đối tượng dữ liệu đồ sộ của IntersectionObserverEntry:
// observer.getItem(myContainer.value)

// 4. Giải tán và tước quyền thủ công (khi thực sự cần thiết):
// observer.removeLazyItem(myContainer.value)
// observer.disconnectLazy()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};