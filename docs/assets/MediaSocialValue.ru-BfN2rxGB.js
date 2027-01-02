import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocialValue - Парсер ссылок профилей и извлечение юзернеймов`}),`
`,c.jsx(t.h1,{id:`класс-mediasocialvalue`,children:`Класс MediaSocialValue`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocialValue`}),` представляет собой `,c.jsx(t.strong,{children:`основной класс (статический)`}),`, предназначенный для разбора ссылок на профили социальных сетей и пользовательского ввода, удаления параметров запроса, хешей, протоколов, префиксов и суффиксов для извлечения чистого имени пользователя (handle) для более чем 35 поддерживаемых платформ.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное извлечение юзернейма`}),` — очищает домены, схемы протоколов, префиксы www, номера портов и завершающие слэши.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка параметров и хешей`}),` — автоматически удаляет параметры запроса (`,c.jsx(t.code,{children:`?query=...`}),`) и якорные фрагменты (`,c.jsx(t.code,{children:`#hash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от инъекций протоколов`}),` — немедленно блокирует опасные схемы URL (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`), возвращая пустую строку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Платформенная нормализация`}),` — применяет индивидуальные регулярные выражения сетей (`,c.jsx(t.code,{children:`prefixClear`}),`) и суффиксы профилей (`,c.jsx(t.code,{children:`suffix`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический и изоморфный интерфейс`}),` — чистые функции с нулевыми внешними зависимостями, 100% SSR-совместимость и полная поддержка tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Основной метод для извлечения чистого имени пользователя или дескриптора профиля из полного URL или пользовательского ввода.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — идентификатор социальной сети (например, `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: InputSocialValue`}),` — полная ссылка на профиль, строка никнейма, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — извлеченное чистое имя пользователя или значение, либо пустая строка при некорректных или опасных данных.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

const username = MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// Результат: 'dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`getbyitem`,children:c.jsx(t.code,{children:`getByItem`})}),`
`,c.jsx(t.p,{children:`Извлекает чистое имя пользователя напрямую с использованием уже найденного объекта конфигурации платформы (без повторного поиска по коду).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: InputSocialItem | undefined`}),` — объект конфигурации социальной сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: InputSocialValue`}),` — полная ссылка на профиль, строка никнейма, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — извлеченное чистое имя пользователя или значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialValue, MediaSocial, InputSocialType } from '@dxtmisha/media'

const item = MediaSocial.get(InputSocialType.github)
const username = MediaSocialValue.getByItem(item, 'https://github.com/dxtmisha')
// Результат: 'dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`внутренний-конвейер-обработки`,children:`Внутренний конвейер обработки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toAt(value: string): string`}),` — удаляет начальные символы `,c.jsx(t.code,{children:`@`}),` из значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toClearUrl(url: InputSocialValue): string`}),` — удаляет протокол, www, порты, параметры запроса и хеши, защищает от опасных протоколов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toPrefix(value: string, prefixClear?: RegExp): string`}),` — удаляет префикс URL платформы с использованием настроенного регулярного выражения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toQueryOrHash(value: string): string`}),` — удаляет параметры URL-запроса (`,c.jsx(t.code,{children:`?`}),`) и хеш-фрагменты (`,c.jsx(t.code,{children:`#`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toSlash(value: string): string`}),` — удаляет завершающие слэши из значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — удаляет суффикс платформы из конца строки, если он присутствует.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — поддерживаемые типы входных данных для ссылок на профили или введенных значений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

// Извлечение никнейма из стандартного URL профиля
MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// -> 'dxtmisha'

// Удаление параметров запроса и якорных хешей
MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha?tab=repositories#readme')
// -> 'dxtmisha'

// Обработка ссылок с указанием порта
MediaSocialValue.get(InputSocialType.github, 'https://github.com:443/dxtmisha')
// -> 'dxtmisha'

// Удаление начальных символов @
MediaSocialValue.get(InputSocialType.telegram, '@dxtmisha')
// -> 'dxtmisha'

// Сохранение регистра символов для платформ, поддерживающих его
MediaSocialValue.get(InputSocialType.github, 'https://github.com/DxTMiShA')
// -> 'DxTMiShA'

// Блокировка потенциально опасных протоколов
MediaSocialValue.get(InputSocialType.github, 'javascript:alert(1)')
// -> ''

// Возврат пустой строки при передаче только домена
MediaSocialValue.get(InputSocialType.github, 'https://github.com/')
// -> ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};