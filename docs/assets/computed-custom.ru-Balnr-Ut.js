import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/6. Расширенные вычисляемые свойства`}),`
`,c.jsx(n.h1,{id:`расширенные-вычисляемые-свойства-custom-computed`,children:`Расширенные вычисляемые свойства (Custom Computed)`}),`
`,c.jsxs(n.p,{children:[`В библиотеке присутствуют три специализированные обертки над стандартным `,c.jsx(n.code,{children:`computed`}),` из Vue 3. Они решают типовые архитектурные задачи: асинхронные вычисления, отвязка от жизненного цикла компонента и мультиязычные значения.`]}),`
`,c.jsxs(n.h2,{id:`1-асинхронные-вычисления-computedasync`,children:[`1. Асинхронные вычисления (`,c.jsx(n.code,{children:`computedAsync`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Стандартный `,c.jsx(n.code,{children:`computed`}),` во Vue является строго синхронным. `,c.jsx(n.code,{children:`computedAsync`}),` позволяет вам безопасно использовать `,c.jsx(n.code,{children:`async/await`}),` геттеры.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Выполнение начинается только при первом обращении (лениво).`}),`
`,c.jsxs(n.li,{children:[`Автоматически перезапускается при изменении реактивных зависимостей внутри геттера (благодаря встроенному `,c.jsx(n.code,{children:`watchEffect`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Позволяет игнорировать определенные результаты (параметр `,c.jsx(n.code,{children:`ignore`}),`), чтобы не дергать UI лишний раз.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedAsync } from '@dxtmisha/functional'

const userId = ref(1)

const userData = computedAsync(async () => {
  // Автоматически перезапросит данные при изменении userId.value
  const response = await fetch(\`/api/users/\${userId.value}\`)
  return await response.json()
})
`})}),`
`,c.jsxs(n.h2,{id:`2-глобальное-кеширование-вечный-computedeternity`,children:[`2. Глобальное кеширование ("Вечный" `,c.jsx(n.code,{children:`computedEternity`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Обычные вычисляемые свойства и вотчеры уничтожаются вместе с компонентом, в котором были созданы (`,c.jsx(n.code,{children:`setup`}),`). `,c.jsx(n.code,{children:`computedEternity`}),` помещает вычисление (и его `,c.jsx(n.code,{children:`watchEffect`}),`) в независимый глобальный `,c.jsx(n.code,{children:`effectScope`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Идеально для тяжелых данных, которые нужно загрузить один раз при переходе на страницу, но сохранить в кэше и поддерживать их реактивную актуальность даже если пользователь ушел с этой страницы.`}),`
`,c.jsx(n.li,{children:`Начинает работу только после первого вызова (on-demand).`}),`
`,c.jsx(n.li,{children:`"Живет вечно" — пока работает приложение браузера.`}),`
`,c.jsx(n.li,{children:`Доступно только для чтения.`}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedEternity } from '@dxtmisha/functional'

// Вычисление будет жить в памяти до закрытия вкладки браузера
const heavyGlobalConfig = computedEternity(async () => {
  return await fetch('/api/heavy-config').then(res => res.json())
})
`})}),`
`,c.jsxs(n.h2,{id:`3-зависимость-от-языка-computedbylanguage`,children:[`3. Зависимость от языка (`,c.jsx(n.code,{children:`computedByLanguage`}),`)`]}),`
`,c.jsx(n.p,{children:`Удобный синтаксический сахар для значений, которые должны немедленно пересчитываться при смене языка в словарях локализации.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Жестко привязан к внутрисистемному `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Позволяет задать условие (`,c.jsx(n.code,{children:`conditions`}),`), при котором геттер вообще должен срабатывать.`]}),`
`,c.jsxs(n.li,{children:[`Имеет встроенный fallback механизм (`,c.jsx(n.code,{children:`getterNone`}),`), который возвращается, если основное значение `,c.jsx(n.code,{children:`undefined`}),` или условие не выполнено.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'

const pageTitle = computedByLanguage(
  // Успешный геттер (сработает если условие выполнено)
  () => dictionary.value.title,
  
  // Альтернатива (fallback), если нет перевода или условие = false
  () => 'Default Title',
  
  // Наше условие (опционально)
  () => isReady.value === true
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};