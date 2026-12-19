import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/3. Figma/5. Работа со стилями`}),`
`,c.jsx(n.h1,{id:`работа-со-стилями`,children:`Работа со стилями`}),`
`,c.jsx(n.p,{children:`Система получения расширенных данных о стилях обеспечивает передачу детальной информации (CSS, JSON-структуры, текстовое содержимое) от холста Figma в интерфейс плагина по запросу.`}),`
`,c.jsx(n.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(n.p,{children:`На стороне кода плагина необходимо инициализировать обработчик, который будет отвечать на запросы данных из UI.`}),`
`,c.jsx(n.h4,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Вызовите функцию `,c.jsx(n.code,{children:`setupFrameStyles()`}),` один раз при старте плагина:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setupFrameStyles } from '@dxtmisha/figma-code'

// Инициализация обработчика запросов стилей
setupFrameStyles()
`})}),`
`,c.jsx(n.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(n.p,{children:`Инструменты для отправки запросов на получение стилей и реактивного наблюдения за результатом.`}),`
`,c.jsx(n.h4,{id:`реактивное-использование-vue`,children:`Реактивное использование (Vue)`}),`
`,c.jsxs(n.p,{children:[`Рекомендуемый способ работы через композитор `,c.jsx(n.code,{children:`useFigmaFrameStyles`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { 
  styles, // Вычисляемый список полученных стилей (ComputedRef)
  send    // Метод для отправки запроса: send({ ids, children })
} = useFigmaFrameStyles()

// Пример запроса стилей для конкретных нод
const fetchDetails = () => {
  send({ ids: ['1:10', '1:25'], children: true })
}
`})}),`
`,c.jsx(n.h4,{id:`прямое-управление-javascript`,children:`Прямое управление (JavaScript)`}),`
`,c.jsx(n.p,{children:`Если вы не используете Vue, можно использовать базовые функции для отправки запроса и подписки на ответ:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sendFrameStyles, fetchFrameStyles } from '@dxtmisha/figma'

// Запросить стили
sendFrameStyles({ ids: '1:10', children: true })

// Подписаться на получение данных
fetchFrameStyles((data) => {
  console.log('Получены данные о стилях:', data)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};