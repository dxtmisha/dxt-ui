import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiAntigravityCLI - Оркестратор провайдера Antigravity CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiantigravitycli`,children:`Класс AiAntigravityCLI`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` наследует `,c.jsx(n.code,{children:`AiCli<AiAntigravityCliConfig, AiAntigravityCliParser>`}),` и интегрирует Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`) как нативную модель `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4. Он лениво объединяет `,c.jsx(n.code,{children:`AiAntigravityCliConfig`}),`, `,c.jsx(n.code,{children:`AiAntigravityCliParser`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` и `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая композиция подменеджеров`}),` — наследует ленивую архитектуру `,c.jsx(n.code,{children:`AiCli`}),`, создавая сериализатор prompt, менеджер процессов, парсер, непотоковый и потоковый исполнители только при первом обращении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Совместимость с Vercel AI SDK v4`}),` — создаёт объекты `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` (`,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),`) и фабрики `,c.jsx(n.code,{children:`AiProviderFactory`}),` для работы с `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),` и `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямая передача HTTP(S) ссылок`}),` — задаёт `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`), благодаря чему URL-вложения файлов и изображений передаются напрямую в prompt CLI без предварительного скачивания по сети внутри SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка модели CLI по умолчанию`}),` — при вызове без `,c.jsx(n.code,{children:`modelId`}),` (или с пустой/пробельной строкой) автоматически использует модель `,c.jsx(n.code,{children:`agy`}),`, настроенную по умолчанию (`,c.jsx(n.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiAntigravityCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — опциональные параметры провайдера с секцией `,c.jsx(n.code,{children:`antigravity`}),` (`,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-менеджерам`,children:`Доступ к менеджерам`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiAntigravityCliConfig`}),` — Возвращает менеджер конфигурации `,c.jsx(n.code,{children:`AiAntigravityCliConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Лениво инициализирует и возвращает непотоковый исполнитель `,c.jsx(n.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiAntigravityCliParser`}),` — Лениво инициализирует и возвращает парсер вывода `,c.jsx(n.code,{children:`AiAntigravityCliParser`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Лениво инициализирует и возвращает менеджер процессов `,c.jsx(n.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Лениво инициализирует и возвращает сериализатор `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Лениво инициализирует и возвращает потоковый исполнитель `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`создание-провайдера-и-модели`,children:`Создание провайдера и модели`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Проверяет доступность `,c.jsx(n.code,{children:`node:child_process`}),` и возвращает вызываемую фабрику `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — функция-фабрика провайдера для `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cli = new AiAntigravityCLI({ antigravity: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('gemini-4-hydrogen')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Создаёт объект `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4 для указанного идентификатора модели (`,c.jsx(n.code,{children:`doGenerate`}),` и `,c.jsx(n.code,{children:`doStream`}),` автоматически инициализируют `,c.jsx(n.code,{children:`node:child_process`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string = ''`}),` — идентификатор модели CLI (по умолчанию `,c.jsx(n.code,{children:`''`}),` — модель `,c.jsx(n.code,{children:`agy`}),` по умолчанию).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — экземпляр `,c.jsx(n.code,{children:`LanguageModel`}),` версии v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'

AiProviders.add('antigravity', aiProviderAntigravity)

const ai = new AiSingle({
  provider: 'antigravity',
  model: 'gemini-4-hydrogen',
  options: {
    providerOptions: {
      antigravity: { cwd: process.cwd(), timeoutMs: 60000 }
    }
  }
})

const reply = await ai.generate('Опиши структуру репозитория.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};