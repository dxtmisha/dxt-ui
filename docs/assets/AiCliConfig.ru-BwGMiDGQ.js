import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCliConfig - Базовый менеджер конфигурации CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicliconfig`,children:`Класс AiCliConfig`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCliConfig`}),` — это `,c.jsx(t.strong,{children:`базовый менеджер конфигурации`}),` для CLI-провайдеров AI. Он извлекает `,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),` из `,c.jsx(t.code,{children:`providerOptions[descriptor.optionsKey]`}),`, защищает состояние от некорректных значений и внешних мутаций, а также собирает безопасный массив аргументов (`,c.jsx(t.code,{children:`toArgs`}),`) для `,c.jsx(t.code,{children:`node:child_process`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение по дескриптору`}),` — читает настройки конкретного провайдера по ключу `,c.jsx(t.code,{children:`descriptor.optionsKey`}),` и использует `,c.jsx(t.code,{children:`descriptor.defaultCommand`}),` по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитная иммутабельность`}),` — `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),` и `,c.jsx(t.code,{children:`getEnv()`}),` возвращают поверхностные копии, предотвращая изменение внутреннего состояния и общих констант дескриптора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная нормализация`}),` — очищает пустые/пробельные `,c.jsx(t.code,{children:`command`}),` и `,c.jsx(t.code,{children:`cwd`}),`, валидирует конечный положительный `,c.jsx(t.code,{children:`timeoutMs`}),`, отфильтровывает ключи прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) в `,c.jsx(t.code,{children:`env`}),` и строит массив `,c.jsx(t.code,{children:`string[]`}),` без участия shell.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Точка расширения флагов`}),` — подклассы могут переопределять `,c.jsx(t.code,{children:`protected toFormatArgs(outputFormat)`}),` или `,c.jsx(t.code,{children:`toArgs(...)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliConfig(
  descriptor: AiCliDescriptor,
  providerOptions?: AiCallOptions['providerOptions']
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера (`,c.jsx(t.code,{children:`providerId`}),`, `,c.jsx(t.code,{children:`displayName`}),`, `,c.jsx(t.code,{children:`optionsKey`}),`, `,c.jsx(t.code,{children:`defaultCommand`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональный объект параметров провайдера Vercel AI SDK.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Возвращает поверхностную копию дополнительных аргументов CLI, если они заданы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Возвращает настроенную команду или путь запуска CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Возвращает нормализованную рабочую директорию процесса CLI, если она задана.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Возвращает поверхностную копию дескриптора метаданных CLI-провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Возвращает поверхностную копию переменных окружения для дочернего процесса, если они настроены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает конечный положительный таймаут выполнения в миллисекундах, если он задан.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Извлекает и применяет настройки из `,c.jsx(t.code,{children:`providerOptions[descriptor.optionsKey]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Устанавливает дополнительные аргументы CLI (фильтруя нестроковые элементы) или сбрасывает их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Устанавливает исполняемую команду CLI (с откатом к `,c.jsx(t.code,{children:`descriptor.defaultCommand`}),` при пустом значении).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Устанавливает путь рабочей директории (обрезая пробелы и сбрасывая пустые строки).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Объединяет безопасные строковые переменные окружения с `,c.jsx(t.code,{children:`process.env`}),` или сбрасывает их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Устанавливает конечный положительный таймаут в миллисекундах или сбрасывает некорректные значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает все параметры конфигурации CLI к значениям по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сборка-аргументов`,children:`Сборка аргументов`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsx(t.p,{children:`Формирует упорядоченный массив аргументов для запуска настроенного CLI.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(t.code,{children:`'json'`}),` или `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — идентификатор целевой модели (пропускает `,c.jsx(t.code,{children:`--model`}),`, если строка пуста или состоит из пробелов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — сериализованный текст prompt после флага `,c.jsx(t.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — упорядоченный массив аргументов CLI.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliConfig } from '@dxtmisha/ai'

const config = new AiCliConfig(
  {
    providerId: 'custom-cli',
    displayName: 'Custom CLI',
    optionsKey: 'customCli',
    defaultCommand: 'custom-cli'
  },
  {
    customCli: {
      cwd: '/workspace/app',
      args: ['--no-color'],
      timeoutMs: 30000
    }
  }
)

const argv = config.toArgs('json', 'model-v1', 'Опиши изменения')
// ['--output-format', 'json', '--model', 'model-v1', '--no-color', '-p', 'Опиши изменения']
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiclidescriptor`,children:`AiCliDescriptor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerId: string`}),` — идентификатор провайдера в метаданных Vercel AI SDK v4 и группе `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayName: string`}),` — человекочитаемое имя CLI для сообщений об ошибках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`optionsKey: string`}),` — ключ в `,c.jsx(t.code,{children:`providerOptions`}),` с настройками конкретного CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultCommand: string`}),` — команда запуска CLI по умолчанию.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};