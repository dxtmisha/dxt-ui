import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/4. Использование на сервере и прокси`}),`
`,c.jsx(t.h1,{id:`использование-на-сервере-и-браузерный-прокси`,children:`Использование на сервере и браузерный прокси`}),`
`,c.jsxs(t.p,{children:[`Никогда не храните API-ключи провайдеров (`,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`, `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),` и т.д.) и закрытые системные промпты в клиентском бандле. Выполняйте обращения к LLM на сервере, а браузерные клиенты (`,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),`) подключайте через `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` (`,c.jsx(t.code,{children:`AiEndpoint`}),`).`]}),`
`,c.jsx(t.h2,{id:`1-изоляция-запросов-на-сервере`,children:`1. Изоляция запросов на сервере`}),`
`,c.jsxs(t.p,{children:[`Регистрируйте обёртки провайдеров `,c.jsx(t.strong,{children:`один раз`}),` при старте сервера, а экземпляры `,c.jsx(t.code,{children:`AiSingle`}),` или `,c.jsx(t.code,{children:`AiChat`}),` создавайте `,c.jsx(t.strong,{children:`на каждый HTTP-запрос`}),`, чтобы параллельные пользователи не делили общую историю, промпты или вложения:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/ai.ts (выполняется один раз при старте)
import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(t.h2,{id:`2-серверный-api-маршрут-json--потоковый-sse`,children:`2. Серверный API-маршрут (JSON + потоковый SSE)`}),`
`,c.jsxs(t.p,{children:[`Пример ниже совместим с Nitro, H3 и любым Web Fetch обработчиком (`,c.jsx(t.code,{children:`Request`}),`/`,c.jsx(t.code,{children:`Response`}),`) и соответствует стандартному протоколу `,c.jsx(t.code,{children:`AiEndpoint`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/api/chat.post.ts
import { AiSingle } from '@dxtmisha/ai'
import type { AiEndpointRequestPayload } from '@dxtmisha/ai'

export default async function handler(request: Request): Promise<Response> {
  const payload = await request.json() as AiEndpointRequestPayload

  const ai = new AiSingle({
    provider: 'openai',
    key: process.env.OPENAI_API_KEY,
    model: payload.model && payload.model !== 'default' ? payload.model : 'gpt-4o-mini',
    logger: false
  })

  ai.getPrompt().add('Ты полезный продуктовый ассистент.')

  // Передайте текст запроса (или преобразуйте payload.prompt под ваш формат)
  const userText = JSON.stringify(payload.prompt)

  // Непотоковый JSON-ответ
  if (!payload.stream) {
    const result = await ai.generateResult(userText, false, request.signal)

    if (result.status !== 'success') {
      return Response.json({ error: String(result.error ?? 'Ошибка генерации') }, { status: 500 })
    }

    return Response.json({
      text: result.text,
      finishReason: result.finishReason,
      usage: result.usage
    })
  }

  // Потоковый SSE-ответ (\`text/event-stream\`)
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of ai.generateFullStream(userText, request.signal)) {
          if (event.type === 'text') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ type: 'text', text: event.text })}\\n\\n\`))
          } else if (event.type === 'reasoning') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ type: 'reasoning', text: event.text })}\\n\\n\`))
          } else if (event.type === 'finish') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({
              type: 'finish',
              finishReason: event.result.finishReason,
              usage: event.result.usage
            })}\\n\\n\`))
          } else if (event.type === 'error') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({
              type: 'error',
              error: String(event.error)
            })}\\n\\n\`))
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\\n\\n'))
      } finally {
        controller.close()
      }
    }
  })

  return new Response(stream, {
    headers: {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform'
    }
  })
}
`})}),`
`,c.jsxs(t.h2,{id:`3-подключение-браузерного-клиента-aiproviderendpoint`,children:[`3. Подключение браузерного клиента (`,c.jsx(t.code,{children:`aiProviderEndpoint`}),`)`]}),`
`,c.jsxs(t.p,{children:[`На фронтенде зарегистрируйте `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` и направьте `,c.jsx(t.code,{children:`AiSingle`}),` или `,c.jsx(t.code,{children:`AiChat`}),` на `,c.jsx(t.code,{children:`/api/chat`}),`. В клиентском коде нет никаких секретных ключей:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// client/chat.ts
import { AiChat, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)

const chat = new AiChat({
  provider: 'endpoint',
  model: 'gpt-4o-mini',
  baseURL: '/api/chat',
  logger: false,
  options: {
    providerOptions: {
      endpoint: {
        credentials: 'include',
        headers: { 'x-client-version': '1.0.0' }
      }
    }
  }
})

for await (const chunk of chat.sendStream('Привет из браузера!')) {
  // Добавляйте чанк в реактивное состояние UI
  console.log(chunk)
}
`})}),`
`,c.jsxs(t.h2,{id:`4-nodejs-cli-agent-sdk-и-designconfigjson`,children:[`4. Node.js CLI, Agent SDK и `,c.jsx(t.code,{children:`design.config.json`})]}),`
`,c.jsx(t.p,{children:`Для скриптов сборки, кодогенераторов и серверных воркеров в Node.js:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локальные CLI-провайдеры`}),` (`,c.jsx(t.code,{children:`aiProviderClaudeCli`}),`, `,c.jsx(t.code,{children:`aiProviderAntigravity`}),`, `,c.jsx(t.code,{children:`aiProviderCodexCli`}),`, `,c.jsx(t.code,{children:`aiProviderGeminiCli`}),` и др.) запускают локальные бинарники через `,c.jsx(t.code,{children:`node:child_process`}),` с поддержкой `,c.jsx(t.code,{children:`timeoutMs`}),` и отмены по `,c.jsx(t.code,{children:`AbortSignal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(t.code,{children:`aiProviderClaudeAgent`}),`) запускает `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` с настройками песочницы `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`permissionMode`}),` и `,c.jsx(t.code,{children:`disallowedTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация из конфига проекта`}),` (`,c.jsx(t.code,{children:`createAiByConfig()`}),` из `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`) считывает `,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),` и `,c.jsx(t.code,{children:`aiConfig`}),` из `,c.jsx(t.code,{children:`design.config.json`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('antigravity-cli', aiProviderAntigravity)

const ai = createAiByConfig()
const result = await ai.generateResult('Сформируй список изменений по git log.', false)
`})}),`
`,c.jsx(t.h2,{id:`чек-лист-безопасности-на-сервере`,children:`Чек-лист безопасности на сервере`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Храните ключи только на сервере`}),` — передавайте API-ключи через переменные окружения на бэкенде; в браузере используйте `,c.jsx(t.code,{children:`aiProviderEndpoint`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолируйте экземпляры по запросам`}),` — не храните общий `,c.jsx(t.code,{children:`AiChat`}),` в глобальной переменной модуля на SSR/API-сервере.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Пробрасывайте `,c.jsx(t.code,{children:`request.signal`})]}),` — передавайте `,c.jsx(t.code,{children:`request.signal`}),` в `,c.jsx(t.code,{children:`generateResult`}),` / `,c.jsx(t.code,{children:`generateFullStream`}),`, чтобы разрыв HTTP-соединения немедленно прерывал генерацию и дочерние CLI-процессы.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Передавайте `,c.jsx(t.code,{children:`exitOnError: false`})]}),` — чтобы ошибки внешнего провайдера не завершали процесс сервера через `,c.jsx(t.code,{children:`process.exit()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};