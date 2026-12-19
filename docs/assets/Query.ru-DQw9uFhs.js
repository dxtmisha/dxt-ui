import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/Query - Состояние URL Query`}),`
`,c.jsx(n.h1,{id:`класс-query`,children:`Класс Query`}),`
`,c.jsxs(n.p,{children:[`Статический класс-фасад для управления данными, которые хранятся в query-параметрах URL (GET-параметры). Он делегирует выполнение классу `,c.jsx(n.code,{children:`QueryInstance`}),`, обеспечивая централизованный доступ и изоляцию состояния (например, при SSR).`]}),`
`,c.jsxs(n.p,{children:[`Автоматически синхронизирует состояние приложения с URL — каждый вызов `,c.jsx(n.code,{children:`set`}),` обновляет строку запроса в браузере, а событие `,c.jsx(n.code,{children:`popstate`}),` обновляет внутреннее состояние.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация с URL`}),` — Данные хранятся в стандартных query-параметрах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивность через watchers`}),` — Метод `,c.jsx(n.code,{children:`addWatch`}),` позволяет подписаться на изменение конкретной переменной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Авто-инициализация`}),` — При загрузке страницы данные автоматически считываются из URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умный тип`}),` — Значения десериализуются из строки: числа, булевые значения и объекты восстанавливаются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоляция`}),` — Через `,c.jsx(n.code,{children:`ServerStorage`}),` обеспечивается уникальный экземпляр данных для каждого запроса на сервере, интегрировано с `,c.jsx(n.code,{children:`UrlItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Класс является статическим и инициализируется автоматически при первом обращении.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// URL: https://myapp.com/?page=2&filter=active

import { Query } from '@dxtmisha/functional-basic'

const page = Query.get('page')    // 2 (number)
const filter = Query.get('filter') // 'active' (string)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`экземпляр`,children:`Экземпляр`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getItem(): QueryInstance`}),` — Возвращает текущий экземпляр `,c.jsx(n.code,{children:`QueryInstance`}),` (изолированный для текущего запроса).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`чтение-и-запись`,children:`Чтение и запись`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Возвращает значение переменной из query-параметров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Устанавливает значение переменной и обновляет URL query-параметры.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`При записи URL `,c.jsx(n.code,{children:`QueryInstance`}),` сохраняет `,c.jsx(n.code,{children:`history.state`}),`. Ошибки `,c.jsx(n.code,{children:`history.replaceState`}),` передаются в `,c.jsx(n.code,{children:`ErrorCenter`}),` как `,c.jsx(n.code,{children:`storage/error`}),`; локальное состояние остаётся доступным, а блокировка записи снимается через 120 мс.`]}),`
`,c.jsx(n.h3,{id:`наблюдение-watchers`,children:`Наблюдение (Watchers)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Подписывается на изменение переменной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Отписывается от изменений.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Перед вызовом наблюдателей новое состояние уже опубликовано: `,c.jsx(n.code,{children:`get()`}),` внутри callback читает новые значения, а синхронная запись через `,c.jsx(n.code,{children:`set()`}),` сохраняется в актуальном состоянии.`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Уничтожает экземпляр, очищает таймеры и удаляет слушатели событий и запись текущего контекста в `,c.jsx(n.code,{children:`ServerStorage`}),`. Старые подписки завершаются; следующее чтение или `,c.jsx(n.code,{children:`reload()`}),` создаёт и инициализирует новый экземпляр по текущему URL. Сам URL не изменяется.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reload(): void`}),` — Принудительно синхронизирует состояние с текущим URL query-параметрами. Первый вызов выполняет полную инициализацию данных и слушателя; повторные вызовы обновляют данные без повторного подключения слушателя.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`чтение-и-запись-1`,children:`Чтение и запись`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Query } from '@dxtmisha/functional-basic'

// Чтение с дефолтным значением
const page = Query.get<number>('page', 1)

// Запись (URL изменится на ?page=3)
Query.set('page', 3)

// Запись через функцию
Query.set('page', () => page + 1)
`})}),`
`,c.jsx(n.h3,{id:`подписка-на-изменения`,children:`Подписка на изменения`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const callback = (newFilter: string) => {
  console.log('Фильтр изменен на:', newFilter)
}
Query.addWatch('filter', callback)

// Отписка (callback должен быть ссылкой на ту же функцию)
Query.removeWatch('filter', callback)
`})}),`
`,c.jsxs(n.p,{children:[`Для изоляции на сервере требуется провайдер `,c.jsx(n.code,{children:`ServerStorage.init(...)`}),`, возвращающий хранилище активного запроса. `,c.jsx(n.code,{children:`reset()`}),` удаляет экземпляр только этого контекста. Ранее созданные refs из `,c.jsx(n.code,{children:`useQueryRef`}),` имеют собственный кеш и не переподключаются этим методом.`]}),`
`,c.jsx(n.h3,{id:`управление-состоянием-страницы`,children:`Управление состоянием страницы`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Инициализация фильтра с дефолтным значением
const filter = Query.get('filter', 'all')
const sort = Query.get('sort', 'date')

// Изменение при действии пользователя
Query.set('filter', 'active')
// URL: ?filter=active&sort=date
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};