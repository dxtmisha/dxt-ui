import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Hash - Состояние URL Hash`}),`
`,c.jsx(t.h1,{id:`класс-hash`,children:`Класс Hash`}),`
`,c.jsxs(t.p,{children:[`Статический класс-фасад для управления данными, которые хранятся в URL-хэше (`,c.jsx(t.code,{children:`#`}),`). Он делегирует выполнение классу `,c.jsx(t.code,{children:`HashInstance`}),`, обеспечивая централизованный доступ и изоляцию состояния (например, при SSR).`]}),`
`,c.jsxs(t.p,{children:[`Автоматически синхронизирует состояние приложения с URL — каждый вызов `,c.jsx(t.code,{children:`set`}),` обновляет строку хэша в браузере, а событие `,c.jsx(t.code,{children:`hashchange`}),` обновляет внутреннее состояние.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация с URL`}),` — Данные хранятся в человекочитаемом формате в строке хэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивность через watchers`}),` — Метод `,c.jsx(t.code,{children:`addWatch`}),` позволяет подписаться на изменение конкретной переменной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Авто-инициализация`}),` — При загрузке страницы данные автоматически считываются из URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умный тип`}),` — Значения десериализуются из строки: числа, булевые значения и объекты восстанавливаются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоляция`}),` — Через `,c.jsx(t.code,{children:`ServerStorage`}),` обеспечивается уникальный экземпляр данных для каждого запроса на сервере.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Класс является статическим и инициализируется автоматически при первом обращении.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// URL: https://myapp.com/#page=2;filter=active

import { Hash } from '@dxtmisha/functional-basic'

const page = Hash.get('page')    // 2 (number)
const filter = Hash.get('filter') // 'active' (string)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`экземпляр`,children:`Экземпляр`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getItem(): HashInstance`}),` — Возвращает текущий экземпляр `,c.jsx(t.code,{children:`HashInstance`}),` (изолированный для текущего запроса).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`чтение-и-запись`,children:`Чтение и запись`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Возвращает значение переменной из хэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Устанавливает значение переменной и обновляет URL-хэш.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`При изменении хэша сохраняется существующее `,c.jsx(t.code,{children:`history.state`}),`: запись параметров не удаляет состояние текущей записи истории, например данные маршрутизатора.`]}),`
`,c.jsx(t.h3,{id:`наблюдение-watchers`,children:`Наблюдение (Watchers)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Подписывается на изменение переменной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Отписывается от изменений.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Перед вызовом наблюдателей новое состояние уже опубликовано: `,c.jsx(t.code,{children:`get()`}),` внутри callback читает новые значения, а синхронная запись через `,c.jsx(t.code,{children:`set()`}),` сохраняется в актуальном состоянии.`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reload(): void`}),` — Принудительно синхронизирует состояние с текущим URL-хэшем. Первый вызов выполняет полную инициализацию данных и слушателя; повторные вызовы обновляют данные без повторного подключения слушателя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Уничтожает экземпляр, удаляет его слушатели и запись из текущего контекста хранилища. Следующее обращение создаёт новый экземпляр с данными текущего URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`чтение-и-запись-1`,children:`Чтение и запись`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// Чтение с дефолтным значением
const page = Hash.get<number>('page', 1)

// Запись (URL изменится на #page=3)
Hash.set('page', 3)

// Запись через функцию
Hash.set('page', () => page + 1)
`})}),`
`,c.jsx(t.h3,{id:`подписка-на-изменения`,children:`Подписка на изменения`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Hash.addWatch<string>('filter', (newFilter) => {
  console.log('Фильтр изменен на:', newFilter)
})

// Отписка (callback должен быть ссылкой на ту же функцию)
Hash.removeWatch('filter', callback)
`})}),`
`,c.jsx(t.h3,{id:`управление-состоянием-страницы`,children:`Управление состоянием страницы`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Инициализация фильтра с дефолтным значением
const filter = Hash.get('filter', 'all')
const sort = Hash.get('sort', 'date')

// Изменение при действии пользователя
Hash.set('filter', 'active')
// URL: #filter=active;sort=date
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};