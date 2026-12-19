import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterInstance - Экземпляр ошибок`}),`
`,c.jsx(n.h1,{id:`класс-errorcenterinstance`,children:`Класс ErrorCenterInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterInstance`}),` — это основной движок системы ошибок. Он объединяет в себе реестр причин и менеджер обработчиков. Вы можете создавать независимые экземпляры этого класса для разных частей приложения, чтобы изолировать их логику обработки ошибок.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированное хранилище`}),` — ведение локального списка причин ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальное слияние`}),` — автоматическое дополнение данных ошибки на основе системы приоритетов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Делегирование обработки`}),` — использование `,c.jsx(n.code,{children:`ErrorCenterHandler`}),` для вызова функций обратного вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — поддержка цепочки вызовов для конфигурации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(n.code,{children:`ErrorCenterInstance(causes, handler)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes?: ErrorCenterCauseList`}),` — начальный список причин ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handler?: ErrorCenterHandler`}),` — экземпляр обработчика (если не указан, создается новый).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

const myErrorCenter = new ErrorCenterInstance([
  { group: 'api', code: '404', label: 'Не найдено' }
])
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Объединяет входные данные причины с найденной записью из реестра с учётом приоритета без мутации входных объектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Запускает процесс обработки. Склеивает данные из реестра с входными данными и передает их обработчику.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Проверяет наличие ошибки в локальном реестре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Получает данные ошибки из реестра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHandler(): ErrorCenterHandler`}),` — Возвращает внутренний экземпляр обработчика.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация-и-управление`,children:`Конфигурация и управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(cause: ErrorCenterCauseItem): this`}),` — Добавление ошибки в локальный реестр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(causes: ErrorCenterCauseList): this`}),` — Пакетное добавление ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Регистрация глобального обратного вызова при любой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Регистрация реакции на группу ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): this`}),` — Пакетная регистрация реакций на группы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(code: string, group?: ErrorCenterGroup): this`}),` — Удаление причины ошибки из реестра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Удаление обработчика или всей группы обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Удаление глобального обратного вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сброс всех зарегистрированных обработчиков и глобальных обратных вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Устанавливает флаг или функцию фильтрации вывода в консоль.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`errorcentercauseitem`,children:c.jsx(n.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsx(n.p,{children:`Объект, описывающий конкретную ошибку.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — группа ошибки (например, 'api').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — уровень приоритета (по умолчанию `,c.jsx(n.code,{children:`500`}),`). Используется при слиянии данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: string`}),` — заголовок ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — описание ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: any`}),` — дополнительные данные.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlercallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),` — функция обработки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`инициализация-со-словарем`,children:`Инициализация со словарем`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const myEC = new ErrorCenterInstance([
  { group: 'db', code: 'connection_lost', label: 'БД недоступна' }
]);

myEC.addHandler('db', (cause) => alert(cause.label));
myEC.on({ group: 'db', code: 'connection_lost' });
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};