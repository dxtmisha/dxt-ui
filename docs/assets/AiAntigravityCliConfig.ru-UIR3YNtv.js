import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiAntigravityCliConfig - Менеджер конфигурации Antigravity CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiantigravitycliconfig`,children:`Класс AiAntigravityCliConfig`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiAntigravityCliConfig`}),` наследует `,c.jsx(t.code,{children:`AiCliConfig`}),` и управляет параметрами запуска дочернего процесса Google Antigravity CLI (`,c.jsx(t.code,{children:`agy`}),`) — `,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),`, извлекаемыми из `,c.jsx(t.code,{children:`providerOptions.antigravity`}),`, а также формирует безопасный вектор аргументов командной строки (`,c.jsx(t.code,{children:`toArgs`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязанный дескриптор Antigravity`}),` — использует `,c.jsx(t.code,{children:`AI_ANTIGRAVITY_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'antigravity-cli'`}),`, `,c.jsx(t.code,{children:`optionsKey: 'antigravity'`}),`, `,c.jsx(t.code,{children:`defaultCommand: 'agy'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная нормализация опций`}),` — валидирует `,c.jsx(t.code,{children:`command`}),` (по умолчанию `,c.jsx(t.code,{children:`'agy'`}),`), очищенный `,c.jsx(t.code,{children:`cwd`}),`, строковый массив `,c.jsx(t.code,{children:`args`}),`, объединённый с `,c.jsx(t.code,{children:`process.env`}),` словарь `,c.jsx(t.code,{children:`env`}),` (с фильтрацией ключей прототипа) и конечный положительный таймаут `,c.jsx(t.code,{children:`timeoutMs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитная иммутабельность`}),` — методы `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),` и `,c.jsx(t.code,{children:`getEnv()`}),` возвращают поверхностные копии, исключая внешние мутации внутреннего состояния.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от инъекций команд`}),` — `,c.jsx(t.code,{children:`toArgs()`}),` формирует массив `,c.jsx(t.code,{children:`string[]`}),` (`,c.jsx(t.code,{children:`--output-format`}),`, опциональный `,c.jsx(t.code,{children:`--model`}),`, пользовательские `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`-p`}),`) для запуска `,c.jsx(t.code,{children:`spawn()`}),` без участия shell.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiAntigravityCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера Vercel AI SDK с секцией `,c.jsx(t.code,{children:`antigravity`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Возвращает поверхностную копию дополнительных аргументов CLI, если они заданы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Возвращает команду или путь запуска `,c.jsx(t.code,{children:`agy`}),` (по умолчанию `,c.jsx(t.code,{children:`'agy'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Возвращает нормализованную рабочую директорию процесса CLI, если она задана.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Возвращает поверхностную копию `,c.jsx(t.code,{children:`AI_ANTIGRAVITY_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Возвращает поверхностную копию переменных окружения дочернего процесса, если они настроены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает конечный положительный таймаут выполнения в миллисекундах, если он задан.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Извлекает и применяет настройки из `,c.jsx(t.code,{children:`providerOptions.antigravity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Устанавливает дополнительные аргументы CLI (отфильтровывая нестроковые значения) или очищает их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Устанавливает исполняемую команду CLI (с откатом к `,c.jsx(t.code,{children:`'agy'`}),` при пустом значении).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Устанавливает путь рабочей директории (обрезая пробелы и сбрасывая пустые значения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Объединяет безопасные строковые переменные окружения с `,c.jsx(t.code,{children:`process.env`}),` или сбрасывает их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Устанавливает конечный положительный таймаут в миллисекундах либо очищает некорректные значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает все параметры конфигурации CLI к значениям по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сборка-аргументов`,children:`Сборка аргументов`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsxs(t.p,{children:[`Формирует полный массив аргументов командной строки для вызова `,c.jsx(t.code,{children:`agy`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(t.code,{children:`'json'`}),` или `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — идентификатор целевой модели (пропускает `,c.jsx(t.code,{children:`--model`}),`, если строка пуста).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — сериализованный текст prompt после флага `,c.jsx(t.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — упорядоченный массив аргументов CLI.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiAntigravityCliConfig } from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig({
  antigravity: {
    command: '/usr/local/bin/agy',
    cwd: '/workspace/project',
    args: ['--no-color'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'gemini-4-hydrogen', 'Опиши архитектуру')
// ['--output-format', 'json', '--model', 'gemini-4-hydrogen', '--no-color', '-p', 'Опиши архитектуру']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};