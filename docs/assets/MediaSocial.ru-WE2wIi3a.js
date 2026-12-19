import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/Classes/MediaSocial - Профили социальных сетей и URL`}),`
`,c.jsx(n.h1,{id:`класс-mediasocial`,children:`Класс MediaSocial`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaSocial`}),` представляет собой `,c.jsx(n.strong,{children:`основной класс (статический)`}),`, предназначенный для управления конфигурациями социальных сетей, генерации ссылок на профили, извлечения имени пользователя и переопределения иконок для более чем 35 поддерживаемых платформ.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенный каталог платформ`}),` — готовые конфигурации для более чем 35 международных и региональных социальных сетей (например, GitHub, Telegram, LinkedIn, X, ВКонтакте, WeChat, Zalo).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построение ссылок на профили`}),` — автоматическое формирование канонических ссылок из имени пользователя или логина (`,c.jsx(n.code,{children:`getUrl`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение имени пользователя`}),` — парсинг полных ссылок на профили для безопасного извлечения логина путем удаления префиксов и суффиксов (`,c.jsx(n.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка кастомных иконок`}),` — автоматическое обогащение метаданных платформ кастомными векторными иконками через `,c.jsx(n.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — выполнение всех операций напрямую через класс без необходимости создания экземпляра.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление-url-и-значениями`,children:`Управление URL и значениями`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getNickname(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — возвращает отформатированный никнейм с префиксом (например, `,c.jsx(n.code,{children:`'@username'`}),`) или пустую строку, если никнеймы не поддерживаются платформой или значение невалидно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getUrl(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — строит полную ссылку на профиль по имени пользователя или частичной строке с использованием настроенного префикса и суффикса платформы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getValue(code: InputSocialTypeValue, url: InputSocialValue): string`}),` — извлекает чистое имя пользователя или логин из полной ссылки на профиль путем удаления префиксов, параметров запроса, хэшей и суффиксов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`каталог-и-получение-данных`,children:`Каталог и получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — возвращает конфигурацию социальной сети по ее коду, дополненную кастомной иконкой из `,c.jsx(n.code,{children:`MediaSocialIcon`}),` при ее наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): InputSocialList`}),` — возвращает полный массив конфигураций всех поддерживаемых социальных сетей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`кастомные-иконки`,children:`Кастомные иконки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addIcon(code: InputSocialTypeValue, icon: string): typeof MediaSocial`}),` — регистрирует кастомную строку иконки или SVG-разметку для указанной социальной сети через `,c.jsx(n.code,{children:`MediaSocialIcon`}),`. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addIcons(icons: InputSocialIcons): typeof MediaSocial`}),` — регистрирует несколько кастомных иконок пакетом из переданного словаря через `,c.jsx(n.code,{children:`MediaSocialIcon`}),`. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — уникальный код-идентификатор социальной сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — отображаемое название социальной сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — префикс URL для ссылки на профиль (например, `,c.jsx(n.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — нормализованный шаблон регулярного выражения для сопоставления или очистки префикса URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — суффикс URL для ссылки на профиль.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — опциональная конфигурация маски ввода для полей формы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — имя или SVG-разметка иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — символ или строка префикса никнейма (например, `,c.jsx(n.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — шаблон регулярного выражения для извлечения или очистки никнейма.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Partial<Record<InputSocialType, string>>`}),` — словарь сопоставления кодов социальных сетей со строками разметки или идентификаторами иконок.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Перечисление (enum) кодов поддерживаемых социальных сетей: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};