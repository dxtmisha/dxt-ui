import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useTimerRef - Bộ đếm ngược thời gian`}),`
`,c.jsx(n.h1,{id:`usetimerref`,children:c.jsx(n.code,{children:`useTimerRef`})}),`
`,c.jsxs(n.p,{children:[`Composable đếm ngược phản hồi dựa trên `,c.jsx(n.code,{children:`secondToTime`}),`, tính thời gian còn lại theo dấu thời gian và tự động dọn dẹp khi phạm vi Vue hiện tại bị hủy.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độ chính xác theo dấu thời gian`}),`: tính `,c.jsx(n.code,{children:`remaining`}),` dựa trên `,c.jsx(n.code,{children:`Date.now()`}),` và mốc kết thúc thay vì đếm số tick, tránh sai số tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầu ra có định dạng`}),`: tính `,c.jsx(n.code,{children:`seconds`}),` (làm tròn lên với `,c.jsx(n.code,{children:`Math.ceil`}),`) và `,c.jsx(n.code,{children:`format`}),` (`,c.jsx(n.code,{children:`MM:SS`}),` hoặc `,c.jsx(n.code,{children:`HH:MM:SS`}),` qua `,c.jsx(n.code,{children:`secondToTime`}),`, trả về `,c.jsx(n.code,{children:`''`}),` khi dừng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi động lại an toàn và kiểm tra đầu vào`}),`: gọi `,c.jsx(n.code,{children:`start(delay)`}),` khi đang chạy sẽ đặt lại interval gọn gàng; giá trị không dương, `,c.jsx(n.code,{children:`NaN`}),` hoặc `,c.jsx(n.code,{children:`Infinity`}),` sẽ dừng bộ đếm ngay lập tức, còn `,c.jsx(n.code,{children:`interval`}),` không hợp lệ tự động quay về `,c.jsx(n.code,{children:`1000`}),` ms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động dọn dẹp`}),`: đăng ký `,c.jsx(n.code,{children:`stop`}),` với `,c.jsx(n.code,{children:`onScopeDispose`}),` khi được gọi trong một Vue `,c.jsx(n.code,{children:`EffectScope`}),` đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: UseTimerRefOptions`}),` `,c.jsx(n.em,{children:`(tùy chọn)`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`interval?: number`}),` — chu kỳ cập nhật tính bằng mili-giây (mặc định: `,c.jsx(n.code,{children:`1000`}),`; giá trị không hợp lệ quay về `,c.jsx(n.code,{children:`1000`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasHour?: boolean`}),` — bắt buộc dùng định dạng `,c.jsx(n.code,{children:`HH:MM:SS`}),` trong `,c.jsx(n.code,{children:`format`}),` thay cho `,c.jsx(n.code,{children:`MM:SS`}),` (mặc định: `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFinish?: () => void`}),` — hàm callback được gọi khi đếm ngược về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Giá trị trả về (`,c.jsx(n.code,{children:`UseTimerRefReturn`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remaining: ComputedRef<number>`}),` — thời gian còn lại tính bằng mili-giây (`,c.jsx(n.code,{children:`0`}),` khi dừng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seconds: ComputedRef<number>`}),` — số giây nguyên còn lại được làm tròn lên (`,c.jsx(n.code,{children:`Math.ceil`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: ComputedRef<string>`}),` — chuỗi thời gian đã định dạng (`,c.jsx(n.code,{children:`MM:SS`}),` hoặc `,c.jsx(n.code,{children:`HH:MM:SS`}),`), hoặc `,c.jsx(n.code,{children:`''`}),` khi dừng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive: ComputedRef<boolean>`}),` — cho biết bộ đếm ngược có đang chạy hay không (`,c.jsx(n.code,{children:`remaining.value > 0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start: (delay: number) => void`}),` — bắt đầu hoặc khởi động lại bộ đếm ngược theo thời lượng mili-giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop: () => void`}),` — dừng bộ đếm ngược, xóa interval và đặt lại thời gian còn lại về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-vue`,children:`<script setup lang="ts">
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
`,c.jsx(n.h2,{id:`ssr-và-vòng-đời`,children:`SSR và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Việc khởi tạo `,c.jsx(n.code,{children:`useTimerRef()`}),` an toàn với SSR vì không có interval nào chạy cho đến khi `,c.jsx(n.code,{children:`start()`}),` được gọi tường minh. Hãy gọi `,c.jsx(n.code,{children:`start()`}),` trong các hàm xử lý sự kiện phía client hoặc vòng đời (như `,c.jsx(n.code,{children:`onMounted`}),`) thay vì gọi vô điều kiện trong `,c.jsx(n.code,{children:`setup()`}),` trên server; bên trong component hoặc `,c.jsx(n.code,{children:`effectScope`}),`, interval đang chạy sẽ tự động được dọn dẹp qua `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};