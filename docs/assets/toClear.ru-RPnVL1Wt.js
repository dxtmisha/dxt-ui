import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/toClear - Очистка протокола, префикса www и символов @`}),`
`,c.jsx(t.h1,{id:`toclear`,children:c.jsx(t.code,{children:`toClear`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`toClear`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Вспомогательная функция для предварительной очистки и нормализации URL-адресов и никнеймов. Удаляет веб-протоколы (`,c.jsx(t.code,{children:`http`}),`, `,c.jsx(t.code,{children:`https`}),`), относительные слэши (`,c.jsx(t.code,{children:`//`}),`, `,c.jsx(t.code,{children:`///`}),`), префиксы поддомена `,c.jsx(t.code,{children:`www.`}),` и начальные символы `,c.jsx(t.code,{children:`@`}),`, приводя доменную часть к нижнему регистру и строго сохраняя регистр путей, параметров запроса и никнеймов.`]}),`
`,c.jsx(t.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(t.p,{children:[`При обработке пользовательского ввода в полях профилей социальных сетей пользователи могут вводить значения в самых разных форматах: полную ссылку (`,c.jsx(t.code,{children:`https://github.com/dxtmisha`}),`), адрес с поддоменом (`,c.jsx(t.code,{children:`www.instagram.com/my_profile`}),`), относительный URL (`,c.jsx(t.code,{children:`//vk.com/id123`}),`), никнейм с собачкой (`,c.jsx(t.code,{children:`@dxtmisha`}),`, `,c.jsx(t.code,{children:`@@user`}),`) или обычный логин (`,c.jsx(t.code,{children:`john_doe`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.code,{children:`toClear`}),` унифицирует входные данные к чистому виду:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удаление веб-префиксов:`}),` убирает протоколы `,c.jsx(t.code,{children:`http:`}),`, `,c.jsx(t.code,{children:`https:`}),`, протокольные слэши (от 2 и более, включая `,c.jsx(t.code,{children:`//`}),`, `,c.jsx(t.code,{children:`///`}),`), префикс `,c.jsx(t.code,{children:`www.`}),` и цепочки символов `,c.jsx(t.code,{children:`@`}),` в начале строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная нормализация регистра:`}),` благодаря вызову `,c.jsx(t.a,{href:`?path=/docs/dxtmisha-ru-media-functions-tolower--docs`,children:c.jsx(t.code,{children:`toLower`})}),` приводит доменную часть к нижнему регистру в соответствии с `,c.jsx(t.strong,{children:`RFC 3986`}),`, но сохраняет регистр символов в никнеймах, путях и параметрах (например, `,c.jsx(t.code,{children:`github.com/DxTMiShA`}),` или `,c.jsx(t.code,{children:`@MyProfile`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сохранение `,c.jsx(t.code,{children:`@`}),` внутри путей:`]}),` символы `,c.jsx(t.code,{children:`@`}),`, находящиеся внутри пути после домена (например, `,c.jsx(t.code,{children:`tiktok.com/@CoolUser`}),`), не затрагиваются и сохраняются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита одиночного слэша:`}),` одиночный начальный слэш (например, `,c.jsx(t.code,{children:`/dxtmisha`}),`) не удаляется, так как очищаются только составные протокольные слэши (от 2 и выше).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная обработка null-подобных значений и чисел:`}),` обрезает внешние пробелы, возвращает пустую строку `,c.jsx(t.code,{children:`''`}),` для `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и при вызове без аргументов `,c.jsx(t.code,{children:`toClear()`}),`, а также корректно преобразует числа в строки (сохраняя `,c.jsx(t.code,{children:`0`}),` и отрицательные значения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от ReDoS и линейная сложность ($O(n)$):`}),` регулярное выражение не содержит пересекающихся квантификаторов и выполняется за линейное время, полностью исключая уязвимости регулярных выражений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистота и идемпотентность:`}),` функция является чистой (pure) и идемпотентной (`,c.jsx(t.code,{children:`toClear(toClear(val)) === toClear(val)`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: InputSocialValue`}),` — Нормализуемый URL, строка, число, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Очищенная строка без протокола, `,c.jsx(t.code,{children:`www.`}),` и начальных символов `,c.jsx(t.code,{children:`@`}),`, либо пустая строка `,c.jsx(t.code,{children:`''`}),` для null-подобных значений.`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Очистка стандартных веб-протоколов (http / https)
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};