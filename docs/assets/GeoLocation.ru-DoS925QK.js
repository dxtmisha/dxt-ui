import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoLocation - Менеджер географической локации`}),`
`,c.jsx(t.h1,{id:`класс-geolocation`,children:`Класс GeoLocation`}),`
`,c.jsxs(t.p,{children:[`Класс для управления, валидации и сохранения текущего кода географической локации (например, `,c.jsx(t.code,{children:`'en-GB'`}),`, `,c.jsx(t.code,{children:`'ru-RU'`}),`) внутри `,c.jsx(t.code,{children:`Geo`}),` или как самостоятельный объект. Обеспечивает эшелонированный поиск локали через куки, локальное хранилище браузера, атрибуты HTML-документа и свойства браузера `,c.jsx(t.code,{children:`navigator`}),` с поддержкой SSR и санитизацией по стандарту BCP-47.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эшелонированное разрешение локали`}),` — строгий детерминированный поиск в порядке приоритета: Cookie -> DataStorage -> атрибут `,c.jsx(t.code,{children:`lang`}),` тега HTML -> `,c.jsx(t.code,{children:`navigator.language`}),` / `,c.jsx(t.code,{children:`navigator.languages`}),` -> провайдер по умолчанию -> `,c.jsx(t.code,{children:`'en-GB'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Двухуровневое сохранение`}),` — опциональная синхронизация локации одновременно в `,c.jsx(t.code,{children:`localStorage`}),` (через `,c.jsx(t.code,{children:`DataStorage`}),`) и куки (через `,c.jsx(t.code,{children:`Cookie`}),`), гарантирующая доступность данных между сессиями и запросами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Санитизация по BCP-47`}),` — валидация и очистка строк через `,c.jsx(t.code,{children:`sanitizeLocation`}),` с сохранением исходного регистра и разделителей (`,c.jsx(t.code,{children:`-`}),`, `,c.jsx(t.code,{children:`_`}),`) и защитой от инъекций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сырое извлечение страны и языка`}),` — методы `,c.jsx(t.code,{children:`getCountry()`}),` и `,c.jsx(t.code,{children:`getLanguage()`}),` возвращают сырые коды страны и языка, извлеченные напрямую из текущей строки локации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамические дефолты`}),` — поддержка статических строк или динамических коллбэк-функций через `,c.jsx(t.code,{children:`setValueDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоляция`}),` — изоморфный доступ к окружению через `,c.jsx(t.code,{children:`isDomRuntime()`}),` и безопасная гидратация куки через `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoLocation } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Возвращает строку текущего кода локации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code?: string, save?: boolean): this`}),` — Обновляет текущий код локации и опционально сохраняет его в хранилище и куки, возвращая инстанс для цепочечных вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Возвращает сырой код страны, извлеченный из текущей локации (`,c.jsx(t.code,{children:`toCountry(location, true)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Возвращает сырой код языка, извлеченный из текущей локации (`,c.jsx(t.code,{children:`toLanguage(location, true)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Устанавливает значение по умолчанию или функцию его вычисления и заново разрешает локацию.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};