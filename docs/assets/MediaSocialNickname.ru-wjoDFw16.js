import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocialNickname - Форматирование никнеймов и хэндлов социальных сетей`}),`
`,c.jsx(t.h1,{id:`класс-mediasocialnickname`,children:`Класс MediaSocialNickname`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocialNickname`}),` является `,c.jsx(t.strong,{children:`Основным Классом (Статическим)`}),`, предназначенным для форматирования и разрешения никнеймов и пользовательских хэндлов социальных сетей со специфическими для каждой платформы префиксами (такими как `,c.jsx(t.code,{children:`'@'`}),` или `,c.jsx(t.code,{children:`'u/'`}),`) для более чем 35 поддерживаемых сервисов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Каноническое форматирование никнеймов`}),` — приводит имена пользователей и URL-ссылки профилей к стандартному формату хэндлов платформы с соответствующими префиксами (например, `,c.jsx(t.code,{children:`'@dxtmisha'`}),`, `,c.jsx(t.code,{children:`'u/dxtmisha'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация хэндлов`}),` — проверяет никнеймы на соответствие шаблонам регулярных выражений (`,c.jsx(t.code,{children:`nicknameClear`}),`) и очищает посторонние вложенные пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Предотвращение дублирования префиксов`}),` — корректно обрабатывает значения, уже содержащие одиночные или повторяющиеся символы `,c.jsx(t.code,{children:`@`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение хэндлов из URL`}),` — извлекает чистый логин напрямую из полных ссылок на профили, отсекая параметры запроса, хэши и домены с помощью `,c.jsx(t.code,{children:`MediaSocialValue`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от инъекций опасных протоколов`}),` — блокирует потенциально опасные схемы (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`), возвращая пустую строку для защиты от XSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нулевые внешние зависимости`}),` — чистые строковые изоморфные преобразования, 100% безопасность в SSR и полная поддержка tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Основной метод для форматирования никнейма социальной сети по коду платформы и значению/имени пользователя.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — код-идентификатор социальной сети (например, `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: InputSocialValue`}),` — имя пользователя, ссылка, частичное значение, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — отформатированный никнейм с префиксом (например, `,c.jsx(t.code,{children:`'@username'`}),`) или пустую строку, если никнеймы не поддерживаются платформой или значение невалидно.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

const nickname = MediaSocialNickname.get(InputSocialType.telegram, 'dxtmisha')
// Результат: '@dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`внутренние-вспомогательные-методы`,children:`Внутренние вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toClean(value: string, nicknameClear?: RegExp): string`}),` — очищает и проверяет значение никнейма на соответствие шаблону регулярного выражения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — поддерживаемые типы входных данных (имена пользователей, ссылки, числовые идентификаторы).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

// Форматирование никнейма с префиксом @
MediaSocialNickname.get(InputSocialType.instagram, 'dxtmisha')
// -> '@dxtmisha'

// Извлечение никнейма напрямую из полной ссылки на профиль
MediaSocialNickname.get(InputSocialType.telegram, 'https://t.me/dxtmisha')
// -> '@dxtmisha'

// Специфические префиксы платформ (Reddit использует 'u/')
MediaSocialNickname.get(InputSocialType.reddit, 'dxtmisha')
// -> 'u/dxtmisha'

// Предотвращение дублирования символов @
MediaSocialNickname.get(InputSocialType.telegram, '@dxtmisha')
// -> '@dxtmisha'

// Возврат пустой строки для платформ без поддержки никнеймов
MediaSocialNickname.get(InputSocialType.whatsapp, '+1234567890')
// -> ''

// Блокировка опасных протоколов
MediaSocialNickname.get(InputSocialType.instagram, 'javascript:alert(1)')
// -> ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};