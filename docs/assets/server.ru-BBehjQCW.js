import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/4. Использование на сервере и прокси`}),`
`,c.jsx(n.h1,{id:`использование-на-сервере-и-браузерный-прокси`,children:`Использование на сервере и браузерный прокси`}),`
`,c.jsxs(n.p,{children:[`Никогда не храните API-ключи провайдеров (`,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`, `,c.jsx(n.code,{children:`ANTHROPIC_API_KEY`}),` и т.д.) и закрытые системные промпты в клиентском бандле. Выполняйте обращения к LLM на сервере, а браузерные клиенты (`,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),`) подключайте через `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` (`,c.jsx(n.code,{children:`AiEndpoint`}),`).`]}),`
`,c.jsx(n.h2,{id:`1-изоляция-запросов-на-сервере`,children:`1. Изоляция запросов на сервере`}),`
`,c.jsxs(n.p,{children:[`Регистрируйте обёртки провайдеров `,c.jsx(n.strong,{children:`один раз`}),` при старте сервера, а экземпляры `,c.jsx(n.code,{children:`AiSingle`}),` или `,c.jsx(n.code,{children:`AiChat`}),` создавайте `,c.jsx(n.strong,{children:`на каждый HTTP-запрос`}),`, чтобы параллельные пользователи не делили общую историю, промпты или вложения:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/plugins/ai.ts (выполняется один раз при старте)
import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(n.h2,{id:`2-серверный-api-маршрут-json--потоковый-sse`,children:`2. Серверный API-маршрут (JSON + потоковый SSE)`}),`
`,c.jsxs(n.p,{children:[`Пример ниже совместим с Nitro, H3 и любым Web Fetch обработчиком (`,c.jsx(n.code,{children:`Request`}),`/`,c.jsx(n.code,{children:`Response`}),`) и соответствует стандартному протоколу `,c.jsx(n.code,{children:`AiEndpoint`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/api/chat.post.ts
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

  ai.getPrompt().set('Ты полезный продуктовый ассистент.')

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
`,c.jsxs(n.h2,{id:`3-подключение-браузерного-клиента-aiproviderendpoint`,children:[`3. Подключение браузерного клиента (`,c.jsx(n.code,{children:`aiProviderEndpoint`}),`)`]}),`
`,c.jsxs(n.p,{children:[`На фронтенде зарегистрируйте `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` и направьте `,c.jsx(n.code,{children:`AiSingle`}),` или `,c.jsx(n.code,{children:`AiChat`}),` на `,c.jsx(n.code,{children:`/api/chat`}),`. В клиентском коде нет никаких секретных ключей:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// client/chat.ts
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
`,c.jsxs(n.h2,{id:`4-nodejs-cli-agent-sdk-и-designconfigjson`,children:[`4. Node.js CLI, Agent SDK и `,c.jsx(n.code,{children:`design.config.json`})]}),`
`,c.jsx(n.p,{children:`Для скриптов сборки, кодогенераторов и серверных воркеров в Node.js:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локальные CLI-провайдеры`}),` (`,c.jsx(n.code,{children:`aiProviderClaudeCli`}),`, `,c.jsx(n.code,{children:`aiProviderAntigravity`}),`, `,c.jsx(n.code,{children:`aiProviderCodexCli`}),`, `,c.jsx(n.code,{children:`aiProviderGeminiCli`}),` и др.) запускают локальные бинарники через `,c.jsx(n.code,{children:`node:child_process`}),` с поддержкой `,c.jsx(n.code,{children:`timeoutMs`}),` и отмены по `,c.jsx(n.code,{children:`AbortSignal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(n.code,{children:`aiProviderClaudeAgent`}),`) запускает `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` с настройками песочницы `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`permissionMode`}),` и `,c.jsx(n.code,{children:`disallowedTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация из конфига проекта`}),` (`,c.jsx(n.code,{children:`createAiByConfig()`}),` из `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`) считывает `,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),` и `,c.jsx(n.code,{children:`aiConfig`}),` из `,c.jsx(n.code,{children:`design.config.json`}),`:`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('antigravity-cli', aiProviderAntigravity)

const ai = createAiByConfig()
const result = await ai.generateResult('Сформируй список изменений по git log.', false)
`})}),`
`,c.jsx(n.h2,{id:`чек-лист-безопасности-на-сервере`,children:`Чек-лист безопасности на сервере`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Храните ключи только на сервере`}),` — передавайте API-ключи через переменные окружения на бэкенде; в браузере используйте `,c.jsx(n.code,{children:`aiProviderEndpoint`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолируйте экземпляры по запросам`}),` — не храните общий `,c.jsx(n.code,{children:`AiChat`}),` в глобальной переменной модуля на SSR/API-сервере.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Пробрасывайте `,c.jsx(n.code,{children:`request.signal`})]}),` — передавайте `,c.jsx(n.code,{children:`request.signal`}),` в `,c.jsx(n.code,{children:`generateResult`}),` / `,c.jsx(n.code,{children:`generateFullStream`}),`, чтобы разрыв HTTP-соединения немедленно прерывал генерацию и дочерние CLI-процессы.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Передавайте `,c.jsx(n.code,{children:`exitOnError: false`})]}),` — чтобы ошибки внешнего провайдера не завершали процесс сервера через `,c.jsx(n.code,{children:`process.exit()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};