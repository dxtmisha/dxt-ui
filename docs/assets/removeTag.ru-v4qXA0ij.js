import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/removeTag - Удаление HTML- и XML-тегов из строки`}),`
`,l.jsx(n.h1,{id:`removetag`,children:l.jsx(n.code,{children:`removeTag`})}),`
`,l.jsx(n.p,{children:`Высокопроизводительная утилита для удаления всех HTML/XML-тегов или заданного списка тегов из строки с сохранением текстового содержимого.`}),`
`,l.jsxs(n.p,{children:[`Результат — обычный текст. Удаление тегов может соединить соседние части в строку, похожую на HTML; для текстового вывода используйте `,l.jsx(n.code,{children:`textContent`}),`/интерполяцию, а при формировании HTML кодируйте текст через `,l.jsx(n.code,{children:`encodeAttribute`}),` или включайте `,l.jsx(n.code,{children:`shouldEscape`}),` у highlighter.`]}),`
`,l.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Полная поддержка HTML/XML и служебных структур`}),` — удаляет стандартные элементы, самозакрывающиеся теги (`,l.jsx(n.code,{children:`<br/>`}),`, `,l.jsx(n.code,{children:`<img />`}),`), многострочные блоки, HTML-комментарии (`,l.jsx(n.code,{children:`<!-- ... -->`}),`, `,l.jsx(n.code,{children:`<!-- ... --!>`}),`), `,l.jsx(n.code,{children:`<!DOCTYPE ...>`}),` (включая закавыченные идентификаторы с `,l.jsx(n.code,{children:`>`}),`), `,l.jsx(n.code,{children:`<![CDATA[...]]>`}),` и `,l.jsx(n.code,{children:`<?xml ...?>`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Точечная фильтрация тегов`}),` — возможность удалять только указанные теги (например, `,l.jsx(n.code,{children:`'b'`}),` или `,l.jsx(n.code,{children:`['b', 'i']`}),`), сохраняя остальную разметку нетронутой.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка минифицированного HTML и атрибутов`}),` — безошибочно обрабатывает слитные закавыченные атрибуты без пробелов (`,l.jsx(n.code,{children:`<img src="x"onerror="alert(1)">`}),`, `,l.jsx(n.code,{children:`<div class="a"id="b">`}),`) и атрибуты, содержащие `,l.jsx(n.code,{children:`>`}),` или `,l.jsx(n.code,{children:`/>`}),` внутри кавычек.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Быстрый выход (Fast-Path)`}),` — мгновенно возвращает исходную строку, если в ней отсутствует символ `,l.jsx(n.code,{children:`<`}),`, полностью минуя выполнение регулярных выражений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Обработка атрибутов`}),` — шаблон различает закавыченные и незакавыченные значения, включая атрибуты в неполной разметке.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность спецсимволов замены`}),` — использует функцию-реплейсер `,l.jsx(n.code,{children:`() => replacement`}),`, что исключает интерпретацию шаблонов подстановки (`,l.jsx(n.code,{children:`$&`}),`, `,l.jsx(n.code,{children:`$1`}),`, `,l.jsx(n.code,{children:`$$`}),`) и возвращает переданную строку замены буквально.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Кэширование скомпилированных выражений`}),` — автоматически кэширует динамические регулярные выражения для тегов и контентных тегов в ограниченных буферах (до 128 записей в каждом) с канонической сортировкой ключей для предотвращения накладных расходов повторной компиляции.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и полная совместимость с SSR`}),` — чистая функция без зависимостей от глобальных объектов браузера (`,l.jsx(n.code,{children:`window`}),`/`,l.jsx(n.code,{children:`document`}),`), полностью безопасная для серверного рендеринга (Node.js/Nitro).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Интеграция с системой подсветки`}),` — идеально дополняет `,l.jsx(n.code,{children:`addTagHighlightMatch`}),`, позволяя быстро очистить теги подсветки поисковых совпадений `,l.jsx(n.code,{children:`<span class="sys-highlight-match">`}),`.`]}),`
`]}),`
`,l.jsxs(n.blockquote,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Примечание:`}),` По умолчанию (`,l.jsx(n.code,{children:`removeContent = true`}),`) исполняемые теги и стили (`,l.jsx(n.code,{children:`<script>`}),`, `,l.jsx(n.code,{children:`<style>`}),`, `,l.jsx(n.code,{children:`<noscript>`}),`) или теги, указанные в `,l.jsx(n.code,{children:`removeContent`}),`, удаляются молча вместе со своим содержимым без применения `,l.jsx(n.code,{children:`replacement`}),`, предотвращая утечку программного кода и CSS-правил в текст. Остальные теги форматирования и разметки сохраняют текстовое содержимое, а синтаксис их тегов заменяется на `,l.jsx(n.code,{children:`replacement`}),`. При указании фильтра `,l.jsx(n.code,{children:`tag`}),` удаляются только соответствующие теги, при этом исполняемые теги по-прежнему удаляются с содержимым, если явно не указано `,l.jsx(n.code,{children:`removeContent: false`}),`.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — Исходное значение для преобразования в текст и обработки.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options?: RemoveTagOptions`}),` — Объект настроек удаления тегов:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`tag?: string | string[]`}),` — Имя тега или массив тегов для удаления. Если опущен (`,l.jsx(n.code,{children:`undefined`}),`), удаляются все HTML/XML-теги.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`replacement?: string`}),` — Строка, на которую будут заменены удалённые теги (не применяется к молча удаляемым блокам содержимого; по умолчанию пустая строка `,l.jsx(n.code,{children:`''`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`removeContent?: boolean | string | string[]`}),` — Нужно ли удалять содержимое тегов `,l.jsx(n.code,{children:`<script>`}),`, `,l.jsx(n.code,{children:`<style>`}),`, `,l.jsx(n.code,{children:`<noscript>`}),` (или указанных тегов). По умолчанию `,l.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string`}),` — Очищенная строка без тегов. Возвращает пустую строку `,l.jsx(n.code,{children:`''`}),`, если передано значение `,l.jsx(n.code,{children:`null`}),` или `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { removeTag } from '@dxtmisha/functional-basic'

// 1. Удаление всех HTML-тегов (блоки script и style по умолчанию удаляются вместе с содержимым)
removeTag('<p>Привет, <b>мир</b>!</p><script>alert(1)<\/script>')
// => 'Привет, мир!'

// 2. Удаление вложенных и многострочных тегов
removeTag('<div class="card">
  <span>Контент</span>
</div>')
// => '
  Контент
'

// 3. Удаление самозакрывающихся тегов
removeTag('Строка 1<br/>Строка 2<hr><img src="pic.jpg" alt="фото" />')
// => 'Строка 1Строка 2'

// 4. Удаление комментариев, DOCTYPE и CDATA
removeTag('<!DOCTYPE html><!-- комментарий -->Привет <![CDATA[данные]]>')
// => 'Привет '

// 5. Удаление только указанных тегов (один тег или массив)
removeTag('<b>Жирный</b> и <i>Курсив</i> и <p>Текст</p>', { tag: 'b' })
// => 'Жирный и <i>Курсив</i> и <p>Текст</p>'

removeTag('<b>Жирный</b> и <i>Курсив</i> и <p>Текст</p>', { tag: ['b', 'i'] })
// => 'Жирный и Курсив и <p>Текст</p>'

// 6. Минифицированный HTML и слитные закавыченные атрибуты без пробелов
removeTag('<img src="x"onerror="alert(1)">Привет')
// => 'Привет'

removeTag('<div class="a"id="b">Контент</div>', { tag: 'div' })
// => 'Контент'

// 7. Кастомная строка замены (безопасна для символов доллара)
removeTag('<p>Привет</p><p>мир</p>', { replacement: ' ' })
// => ' Привет  мир '

removeTag('<p>Товар</p>', { replacement: '$100' })
// => '$100Товар$100'

// 8. Сохранение содержимого script и style (removeContent = false)
removeTag('<p>Привет</p><script>alert(1)<\/script>', { removeContent: false })
// => 'Приветalert(1)'

// 9. Удаление кастомных тегов вместе с содержимым (removeContent = 'pre' или массив тегов)
removeTag('<p>Статья</p><pre>const x = 10;</pre><code>var y = 20;</code>', { removeContent: 'pre' })
// => 'Статьяvar y = 20;'

// 10. Очистка подсветки поисковых совпадений
import { addTagHighlightMatch } from '@dxtmisha/functional-basic'

const highlighted = addTagHighlightMatch('Яблоко и Банан', 'яблоко')
// '<span class="sys-highlight-match">Яблоко</span> и Банан'

removeTag(highlighted, { tag: 'span' })
// 'Яблоко и Банан'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};