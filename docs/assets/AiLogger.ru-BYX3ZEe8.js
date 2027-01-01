import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiLogger - Диагностический логгер`}),`
`,c.jsx(t.h1,{id:`класс-ailogger`,children:`Класс AiLogger`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiLogger`}),` управляет диагностическим логированием (`,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`log`}),`) в `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` на основе актуальной настройки `,c.jsx(t.code,{children:`logger`}),` из `,c.jsx(t.code,{children:`AiConfig`}),`. Он добавляет префикс `,c.jsx(t.code,{children:`[Ai]`}),` и отправляет сообщения в `,c.jsx(t.code,{children:`console`}),`, пользовательский обработчик `,c.jsx(t.code,{children:`AiLoggerHandler`}),` либо отключает вывод.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая связь с конфигурацией`}),` — читает `,c.jsx(t.code,{children:`config.getLogger()`}),` при каждом вызове, поэтому переключение `,c.jsx(t.code,{children:`logger`}),` в рантайме применяется немедленно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Подключаемый обработчик вывода`}),` — поддерживает `,c.jsx(t.code,{children:`true`}),` (`,c.jsx(t.code,{children:`console.log`}),` / `,c.jsx(t.code,{children:`console.error`}),` по умолчанию), `,c.jsx(t.code,{children:`false`}),` (отключено) или пользовательский обработчик `,c.jsx(t.code,{children:`(level, message, ...args) => void`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый префикс`}),` — автоматически добавляет `,c.jsx(t.code,{children:`[Ai]`}),` ко всем диагностическим сообщениям и передаёт дополнительные аргументы без изменений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность`}),` — без браузерных зависимостей, слушателей и глобального состояния.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiLogger(config: AiConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — менеджер конфигурации AI-клиента, предоставляющий активную настройку `,c.jsx(t.code,{children:`logger`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error(message: string, ...args: unknown[]): void`}),` — Записывает сообщение об ошибке (уровень `,c.jsx(t.code,{children:`'error'`}),`), если логирование включено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`log(message: string, ...args: unknown[]): void`}),` — Записывает информационное сообщение (уровень `,c.jsx(t.code,{children:`'log'`}),`), если логирование включено.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger } from '@dxtmisha/ai'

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
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`ailoglevel`,children:`AiLogLevel`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'log' | 'error'`}),` — Поддерживаемые уровни диагностического логирования.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailoggerhandler`,children:`AiLoggerHandler`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(level: AiLogLevel, message: string, ...args: unknown[]) => void`}),` — Сигнатура пользовательского обработчика логов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailoggeroption`,children:`AiLoggerOption`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean | AiLoggerHandler`}),` — Включает вывод в консоль (`,c.jsx(t.code,{children:`true`}),`), отключает логирование (`,c.jsx(t.code,{children:`false`}),`) или задаёт пользовательский обработчик.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};