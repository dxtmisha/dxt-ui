import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/CacheStatic - Быстрый глобальный кэш`}),`
`,c.jsx(t.h1,{id:`класс-cachestatic`,children:`Класс CacheStatic`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Устарел`}),` — Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс-обертка, предоставляющий глобально доступный статический экземпляр кэша. Он позволяет выполнять операции быстрого кэширования в любом месте во время выполнения кода без необходимости создавать экземпляр или передавать объект `,c.jsx(t.code,{children:`Cache`}),`.`]}),`
`,c.jsxs(t.p,{children:[`В серверном окружении экземпляр `,c.jsx(t.code,{children:`Cache`}),` привязан к активному контексту `,c.jsx(t.code,{children:`ServerStorage`}),`: разные запросы должны использовать разные контексты провайдера. Статический доступ не означает общий кэш между серверными запросами. При изменении зависимостей используется callback текущего вызова.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальный доступ`}),` — работает как паттерн «одиночка» (singleton), используя статические методы. Это означает, что один и тот же пул кэша доступен во всем контексте приложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Базовый механизм`}),` — внутренне делегирует все вызовы стандартному экземпляру `,c.jsx(t.code,{children:`Cache`}),`, предоставляя вам те же преимущества отслеживания зависимостей и ленивых вычислений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удобство`}),` — идеально подходит для простых требований кэширования общих данных в нескольких не связанных между собой компонентах.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Поскольку все методы `,c.jsx(t.code,{children:`static`}),`, вам никогда не нужно вызывать `,c.jsx(t.code,{children:`new CacheStatic()`}),`. Вы взаимодействуете с классом напрямую.`]}),`
`,c.jsx(t.h2,{id:`глобальное-кэширование`,children:`Глобальное кэширование`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Используйте статический метод `,c.jsx(t.code,{children:`get()`}),` для получения кэшированного значения или его вычисления при отсутствии.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальный идентификатор для вашей записи в глобальном кэше.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — функция, которая вычисляет значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — опциональный массив зависимостей. Передача нового массива (где значения или длина отличаются) очищает кэш и вызывает пересчет.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T`}),` — закэшированное или вычисленное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { CacheStatic } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h3,{id:`getasync`,children:c.jsx(t.code,{children:`getAsync`})}),`
`,c.jsxs(t.p,{children:[`Асинхронная версия метода `,c.jsx(t.code,{children:`get()`}),`. Полезна, когда функция обратного вызова возвращает `,c.jsx(t.code,{children:`Promise`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальный идентификатор для вашей записи в глобальном кэше.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => Promise<T> | T`}),` — асинхронная функция, которая вычисляет значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — опциональный массив зависимостей. Передача нового массива (где значения или длина отличаются) очищает кэш и вызывает пересчет.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T>`}),` — промис, который разрешается в кэшированное или вычисленное значение.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};