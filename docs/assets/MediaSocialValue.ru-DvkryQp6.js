import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/Classes/MediaSocialValue - Парсер ссылок профилей и извлечение юзернеймов`}),`
`,c.jsx(n.h1,{id:`класс-mediasocialvalue`,children:`Класс MediaSocialValue`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaSocialValue`}),` представляет собой `,c.jsx(n.strong,{children:`основной класс (статический)`}),`, предназначенный для разбора ссылок на профили социальных сетей и пользовательского ввода, удаления параметров запроса, хешей, протоколов, префиксов и суффиксов для извлечения чистого имени пользователя (handle) для более чем 35 поддерживаемых платформ.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное извлечение юзернейма`}),` — очищает домены, схемы протоколов, префиксы www, номера портов и завершающие слэши.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка параметров и хешей`}),` — автоматически удаляет параметры запроса (`,c.jsx(n.code,{children:`?query=...`}),`) и якорные фрагменты (`,c.jsx(n.code,{children:`#hash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от инъекций протоколов`}),` — немедленно блокирует опасные схемы URL (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), возвращая пустую строку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Платформенная нормализация`}),` — применяет индивидуальные регулярные выражения сетей (`,c.jsx(n.code,{children:`prefixClear`}),`) и суффиксы профилей (`,c.jsx(n.code,{children:`suffix`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический и изоморфный интерфейс`}),` — чистые функции с нулевыми внешними зависимостями, 100% SSR-совместимость и полная поддержка tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Основной метод для извлечения чистого имени пользователя или дескриптора профиля из полного URL или пользовательского ввода.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — идентификатор социальной сети (например, `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: InputSocialValue`}),` — полная ссылка на профиль, строка никнейма, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — извлеченное чистое имя пользователя или значение, либо пустая строка при некорректных или опасных данных.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

const username = MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// Результат: 'dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`getbyitem`,children:c.jsx(n.code,{children:`getByItem`})}),`
`,c.jsx(n.p,{children:`Извлекает чистое имя пользователя напрямую с использованием уже найденного объекта конфигурации платформы (без повторного поиска по коду).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: InputSocialItem | undefined`}),` — объект конфигурации социальной сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: InputSocialValue`}),` — полная ссылка на профиль, строка никнейма, число, null или undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — извлеченное чистое имя пользователя или значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, MediaSocials, InputSocialType } from '@dxtmisha/media'

const item = MediaSocials.get(InputSocialType.github)
const username = MediaSocialValue.getByItem(item, 'https://github.com/dxtmisha')
// Результат: 'dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`внутренний-конвейер-обработки`,children:`Внутренний конвейер обработки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toAt(value: string): string`}),` — удаляет начальные символы `,c.jsx(n.code,{children:`@`}),` из значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toClearUrl(url: InputSocialValue): string`}),` — удаляет протокол, www, порты, параметры запроса и хеши, защищает от опасных протоколов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toPrefix(value: string, prefixClear?: RegExp): string`}),` — удаляет префикс URL платформы с использованием настроенного регулярного выражения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toQueryOrHash(value: string): string`}),` — удаляет параметры URL-запроса (`,c.jsx(n.code,{children:`?`}),`) и хеш-фрагменты (`,c.jsx(n.code,{children:`#`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSlash(value: string): string`}),` — удаляет завершающие слэши из значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — удаляет суффикс платформы из конца строки, если он присутствует.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — поддерживаемые типы входных данных для ссылок на профили или введенных значений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};