import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/toClear - Очистка протокола, префикса www и символов @`}),`
`,c.jsx(n.h1,{id:`toclear`,children:c.jsx(n.code,{children:`toClear`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`toClear`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Вспомогательная функция для предварительной очистки и нормализации URL-адресов и никнеймов. Удаляет веб-протоколы (`,c.jsx(n.code,{children:`http`}),`, `,c.jsx(n.code,{children:`https`}),`), относительные слэши (`,c.jsx(n.code,{children:`//`}),`, `,c.jsx(n.code,{children:`///`}),`), префиксы поддомена `,c.jsx(n.code,{children:`www.`}),` и начальные символы `,c.jsx(n.code,{children:`@`}),`, приводя доменную часть к нижнему регистру и строго сохраняя регистр путей, параметров запроса и никнеймов.`]}),`
`,c.jsx(n.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(n.p,{children:[`При обработке пользовательского ввода в полях профилей социальных сетей пользователи могут вводить значения в самых разных форматах: полную ссылку (`,c.jsx(n.code,{children:`https://github.com/dxtmisha`}),`), адрес с поддоменом (`,c.jsx(n.code,{children:`www.instagram.com/my_profile`}),`), относительный URL (`,c.jsx(n.code,{children:`//vk.com/id123`}),`), никнейм с собачкой (`,c.jsx(n.code,{children:`@dxtmisha`}),`, `,c.jsx(n.code,{children:`@@user`}),`) или обычный логин (`,c.jsx(n.code,{children:`john_doe`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.code,{children:`toClear`}),` унифицирует входные данные к чистому виду:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удаление веб-префиксов:`}),` убирает протоколы `,c.jsx(n.code,{children:`http:`}),`, `,c.jsx(n.code,{children:`https:`}),`, протокольные слэши (от 2 и более, включая `,c.jsx(n.code,{children:`//`}),`, `,c.jsx(n.code,{children:`///`}),`), префикс `,c.jsx(n.code,{children:`www.`}),` и цепочки символов `,c.jsx(n.code,{children:`@`}),` в начале строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная нормализация регистра:`}),` благодаря вызову `,c.jsx(n.a,{href:`?path=/docs/dxtmisha-ru-media-functions-tolower--docs`,children:c.jsx(n.code,{children:`toLower`})}),` приводит доменную часть к нижнему регистру в соответствии с `,c.jsx(n.strong,{children:`RFC 3986`}),`, но сохраняет регистр символов в никнеймах, путях и параметрах (например, `,c.jsx(n.code,{children:`github.com/DxTMiShA`}),` или `,c.jsx(n.code,{children:`@MyProfile`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сохранение `,c.jsx(n.code,{children:`@`}),` внутри путей:`]}),` символы `,c.jsx(n.code,{children:`@`}),`, находящиеся внутри пути после домена (например, `,c.jsx(n.code,{children:`tiktok.com/@CoolUser`}),`), не затрагиваются и сохраняются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита одиночного слэша:`}),` одиночный начальный слэш (например, `,c.jsx(n.code,{children:`/dxtmisha`}),`) не удаляется, так как очищаются только составные протокольные слэши (от 2 и выше).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная обработка null-подобных значений и чисел:`}),` обрезает внешние пробелы, возвращает пустую строку `,c.jsx(n.code,{children:`''`}),` для `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и при вызове без аргументов `,c.jsx(n.code,{children:`toClear()`}),`, а также корректно преобразует числа в строки (сохраняя `,c.jsx(n.code,{children:`0`}),` и отрицательные значения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от ReDoS и линейная сложность ($O(n)$):`}),` регулярное выражение не содержит пересекающихся квантификаторов и выполняется за линейное время, полностью исключая уязвимости регулярных выражений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистота и идемпотентность:`}),` функция является чистой (pure) и идемпотентной (`,c.jsx(n.code,{children:`toClear(toClear(val)) === toClear(val)`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: InputSocialValue`}),` — Нормализуемый URL, строка, число, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Очищенная строка без протокола, `,c.jsx(n.code,{children:`www.`}),` и начальных символов `,c.jsx(n.code,{children:`@`}),`, либо пустая строка `,c.jsx(n.code,{children:`''`}),` для null-подобных значений.`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Очистка стандартных веб-протоколов (http / https)
toClear('https://github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('http://github.com/dxtmisha') // 'github.com/dxtmisha'

// Очистка относительных и множественных слэшей (от 2 и выше)
toClear('//github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('///github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('https:////github.com/dxtmisha') // 'github.com/dxtmisha'

// Очистка поддомена www с протоколом или без него
toClear('www.github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('https://www.github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('//www.github.com/dxtmisha') // 'github.com/dxtmisha'

// Очистка лидирующих символов @ (одиночных и множественных)
toClear('@dxtmisha') // 'dxtmisha'
toClear('@@dxtmisha') // 'dxtmisha'
toClear('https://@dxtmisha') // 'dxtmisha'
toClear('www.@dxtmisha') // 'dxtmisha'

// Приведение домена к нижнему регистру с сохранением регистра пути и никнейма
toClear('HTTPS://GITHUB.COM/DxTMiShA') // 'github.com/DxTMiShA'
toClear('WWW.INSTAGRAM.COM/MyProfile') // 'instagram.com/MyProfile'
toClear('@CamelCaseUser') // 'CamelCaseUser'

// Сохранение @ внутри пути URL после домена
toClear('https://www.tiktok.com/@CoolUser') // 'tiktok.com/@CoolUser'

// Строки без префиксов остаются без изменений
toClear('dxtmisha') // 'dxtmisha'
toClear('john_doe') // 'john_doe'

// Не-http протоколы не удаляются
toClear('skype:DxTMiShA') // 'skype:DxTMiShA'
toClear('mailto:support@example.com') // 'mailto:support@example.com'

// Поддержка Unicode и эмодзи
toClear('https://вконтакте.рф/id123') // 'вконтакте.рф/id123'
toClear('https://zalo.me/nguyễn') // 'zalo.me/nguyễn'
toClear('https://t.me/🚀channel') // 't.me/🚀channel'
toClear('@🚀rocket') // '🚀rocket'

// Null-подобные значения, вызов без аргументов и числа
toClear() // ''
toClear(null) // ''
toClear(undefined) // ''
toClear('   ') // ''
toClear(0) // '0'
toClear(12345) // '12345'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};