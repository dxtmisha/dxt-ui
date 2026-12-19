import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/3. Чат и диалоги (AiChat)`}),`
`,c.jsxs(n.h1,{id:`чат-и-диалоги-aichat`,children:[`Чат и диалоги (`,c.jsx(n.code,{children:`AiChat`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Используйте `,c.jsx(n.code,{children:`AiChat`}),` для многошаговых диалогов с сохранением контекста. Класс автоматически добавляет сообщения пользователя и ассистента в историю, поддерживает потоковую генерацию, управляет политиками конкурентности и корректно очищает отменённые или завершившиеся ошибкой ходы.`]}),`
`,c.jsx(n.h2,{id:`базовый-диалог`,children:`Базовый диалог`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  system: 'Ты полезный ассистент разработчика.',
  maxMessages: 40,
  concurrency: 'queue',
  logger: false
})

const first = await chat.send('Привет! Меня зовут Алекс.')
const second = await chat.send('Как меня зовут?') // Помнит «Алекс»
`})}),`
`,c.jsxs(n.h2,{id:`потоковые-ответы-в-чате-sendstream-и-sendfullstream`,children:[`Потоковые ответы в чате (`,c.jsx(n.code,{children:`sendStream`}),` и `,c.jsx(n.code,{children:`sendFullStream`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Напиши короткий debounce на TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(n.p,{children:[`Для типизированных событий потока (`,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`finish`}),`, `,c.jsx(n.code,{children:`error`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Добавь поддержку AbortSignal.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'tool-call') {
    console.log('Вызван инструмент:', event.toolName)
  } else if (event.type === 'finish') {
    console.log('\\nТокены хода:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`политики-конкурентности-concurrency`,children:[`Политики конкурентности (`,c.jsx(n.code,{children:`concurrency`}),`)`]}),`
`,c.jsx(n.p,{children:`Определяют поведение при запуске нового хода, пока предыдущий ещё выполняется:`}),`
`,c.jsxs(n.p,{children:[`| Политика | Поведение |
| :--- | :--- |
| `,c.jsx(n.code,{children:`'reject'`}),` `,c.jsx(n.em,{children:`(по умолчанию)`}),` | Немедленно отклоняет перекрывающийся ход (`,c.jsx(n.code,{children:`status: 'error'`}),`). |
| `,c.jsx(n.code,{children:`'queue'`}),` | Выстраивает ходы в очередь FIFO; каждый следующий ждёт завершения предыдущего. |
| `,c.jsx(n.code,{children:`'abort-previous'`}),` | Отменяет текущий активный ход и сразу запускает новый. |
| `,c.jsx(n.code,{children:`'allow'`}),` | Разрешает параллельное выполнение (каждый поток изолированно фиксирует свой итог). |`]}),`
`,c.jsxs(n.h2,{id:`отмена-активного-и-ожидающих-ходов-abort`,children:[`Отмена активного и ожидающих ходов (`,c.jsx(n.code,{children:`abort`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Вызов `,c.jsx(n.code,{children:`chat.abort()`}),` отменяет текущий выполняемый запрос и все ходы, ожидающие в очереди `,c.jsx(n.code,{children:`'queue'`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pending = chat.sendResult('Сгенерируй подробный отчёт...')

// Пользователь нажал «Остановить»
chat.abort()

const result = await pending
// result.status === 'aborted'
`})}),`
`,c.jsx(n.h2,{id:`управление-и-сохранение-истории`,children:`Управление и сохранение истории`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Получить текущую историю сообщений (ModelMessage[])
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
`,c.jsx(n.h2,{id:`вложения-на-один-ход`,children:`Вложения на один ход`}),`
`,c.jsxs(n.p,{children:[`Изображения и файлы, добавленные через `,c.jsx(n.code,{children:`getImages()`}),` / `,c.jsx(n.code,{children:`getFiles()`}),` перед `,c.jsx(n.code,{children:`send()`}),` или `,c.jsx(n.code,{children:`sendStream()`}),`, прикрепляются к текущему ходу и автоматически очищаются после отправки, чтобы не дублироваться в следующих сообщениях:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`chat.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/error-dialog.png'
})

const diagnosis = await chat.send('Почему диалог смещён?')
// Следующий ход отправит только текст; изображение уже сохранено в истории
const followUp = await chat.send('Дай CSS-исправление.')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};