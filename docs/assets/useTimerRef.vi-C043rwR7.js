import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useTimerRef - Bộ đếm ngược thời gian`}),`
`,c.jsx(t.h1,{id:`usetimerref`,children:c.jsx(t.code,{children:`useTimerRef`})}),`
`,c.jsxs(t.p,{children:[`Composable đếm ngược phản hồi dựa trên `,c.jsx(t.code,{children:`secondToTime`}),`, tính thời gian còn lại theo dấu thời gian và tự động dọn dẹp khi phạm vi Vue hiện tại bị hủy.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Độ chính xác theo dấu thời gian`}),`: tính `,c.jsx(t.code,{children:`remaining`}),` dựa trên `,c.jsx(t.code,{children:`Date.now()`}),` và mốc kết thúc thay vì đếm số tick, tránh sai số tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầu ra có định dạng`}),`: tính `,c.jsx(t.code,{children:`seconds`}),` (làm tròn lên với `,c.jsx(t.code,{children:`Math.ceil`}),`) và `,c.jsx(t.code,{children:`format`}),` (`,c.jsx(t.code,{children:`MM:SS`}),` hoặc `,c.jsx(t.code,{children:`HH:MM:SS`}),` qua `,c.jsx(t.code,{children:`secondToTime`}),`, trả về `,c.jsx(t.code,{children:`''`}),` khi dừng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi động lại an toàn và kiểm tra đầu vào`}),`: gọi `,c.jsx(t.code,{children:`start(delay)`}),` khi đang chạy sẽ đặt lại interval gọn gàng; giá trị không dương, `,c.jsx(t.code,{children:`NaN`}),` hoặc `,c.jsx(t.code,{children:`Infinity`}),` sẽ dừng bộ đếm ngay lập tức, còn `,c.jsx(t.code,{children:`interval`}),` không hợp lệ tự động quay về `,c.jsx(t.code,{children:`1000`}),` ms.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động dọn dẹp`}),`: đăng ký `,c.jsx(t.code,{children:`stop`}),` với `,c.jsx(t.code,{children:`onScopeDispose`}),` khi được gọi trong một Vue `,c.jsx(t.code,{children:`EffectScope`}),` đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: UseTimerRefOptions`}),` `,c.jsx(t.em,{children:`(tùy chọn)`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`interval?: number`}),` — chu kỳ cập nhật tính bằng mili-giây (mặc định: `,c.jsx(t.code,{children:`1000`}),`; giá trị không hợp lệ quay về `,c.jsx(t.code,{children:`1000`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasHour?: boolean`}),` — bắt buộc dùng định dạng `,c.jsx(t.code,{children:`HH:MM:SS`}),` trong `,c.jsx(t.code,{children:`format`}),` thay cho `,c.jsx(t.code,{children:`MM:SS`}),` (mặc định: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFinish?: () => void`}),` — hàm callback được gọi khi đếm ngược về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Giá trị trả về (`,c.jsx(t.code,{children:`UseTimerRefReturn`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remaining: ComputedRef<number>`}),` — thời gian còn lại tính bằng mili-giây (`,c.jsx(t.code,{children:`0`}),` khi dừng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seconds: ComputedRef<number>`}),` — số giây nguyên còn lại được làm tròn lên (`,c.jsx(t.code,{children:`Math.ceil`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: ComputedRef<string>`}),` — chuỗi thời gian đã định dạng (`,c.jsx(t.code,{children:`MM:SS`}),` hoặc `,c.jsx(t.code,{children:`HH:MM:SS`}),`), hoặc `,c.jsx(t.code,{children:`''`}),` khi dừng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive: ComputedRef<boolean>`}),` — cho biết bộ đếm ngược có đang chạy hay không (`,c.jsx(t.code,{children:`remaining.value > 0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start: (delay: number) => void`}),` — bắt đầu hoặc khởi động lại bộ đếm ngược theo thời lượng mili-giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop: () => void`}),` — dừng bộ đếm ngược, xóa interval và đặt lại thời gian còn lại về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { useTimerRef } from '@dxtmisha/functional'

const {
  format,
  isActive,
  seconds,
  start,
  stop
} = useTimerRef({
  onFinish: () => {
    console.log('Đã hết thời gian đếm ngược')
  }
})

const sendCode = () => {
  start(60_000)
}
<\/script>

<template>
  <div>
    <button :disabled="isActive" @click="sendCode">
      {{ isActive ? \`Gửi lại sau \${format} (\${seconds}s)\` : 'Gửi mã' }}
    </button>
    <button v-if="isActive" @click="stop">
      Đặt lại
    </button>
  </div>
</template>
`})}),`
`,c.jsx(t.h2,{id:`ssr-và-vòng-đời`,children:`SSR và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Việc khởi tạo `,c.jsx(t.code,{children:`useTimerRef()`}),` an toàn với SSR vì không có interval nào chạy cho đến khi `,c.jsx(t.code,{children:`start()`}),` được gọi tường minh. Hãy gọi `,c.jsx(t.code,{children:`start()`}),` trong các hàm xử lý sự kiện phía client hoặc vòng đời (như `,c.jsx(t.code,{children:`onMounted`}),`) thay vì gọi vô điều kiện trong `,c.jsx(t.code,{children:`setup()`}),` trên server; bên trong component hoặc `,c.jsx(t.code,{children:`effectScope`}),`, interval đang chạy sẽ tự động được dọn dẹp qua `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};