import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/3. Чат и диалоги (AiChat)`}),`
`,c.jsxs(t.h1,{id:`чат-и-диалоги-aichat`,children:[`Чат и диалоги (`,c.jsx(t.code,{children:`AiChat`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Используйте `,c.jsx(t.code,{children:`AiChat`}),` для многошаговых диалогов с сохранением контекста. Класс автоматически добавляет сообщения пользователя и ассистента в историю, поддерживает потоковую генерацию, управляет политиками конкурентности и корректно очищает отменённые или завершившиеся ошибкой ходы.`]}),`
`,c.jsx(t.h2,{id:`базовый-диалог`,children:`Базовый диалог`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  maxMessages: 40,
  concurrency: 'queue',
  logger: false
})

chat.getPrompt().add('Ты полезный ассистент разработчика.')

const first = await chat.send('Привет! Меня зовут Алекс.')
const second = await chat.send('Как меня зовут?') // Помнит «Алекс»
`})}),`
`,c.jsxs(t.h2,{id:`потоковые-ответы-в-чате-sendstream-и-sendfullstream`,children:[`Потоковые ответы в чате (`,c.jsx(t.code,{children:`sendStream`}),` и `,c.jsx(t.code,{children:`sendFullStream`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Напиши короткий debounce на TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(t.p,{children:[`Для типизированных событий потока (`,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`finish`}),`, `,c.jsx(t.code,{children:`error`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Добавь поддержку AbortSignal.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'tool-call') {
    console.log('Вызван инструмент:', event.toolName)
  } else if (event.type === 'finish') {
    console.log('\\nТокены хода:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`политики-конкурентности-concurrency`,children:[`Политики конкурентности (`,c.jsx(t.code,{children:`concurrency`}),`)`]}),`
`,c.jsx(t.p,{children:`Определяют поведение при запуске нового хода, пока предыдущий ещё выполняется:`}),`
`,c.jsxs(t.p,{children:[`| Политика | Поведение |
| :--- | :--- |
| `,c.jsx(t.code,{children:`'reject'`}),` `,c.jsx(t.em,{children:`(по умолчанию)`}),` | Немедленно отклоняет перекрывающийся ход (`,c.jsx(t.code,{children:`status: 'error'`}),`). |
| `,c.jsx(t.code,{children:`'queue'`}),` | Выстраивает ходы в очередь FIFO; каждый следующий ждёт завершения предыдущего. |
| `,c.jsx(t.code,{children:`'abort-previous'`}),` | Отменяет текущий активный ход и сразу запускает новый. |
| `,c.jsx(t.code,{children:`'allow'`}),` | Разрешает параллельное выполнение (каждый поток изолированно фиксирует свой итог). |`]}),`
`,c.jsxs(t.h2,{id:`отмена-активного-и-ожидающих-ходов-abort`,children:[`Отмена активного и ожидающих ходов (`,c.jsx(t.code,{children:`abort`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Вызов `,c.jsx(t.code,{children:`chat.abort()`}),` отменяет текущий выполняемый запрос и все ходы, ожидающие в очереди `,c.jsx(t.code,{children:`'queue'`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pending = chat.sendResult('Сгенерируй подробный отчёт...')

// Пользователь нажал «Остановить»
chat.abort()

const result = await pending
// result.status === 'aborted'
`})}),`
`,c.jsx(t.h2,{id:`управление-и-сохранение-истории`,children:`Управление и сохранение истории`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Получить текущую историю сообщений (ModelMessage[])
const history = chat.getMessages().getList()

// Сохранить в БД или localStorage
const serialized = JSON.stringify(history)

// Восстановить в новой сессии
const restoredChat = new AiChat({
  provider: 'claude',
  model: 'claude-sonnet-4-5',
  history: JSON.parse(serialized),
  logger: false
})

// Очистить только историю сообщений (системный промпт и инструменты сохраняются)
restoredChat.clearHistory()

// Полный сброс (история, вложения, промпт и контекст)
restoredChat.reset()
`})}),`
`,c.jsx(t.h2,{id:`вложения-на-один-ход`,children:`Вложения на один ход`}),`
`,c.jsxs(t.p,{children:[`Изображения и файлы, добавленные через `,c.jsx(t.code,{children:`getImages()`}),` / `,c.jsx(t.code,{children:`getFiles()`}),` перед `,c.jsx(t.code,{children:`send()`}),` или `,c.jsx(t.code,{children:`sendStream()`}),`, прикрепляются к текущему ходу и автоматически очищаются после отправки, чтобы не дублироваться в следующих сообщениях:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`chat.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/error-dialog.png'
})

const diagnosis = await chat.send('Почему диалог смещён?')
// Следующий ход отправит только текст; изображение уже сохранено в истории
const followUp = await chat.send('Дай CSS-исправление.')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};