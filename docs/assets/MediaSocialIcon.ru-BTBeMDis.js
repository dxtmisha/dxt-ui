import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocialIcon - Реестр пользовательских векторных иконок`}),`
`,c.jsx(n.h1,{id:`класс-mediasocialicon`,children:`Класс MediaSocialIcon`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`MediaSocialIcon`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя. Вместо него используйте `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaSocialIcon`}),` представляет собой `,c.jsx(n.strong,{children:`основной класс (статический)`}),`, предназначенный для управления регистрацией, хранением, разрешением и применением пользовательских векторных SVG-иконок для социальных сетей. Он выступает в роли централизованного реестра иконок, используемого классами `,c.jsx(n.code,{children:`MediaSocials`}),` и `,c.jsx(n.code,{children:`MediaSocial`}),` для переопределения стандартных иконок платформы в дизайн-системе.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированный от прототипа реестр`}),` — хранит кастомные SVG-иконки в словаре на базе `,c.jsx(n.code,{children:`Object.create(null)`}),`, что полностью исключает уязвимости загрязнения прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочечные вызовы (Method Chaining)`}),` — методы `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),` и `,c.jsx(n.code,{children:`reset`}),` возвращают `,c.jsx(n.code,{children:`typeof MediaSocialIcon`}),`, обеспечивая выразительный вызов нескольких операций подряд.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Одиночная и пакетная регистрация`}),` — поддерживает добавление отдельных иконок с автоматической обрезкой пробелов (`,c.jsx(n.code,{children:`add`}),`) или массовый импорт словарей (`,c.jsx(n.code,{children:`addList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обогащение элементов`}),` — прозрачно подставляет зарегистрированные векторные иконки в объекты конфигурации социальных сетей через метод `,c.jsx(n.code,{children:`toItem()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нулевые накладные расходы`}),` — внутренний флаг `,c.jsx(n.code,{children:`hasCustomIcons`}),` гарантирует возврат за O(1) без лишних вычислений, когда реестр пуст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное управление состоянием`}),` — поддерживает точечное удаление иконки для конкретной сети (`,c.jsx(n.code,{children:`remove`}),`) и полный сброс реестра (`,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отсутствие внешних зависимостей`}),` — полностью изоморфный код, безопасный для серверного рендеринга (SSR).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`реестр-и-управление`,children:`Реестр и управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get icons(): Readonly<InputSocialIcons>`}),` — возвращает снимок словаря всех зарегистрированных кастомных иконок только для чтения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static has(code: InputSocialTypeValue): boolean`}),` — проверяет, зарегистрирована ли кастомная иконка для указанного кода социальной сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): string | undefined`}),` — возвращает кастомную SVG-иконку по коду социальной сети, либо `,c.jsx(n.code,{children:`undefined`}),`, если иконка не зарегистрирована.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static add(code: InputSocialTypeValue, icon: string): typeof MediaSocialIcon`}),` — регистрирует пользовательскую векторную иконку (с автоматической очисткой концевых пробелов). Возвращает конструктор класса для цепочечных вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addList(icons: InputSocialIcons): typeof MediaSocialIcon`}),` — регистрирует пакет иконок из переданного словаря. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static remove(code: InputSocialTypeValue): boolean`}),` — удаляет кастомную иконку по коду сети, возвращая `,c.jsx(n.code,{children:`true`}),`, если иконка присутствовала и была удалена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): typeof MediaSocialIcon`}),` — полностью очищает реестр пользовательских иконок. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`преобразование-элементов`,children:`Преобразование элементов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toItem<Mask = unknown>(item: InputSocialItem<Mask>): InputSocialItem<Mask>`}),` — безопасно обогащает конфигурационный элемент социальной сети зарегистрированной векторной иконкой, возвращая поверхностную копию объекта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Partial<Record<InputSocialType, string>>`}),` — словарь, сопоставляющий коды социальных сетей со строками SVG-разметки или именами иконок.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — уникальный код-идентификатор социальной сети.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — отображаемое название платформы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — разрешенная или кастомная разметка иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — URL-префикс профиля пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — нормализованный шаблон регулярного выражения для поиска префикса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — URL-суффикс профиля пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — конфигурация маски ввода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — префикс или символ никнейма.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — шаблон для очистки или извлечения никнейма.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

// Регистрация кастомных иконок с цепочечными вызовами
MediaSocialIcon
  .reset()
  .add(InputSocialType.github, '<svg class="custom-gh">...</svg>')
  .addList({
    [InputSocialType.telegram]: '<svg class="custom-tg">...</svg>',
    [InputSocialType.instagram]: '<svg class="custom-ig">...</svg>'
  })

// Проверка наличия и получение иконки
if (MediaSocialIcon.has(InputSocialType.github)) {
  const iconMarkup = MediaSocialIcon.get(InputSocialType.github)
  console.log(iconMarkup)
}

// Получение снимка всех зарегистрированных кастомных иконок
const allIcons = MediaSocialIcon.icons
console.log(Object.keys(allIcons))

// Удаление конкретной иконки
MediaSocialIcon.remove(InputSocialType.github)

// Сброс всех зарегистрированных иконок
MediaSocialIcon.reset()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};