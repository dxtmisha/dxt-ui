import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ServerStorage - Изоляция данных в SSR`}),`
`,c.jsx(t.h1,{id:`класс-serverstorage`,children:`Класс ServerStorage`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ServerStorage`}),` — это механизм для управления `,c.jsx(t.strong,{children:`изолированным глобальным состоянием`}),` в приложениях с поддержкой SSR (Server-Side Rendering).`]}),`
`,c.jsx(t.p,{children:`Класс позволяет работать с данными так же просто, как со статическими переменными, но гарантирует, что на сервере данные разных пользователей не будут смешиваться.`}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция запросов`}),` — на сервере данные привязываются к контексту текущего HTTP-запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гидратация`}),` — возможность автоматически передавать состояние с сервера на клиент через JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность`}),` — автоматическое экранирование XSS при передаче данных.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ServerStorage } from '@dxtmisha/functional-basic'

// Сохранение данных с флагом гидратации (будут доступны на клиенте)
ServerStorage.set('theme', () => 'dark', true)

// Получение данных
const theme = ServerStorage.get('theme') // 'dark'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Извлекает значение по ключу. Если оно не существует, создает его с помощью фабрики значений по умолчанию или прямого значения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — уникальный ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: (() => T) | T`}),` — значение по умолчанию или функция, возвращающая значение по умолчанию, если оно не найдено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — если `,c.jsx(t.code,{children:`true`}),`, значение будет включено в JSON для передачи на клиент (по умолчанию: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reportContextError: boolean`}),` — по умолчанию сообщает об отсутствии серверного контекста. Код инициализации может передать `,c.jsx(t.code,{children:`false`}),` при получении самого обработчика ошибок.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T`}),` — сохраненное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const user = ServerStorage.get('user', () => ({ id: 1, name: 'Alice' }), true)
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:`Записывает значение в хранилище.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — уникальный ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: (() => T) | T`}),` — значение или функция, возвращающая значение для сохранения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — если `,c.jsx(t.code,{children:`true`}),`, значение будет включено в JSON для передачи на клиент (по умолчанию: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageList?: ServerStorageList`}),` — необязательный экземпляр списка хранилища.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`T`}),` — сохраненное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ServerStorage.set('theme', 'dark', true)
`})}),`
`,c.jsx(t.h3,{id:`вспомогательные-методы-и-жизненный-цикл`,children:`Вспомогательные методы и жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(key: string): boolean`}),` — Проверяет наличие ключа в текущем контексте.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setErrorStatus(hide: boolean): void`}),` — Устанавливает, нужно ли скрывать ошибки отсутствия контекста в `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key: string): void`}),` — Удаляет значение по ключу из хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает хранилище, очищая все сохраненные данные и слушателя. Полезно для выполнения очистки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(listener: () => Record<string, unknown> | undefined): typeof ServerStorage`}),` — Инициализирует хранилище слушателем контекста. На сервере этот слушатель должен возвращать объект, уникальный для каждого запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toString(): string`}),` — Генерирует HTML-тег `,c.jsx(t.code,{children:`<script type="application/json">`}),` со всеми данными, помеченными для гидратации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`serverstorageitem`,children:c.jsx(t.code,{children:`ServerStorageItem`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Сохраненное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — Включено ли значение в клиентскую гидратацию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`serverstoragelist`,children:c.jsx(t.code,{children:`ServerStorageList`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, ServerStorageItem>`}),` — Карта элементов серверного хранилища.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`изоляция-в-ssr`,children:`Изоляция в SSR`}),`
`,c.jsxs(t.p,{children:[`В обычных клиентских приложениях глобальное состояние принадлежит одному пользователю. Однако в среде SSR один процесс Node.js обрабатывает множество одновременных запросов. Чтобы данные пользователей не смешивались между собой (Загрязнение состояния), `,c.jsx(t.code,{children:`ServerStorage`}),` должен быть правильно изолирован.`]}),`
`,c.jsxs(t.p,{children:[`Для этого необходимо инициализировать `,c.jsx(t.code,{children:`ServerStorage`}),` с помощью метода `,c.jsx(t.code,{children:`init`}),`. Он принимает функцию-слушатель, которая возвращает объект данных, уникальный для контекста текущего запроса.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Важно: Правильная изоляция критична для безопасности. Без нее данные одного пользователя могут быть по ошибке переданы другому.`}),`
`]}),`
`,c.jsx(t.h3,{id:`nodejs-asynclocalstorage`,children:`Node.js (AsyncLocalStorage)`}),`
`,c.jsxs(t.p,{children:[`Рекомендуемый способ для Node.js — использование `,c.jsx(t.code,{children:`AsyncLocalStorage`}),` для сохранения контекста на протяжении асинхронного запроса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AsyncLocalStorage } from 'node:async_hooks'
import { ServerStorage } from '@dxtmisha/functional-basic'

const als = new AsyncLocalStorage<Record<string, unknown>>()

// Инициализация
ServerStorage.init(() => als.getStore() || {})

// Использование на сервере
http.createServer((req, res) => {
  als.run({}, () => {
    // Внутри этого блока все вызовы ServerStorage будут изолированы
    ServerStorage.set('requestId', () => req.id)
  })
})
`})}),`
`,c.jsx(t.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(t.p,{children:[`В Nuxt/Nitro изоляция управляется через контекст события `,c.jsx(t.code,{children:`h3`}),` с помощью `,c.jsx(t.code,{children:`useEvent()`}),` внутри серверного плагина.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/server-storage.ts
import { ServerStorage } from '@dxtmisha/functional-basic'

export default defineNitroPlugin(() => {
  ServerStorage.init(() => {
    try {
      return useEvent().context
    } catch {
      return {}
    }
  })
})
`})}),`
`,c.jsx(t.h2,{id:`гидратация-передача-данных-клиенту`,children:`Гидратация (Передача данных клиенту)`}),`
`,c.jsx(t.p,{children:`Гидратация — это процесс передачи состояния приложения, установленного на сервере, клиенту. Это позволяет браузеру «подхватить» данные там, где закончил сервер, обеспечивая согласованность и предотвращая повторные запросы данных или «мерцание» страницы при загрузке.`}),`
`,c.jsx(t.h3,{id:`1-пометка-данных-для-гидратации`,children:`1. Пометка данных для гидратации`}),`
`,c.jsxs(t.p,{children:[`При использовании `,c.jsx(t.code,{children:`set()`}),` или `,c.jsx(t.code,{children:`get()`}),` передайте `,c.jsx(t.code,{children:`true`}),` третьим параметром (`,c.jsx(t.code,{children:`hydration`}),`). Только значения, помеченные таким образом, будут переданы на клиент.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Установка на сервере
ServerStorage.set('userSettings', () => ({ fontSize: 16 }), true)
`})}),`
`,c.jsx(t.h3,{id:`2-вставка-состояния-в-html`,children:`2. Вставка состояния в HTML`}),`
`,c.jsxs(t.p,{children:[`На сервере необходимо вызвать `,c.jsx(t.code,{children:`ServerStorage.toString()`}),` и вставить результат в шаблон страницы (обычно в самый конец тега `,c.jsx(t.code,{children:`<body>`}),`, перед скриптами приложения).`]}),`
`,c.jsx(t.p,{children:`Этот метод генерирует специальный тег script:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script id="__ui:server:storage:id__" type="application/json">
  {"userSettings":{"fontSize":16}}
<\/script>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};