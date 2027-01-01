import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/5. Работа со стилями`}),`
`,c.jsx(t.h1,{id:`работа-со-стилями`,children:`Работа со стилями`}),`
`,c.jsx(t.p,{children:`Система получения расширенных данных о стилях обеспечивает передачу детальной информации (CSS, JSON-структуры, текстовое содержимое) от холста Figma в интерфейс плагина по запросу.`}),`
`,c.jsx(t.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`На стороне кода плагина необходимо инициализировать обработчик, который будет отвечать на запросы данных из UI.`}),`
`,c.jsx(t.h4,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Вызовите функцию `,c.jsx(t.code,{children:`setupFrameStyles()`}),` один раз при старте плагина:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupFrameStyles } from '@dxtmisha/figma-code'

// Инициализация обработчика запросов стилей
setupFrameStyles()
`})}),`
`,c.jsx(t.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`Инструменты для отправки запросов на получение стилей и реактивного наблюдения за результатом.`}),`
`,c.jsx(t.h4,{id:`реактивное-использование-vue`,children:`Реактивное использование (Vue)`}),`
`,c.jsxs(t.p,{children:[`Рекомендуемый способ работы через композитор `,c.jsx(t.code,{children:`useFigmaFrameStyles`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { 
  styles, // Вычисляемый список полученных стилей (ComputedRef)
  send    // Метод для отправки запроса: send({ ids, children })
} = useFigmaFrameStyles()

// Пример запроса стилей для конкретных нод
const fetchDetails = () => {
  send({ ids: ['1:10', '1:25'], children: true })
}
`})}),`
`,c.jsx(t.h4,{id:`прямое-управление-javascript`,children:`Прямое управление (JavaScript)`}),`
`,c.jsx(t.p,{children:`Если вы не используете Vue, можно использовать базовые функции для отправки запроса и подписки на ответ:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sendFrameStyles, fetchFrameStyles } from '@dxtmisha/figma'

// Запросить стили
sendFrameStyles({ ids: '1:10', children: true })

// Подписаться на получение данных
fetchFrameStyles((data) => {
  console.log('Получены данные о стилях:', data)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};