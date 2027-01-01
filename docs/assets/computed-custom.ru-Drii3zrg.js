import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/6. Расширенные вычисляемые свойства`}),`
`,c.jsx(t.h1,{id:`расширенные-вычисляемые-свойства-custom-computed`,children:`Расширенные вычисляемые свойства (Custom Computed)`}),`
`,c.jsxs(t.p,{children:[`В библиотеке присутствуют три специализированные обертки над стандартным `,c.jsx(t.code,{children:`computed`}),` из Vue 3. Они решают типовые архитектурные задачи: асинхронные вычисления, отвязка от жизненного цикла компонента и мультиязычные значения.`]}),`
`,c.jsxs(t.h2,{id:`1-асинхронные-вычисления-computedasync`,children:[`1. Асинхронные вычисления (`,c.jsx(t.code,{children:`computedAsync`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Стандартный `,c.jsx(t.code,{children:`computed`}),` во Vue является строго синхронным. `,c.jsx(t.code,{children:`computedAsync`}),` позволяет вам безопасно использовать `,c.jsx(t.code,{children:`async/await`}),` геттеры.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Выполнение начинается только при первом обращении (лениво).`}),`
`,c.jsxs(t.li,{children:[`Автоматически перезапускается при изменении реактивных зависимостей внутри геттера (благодаря встроенному `,c.jsx(t.code,{children:`watchEffect`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Позволяет игнорировать определенные результаты (параметр `,c.jsx(t.code,{children:`ignore`}),`), чтобы не дергать UI лишний раз.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedAsync } from '@dxtmisha/functional'

const userId = ref(1)

const userData = computedAsync(async () => {
  // Автоматически перезапросит данные при изменении userId.value
  const response = await fetch(\`/api/users/\${userId.value}\`)
  return await response.json()
})
`})}),`
`,c.jsxs(t.h2,{id:`2-глобальное-кеширование-вечный-computedeternity`,children:[`2. Глобальное кеширование ("Вечный" `,c.jsx(t.code,{children:`computedEternity`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Обычные вычисляемые свойства и вотчеры уничтожаются вместе с компонентом, в котором были созданы (`,c.jsx(t.code,{children:`setup`}),`). `,c.jsx(t.code,{children:`computedEternity`}),` помещает вычисление (и его `,c.jsx(t.code,{children:`watchEffect`}),`) в независимый глобальный `,c.jsx(t.code,{children:`effectScope`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Идеально для тяжелых данных, которые нужно загрузить один раз при переходе на страницу, но сохранить в кэше и поддерживать их реактивную актуальность даже если пользователь ушел с этой страницы.`}),`
`,c.jsx(t.li,{children:`Начинает работу только после первого вызова (on-demand).`}),`
`,c.jsx(t.li,{children:`"Живет вечно" — пока работает приложение браузера.`}),`
`,c.jsx(t.li,{children:`Доступно только для чтения.`}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedEternity } from '@dxtmisha/functional'

// Вычисление будет жить в памяти до закрытия вкладки браузера
const heavyGlobalConfig = computedEternity(async () => {
  return await fetch('/api/heavy-config').then(res => res.json())
})
`})}),`
`,c.jsxs(t.h2,{id:`3-зависимость-от-языка-computedbylanguage`,children:[`3. Зависимость от языка (`,c.jsx(t.code,{children:`computedByLanguage`}),`)`]}),`
`,c.jsx(t.p,{children:`Удобный синтаксический сахар для значений, которые должны немедленно пересчитываться при смене языка в словарях локализации.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Жестко привязан к внутрисистемному `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Позволяет задать условие (`,c.jsx(t.code,{children:`conditions`}),`), при котором геттер вообще должен срабатывать.`]}),`
`,c.jsxs(t.li,{children:[`Имеет встроенный fallback механизм (`,c.jsx(t.code,{children:`getterNone`}),`), который возвращается, если основное значение `,c.jsx(t.code,{children:`undefined`}),` или условие не выполнено.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'

const pageTitle = computedByLanguage(
  // Успешный геттер (сработает если условие выполнено)
  () => dictionary.value.title,
  
  // Альтернатива (fallback), если нет перевода или условие = false
  () => 'Default Title',
  
  // Наше условие (опционально)
  () => isReady.value === true
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};