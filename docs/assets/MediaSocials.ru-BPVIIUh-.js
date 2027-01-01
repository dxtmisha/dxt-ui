import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocials - Каталог метаданных и поиск социальных сетей`}),`
`,c.jsx(n.h1,{id:`класс-mediasocials`,children:`Класс MediaSocials`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`MediaSocials`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя. Вместо него используйте `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaSocials`}),` представляет собой `,c.jsx(n.strong,{children:`основной класс (статический)`}),`, отвечающий за хранение, индексацию и предоставление каталога конфигураций социальных сетей. Он обеспечивает централизованный поиск по коду сети с ленивым `,c.jsx(n.code,{children:`Map`}),`-индексированием и интегрируется с `,c.jsx(n.code,{children:`MediaSocialIcon`}),` для автоматического обогащения элементов пользовательскими иконками.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованный каталог`}),` — содержит полные конфигурации метаданных для более чем 35 глобальных и региональных социальных сетей (GitHub, Telegram, Instagram, WeChat, Zalo и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое Map-индексирование`}),` — строит индекс `,c.jsx(n.code,{children:`Map`}),` в памяти при первом запросе для мгновенного поиска за O(1) по коду сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обогащение кастомными иконками`}),` — автоматически применяет зарегистрированные векторные иконки из `,c.jsx(n.code,{children:`MediaSocialIcon`}),` к возвращаемым элементам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защитная неизменяемость`}),` — возвращает поверхностные копии элементов конфигурации для предотвращения случайных мутаций исходного каталога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — все операции вызываются непосредственно у класса без создания экземпляров.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`каталог-и-поиск`,children:`Каталог и поиск`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — возвращает конфигурацию социальной сети по ее коду, обогащенную кастомной иконкой из `,c.jsx(n.code,{children:`MediaSocialIcon`}),`, либо `,c.jsx(n.code,{children:`undefined`}),`, если элемент не найден.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): InputSocialList`}),` — возвращает полный массив всех конфигураций социальных сетей с примененными кастомными иконками.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`внутренние-вспомогательные-методы`,children:`Внутренние вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static find(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — выполняет ленивую инициализацию `,c.jsx(n.code,{children:`Map`}),` и извлекает сырой элемент метаданных по коду.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — уникальный код-идентификатор социальной сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — отображаемое название платформы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — URL-префикс профиля пользователя (например, `,c.jsx(n.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — нормализованный шаблон регулярного выражения для удаления или поиска префикса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — URL-суффикс профиля пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — опциональная настройка маски ввода для полей форм.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — имя или SVG-разметка иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — символ или префикс никнейма (например, `,c.jsx(n.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — шаблон для очистки или извлечения никнейма.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsociallist`,children:`InputSocialList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`InputSocialItem[]`}),` — массив элементов конфигураций социальных сетей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

// Получение конфигурации конкретной социальной сети
const github = MediaSocials.get(InputSocialType.github)
if (github) {
  console.log(github.name) // 'GitHub'
  console.log(github.prefix) // 'https://github.com/'
  console.log(github.nickname) // '@'
}

// Получение полного списка всех поддерживаемых сетей
const socialList = MediaSocials.getList()
console.log(\`Количество поддерживаемых сетей: \${socialList.length}\`)

// Безопасный запрос для неизвестного кода
const unknownNetwork = MediaSocials.get('unknown' as any)
console.log(unknownNetwork) // undefined
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};