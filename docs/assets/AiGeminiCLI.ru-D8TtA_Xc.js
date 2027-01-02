import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiGeminiCLI - Оркестратор провайдера Google Gemini CLI`}),`
`,c.jsx(t.h1,{id:`класс-aigeminicli`,children:`Класс AiGeminiCLI`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiGeminiCLI`}),` наследует `,c.jsx(t.code,{children:`AiCli<AiGeminiCliConfig, AiGeminiCliParser>`}),` и интегрирует Google Gemini CLI (`,c.jsx(t.code,{children:`gemini`}),`) как нативную модель `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4. Он лениво объединяет `,c.jsx(t.code,{children:`AiGeminiCliConfig`}),`, `,c.jsx(t.code,{children:`AiGeminiCliParser`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` и `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая композиция подменеджеров`}),` — наследует ленивую архитектуру `,c.jsx(t.code,{children:`AiCli`}),`, создавая сериализатор prompt, менеджер процессов, парсер, непотоковый и потоковый исполнители только при первом обращении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Совместимость с Vercel AI SDK v4`}),` — создаёт объекты `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` (`,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),`) и фабрики `,c.jsx(t.code,{children:`AiProviderFactory`}),` для работы с `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),` и `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Потоковый NDJSON-вывод и многоформатные метрики токенов`}),` — использует `,c.jsx(t.code,{children:`AiGeminiCliConfig`}),` (`,c.jsx(t.code,{children:`--output-format json`}),` / `,c.jsx(t.code,{children:`--output-format stream-json`}),`) и `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` для разбора событий `,c.jsx(t.code,{children:`init`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`error`}),` и `,c.jsx(t.code,{children:`result`}),` с нормализацией плоских `,c.jsx(t.code,{children:`stats`}),`, `,c.jsx(t.code,{children:`stats.tokens`}),` и `,c.jsx(t.code,{children:`stats.models`}),` (включая кэшированные и reasoning-токены `,c.jsx(t.code,{children:`thoughts`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — задаёт `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`), благодаря чему URL-вложения файлов и изображений передаются напрямую в prompt CLI без предварительного скачивания по сети внутри SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка модели CLI по умолчанию`}),` — при вызове без `,c.jsx(t.code,{children:`modelId`}),` (или с `,c.jsx(t.code,{children:`null`}),`, пустой либо пробельной строкой) автоматически использует модель `,c.jsx(t.code,{children:`gemini`}),`, настроенную по умолчанию (`,c.jsx(t.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiGeminiCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера с секцией `,c.jsx(t.code,{children:`geminiCli`}),` (`,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiGeminiCliConfig`}),` — Возвращает менеджер конфигурации `,c.jsx(t.code,{children:`AiGeminiCliConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Лениво инициализирует и возвращает непотоковый исполнитель `,c.jsx(t.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiGeminiCliParser`}),` — Лениво инициализирует и возвращает парсер вывода `,c.jsx(t.code,{children:`AiGeminiCliParser`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Лениво инициализирует и возвращает менеджер процессов `,c.jsx(t.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Лениво инициализирует и возвращает потоковый исполнитель `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Проверяет доступность `,c.jsx(t.code,{children:`node:child_process`}),` и возвращает вызываемую фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика провайдера для `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const cli = new AiGeminiCLI({ geminiCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('gemini-2.5-pro')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Создаёт объект `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4 для указанного идентификатора модели (`,c.jsx(t.code,{children:`doGenerate`}),` и `,c.jsx(t.code,{children:`doStream`}),` автоматически инициализируют `,c.jsx(t.code,{children:`node:child_process`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — опциональный идентификатор модели CLI (при отсутствии, `,c.jsx(t.code,{children:`null`}),`, пустой или пробельной строке используется `,c.jsx(t.code,{children:`'default'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(t.code,{children:`LanguageModel`}),` версии v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = new AiSingle({
  provider: 'gemini-cli',
  model: 'gemini-2.5-pro',
  options: {
    providerOptions: {
      geminiCli: { cwd: process.cwd(), timeoutMs: 60000 }
    }
  }
})

const reply = await ai.generate('Опиши структуру репозитория.', false)
`})}),`
`,c.jsx(t.h3,{id:`защищённый-хук-расширения`,children:`Защищённый хук расширения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected createParser(): AiGeminiCliParser`}),` — Создаёт и возвращает новый экземпляр `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` при первом вызове `,c.jsx(t.code,{children:`getParser()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};