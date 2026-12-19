import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/CacheStatic - Быстрый глобальный кэш`}),`
`,c.jsx(n.h1,{id:`класс-cachestatic`,children:`Класс CacheStatic`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Устарел`}),` — Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс-обертка, предоставляющий глобально доступный статический экземпляр кэша. Он позволяет выполнять операции быстрого кэширования в любом месте во время выполнения кода без необходимости создавать экземпляр или передавать объект `,c.jsx(n.code,{children:`Cache`}),`.`]}),`
`,c.jsxs(n.p,{children:[`В серверном окружении экземпляр `,c.jsx(n.code,{children:`Cache`}),` привязан к активному контексту `,c.jsx(n.code,{children:`ServerStorage`}),`: разные запросы должны использовать разные контексты провайдера. Статический доступ не означает общий кэш между серверными запросами. При изменении зависимостей используется callback текущего вызова.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальный доступ`}),` — работает как паттерн «одиночка» (singleton), используя статические методы. Это означает, что один и тот же пул кэша доступен во всем контексте приложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Базовый механизм`}),` — внутренне делегирует все вызовы стандартному экземпляру `,c.jsx(n.code,{children:`Cache`}),`, предоставляя вам те же преимущества отслеживания зависимостей и ленивых вычислений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удобство`}),` — идеально подходит для простых требований кэширования общих данных в нескольких не связанных между собой компонентах.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Поскольку все методы `,c.jsx(n.code,{children:`static`}),`, вам никогда не нужно вызывать `,c.jsx(n.code,{children:`new CacheStatic()`}),`. Вы взаимодействуете с классом напрямую.`]}),`
`,c.jsx(n.h2,{id:`глобальное-кэширование`,children:`Глобальное кэширование`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Используйте статический метод `,c.jsx(n.code,{children:`get()`}),` для получения кэшированного значения или его вычисления при отсутствии.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальный идентификатор для вашей записи в глобальном кэше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — функция, которая вычисляет значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — опциональный массив зависимостей. Передача нового массива (где значения или длина отличаются) очищает кэш и вызывает пересчет.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`T`}),` — закэшированное или вычисленное значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { CacheStatic } from '@dxtmisha/functional-basic'

// Файл A.js
function calculateHeavyData(id) {
  return CacheStatic.get(
    \`heavy_data_\${id}\`,
    () => {
      console.log('Вычисляем...')
      return id * 100
    },
    [id] // Зависимость
  )
}

// Выведет 'Вычисляем...' и вернет 500
const res1 = calculateHeavyData(5) 

// Файл B.js
// НЕ будет выводить 'Вычисляем...', мгновенно вернет 500
const res2 = calculateHeavyData(5) 
`})}),`
`,c.jsx(n.h3,{id:`getasync`,children:c.jsx(n.code,{children:`getAsync`})}),`
`,c.jsxs(n.p,{children:[`Асинхронная версия метода `,c.jsx(n.code,{children:`get()`}),`. Полезна, когда функция обратного вызова возвращает `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальный идентификатор для вашей записи в глобальном кэше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => Promise<T> | T`}),` — асинхронная функция, которая вычисляет значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — опциональный массив зависимостей. Передача нового массива (где значения или длина отличаются) очищает кэш и вызывает пересчет.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<T>`}),` — промис, который разрешается в кэшированное или вычисленное значение.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};