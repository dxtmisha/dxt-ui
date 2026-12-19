import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/Classes/MediaSocialNickname - Форматирование никнеймов и хэндлов социальных сетей`}),`
`,c.jsx(n.h1,{id:`класс-mediasocialnickname`,children:`Класс MediaSocialNickname`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaSocialNickname`}),` является `,c.jsx(n.strong,{children:`Основным Классом (Статическим)`}),`, предназначенным для форматирования и разрешения никнеймов и пользовательских хэндлов социальных сетей со специфическими для каждой платформы префиксами (такими как `,c.jsx(n.code,{children:`'@'`}),` или `,c.jsx(n.code,{children:`'u/'`}),`) для более чем 35 поддерживаемых сервисов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Каноническое форматирование никнеймов`}),` — приводит имена пользователей и URL-ссылки профилей к стандартному формату хэндлов платформы с соответствующими префиксами (например, `,c.jsx(n.code,{children:`'@dxtmisha'`}),`, `,c.jsx(n.code,{children:`'u/dxtmisha'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация хэндлов`}),` — проверяет никнеймы на соответствие шаблонам регулярных выражений (`,c.jsx(n.code,{children:`nicknameClear`}),`) и очищает посторонние вложенные пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Предотвращение дублирования префиксов`}),` — корректно обрабатывает значения, уже содержащие одиночные или повторяющиеся символы `,c.jsx(n.code,{children:`@`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение хэндлов из URL`}),` — извлекает чистый логин напрямую из полных ссылок на профили, отсекая параметры запроса, хэши и домены с помощью `,c.jsx(n.code,{children:`MediaSocialValue`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от инъекций опасных протоколов`}),` — блокирует потенциально опасные схемы (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), возвращая пустую строку для защиты от XSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нулевые внешние зависимости`}),` — чистые строковые изоморфные преобразования, 100% безопасность в SSR и полная поддержка tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Основной метод для форматирования никнейма социальной сети по коду платформы и значению/имени пользователя.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — код-идентификатор социальной сети (например, `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: InputSocialValue`}),` — имя пользователя, ссылка, частичное значение, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — отформатированный никнейм с префиксом (например, `,c.jsx(n.code,{children:`'@username'`}),`) или пустую строку, если никнеймы не поддерживаются платформой или значение невалидно.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

const nickname = MediaSocialNickname.get(InputSocialType.telegram, 'dxtmisha')
// Результат: '@dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`внутренние-вспомогательные-методы`,children:`Внутренние вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toClean(value: string, nicknameClear?: RegExp): string`}),` — очищает и проверяет значение никнейма на соответствие шаблону регулярного выражения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — поддерживаемые типы входных данных (имена пользователей, ссылки, числовые идентификаторы).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};