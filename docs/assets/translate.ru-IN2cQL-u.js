import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/4. Перевод`}),`
`,c.jsx(n.h1,{id:`перевод`,children:`Перевод`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Translate`}),` — это централизованная система для работы с мультиязычным контентом. Он поддерживает автоматическую подгрузку недостающих ключей через API, кэширование, вставку переменных и многоуровневую систему запасных вариантов (fallback).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// 1. Настройка API (по умолчанию /api/translate)
Translate.setUrl('/api/v1/dictionary')

// 2. Получение перевода (Async)
// Если ключа нет в кэше, он будет автоматически запрошен у сервера
const text = await Translate.get('welcome_message', { name: 'Admin' })

// 3. Синхронное получение (из кэша)
const label = Translate.getSync('save_button')
`})}),`
`,c.jsx(n.h2,{id:`шаблонизация`,children:`Шаблонизация`}),`
`,c.jsxs(n.p,{children:[`Класс поддерживает гибкую систему вставок через функцию `,c.jsx(n.code,{children:`applyTemplate`}),`. Вы можете использовать именованные ключи, позиционные метки или функциональные обертки.`]}),`
`,c.jsx(n.h3,{id:`ключи-и-метки`,children:`Ключи и метки`}),`
`,c.jsxs(n.p,{children:[`Поддерживаются фигурные `,c.jsx(n.code,{children:`{}`}),` и квадратные `,c.jsx(n.code,{children:`[]`}),` скобки для имен, а также `,c.jsx(n.code,{children:`%`}),` с буквами для порядковых аргументов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// 1. Именованные ключи (объект)
// Текст: "Привет, {name}!"
await Translate.get('hi', { name: 'Алексей' }) // Привет, Алексей!

// 2. Позиционные метки (массив)
// Текст: "Файл %d из %e"
Translate.getSync('status', false, ['1', '10']) // Файл 1 из 10
// %d — 1-й элемент, %e — 2-й, %f — 3-й и т.д.
`})}),`
`,c.jsx(n.h3,{id:`обертки-taging`,children:`Обертки (Taging)`}),`
`,c.jsxs(n.p,{children:[`Позволяют упаковывать текст в HTML-теги или дополнительные компоненты. Текст внутри тега попадает в переменную `,c.jsx(n.code,{children:`{content}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Текст: "{link}Читать далее{/link} в источнике."
const replacement = { 
  link: '<a href="/news">{content}</a>' 
}
Translate.getSync('more', false, replacement)
// <a href="/news">Читать далее</a> в источнике.
`})}),`
`,c.jsx(n.h2,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsx(n.p,{children:`Вы можете вручную добавлять переводы в реестр, что полезно для статических констант или при инициализации из локальных файлов.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Добавление списка переводов
Translate.addSync({
  'ru-button_ok': 'Ок',
  'ru-button_cancel': 'Отмена'
})

// Групповая предзагрузка ключей с сервера
await Translate.add(['title', 'description', 'footer_text'])
`})}),`
`,c.jsx(n.h2,{id:`иерархия-поиска`,children:`Иерархия поиска`}),`
`,c.jsx(n.p,{children:`При поиске перевода система следует строгому порядку:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Текущая локаль (например, `,c.jsx(n.code,{children:`ru-RU-key`}),`)`]}),`
`,c.jsxs(n.li,{children:[`Текущий язык (`,c.jsx(n.code,{children:`ru-key`}),`)`]}),`
`,c.jsxs(n.li,{children:[`Глобальный префикс (`,c.jsx(n.code,{children:`global-key`}),`)`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};