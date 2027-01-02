import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocialUrl - Построитель и форматирование ссылок на профили`}),`
`,c.jsx(t.h1,{id:`класс-mediasocialurl`,children:`Класс MediaSocialUrl`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocialUrl`}),` представляет собой `,c.jsx(t.strong,{children:`основной класс (статический)`}),`, предназначенный для формирования и форматирования канонических ссылок на профили социальных сетей из имен пользователей, частичных дескрипторов или введенных строк для более чем 35 поддерживаемых платформ.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построение канонического URL`}),` — автоматически создает корректные полные ссылки на профили из сырых юзернеймов или дескрипторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Предотвращение дублирования префиксов`}),` — безопасно определяет, если переданная строка уже содержит домен, протокол (`,c.jsx(t.code,{children:`http`}),`, `,c.jsx(t.code,{children:`https`}),`) или префикс `,c.jsx(t.code,{children:`www`}),`, исключая дублирование префиксов с помощью `,c.jsx(t.code,{children:`replacePrefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от инъекций протоколов`}),` — строго блокирует опасные протоколы (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`), мгновенно возвращая пустую строку для защиты от XSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка входящих данных`}),` — автоматически удаляет начальные символы `,c.jsx(t.code,{children:`@`}),` и обрезает окружающие пробелы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция суффиксов`}),` — добавляет суффиксы путей, если они предусмотрены конфигурацией платформы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие внешних зависимостей`}),` — чистые строковые преобразования, 100% изоморфизм, безопасность для SSR и полная поддержка tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Основной метод для построения полной ссылки на профиль по коду социальной сети и переданному имени пользователя или значению.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — код-идентификатор социальной сети (например, `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: InputSocialValue`}),` — имя пользователя, частичная строка, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — полная строка ссылки на профиль, либо пустая строка, если входное значение пустое или содержит опасные протоколы.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

const profileUrl = MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// Результат: 'https://github.com/dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`внутренние-вспомогательные-методы`,children:`Внутренние вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toPrefix(value: string, item?: InputSocialItem): string | undefined`}),` — форматирует строку URL с использованием префикса и шаблона prefixClear из конфигурации элемента, если префикс задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — добавляет суффикс платформы к строке URL, если она им еще не заканчивается.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — поддерживаемые типы входных данных для имен пользователей или ссылок.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

// Построение ссылки из чистого имени пользователя
MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// -> 'https://github.com/dxtmisha'

// Автоматическое удаление начального символа @
MediaSocialUrl.get(InputSocialType.telegram, '@dxtmisha')
// -> 'https://t.me/dxtmisha'

// Исключение дублирования префикса, если передан полный URL
MediaSocialUrl.get(InputSocialType.github, 'https://github.com/dxtmisha')
// -> 'https://github.com/dxtmisha'

MediaSocialUrl.get(InputSocialType.github, 'github.com/dxtmisha')
// -> 'https://github.com/dxtmisha'

// Сохранение регистра символов имени пользователя
MediaSocialUrl.get(InputSocialType.github, 'DxTMiShA')
// -> 'https://github.com/DxTMiShA'

// Блокировка опасных протоколов URL
MediaSocialUrl.get(InputSocialType.github, 'javascript:alert(1)')
// -> ''

// Возврат пустой строки для пустых входных данных
MediaSocialUrl.get(InputSocialType.github, '')
// -> ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};