import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/toLower - Приведение протокола и домена URL к нижнему регистру`}),`
`,c.jsx(t.h1,{id:`tolower`,children:c.jsx(t.code,{children:`toLower`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`toLower`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Вспомогательная функция для нормализации строк и URL-адресов, которая переводит протокол и доменное имя в нижний регистр, строго сохраняя исходный регистр символов в путях, параметрах запроса, хэш-фрагментах и именах пользователей.`}),`
`,c.jsx(t.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(t.p,{children:[`Согласно стандарту `,c.jsx(t.strong,{children:`RFC 3986`}),`, схема URI (`,c.jsx(t.code,{children:`protocol`}),`) и хост (`,c.jsx(t.code,{children:`domain`}),`) нечувствительны к регистру, тогда как сегменты пути, имена пользователей и строки запроса могут быть чувствительны к регистру в зависимости от целевого веб-сервера (например, идентификаторы видео YouTube `,c.jsx(t.code,{children:`/watch?v=B_123AbC`}),` или чувствительные к регистру никнеймы).`]}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.code,{children:`toLower`}),` исключает повреждение ссылок на профили пользователей и регистрозависимых ресурсов за счёт селективного перевода в нижний регистр только схемы и доменной части URL.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Селективная нормализация:`}),` приводит к нижнему регистру только протокол и домен, не затрагивая регистр путей, параметров запроса и хэшей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Широкая поддержка протоколов и схем:`}),` распознаёт абсолютные схемы (`,c.jsx(t.code,{children:`https:`}),`, `,c.jsx(t.code,{children:`http:`}),`), адреса относительно протокола (`,c.jsx(t.code,{children:`//`}),`), префиксы `,c.jsx(t.code,{children:`www.`}),`, протоколы без слэшей (`,c.jsx(t.code,{children:`skype:`}),`, `,c.jsx(t.code,{children:`mailto:`}),`, `,c.jsx(t.code,{children:`tel:`}),`), диплинки мобильных приложений (`,c.jsx(t.code,{children:`tg:`}),`, `,c.jsx(t.code,{children:`viber:`}),`) и доменные имена со слэшем пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита обычного текста:`}),` доменные имена без завершающего слэша (например, `,c.jsx(t.code,{children:`GITHUB.COM`}),` или строки вида `,c.jsx(t.code,{children:`FIRST.LAST`}),`) остаются неизменными, предотвращая ошибочное распознавание обычного текста как адреса сайта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная обработка null-значений и чисел:`}),` удаляет внешние пробелы, безопасно возвращает пустую строку `,c.jsx(t.code,{children:`''`}),` для `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и пустых значений, а также корректно преобразует числа в строки (сохраняя `,c.jsx(t.code,{children:`0`}),` и отрицательные значения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от ReDoS и линейная сложность:`}),` использует одно регулярное выражение линейной сложности ($O(n)$) без вложенных квантификаторов, полностью исключая атаки отказа в обслуживании через регулярные выражения (ReDoS).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистота и детерминированность:`}),` функция не содержит внутреннего состояния, является идемпотентной (`,c.jsx(t.code,{children:`toLower(toLower(url)) === toLower(url)`}),`) и не производит побочных эффектов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: InputSocialValue`}),` — Нормализуемый URL, строка, число, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Возвращает очищенную строку с протоколом и доменом URL в нижнем регистре, либо пустую строку `,c.jsx(t.code,{children:`''`}),`, если входное значение является null-подобным.`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Стандартные веб-адреса (протокол и домен в нижнем регистре, путь сохранён)
toLower('HTTPS://GITHUB.COM/DxTMiShA') // 'https://github.com/DxTMiShA'
toLower('HTTP://VK.COM/MyProfile') // 'http://vk.com/MyProfile'
toLower('https://INSTAGRAM.COM/p/B_123AbC/') // 'https://instagram.com/p/B_123AbC/'

// Protocol-relative и www-ссылки
toLower('//CDN.EXAMPLE.COM/Assets/Logo.PNG') // '//cdn.example.com/Assets/Logo.PNG'
toLower('WWW.GITHUB.COM/DxTMiShA') // 'www.github.com/DxTMiShA'
toLower('WWW.SITE.COM') // 'www.site.com'

// Доменные имена со слэшем пути
toLower('GITHUB.COM/DxTMiShA') // 'github.com/DxTMiShA'
toLower('MY-DOMAIN.ORG/Path/To/Page') // 'my-domain.org/Path/To/Page'

// Домен без слэша (сохраняется как текст)
toLower('GITHUB.COM') // 'GITHUB.COM'

// Протоколы без слэшей (схема в нижнем регистре, значение сохранено)
toLower('SKYPE:DxTMiShA') // 'skype:DxTMiShA'
toLower('MAILTO:Support@Example.com') // 'mailto:Support@Example.com'
toLower('TEL:+84987654321') // 'tel:+84987654321'

// Диплинки и схемы приложений
toLower('TG://resolve?domain=DxTMiShA') // 'tg://resolve?domain=DxTMiShA'
toLower('VIBER://chat?number=%2B84987654321') // 'viber://chat?number=%2B84987654321'

// URL с указанием портов, параметров запроса и хэшей
toLower('HTTPS://LOCALHOST:3000/ApiPath') // 'https://localhost:3000/ApiPath'
toLower('HTTPS://GITHUB.COM/Search?Q=TypeScript&Sort=Stars')
// 'https://github.com/Search?Q=TypeScript&Sort=Stars'
toLower('HTTPS://GITHUB.COM/dxtmisha#MySection')
// 'https://github.com/dxtmisha#MySection'

// Обычные строки и никнеймы (регистр сохраняется)
toLower('@DxTMiShA') // '@DxTMiShA'
toLower('userName123') // 'userName123'

// Unicode и диакритические знаки в путях
toLower('HTTPS://VK.COM/Михаил') // 'https://vk.com/Михаил'
toLower('HTTPS://ZALO.ME/TiếngViệt') // 'https://zalo.me/TiếngViệt'

// Null-подобные, пустые и числовые значения
toLower(null) // ''
toLower(undefined) // ''
toLower() // ''
toLower('   ') // ''
toLower(0) // '0'
toLower(-42) // '-42'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};