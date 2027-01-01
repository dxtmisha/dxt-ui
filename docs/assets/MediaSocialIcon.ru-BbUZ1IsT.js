import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaSocialIcon - Реестр пользовательских векторных иконок`}),`
`,c.jsx(t.h1,{id:`класс-mediasocialicon`,children:`Класс MediaSocialIcon`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`MediaSocialIcon`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя. Вместо него используйте `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaSocialIcon`}),` представляет собой `,c.jsx(t.strong,{children:`основной класс (статический)`}),`, предназначенный для управления регистрацией, хранением, разрешением и применением пользовательских векторных SVG-иконок для социальных сетей. Он выступает в роли централизованного реестра иконок, используемого классами `,c.jsx(t.code,{children:`MediaSocials`}),` и `,c.jsx(t.code,{children:`MediaSocial`}),` для переопределения стандартных иконок платформы в дизайн-системе.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированный от прототипа реестр`}),` — хранит кастомные SVG-иконки в словаре на базе `,c.jsx(t.code,{children:`Object.create(null)`}),`, что полностью исключает уязвимости загрязнения прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочечные вызовы (Method Chaining)`}),` — методы `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`addList`}),` и `,c.jsx(t.code,{children:`reset`}),` возвращают `,c.jsx(t.code,{children:`typeof MediaSocialIcon`}),`, обеспечивая выразительный вызов нескольких операций подряд.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Одиночная и пакетная регистрация`}),` — поддерживает добавление отдельных иконок с автоматической обрезкой пробелов (`,c.jsx(t.code,{children:`add`}),`) или массовый импорт словарей (`,c.jsx(t.code,{children:`addList`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обогащение элементов`}),` — прозрачно подставляет зарегистрированные векторные иконки в объекты конфигурации социальных сетей через метод `,c.jsx(t.code,{children:`toItem()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нулевые накладные расходы`}),` — внутренний флаг `,c.jsx(t.code,{children:`hasCustomIcons`}),` гарантирует возврат за O(1) без лишних вычислений, когда реестр пуст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное управление состоянием`}),` — поддерживает точечное удаление иконки для конкретной сети (`,c.jsx(t.code,{children:`remove`}),`) и полный сброс реестра (`,c.jsx(t.code,{children:`reset`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие внешних зависимостей`}),` — полностью изоморфный код, безопасный для серверного рендеринга (SSR).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`реестр-и-управление`,children:`Реестр и управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get icons(): Readonly<InputSocialIcons>`}),` — возвращает снимок словаря всех зарегистрированных кастомных иконок только для чтения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static has(code: InputSocialTypeValue): boolean`}),` — проверяет, зарегистрирована ли кастомная иконка для указанного кода социальной сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): string | undefined`}),` — возвращает кастомную SVG-иконку по коду социальной сети, либо `,c.jsx(t.code,{children:`undefined`}),`, если иконка не зарегистрирована.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static add(code: InputSocialTypeValue, icon: string): typeof MediaSocialIcon`}),` — регистрирует пользовательскую векторную иконку (с автоматической очисткой концевых пробелов). Возвращает конструктор класса для цепочечных вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addList(icons: InputSocialIcons): typeof MediaSocialIcon`}),` — регистрирует пакет иконок из переданного словаря. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static remove(code: InputSocialTypeValue): boolean`}),` — удаляет кастомную иконку по коду сети, возвращая `,c.jsx(t.code,{children:`true`}),`, если иконка присутствовала и была удалена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): typeof MediaSocialIcon`}),` — полностью очищает реестр пользовательских иконок. Возвращает конструктор класса для цепочечных вызовов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`преобразование-элементов`,children:`Преобразование элементов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static toItem<Mask = unknown>(item: InputSocialItem<Mask>): InputSocialItem<Mask>`}),` — безопасно обогащает конфигурационный элемент социальной сети зарегистрированной векторной иконкой, возвращая поверхностную копию объекта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Partial<Record<InputSocialType, string>>`}),` — словарь, сопоставляющий коды социальных сетей со строками SVG-разметки или именами иконок.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — уникальный код-идентификатор социальной сети.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — отображаемое название платформы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — разрешенная или кастомная разметка иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — URL-префикс профиля пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — нормализованный шаблон регулярного выражения для поиска префикса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — URL-суффикс профиля пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — конфигурация маски ввода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — префикс или символ никнейма.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — шаблон для очистки или извлечения никнейма.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых кодов социальных сетей: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};