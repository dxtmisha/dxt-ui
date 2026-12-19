import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/applyTemplate - Применение шаблона к тексту`}),`
`,l.jsx(n.h1,{id:`applytemplate`,children:l.jsx(n.code,{children:`applyTemplate`})}),`
`,l.jsxs(n.p,{children:[`Высокопроизводительная утилита для применения шаблонов к тексту, заменяющая позиционные маркеры (`,l.jsx(n.code,{children:`%d`}),`..`,l.jsx(n.code,{children:`%v`}),`), парные блочные теги (`,l.jsx(n.code,{children:`[tag]контент[/tag]`}),`, `,l.jsx(n.code,{children:`{tag}контент{/tag}`}),`) и именованные плейсхолдеры (`,l.jsx(n.code,{children:`[key]`}),`, `,l.jsx(n.code,{children:`{key}`}),`) значениями из объекта или массива.`]}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Двойной синтаксис скобок`}),` — Взаимозаменяемо поддерживает как квадратные скобки `,l.jsx(n.code,{children:`[key]`}),`, так и фигурные скобки `,l.jsx(n.code,{children:`{key}`}),` в пределах одной шаблонной строки.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Блочные теги и подстановка контента`}),` — Поддерживает парные теги (`,l.jsx(n.code,{children:`[tag]контент[/tag]`}),` или `,l.jsx(n.code,{children:`{tag}контент{/tag}`}),`) с автоматической вставкой внутреннего контента через макрос `,l.jsx(n.code,{children:`[content]`}),` или `,l.jsx(n.code,{children:`{content}`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Позиционные маркеры списка $O(1)$`}),` — Моментально сопоставляет элементы массива с позиционными макросами от `,l.jsx(n.code,{children:`%d`}),` до `,l.jsx(n.code,{children:`%v`}),` (до 19 позиционных аргументов) через константное арифметическое смещение по кодам символов без обхода массивов.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Защита от Prototype Pollution`}),` — Использует `,l.jsx(n.code,{children:`hasKey`}),` для строгой проверки собственных свойств объекта, полностью игнорируя унаследованные свойства прототипа (`,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, `,l.jsx(n.code,{children:`constructor`}),`, `,l.jsx(n.code,{children:`__proto__`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность спецсимволов замены`}),` — Воспринимает знаки доллара (`,l.jsx(n.code,{children:`$`}),`) в значениях и заменяемом контенте буквально, предотвращая искажения подстановки захваченных групп в регулярных выражениях.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Быстрый ранний выход (Fast-Path)`}),` — Пропускает выполнение регулярных выражений, если шаблонная строка не содержит символа `,l.jsx(n.code,{children:`%`}),`, скобок `,l.jsx(n.code,{children:`[`}),`/`,l.jsx(n.code,{children:`{`}),` или слэша тегов `,l.jsx(n.code,{children:`/`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Приведение значений к строке`}),` — Использует `,l.jsx(n.code,{children:`String()`}),` для исходного текста и значений замены; сохраняет `,l.jsx(n.code,{children:`0`}),` и `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасность для SSR`}),` — Чистая функция без побочных эффектов и зависимостей от глобальных объектов браузера или DOM API.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`text: unknown`}),` — Исходный текст или значение с шаблоном. Автоматически приводится к строке.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`replacement?: unknown`}),` — (Опционально) Объект или массив с заменами. Остальные значения игнорируются; без аргумента исходный текст сохраняется.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsxs(n.strong,{children:[`Форматы замены (`,l.jsx(n.code,{children:`replacement`}),`):`]})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Массив (`,l.jsx(n.code,{children:`readonly unknown[]`}),`)`]}),`: Используется для позиционных маркеров от `,l.jsx(n.code,{children:`%d`}),` (индекс 0) до `,l.jsx(n.code,{children:`%v`}),` (индекс 18). Отсутствующие элементы заменяются пустой строкой `,l.jsx(n.code,{children:`''`}),`. Буквы вне диапазона (например, `,l.jsx(n.code,{children:`%a`}),`, `,l.jsx(n.code,{children:`%w`}),`, `,l.jsx(n.code,{children:`%D`}),`) и одиночные знаки `,l.jsx(n.code,{children:`%`}),` сохраняются без изменений.`]}),`
`,l.jsxs(n.li,{children:[l.jsxs(n.strong,{children:[`Объект (`,l.jsx(n.code,{children:`Record<string, unknown>`}),`)`]}),`: Используется для именованных меток в скобках `,l.jsx(n.code,{children:`[key]`}),` или `,l.jsx(n.code,{children:`{key}`}),`, а также для парных тегов `,l.jsx(n.code,{children:`[tag]текст[/tag]`}),` или `,l.jsx(n.code,{children:`{tag}текст{/tag}`}),`.`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Блочные теги`}),`: Если строка замены содержит `,l.jsx(n.code,{children:`[content]`}),` или `,l.jsx(n.code,{children:`{content}`}),`, макрос заменяется внутренним содержимым тега. Если макрос отсутствует, тег и его содержимое целиком заменяются на указанное значение.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Отсутствующие ключи`}),`: Метки, отсутствующие в объекте замены, сохраняются в шаблоне без изменений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Ложные значения (Falsy)`}),`: Числовой `,l.jsx(n.code,{children:`0`}),` и булево `,l.jsx(n.code,{children:`false`}),` сохраняются как `,l.jsx(n.code,{children:`'0'`}),` и `,l.jsx(n.code,{children:`'false'`}),`, а `,l.jsx(n.code,{children:`null`}),` и `,l.jsx(n.code,{children:`undefined`}),` превращаются в пустую строку `,l.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string`}),` — Текст с подставленными значениями шаблона.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { applyTemplate } from '@dxtmisha/functional-basic'

// 1. Позиционные маркеры с использованием массива (%d..%v)
applyTemplate('Привет, %d %e!', ['Иван', 'Иванов'])
// => 'Привет, Иван Иванов!'

applyTemplate('Координаты: %d, %e, %f', [10, 20, 30])
// => 'Координаты: 10, 20, 30'

// 2. Именованные маркеры с объектом ([key] и {key})
applyTemplate('Цена: [price] {currency}', { price: 100, currency: 'USD' })
// => 'Цена: 100 USD'

applyTemplate('Пользователь: [name] <{email}>', { name: 'Алексей', email: 'alex@example.com' })
// => 'Пользователь: Алексей <alex@example.com>'

// 3. Парные блочные теги со вставкой контента через [content] / {content}
const tags = {
link: '<a href="https://example.com">[content]</a>',
bold: '<b>{content}</b>'
}
applyTemplate('Нажмите [link]здесь[/link] или {bold}подробнее{/bold}.', tags)
// => 'Нажмите <a href="https://example.com">здесь</a> или <b>подробнее</b>.'

// 4. Блочные теги без [content] полностью заменяют тег и его содержимое
const badges = { badge: '<span class="badge" />' }
applyTemplate('Товар [badge]новинка[/badge]', badges)
// => 'Товар <span class="badge" />'

// 5. Сохранение значимых ложных значений (0 и false)
applyTemplate('Количество: [count], Активен: [active]', { count: 0, active: false })
// => 'Количество: 0, Активен: false'

applyTemplate('Смещение: %d, Включено: %e', [0, false])
// => 'Смещение: 0, Включено: false'

// 6. Обработка nullish значений и отсутствующих ключей
applyTemplate('Отсутствует: [none], Пусто: [empty]', { empty: null })
// => 'Отсутствует: [none], Пусто: '

// 7. Выход за границы массива и несовпадающие маркеры
applyTemplate('Список: %d, %e, %f, %g', ['первый', 'второй'])
// => 'Список: первый, второй, , '

applyTemplate('Символы: %a %b %D 100%', ['val'])
// => 'Символы: %a %b %D 100%'

// 8. Безопасность знака доллара ($) в значениях и контенте
applyTemplate('Итого: [price]', { price: '$500 USD' })
// => 'Итого: $500 USD'

applyTemplate('Стоимость: [highlight]$100 + $20[/highlight]', {
highlight: '<span class="price">[content]</span>'
})
// => 'Стоимость: <span class="price">$100 + $20</span>'

// 9. Поддержка мультиязычности и Unicode
applyTemplate('Привет, [имя]! %d новых уведомлений 🚀', { имя: 'Алексей' })
// => 'Привет, Алексей! %d новых уведомлений 🚀'

applyTemplate('Xin chào %d, bạn có %e thông báo.', ['Nguyễn', 3])
// => 'Xin chào Nguyễn, bạn có 3 thông báo.'
`}),`
`,l.jsxs(n.p,{children:[`Функция возвращает строку без HTML-экранирования. Для текстового вывода используйте интерполяцию или `,l.jsx(n.code,{children:`textContent`}),`; HTML-шаблоны требуют доверенной разметки и подходящей обработки значений в месте вывода. Сначала выполняется замена блоков, затем одиночных ключей; это простой формат шаблона, а не рекурсивный parser.`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};