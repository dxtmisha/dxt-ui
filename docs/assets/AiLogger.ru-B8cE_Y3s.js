import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiLogger - Диагностический логгер`}),`
`,c.jsx(n.h1,{id:`класс-ailogger`,children:`Класс AiLogger`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiLogger`}),` управляет диагностическим логированием (`,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`log`}),`) в `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` на основе актуальной настройки `,c.jsx(n.code,{children:`logger`}),` из `,c.jsx(n.code,{children:`AiConfig`}),`. Он добавляет префикс `,c.jsx(n.code,{children:`[Ai]`}),` и отправляет сообщения в `,c.jsx(n.code,{children:`console`}),`, пользовательский обработчик `,c.jsx(n.code,{children:`AiLoggerHandler`}),` либо отключает вывод.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая связь с конфигурацией`}),` — читает `,c.jsx(n.code,{children:`config.getLogger()`}),` при каждом вызове, поэтому переключение `,c.jsx(n.code,{children:`logger`}),` в рантайме применяется немедленно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Подключаемый обработчик вывода`}),` — поддерживает `,c.jsx(n.code,{children:`true`}),` (`,c.jsx(n.code,{children:`console.log`}),` / `,c.jsx(n.code,{children:`console.error`}),` по умолчанию), `,c.jsx(n.code,{children:`false`}),` (отключено) или пользовательский обработчик `,c.jsx(n.code,{children:`(level, message, ...args) => void`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый префикс`}),` — автоматически добавляет `,c.jsx(n.code,{children:`[Ai]`}),` ко всем диагностическим сообщениям и передаёт дополнительные аргументы без изменений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность`}),` — без браузерных зависимостей, слушателей и глобального состояния.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiLogger(config: AiConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — менеджер конфигурации AI-клиента, предоставляющий активную настройку `,c.jsx(n.code,{children:`logger`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error(message: string, ...args: unknown[]): void`}),` — Записывает сообщение об ошибке (уровень `,c.jsx(n.code,{children:`'error'`}),`), если логирование включено.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`log(message: string, ...args: unknown[]): void`}),` — Записывает информационное сообщение (уровень `,c.jsx(n.code,{children:`'log'`}),`), если логирование включено.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger } from '@dxtmisha/ai'

const config = new AiConfig({
  logger: (level, message, ...args) => {
    console[level](\`[Custom:\${level}] \${message}\`, ...args)
  }
})

const logger = new AiLogger(config)
logger.log('Клиент инициализирован')
logger.error('Ошибка запроса', { status: 500 })

config.setLogger(false)
logger.log('Это сообщение будет подавлено')
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`ailoglevel`,children:`AiLogLevel`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'log' | 'error'`}),` — Поддерживаемые уровни диагностического логирования.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailoggerhandler`,children:`AiLoggerHandler`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(level: AiLogLevel, message: string, ...args: unknown[]) => void`}),` — Сигнатура пользовательского обработчика логов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailoggeroption`,children:`AiLoggerOption`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean | AiLoggerHandler`}),` — Включает вывод в консоль (`,c.jsx(n.code,{children:`true`}),`), отключает логирование (`,c.jsx(n.code,{children:`false`}),`) или задаёт пользовательский обработчик.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};