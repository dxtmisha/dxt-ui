import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/4. Перевод`}),`
`,c.jsx(t.h1,{id:`перевод`,children:`Перевод`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Translate`}),` — это централизованная система для работы с мультиязычным контентом. Он поддерживает автоматическую подгрузку недостающих ключей через API, кэширование, вставку переменных и многоуровневую систему запасных вариантов (fallback).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// 1. Настройка API (по умолчанию /api/translate)
Translate.setUrl('/api/v1/dictionary')

// 2. Получение перевода (Async)
// Если ключа нет в кэше, он будет автоматически запрошен у сервера
const text = await Translate.get('welcome_message', { name: 'Admin' })

// 3. Синхронное получение (из кэша)
const label = Translate.getSync('save_button')
`})}),`
`,c.jsx(t.h2,{id:`шаблонизация`,children:`Шаблонизация`}),`
`,c.jsxs(t.p,{children:[`Класс поддерживает гибкую систему вставок через функцию `,c.jsx(t.code,{children:`applyTemplate`}),`. Вы можете использовать именованные ключи, позиционные метки или функциональные обертки.`]}),`
`,c.jsx(t.h3,{id:`ключи-и-метки`,children:`Ключи и метки`}),`
`,c.jsxs(t.p,{children:[`Поддерживаются фигурные `,c.jsx(t.code,{children:`{}`}),` и квадратные `,c.jsx(t.code,{children:`[]`}),` скобки для имен, а также `,c.jsx(t.code,{children:`%`}),` с буквами для порядковых аргументов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// 1. Именованные ключи (объект)
// Текст: "Привет, {name}!"
await Translate.get('hi', { name: 'Алексей' }) // Привет, Алексей!

// 2. Позиционные метки (массив)
// Текст: "Файл %d из %e"
Translate.getSync('status', false, ['1', '10']) // Файл 1 из 10
// %d — 1-й элемент, %e — 2-й, %f — 3-й и т.д.
`})}),`
`,c.jsx(t.h3,{id:`обертки-taging`,children:`Обертки (Taging)`}),`
`,c.jsxs(t.p,{children:[`Позволяют упаковывать текст в HTML-теги или дополнительные компоненты. Текст внутри тега попадает в переменную `,c.jsx(t.code,{children:`{content}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Текст: "{link}Читать далее{/link} в источнике."
const replacement = { 
  link: '<a href="/news">{content}</a>' 
}
Translate.getSync('more', false, replacement)
// <a href="/news">Читать далее</a> в источнике.
`})}),`
`,c.jsx(t.h2,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsx(t.p,{children:`Вы можете вручную добавлять переводы в реестр, что полезно для статических констант или при инициализации из локальных файлов.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Добавление списка переводов
Translate.addSync({
  'ru-button_ok': 'Ок',
  'ru-button_cancel': 'Отмена'
})

// Групповая предзагрузка ключей с сервера
await Translate.add(['title', 'description', 'footer_text'])
`})}),`
`,c.jsx(t.h2,{id:`иерархия-поиска`,children:`Иерархия поиска`}),`
`,c.jsx(t.p,{children:`При поиске перевода система следует строгому порядку:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Текущая локаль (например, `,c.jsx(t.code,{children:`ru-RU-key`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Текущий язык (`,c.jsx(t.code,{children:`ru-key`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Глобальный префикс (`,c.jsx(t.code,{children:`global-key`}),`)`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};