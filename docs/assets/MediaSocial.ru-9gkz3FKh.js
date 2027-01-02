import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocial - Профили социальных сетей и URL`}),`
`,c.jsx(t.h1,{id:`класс-mediasocial`,children:`Класс MediaSocial`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocial`}),` представляет собой `,c.jsx(t.strong,{children:`основной класс (статический)`}),`, предназначенный для управления конфигурациями социальных сетей, генерации ссылок на профили, извлечения имени пользователя и переопределения иконок для более чем 35 поддерживаемых платформ.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенный каталог платформ`}),` — готовые конфигурации для более чем 35 международных и региональных социальных сетей (например, GitHub, Telegram, LinkedIn, X, ВКонтакте, WeChat, Zalo).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построение ссылок на профили`}),` — автоматическое формирование канонических ссылок из имени пользователя или логина (`,c.jsx(t.code,{children:`getUrl`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение имени пользователя`}),` — парсинг полных ссылок на профили для безопасного извлечения логина путем удаления префиксов и суффиксов (`,c.jsx(t.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка кастомных иконок`}),` — автоматическое обогащение метаданных платформ кастомными векторными иконками через `,c.jsx(t.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — выполнение всех операций напрямую через класс без необходимости создания экземпляра.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление-url-и-значениями`,children:`Управление URL и значениями`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getNickname(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — возвращает отформатированный никнейм с префиксом (например, `,c.jsx(t.code,{children:`'@username'`}),`) или пустую строку, если никнеймы не поддерживаются платформой или значение невалидно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getUrl(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — строит полную ссылку на профиль по имени пользователя или частичной строке с использованием настроенного префикса и суффикса платформы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getValue(code: InputSocialTypeValue, url: InputSocialValue): string`}),` — извлекает чистое имя пользователя или логин из полной ссылки на профиль путем удаления префиксов, параметров запроса, хэшей и суффиксов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`каталог-и-получение-данных`,children:`Каталог и получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — возвращает конфигурацию социальной сети по ее коду, дополненную кастомной иконкой из `,c.jsx(t.code,{children:`MediaSocialIcon`}),` при ее наличии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): InputSocialList`}),` — возвращает полный массив конфигураций всех поддерживаемых социальных сетей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`кастомные-иконки`,children:`Кастомные иконки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addIcon(code: InputSocialTypeValue, icon: string): typeof MediaSocial`}),` — регистрирует кастомную строку иконки или SVG-разметку для указанной социальной сети через `,c.jsx(t.code,{children:`MediaSocialIcon`}),`. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addIcons(icons: InputSocialIcons): typeof MediaSocial`}),` — регистрирует несколько кастомных иконок пакетом из переданного словаря через `,c.jsx(t.code,{children:`MediaSocialIcon`}),`. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — уникальный код-идентификатор социальной сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — отображаемое название социальной сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — префикс URL для ссылки на профиль (например, `,c.jsx(t.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — нормализованный шаблон регулярного выражения для сопоставления или очистки префикса URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — суффикс URL для ссылки на профиль.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — опциональная конфигурация маски ввода для полей формы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — имя или SVG-разметка иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — символ или строка префикса никнейма (например, `,c.jsx(t.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — шаблон регулярного выражения для извлечения или очистки никнейма.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Partial<Record<InputSocialType, string>>`}),` — словарь сопоставления кодов социальных сетей со строками разметки или идентификаторами иконок.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Перечисление (enum) кодов поддерживаемых социальных сетей: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Построение полной ссылки на профиль по логину
const profileUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')
// Результат: 'https://github.com/dxtmisha'

// Извлечение логина из полной ссылки на профиль
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')
// Результат: 'dxtmisha'

// Форматирование никнейма с префиксом
const nickname = MediaSocial.getNickname(InputSocialType.instagram, 'dxtmisha')
// Результат: '@dxtmisha'

// Получение объекта конфигурации
const githubConfig = MediaSocial.get(InputSocialType.github)
console.log(githubConfig?.name) // 'GitHub'
console.log(githubConfig?.prefix) // 'https://github.com/'

// Регистрация кастомных иконок напрямую через MediaSocial (делегируется в MediaSocialIcon)
MediaSocial
  .addIcon(InputSocialType.telegram, '<svg class="custom-tg">...</svg>')
  .addIcons({
    [InputSocialType.github]: '<svg class="custom-gh">...</svg>'
  })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};