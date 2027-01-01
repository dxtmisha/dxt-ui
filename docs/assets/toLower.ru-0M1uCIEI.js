import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/toLower - Приведение протокола и домена URL к нижнему регистру`}),`
`,c.jsx(n.h1,{id:`tolower`,children:c.jsx(n.code,{children:`toLower`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`toLower`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Вспомогательная функция для нормализации строк и URL-адресов, которая переводит протокол и доменное имя в нижний регистр, строго сохраняя исходный регистр символов в путях, параметрах запроса, хэш-фрагментах и именах пользователей.`}),`
`,c.jsx(n.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(n.p,{children:[`Согласно стандарту `,c.jsx(n.strong,{children:`RFC 3986`}),`, схема URI (`,c.jsx(n.code,{children:`protocol`}),`) и хост (`,c.jsx(n.code,{children:`domain`}),`) нечувствительны к регистру, тогда как сегменты пути, имена пользователей и строки запроса могут быть чувствительны к регистру в зависимости от целевого веб-сервера (например, идентификаторы видео YouTube `,c.jsx(n.code,{children:`/watch?v=B_123AbC`}),` или чувствительные к регистру никнеймы).`]}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.code,{children:`toLower`}),` исключает повреждение ссылок на профили пользователей и регистрозависимых ресурсов за счёт селективного перевода в нижний регистр только схемы и доменной части URL.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Селективная нормализация:`}),` приводит к нижнему регистру только протокол и домен, не затрагивая регистр путей, параметров запроса и хэшей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Широкая поддержка протоколов и схем:`}),` распознаёт абсолютные схемы (`,c.jsx(n.code,{children:`https:`}),`, `,c.jsx(n.code,{children:`http:`}),`), адреса относительно протокола (`,c.jsx(n.code,{children:`//`}),`), префиксы `,c.jsx(n.code,{children:`www.`}),`, протоколы без слэшей (`,c.jsx(n.code,{children:`skype:`}),`, `,c.jsx(n.code,{children:`mailto:`}),`, `,c.jsx(n.code,{children:`tel:`}),`), диплинки мобильных приложений (`,c.jsx(n.code,{children:`tg:`}),`, `,c.jsx(n.code,{children:`viber:`}),`) и доменные имена со слэшем пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита обычного текста:`}),` доменные имена без завершающего слэша (например, `,c.jsx(n.code,{children:`GITHUB.COM`}),` или строки вида `,c.jsx(n.code,{children:`FIRST.LAST`}),`) остаются неизменными, предотвращая ошибочное распознавание обычного текста как адреса сайта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная обработка null-значений и чисел:`}),` удаляет внешние пробелы, безопасно возвращает пустую строку `,c.jsx(n.code,{children:`''`}),` для `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и пустых значений, а также корректно преобразует числа в строки (сохраняя `,c.jsx(n.code,{children:`0`}),` и отрицательные значения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от ReDoS и линейная сложность:`}),` использует одно регулярное выражение линейной сложности ($O(n)$) без вложенных квантификаторов, полностью исключая атаки отказа в обслуживании через регулярные выражения (ReDoS).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистота и детерминированность:`}),` функция не содержит внутреннего состояния, является идемпотентной (`,c.jsx(n.code,{children:`toLower(toLower(url)) === toLower(url)`}),`) и не производит побочных эффектов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: InputSocialValue`}),` — Нормализуемый URL, строка, число, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Возвращает очищенную строку с протоколом и доменом URL в нижнем регистре, либо пустую строку `,c.jsx(n.code,{children:`''`}),`, если входное значение является null-подобным.`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Стандартные веб-адреса (протокол и домен в нижнем регистре, путь сохранён)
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};