import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterInstance - Экземпляр ошибок`}),`
`,c.jsx(t.h1,{id:`класс-errorcenterinstance`,children:`Класс ErrorCenterInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterInstance`}),` — это основной движок системы ошибок. Он объединяет в себе реестр причин и менеджер обработчиков. Вы можете создавать независимые экземпляры этого класса для разных частей приложения, чтобы изолировать их логику обработки ошибок.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированное хранилище`}),` — ведение локального списка причин ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальное слияние`}),` — автоматическое дополнение данных ошибки на основе системы приоритетов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Делегирование обработки`}),` — использование `,c.jsx(t.code,{children:`ErrorCenterHandler`}),` для вызова функций обратного вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — поддержка цепочки вызовов для конфигурации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(t.code,{children:`ErrorCenterInstance(causes, handler)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes?: ErrorCenterCauseList`}),` — начальный список причин ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handler?: ErrorCenterHandler`}),` — экземпляр обработчика (если не указан, создается новый).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

const myErrorCenter = new ErrorCenterInstance([
  { group: 'api', code: '404', label: 'Не найдено' }
])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Объединяет входные данные причины с найденной записью из реестра с учётом приоритета без мутации входных объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Запускает процесс обработки. Склеивает данные из реестра с входными данными и передает их обработчику.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Проверяет наличие ошибки в локальном реестре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Получает данные ошибки из реестра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHandler(): ErrorCenterHandler`}),` — Возвращает внутренний экземпляр обработчика.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация-и-управление`,children:`Конфигурация и управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(cause: ErrorCenterCauseItem): this`}),` — Добавление ошибки в локальный реестр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(causes: ErrorCenterCauseList): this`}),` — Пакетное добавление ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Регистрация глобального обратного вызова при любой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Регистрация реакции на группу ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): this`}),` — Пакетная регистрация реакций на группы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(code: string, group?: ErrorCenterGroup): this`}),` — Удаление причины ошибки из реестра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Удаление обработчика или всей группы обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Удаление глобального обратного вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сброс всех зарегистрированных обработчиков и глобальных обратных вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Устанавливает флаг или функцию фильтрации вывода в консоль.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`errorcentercauseitem`,children:c.jsx(t.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsx(t.p,{children:`Объект, описывающий конкретную ошибку.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — группа ошибки (например, 'api').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — уникальный код ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — уровень приоритета (по умолчанию `,c.jsx(t.code,{children:`500`}),`). Используется при слиянии данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: string`}),` — заголовок ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — описание ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`details?: any`}),` — дополнительные данные.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlercallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),` — функция обработки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`инициализация-со-словарем`,children:`Инициализация со словарем`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const myEC = new ErrorCenterInstance([
  { group: 'db', code: 'connection_lost', label: 'БД недоступна' }
]);

myEC.addHandler('db', (cause) => alert(cause.label));
myEC.on({ group: 'db', code: 'connection_lost' });
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};