import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiGeminiCLI - Оркестратор провайдера Google Gemini CLI`}),`
`,c.jsx(n.h1,{id:`класс-aigeminicli`,children:`Класс AiGeminiCLI`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiGeminiCLI`}),` наследует `,c.jsx(n.code,{children:`AiCli<AiGeminiCliConfig, AiGeminiCliParser>`}),` и интегрирует Google Gemini CLI (`,c.jsx(n.code,{children:`gemini`}),`) как нативную модель `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4. Он лениво объединяет `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),`, `,c.jsx(n.code,{children:`AiGeminiCliParser`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` и `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая композиция подменеджеров`}),` — наследует ленивую архитектуру `,c.jsx(n.code,{children:`AiCli`}),`, создавая сериализатор prompt, менеджер процессов, парсер, непотоковый и потоковый исполнители только при первом обращении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Совместимость с Vercel AI SDK v4`}),` — создаёт объекты `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` (`,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),`) и фабрики `,c.jsx(n.code,{children:`AiProviderFactory`}),` для работы с `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),` и `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Потоковый NDJSON-вывод и многоформатные метрики токенов`}),` — использует `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),` (`,c.jsx(n.code,{children:`--output-format json`}),` / `,c.jsx(n.code,{children:`--output-format stream-json`}),`) и `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` для разбора событий `,c.jsx(n.code,{children:`init`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`error`}),` и `,c.jsx(n.code,{children:`result`}),` с нормализацией плоских `,c.jsx(n.code,{children:`stats`}),`, `,c.jsx(n.code,{children:`stats.tokens`}),` и `,c.jsx(n.code,{children:`stats.models`}),` (включая кэшированные и reasoning-токены `,c.jsx(n.code,{children:`thoughts`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — задаёт `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`), благодаря чему URL-вложения файлов и изображений передаются напрямую в prompt CLI без предварительного скачивания по сети внутри SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка модели CLI по умолчанию`}),` — при вызове без `,c.jsx(n.code,{children:`modelId`}),` (или с `,c.jsx(n.code,{children:`null`}),`, пустой либо пробельной строкой) автоматически использует модель `,c.jsx(n.code,{children:`gemini`}),`, настроенную по умолчанию (`,c.jsx(n.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiGeminiCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера с секцией `,c.jsx(n.code,{children:`geminiCli`}),` (`,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiGeminiCliConfig`}),` — Возвращает менеджер конфигурации `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Лениво инициализирует и возвращает непотоковый исполнитель `,c.jsx(n.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiGeminiCliParser`}),` — Лениво инициализирует и возвращает парсер вывода `,c.jsx(n.code,{children:`AiGeminiCliParser`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Лениво инициализирует и возвращает менеджер процессов `,c.jsx(n.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Лениво инициализирует и возвращает потоковый исполнитель `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Проверяет доступность `,c.jsx(n.code,{children:`node:child_process`}),` и возвращает вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика провайдера для `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cli = new AiGeminiCLI({ geminiCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('gemini-2.5-pro')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Создаёт объект `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4 для указанного идентификатора модели (`,c.jsx(n.code,{children:`doGenerate`}),` и `,c.jsx(n.code,{children:`doStream`}),` автоматически инициализируют `,c.jsx(n.code,{children:`node:child_process`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — опциональный идентификатор модели CLI (при отсутствии, `,c.jsx(n.code,{children:`null`}),`, пустой или пробельной строке используется `,c.jsx(n.code,{children:`'default'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(n.code,{children:`LanguageModel`}),` версии v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'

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
`,c.jsx(n.h3,{id:`защищённый-хук-расширения`,children:`Защищённый хук расширения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected createParser(): AiGeminiCliParser`}),` — Создаёт и возвращает новый экземпляр `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` при первом вызове `,c.jsx(n.code,{children:`getParser()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};