import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/GeoLocation - Менеджер географической локации`}),`
`,c.jsx(n.h1,{id:`класс-geolocation`,children:`Класс GeoLocation`}),`
`,c.jsxs(n.p,{children:[`Класс для управления, валидации и сохранения текущего кода географической локации (например, `,c.jsx(n.code,{children:`'en-GB'`}),`, `,c.jsx(n.code,{children:`'ru-RU'`}),`) внутри `,c.jsx(n.code,{children:`Geo`}),` или как самостоятельный объект. Обеспечивает эшелонированный поиск локали через куки, локальное хранилище браузера, атрибуты HTML-документа и свойства браузера `,c.jsx(n.code,{children:`navigator`}),` с поддержкой SSR и санитизацией по стандарту BCP-47.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Эшелонированное разрешение локали`}),` — строгий детерминированный поиск в порядке приоритета: Cookie -> DataStorage -> атрибут `,c.jsx(n.code,{children:`lang`}),` тега HTML -> `,c.jsx(n.code,{children:`navigator.language`}),` / `,c.jsx(n.code,{children:`navigator.languages`}),` -> провайдер по умолчанию -> `,c.jsx(n.code,{children:`'en-GB'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Двухуровневое сохранение`}),` — опциональная синхронизация локации одновременно в `,c.jsx(n.code,{children:`localStorage`}),` (через `,c.jsx(n.code,{children:`DataStorage`}),`) и куки (через `,c.jsx(n.code,{children:`Cookie`}),`), гарантирующая доступность данных между сессиями и запросами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Санитизация по BCP-47`}),` — валидация и очистка строк через `,c.jsx(n.code,{children:`sanitizeLocation`}),` с сохранением исходного регистра и разделителей (`,c.jsx(n.code,{children:`-`}),`, `,c.jsx(n.code,{children:`_`}),`) и защитой от инъекций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сырое извлечение страны и языка`}),` — методы `,c.jsx(n.code,{children:`getCountry()`}),` и `,c.jsx(n.code,{children:`getLanguage()`}),` возвращают сырые коды страны и языка, извлеченные напрямую из текущей строки локации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамические дефолты`}),` — поддержка статических строк или динамических коллбэк-функций через `,c.jsx(n.code,{children:`setValueDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоляция`}),` — изоморфный доступ к окружению через `,c.jsx(n.code,{children:`isDomRuntime()`}),` и безопасная гидратация куки через `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoLocation } from '@dxtmisha/functional-basic'

// Инициализация менеджера с автоматическим разрешением
const location = new GeoLocation()
console.log(location.get()) // например, 'en-GB' или значение из Cookie/DOM

// Обновление локации с сохранением в хранилище и куки
location.set('ru-BY_BY', true)
console.log(location.get())         // 'ru-BY_BY'
console.log(location.getLanguage()) // 'ru'
console.log(location.getCountry())  // 'BY_BY'

// Установка динамического провайдера по умолчанию
location.setValueDefault(() => 'vi-VN')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Возвращает строку текущего кода локации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code?: string, save?: boolean): this`}),` — Обновляет текущий код локации и опционально сохраняет его в хранилище и куки, возвращая инстанс для цепочечных вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Возвращает сырой код страны, извлеченный из текущей локации (`,c.jsx(n.code,{children:`toCountry(location, true)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Возвращает сырой код языка, извлеченный из текущей локации (`,c.jsx(n.code,{children:`toLanguage(location, true)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Устанавливает значение по умолчанию или функцию его вычисления и заново разрешает локацию.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};