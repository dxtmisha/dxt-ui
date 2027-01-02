import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Cache - Базовое кэширование`}),`
`,c.jsx(t.h1,{id:`класс-cache`,children:`Класс Cache`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Устарел`}),` — Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Легковесный механизм кэширования в памяти. Он предоставляет эффективный способ выполнения ресурсоемких функций получения данных только при необходимости, полагаясь на «массивы сравнения» для запуска инвалидации и пересчета кэша.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выполнение по требованию`}),` — функции запускаются только тогда, когда кэшированное значение отсутствует или инвалидировано.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инвалидация по массиву сравнения`}),` — автоматически пересчитывает кэш, если предоставленный массив зависимостей изменяется (подобно массивам зависимостей `,c.jsx(t.code,{children:`useMemo`}),` или `,c.jsx(t.code,{children:`useEffect`}),` в React).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Асинхронная поддержка`}),` — безупречно работает с получением данных на основе `,c.jsx(t.code,{children:`Promise`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Именем записи может быть любая строка, включая `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`toString`}),` и `,c.jsx(t.code,{children:`__proto__`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`Cache()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Cache } from '@dxtmisha/functional-basic'

// 1. Инициализация хранилища
const cache = new Cache()

// 2. Получение или вычисление значения
const user = cache.get('user', () => 'Admin', [1])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Используйте метод `,c.jsx(t.code,{children:`get()`}),` для получения кэшированного значения или его вычисления, если оно не существует или устарело.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальный идентификатор записи кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — функция, которая вычисляет значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — опциональный массив зависимостей. Если любое значение в этом массиве изменится с прошлого вызова, кэш очищается и `,c.jsx(t.code,{children:`callback`}),` запускается снова.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`При каждом вызове сохраняется текущая фабрика `,c.jsx(t.code,{children:`callback`}),` для последующих вычислений. При неизменных зависимостях возвращается готовый кэш; при инвалидации используется фабрика текущего вызова.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T`}),` — кэшированное или вычисленное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`let counter = 0

// Вычислит и закэширует "Пользователь 1"
const user1 = cache.get('user', () => \`Пользователь \${++counter}\`, [1])

// НЕ будет вычислять, вернет закэшированное "Пользователь 1"
const unchanged = cache.get('user', () => \`Пользователь \${++counter}\`, [1])

// Массив зависимостей изменился с [1] на [2]
// Вычислит и закэширует "Пользователь 2"
const changed = cache.get('user', () => \`Пользователь \${++counter}\`, [2])
`})}),`
`,c.jsx(t.h4,{id:`getasync`,children:c.jsx(t.code,{children:`getAsync`})}),`
`,c.jsxs(t.p,{children:[`Работает идентично `,c.jsx(t.code,{children:`get()`}),`, но предназначен для асинхронных вызовов.`]}),`
`,c.jsx(t.p,{children:`Совпадающие обращения разделяют текущую загрузку. Обновление фабрики не меняет уже запущенную операцию; при изменении зависимостей новая загрузка использует новый callback.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальный идентификатор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => Promise<T>`}),` — асинхронная функция, генерирующая результат.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — опциональный массив зависимостей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T>`}),` — асинхронное кэшированное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`async function fetchUser(id) {
  return cache.getAsync('user_api', async () => {
    const res = await fetch(\`/api/users/\${id}\`)
    return res.json()
  }, [id])
}

// Первый вызов идет в сеть
const u1 = await fetchUser(5)

// Второй вызов возвращает кэш мгновенно (без обращения к сети)
const u1Cached = await fetchUser(5)

// Зависимость \`id\` изменилась (5 !== 6), снова идет в сеть
const u2 = await fetchUser(6)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};