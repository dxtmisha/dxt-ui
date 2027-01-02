import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterHandler - Управление обработчиками`}),`
`,c.jsx(t.h1,{id:`класс-errorcenterhandler`,children:`Класс ErrorCenterHandler`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterHandler`}),` — это менеджер для управления функциями обратного вызова (обработчиками). Он позволяет привязывать логику к определенным группам ошибок и выполнять её, когда происходит соответствующее событие.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация обработчиков`}),` — удобное добавление функций обратного вызова к конкретным группам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальный обработчик`}),` — поддержка группы `,c.jsx(t.code,{children:`undefined`}),`, которая перехватывает любую ошибку без специфического обработчика.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция подписчиков`}),` — сначала запускаются обработчики группы, затем общие колбэки, в порядке регистрации внутри каждой группы. Исключение или отклонённый промис приводит к диагностике `,c.jsx(t.code,{children:`subscriberFailed`}),` без прерывания рассылки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Настраиваемое логирование`}),` — штатный вывод включает код, сообщение, переданные детали и стек на сервере.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(t.code,{children:`ErrorCenterHandler(handlers, isConsole)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handlers?: ErrorCenterHandlerList`}),` — начальный список обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConsole?: ErrorCenterHandlerIsConsole`}),` — флаг или функция фильтрации вывода в консоль (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterHandler } from '@dxtmisha/functional-basic'

const handlers = new ErrorCenterHandler(
  [
    {
      group: 'api',
      handlers: [(cause) => console.log('API Error:', cause.code)]
    }
  ],
  false // Отключить вывод в консоль
);
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Запускает цепочку обработчиков и выводит ошибку в консоль, если включено.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(group?: ErrorCenterGroup): boolean`}),` — Проверяет, есть ли обработчики для группы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined`}),` — Возвращает список функций для группы.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация-и-управление`,children:`Конфигурация и управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Добавляет одну функцию в группу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Добавляет глобальный обратный вызов, выполняемый при любой ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(handlers: ErrorCenterHandlerList): this`}),` — Пакетная регистрация обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Удаляет конкретный обработчик или всю группу обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Удаляет глобальный обратный вызов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает все зарегистрированные обработчики и глобальные обратные вызовы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Устанавливает флаг или функцию фильтрации вывода в консоль.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`errorcentergroup`,children:c.jsx(t.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(t.p,{children:[`Имя группы (`,c.jsx(t.code,{children:`string`}),`) или `,c.jsx(t.code,{children:`undefined`}),` для глобального перехвата.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlercallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(t.p,{children:[`Функция обратного вызова `,c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlerisconsole`,children:c.jsx(t.code,{children:`ErrorCenterHandlerIsConsole`})}),`
`,c.jsxs(t.p,{children:[`Тип конфигурации вывода в консоль: `,c.jsx(t.code,{children:`boolean | ((cause: ErrorCenterCauseItem) => boolean)`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlerisconsolecallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerIsConsoleCallback`})}),`
`,c.jsxs(t.p,{children:[`Функция проверки вывода ошибки в консоль: `,c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => boolean`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandleritem`,children:c.jsx(t.code,{children:`ErrorCenterHandlerItem`})}),`
`,c.jsx(t.p,{children:`Связка группы и массива её функций.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — целевая группа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handlers: ErrorCenterHandlerCallback[]`}),` — список функций.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`изолированный-менеджер-с-фильтрацией-консоли`,children:`Изолированный менеджер с фильтрацией консоли`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const uploadHandlers = new ErrorCenterHandler();

// Фильтрация вывода в консоль: выводить только ошибки группы 'upload'
uploadHandlers.setIsConsole((cause) => cause.group === 'upload');

uploadHandlers.add('upload', (cause) => {
  if (cause.code === 'retry') {
    restartUpload();
  }
});

uploadHandlers.on({ group: 'upload', code: 'retry' });
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};