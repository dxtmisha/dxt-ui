import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocials - Каталог метаданных и поиск социальных сетей`}),`
`,c.jsx(t.h1,{id:`класс-mediasocials`,children:`Класс MediaSocials`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`MediaSocials`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя. Вместо него используйте `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocials`}),` представляет собой `,c.jsx(t.strong,{children:`основной класс (статический)`}),`, отвечающий за хранение, индексацию и предоставление каталога конфигураций социальных сетей. Он обеспечивает централизованный поиск по коду сети с ленивым `,c.jsx(t.code,{children:`Map`}),`-индексированием и интегрируется с `,c.jsx(t.code,{children:`MediaSocialIcon`}),` для автоматического обогащения элементов пользовательскими иконками.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованный каталог`}),` — содержит полные конфигурации метаданных для более чем 35 глобальных и региональных социальных сетей (GitHub, Telegram, Instagram, WeChat, Zalo и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое Map-индексирование`}),` — строит индекс `,c.jsx(t.code,{children:`Map`}),` в памяти при первом запросе для мгновенного поиска за O(1) по коду сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обогащение кастомными иконками`}),` — автоматически применяет зарегистрированные векторные иконки из `,c.jsx(t.code,{children:`MediaSocialIcon`}),` к возвращаемым элементам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защитная неизменяемость`}),` — возвращает поверхностные копии элементов конфигурации для предотвращения случайных мутаций исходного каталога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — все операции вызываются непосредственно у класса без создания экземпляров.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`каталог-и-поиск`,children:`Каталог и поиск`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — возвращает конфигурацию социальной сети по ее коду, обогащенную кастомной иконкой из `,c.jsx(t.code,{children:`MediaSocialIcon`}),`, либо `,c.jsx(t.code,{children:`undefined`}),`, если элемент не найден.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): InputSocialList`}),` — возвращает полный массив всех конфигураций социальных сетей с примененными кастомными иконками.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`внутренние-вспомогательные-методы`,children:`Внутренние вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static find(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — выполняет ленивую инициализацию `,c.jsx(t.code,{children:`Map`}),` и извлекает сырой элемент метаданных по коду.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — уникальный код-идентификатор социальной сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — отображаемое название платформы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — URL-префикс профиля пользователя (например, `,c.jsx(t.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — нормализованный шаблон регулярного выражения для удаления или поиска префикса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — URL-суффикс профиля пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — опциональная настройка маски ввода для полей форм.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — имя или SVG-разметка иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — символ или префикс никнейма (например, `,c.jsx(t.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — шаблон для очистки или извлечения никнейма.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsociallist`,children:`InputSocialList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`InputSocialItem[]`}),` — массив элементов конфигураций социальных сетей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — строковое объединение или тип перечисления поддерживаемых кодов социальных сетей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};