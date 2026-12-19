import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterHandler - Управление обработчиками`}),`
`,c.jsx(n.h1,{id:`класс-errorcenterhandler`,children:`Класс ErrorCenterHandler`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterHandler`}),` — это менеджер для управления функциями обратного вызова (обработчиками). Он позволяет привязывать логику к определенным группам ошибок и выполнять её, когда происходит соответствующее событие.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация обработчиков`}),` — удобное добавление функций обратного вызова к конкретным группам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальный обработчик`}),` — поддержка группы `,c.jsx(n.code,{children:`undefined`}),`, которая перехватывает любую ошибку без специфического обработчика.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция подписчиков`}),` — сначала запускаются обработчики группы, затем общие колбэки, в порядке регистрации внутри каждой группы. Исключение или отклонённый промис приводит к диагностике `,c.jsx(n.code,{children:`subscriberFailed`}),` без прерывания рассылки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Настраиваемое логирование`}),` — штатный вывод включает код, сообщение, переданные детали и стек на сервере.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(n.code,{children:`ErrorCenterHandler(handlers, isConsole)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handlers?: ErrorCenterHandlerList`}),` — начальный список обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConsole?: ErrorCenterHandlerIsConsole`}),` — флаг или функция фильтрации вывода в консоль (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterHandler } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Запускает цепочку обработчиков и выводит ошибку в консоль, если включено.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(group?: ErrorCenterGroup): boolean`}),` — Проверяет, есть ли обработчики для группы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined`}),` — Возвращает список функций для группы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация-и-управление`,children:`Конфигурация и управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Добавляет одну функцию в группу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Добавляет глобальный обратный вызов, выполняемый при любой ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(handlers: ErrorCenterHandlerList): this`}),` — Пакетная регистрация обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Удаляет конкретный обработчик или всю группу обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Удаляет глобальный обратный вызов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сбрасывает все зарегистрированные обработчики и глобальные обратные вызовы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Устанавливает флаг или функцию фильтрации вывода в консоль.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`errorcentergroup`,children:c.jsx(n.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(n.p,{children:[`Имя группы (`,c.jsx(n.code,{children:`string`}),`) или `,c.jsx(n.code,{children:`undefined`}),` для глобального перехвата.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlercallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(n.p,{children:[`Функция обратного вызова `,c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlerisconsole`,children:c.jsx(n.code,{children:`ErrorCenterHandlerIsConsole`})}),`
`,c.jsxs(n.p,{children:[`Тип конфигурации вывода в консоль: `,c.jsx(n.code,{children:`boolean | ((cause: ErrorCenterCauseItem) => boolean)`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlerisconsolecallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerIsConsoleCallback`})}),`
`,c.jsxs(n.p,{children:[`Функция проверки вывода ошибки в консоль: `,c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => boolean`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandleritem`,children:c.jsx(n.code,{children:`ErrorCenterHandlerItem`})}),`
`,c.jsx(n.p,{children:`Связка группы и массива её функций.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — целевая группа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handlers: ErrorCenterHandlerCallback[]`}),` — список функций.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`изолированный-менеджер-с-фильтрацией-консоли`,children:`Изолированный менеджер с фильтрацией консоли`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const uploadHandlers = new ErrorCenterHandler();

// Фильтрация вывода в консоль: выводить только ошибки группы 'upload'
uploadHandlers.setIsConsole((cause) => cause.group === 'upload');

uploadHandlers.add('upload', (cause) => {
  if (cause.code === 'retry') {
    restartUpload();
  }
});

uploadHandlers.on({ group: 'upload', code: 'retry' });
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};