import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiOpenCodeCliConfig - Менеджер конфигурации OpenCode CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiopencodecliconfig`,children:`Класс AiOpenCodeCliConfig`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiOpenCodeCliConfig`}),` наследует `,c.jsx(t.code,{children:`AiCliConfig`}),` и управляет параметрами запуска дочернего процесса OpenCode CLI (`,c.jsx(t.code,{children:`opencode`}),`) — `,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),`, извлекаемыми из `,c.jsx(t.code,{children:`providerOptions.openCodeCli`}),`, формируя массив аргументов `,c.jsx(t.code,{children:`opencode run --format json`}),` с разделителем `,c.jsx(t.code,{children:`--`}),` перед позиционным prompt.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязанный дескриптор OpenCode CLI`}),` — использует `,c.jsx(t.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'opencode-cli'`}),`, `,c.jsx(t.code,{children:`optionsKey: 'openCodeCli'`}),`, `,c.jsx(t.code,{children:`defaultCommand: 'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сборка аргументов `,c.jsx(t.code,{children:`opencode run --format json`})]}),` — переопределяет `,c.jsx(t.code,{children:`toArgs()`}),` для обоих режимов (`,c.jsx(t.code,{children:`'json'`}),` и `,c.jsx(t.code,{children:`'stream-json'`}),`) и добавляет разделитель `,c.jsx(t.code,{children:`--`}),` перед `,c.jsx(t.code,{children:`promptText`}),` (не дублируя его, если `,c.jsx(t.code,{children:`--`}),` уже передан в `,c.jsx(t.code,{children:`args`}),`), защищая от ошибочного разбора строк с ведущим `,c.jsx(t.code,{children:`-`}),` или `,c.jsx(t.code,{children:`--`}),` как CLI-флагов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная нормализация и иммутабельность`}),` — наследует очистку `,c.jsx(t.code,{children:`command`}),`/`,c.jsx(t.code,{children:`cwd`}),`, фильтрацию `,c.jsx(t.code,{children:`args`}),`, безопасное объединение `,c.jsx(t.code,{children:`env`}),`, проверку `,c.jsx(t.code,{children:`timeoutMs`}),` и поверхностные копии из `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),`, `,c.jsx(t.code,{children:`getEnv()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от инъекций команд`}),` — `,c.jsx(t.code,{children:`toArgs()`}),` строит явный массив `,c.jsx(t.code,{children:`string[]`}),` без участия shell.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiOpenCodeCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера Vercel AI SDK с секцией `,c.jsx(t.code,{children:`openCodeCli`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Возвращает поверхностную копию дополнительных аргументов CLI, если они заданы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Возвращает команду или путь запуска `,c.jsx(t.code,{children:`opencode`}),` (по умолчанию `,c.jsx(t.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Возвращает нормализованную рабочую директорию процесса CLI, если она задана.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Возвращает поверхностную копию `,c.jsx(t.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Возвращает поверхностную копию переменных окружения дочернего процесса, если они настроены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает конечный положительный таймаут выполнения в миллисекундах, если он задан.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Извлекает и применяет настройки из `,c.jsx(t.code,{children:`providerOptions.openCodeCli`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Устанавливает дополнительные аргументы CLI (отфильтровывая нестроковые значения) или очищает их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Устанавливает исполняемую команду CLI (с откатом к `,c.jsx(t.code,{children:`'opencode'`}),` при пустом значении).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Устанавливает путь рабочей директории (обрезая пробелы и сбрасывая пустые значения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Объединяет безопасные строковые переменные окружения с `,c.jsx(t.code,{children:`process.env`}),` или сбрасывает их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Устанавливает конечный положительный таймаут в миллисекундах либо очищает некорректные значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает все параметры конфигурации CLI к значениям по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сборка-аргументов`,children:`Сборка аргументов`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsxs(t.p,{children:[`Формирует полный массив аргументов командной строки для вызова `,c.jsx(t.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(t.code,{children:`'json'`}),` или `,c.jsx(t.code,{children:`'stream-json'`}),`; OpenCode использует `,c.jsx(t.code,{children:`--format json`}),` для обоих).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — идентификатор целевой модели в формате `,c.jsx(t.code,{children:`provider/model`}),` (пропускает `,c.jsx(t.code,{children:`--model`}),`, если строка пуста).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — сериализованный текст prompt, передаваемый позиционным аргументом после `,c.jsx(t.code,{children:`--`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — упорядоченный массив аргументов CLI.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiOpenCodeCliConfig } from '@dxtmisha/ai'

const config = new AiOpenCodeCliConfig({
  openCodeCli: {
    cwd: '/workspace/app',
    args: ['--agent', 'build'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'anthropic/claude-sonnet-4-5', '- Исправь ошибки lint')
// ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--agent', 'build', '--', '- Исправь ошибки lint']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};