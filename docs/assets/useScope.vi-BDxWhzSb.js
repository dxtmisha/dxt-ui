import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useScope - Phạm vi hiệu ứng`}),`
`,c.jsx(t.h1,{id:`usescope`,children:c.jsx(t.code,{children:`useScope`})}),`
`,c.jsxs(t.p,{children:[`Composable để nắm bắt ngữ cảnh `,c.jsx(t.code,{children:`EffectScope`}),` hiện tại hoặc mục tiêu trong `,c.jsx(t.strong,{children:`Vue 3`}),`, cung cấp các phương thức trợ giúp để xác minh hoạt động và thực thi an toàn các hoạt động đồng bộ và bất đồng bộ.`]}),`
`,c.jsxs(t.p,{children:[`Khi phạm vi dừng hoặc bị hủy (`,c.jsx(t.code,{children:`scope.stop()`}),`), các lệnh thực thi hàm sẽ bị bỏ qua và các tác vụ bất đồng bộ lỗi thời sẽ bị loại bỏ mà không làm thay đổi trạng thái.`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetScope`}),` (`,c.jsx(t.code,{children:`EffectScope | undefined`}),`, mặc định là `,c.jsx(t.code,{children:`getCurrentScope()`}),`) — phạm vi hiệu ứng mục tiêu tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(t.p,{children:[`Trả về đối tượng `,c.jsx(t.code,{children:`UseScopeItem`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scope`}),` (`,c.jsx(t.code,{children:`EffectScope | undefined`}),`) — thể hiện phạm vi hiệu ứng đã chụp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is()`}),` (`,c.jsx(t.code,{children:`() => boolean`}),`) — trả về `,c.jsx(t.code,{children:`true`}),` nếu phạm vi đang hoạt động hoặc không tồn tại (thực thi không phạm vi), và `,c.jsx(t.code,{children:`false`}),` khi đã dừng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`run<T>(callback: () => T): T | undefined`}),` — thực thi một callback đồng bộ trong phạm vi hiệu ứng nếu có. Trả về `,c.jsx(t.code,{children:`undefined`}),` nếu phạm vi đã dừng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`runAsync<T>(callback: (isCurrent: () => boolean) => Promise<T> | T): Promise<T | undefined>`}),` — thực thi hoạt động bất đồng bộ. Hủy bỏ kết quả thực thi cũ khi có tác vụ mới bắt đầu hoặc phạm vi dừng lại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.h3,{id:`1-thực-thi-đồng-bộ-trong-phạm-vi-ngữ-cảnh`,children:`1. Thực thi đồng bộ trong phạm vi ngữ cảnh`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useScope } from '@dxtmisha/functional'

const scope = effectScope()
const { is, run } = useScope(scope)

if (is()) {
  run(() => {
    // Được thực thi bên trong scope
  })
}
`})}),`
`,c.jsx(t.h3,{id:`2-bảo-vệ-các-thao-tác-bất-đồng-bộ-khỏi-điều-kiện-tranh-chấp-race-conditions`,children:`2. Bảo vệ các thao tác bất đồng bộ khỏi điều kiện tranh chấp (Race Conditions)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useScope } from '@dxtmisha/functional'

const { runAsync } = useScope()

async function loadData(query: string) {
  const result = await runAsync(async (isCurrent) => {
    const response = await fetch(\`/api/search?q=\${query}\`)
    const data = await response.json()

    // Kiểm tra xem lần thực thi này có còn hợp lệ không
    if (!isCurrent()) {
      return undefined
    }

    return data
  })

  return result
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};