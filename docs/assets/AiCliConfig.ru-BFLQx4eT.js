import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCliConfig - Базовый менеджер конфигурации CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicliconfig`,children:`Класс AiCliConfig`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCliConfig`}),` — это `,c.jsx(n.strong,{children:`базовый менеджер конфигурации`}),` для CLI-провайдеров AI. Он извлекает `,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),` из `,c.jsx(n.code,{children:`providerOptions[descriptor.optionsKey]`}),`, защищает состояние от некорректных значений и внешних мутаций, а также собирает безопасный массив аргументов (`,c.jsx(n.code,{children:`toArgs`}),`) для `,c.jsx(n.code,{children:`node:child_process`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение по дескриптору`}),` — читает настройки конкретного провайдера по ключу `,c.jsx(n.code,{children:`descriptor.optionsKey`}),` и использует `,c.jsx(n.code,{children:`descriptor.defaultCommand`}),` по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защитная иммутабельность`}),` — `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),` и `,c.jsx(n.code,{children:`getEnv()`}),` возвращают поверхностные копии, предотвращая изменение внутреннего состояния и общих констант дескриптора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная нормализация`}),` — очищает пустые/пробельные `,c.jsx(n.code,{children:`command`}),` и `,c.jsx(n.code,{children:`cwd`}),`, валидирует конечный положительный `,c.jsx(n.code,{children:`timeoutMs`}),`, отфильтровывает ключи прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) в `,c.jsx(n.code,{children:`env`}),` и строит массив `,c.jsx(n.code,{children:`string[]`}),` без участия shell.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точка расширения флагов`}),` — подклассы могут переопределять `,c.jsx(n.code,{children:`protected toFormatArgs(outputFormat)`}),` или `,c.jsx(n.code,{children:`toArgs(...)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliConfig(
  descriptor: AiCliDescriptor,
  providerOptions?: AiCallOptions['providerOptions']
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера (`,c.jsx(n.code,{children:`providerId`}),`, `,c.jsx(n.code,{children:`displayName`}),`, `,c.jsx(n.code,{children:`optionsKey`}),`, `,c.jsx(n.code,{children:`defaultCommand`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональный объект параметров провайдера Vercel AI SDK.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Возвращает поверхностную копию дополнительных аргументов CLI, если они заданы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Возвращает настроенную команду или путь запуска CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Возвращает нормализованную рабочую директорию процесса CLI, если она задана.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Возвращает поверхностную копию дескриптора метаданных CLI-провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Возвращает поверхностную копию переменных окружения для дочернего процесса, если они настроены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает конечный положительный таймаут выполнения в миллисекундах, если он задан.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Извлекает и применяет настройки из `,c.jsx(n.code,{children:`providerOptions[descriptor.optionsKey]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Устанавливает дополнительные аргументы CLI (фильтруя нестроковые элементы) или сбрасывает их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Устанавливает исполняемую команду CLI (с откатом к `,c.jsx(n.code,{children:`descriptor.defaultCommand`}),` при пустом значении).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Устанавливает путь рабочей директории (обрезая пробелы и сбрасывая пустые строки).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Объединяет безопасные строковые переменные окружения с `,c.jsx(n.code,{children:`process.env`}),` или сбрасывает их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Устанавливает конечный положительный таймаут в миллисекундах или сбрасывает некорректные значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сбрасывает все параметры конфигурации CLI к значениям по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сборка-аргументов`,children:`Сборка аргументов`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsx(n.p,{children:`Формирует упорядоченный массив аргументов для запуска настроенного CLI.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — формат вывода CLI (`,c.jsx(n.code,{children:`'json'`}),` или `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — идентификатор целевой модели (пропускает `,c.jsx(n.code,{children:`--model`}),`, если строка пуста или состоит из пробелов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — сериализованный текст prompt после флага `,c.jsx(n.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — упорядоченный массив аргументов CLI.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliConfig } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiclidescriptor`,children:`AiCliDescriptor`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerId: string`}),` — идентификатор провайдера в метаданных Vercel AI SDK v4 и группе `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayName: string`}),` — человекочитаемое имя CLI для сообщений об ошибках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsKey: string`}),` — ключ в `,c.jsx(n.code,{children:`providerOptions`}),` с настройками конкретного CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultCommand: string`}),` — команда запуска CLI по умолчанию.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};