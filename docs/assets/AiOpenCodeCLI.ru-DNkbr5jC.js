import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiOpenCodeCLI - Оркестратор провайдера OpenCode CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiopencodecli`,children:`Класс AiOpenCodeCLI`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` наследует `,c.jsx(t.code,{children:`AiCli<AiOpenCodeCliConfig, AiOpenCodeCliParser>`}),` и интегрирует OpenCode CLI (`,c.jsx(t.code,{children:`opencode`}),`) как нативную модель `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4. Он лениво объединяет `,c.jsx(t.code,{children:`AiOpenCodeCliConfig`}),`, `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` и `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая композиция подменеджеров`}),` — наследует ленивую архитектуру `,c.jsx(t.code,{children:`AiCli`}),`, создавая сериализатор prompt, менеджер процессов, парсер, непотоковый и потоковый исполнители только при первом обращении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Совместимость с Vercel AI SDK v4`}),` — создаёт объекты `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` (`,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),`) и фабрики `,c.jsx(t.code,{children:`AiProviderFactory`}),` для работы с `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),` и `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`NDJSON-события OpenCode и метрики токенов`}),` — использует `,c.jsx(t.code,{children:`AiOpenCodeCliConfig`}),` (`,c.jsx(t.code,{children:`opencode run --format json -- <prompt>`}),`) и `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),` для разбора `,c.jsx(t.code,{children:`step_start`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`step_finish`}),`, `,c.jsx(t.code,{children:`error`}),` и подсчёта кэша токенов (read/write) и reasoning-токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — задаёт `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`), благодаря чему URL-вложения файлов и изображений передаются напрямую в prompt CLI без предварительного скачивания по сети внутри SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка модели CLI по умолчанию`}),` — при вызове без `,c.jsx(t.code,{children:`modelId`}),` (или с `,c.jsx(t.code,{children:`null`}),`, пустой либо пробельной строкой) автоматически использует модель `,c.jsx(t.code,{children:`opencode`}),`, настроенную по умолчанию (`,c.jsx(t.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiOpenCodeCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера с секцией `,c.jsx(t.code,{children:`openCodeCli`}),` (`,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiOpenCodeCliConfig`}),` — Возвращает менеджер конфигурации `,c.jsx(t.code,{children:`AiOpenCodeCliConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Лениво инициализирует и возвращает непотоковый исполнитель `,c.jsx(t.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiOpenCodeCliParser`}),` — Лениво инициализирует и возвращает парсер вывода `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Лениво инициализирует и возвращает менеджер процессов `,c.jsx(t.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Лениво инициализирует и возвращает потоковый исполнитель `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Проверяет доступность `,c.jsx(t.code,{children:`node:child_process`}),` и возвращает вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика провайдера для `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const cli = new AiOpenCodeCLI({ openCodeCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('openai/gpt-4o-mini')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Создаёт объект `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4 для указанного идентификатора модели (`,c.jsx(t.code,{children:`doGenerate`}),` и `,c.jsx(t.code,{children:`doStream`}),` автоматически инициализируют `,c.jsx(t.code,{children:`node:child_process`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — опциональный идентификатор модели CLI в формате `,c.jsx(t.code,{children:`provider/model`}),` (при отсутствии, `,c.jsx(t.code,{children:`null`}),`, пустой или пробельной строке используется `,c.jsx(t.code,{children:`'default'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(t.code,{children:`LanguageModel`}),` версии v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenCodeCli } from '@dxtmisha/ai'

AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

const ai = new AiSingle({
  provider: 'opencode-cli',
  model: 'openai/gpt-4o-mini',
  options: {
    providerOptions: {
      openCodeCli: { cwd: process.cwd(), timeoutMs: 60000 }
    }
  }
})

const reply = await ai.generate('Опиши структуру репозитория.', false)
`})}),`
`,c.jsx(t.h3,{id:`защищённый-хук-расширения`,children:`Защищённый хук расширения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected createParser(): AiOpenCodeCliParser`}),` — Создаёт и возвращает новый экземпляр `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),` при первом вызове `,c.jsx(t.code,{children:`getParser()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};