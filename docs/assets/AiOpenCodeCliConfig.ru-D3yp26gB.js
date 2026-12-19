import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiOpenCodeCliConfig - Менеджер конфигурации OpenCode CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiopencodecliconfig`,children:`Класс AiOpenCodeCliConfig`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiOpenCodeCliConfig`}),` наследует `,c.jsx(n.code,{children:`AiCliConfig`}),` и управляет параметрами запуска дочернего процесса OpenCode CLI (`,c.jsx(n.code,{children:`opencode`}),`) — `,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),`, извлекаемыми из `,c.jsx(n.code,{children:`providerOptions.openCodeCli`}),`, формируя массив аргументов `,c.jsx(n.code,{children:`opencode run --format json`}),` с разделителем `,c.jsx(n.code,{children:`--`}),` перед позиционным prompt.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Привязанный дескриптор OpenCode CLI`}),` — использует `,c.jsx(n.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'opencode-cli'`}),`, `,c.jsx(n.code,{children:`optionsKey: 'openCodeCli'`}),`, `,c.jsx(n.code,{children:`defaultCommand: 'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сборка аргументов `,c.jsx(n.code,{children:`opencode run --format json`})]}),` — переопределяет `,c.jsx(n.code,{children:`toArgs()`}),` для обоих режимов (`,c.jsx(n.code,{children:`'json'`}),` и `,c.jsx(n.code,{children:`'stream-json'`}),`) и добавляет разделитель `,c.jsx(n.code,{children:`--`}),` перед `,c.jsx(n.code,{children:`promptText`}),` (не дублируя его, если `,c.jsx(n.code,{children:`--`}),` уже передан в `,c.jsx(n.code,{children:`args`}),`), защищая от ошибочного разбора строк с ведущим `,c.jsx(n.code,{children:`-`}),` или `,c.jsx(n.code,{children:`--`}),` как CLI-флагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная нормализация и иммутабельность`}),` — наследует очистку `,c.jsx(n.code,{children:`command`}),`/`,c.jsx(n.code,{children:`cwd`}),`, фильтрацию `,c.jsx(n.code,{children:`args`}),`, безопасное объединение `,c.jsx(n.code,{children:`env`}),`, проверку `,c.jsx(n.code,{children:`timeoutMs`}),` и поверхностные копии из `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),`, `,c.jsx(n.code,{children:`getEnv()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от инъекций команд`}),` — `,c.jsx(n.code,{children:`toArgs()`}),` строит явный массив `,c.jsx(n.code,{children:`string[]`}),` без участия shell.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiOpenCodeCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера Vercel AI SDK с секцией `,c.jsx(n.code,{children:`openCodeCli`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Возвращает поверхностную копию дополнительных аргументов CLI, если они заданы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Возвращает команду или путь запуска `,c.jsx(n.code,{children:`opencode`}),` (по умолчанию `,c.jsx(n.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Возвращает нормализованную рабочую директорию процесса CLI, если она задана.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Возвращает поверхностную копию `,c.jsx(n.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Возвращает поверхностную копию переменных окружения дочернего процесса, если они настроены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает конечный положительный таймаут выполнения в миллисекундах, если он задан.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Извлекает и применяет настройки из `,c.jsx(n.code,{children:`providerOptions.openCodeCli`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Устанавливает дополнительные аргументы CLI (отфильтровывая нестроковые значения) или очищает их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Устанавливает исполняемую команду CLI (с откатом к `,c.jsx(n.code,{children:`'opencode'`}),` при пустом значении).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Устанавливает путь рабочей директории (обрезая пробелы и сбрасывая пустые значения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Объединяет безопасные строковые переменные окружения с `,c.jsx(n.code,{children:`process.env`}),` или сбрасывает их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Устанавливает конечный положительный таймаут в миллисекундах либо очищает некорректные значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сбрасывает все параметры конфигурации CLI к значениям по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сборка-аргументов`,children:`Сборка аргументов`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsxs(n.p,{children:[`Формирует полный массив аргументов командной строки для вызова `,c.jsx(n.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(n.code,{children:`'json'`}),` или `,c.jsx(n.code,{children:`'stream-json'`}),`; OpenCode использует `,c.jsx(n.code,{children:`--format json`}),` для обоих).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — идентификатор целевой модели в формате `,c.jsx(n.code,{children:`provider/model`}),` (пропускает `,c.jsx(n.code,{children:`--model`}),`, если строка пуста).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — сериализованный текст prompt, передаваемый позиционным аргументом после `,c.jsx(n.code,{children:`--`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — упорядоченный массив аргументов CLI.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenCodeCliConfig } from '@dxtmisha/ai'

const config = new AiOpenCodeCliConfig({
  openCodeCli: {
    cwd: '/workspace/app',
    args: ['--agent', 'build'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'anthropic/claude-sonnet-4-5', '- Исправь ошибки lint')
// ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--agent', 'build', '--', '- Исправь ошибки lint']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};