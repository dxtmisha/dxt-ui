import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/TextIncludeInstance - Изолированный реестр текстов`}),`
`,c.jsx(n.h1,{id:`класс-textincludeinstance`,children:`Класс TextIncludeInstance`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`TextIncludeInstance`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` реализует изолированный в рамках запроса реактивный реестр (`,c.jsx(n.code,{children:`shallowRef<TextList>`}),`) стандартных UI-текстов компонентов, используемый внутри `,c.jsx(n.code,{children:`TextInclude`}),` через `,c.jsx(n.code,{children:`ServerStorage`}),` для исключения утечек локализации между запросами SSR.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированный реактивный реестр`}),` — хранит все 44 стандартных текста компонентов внутри `,c.jsx(n.code,{children:`shallowRef<TextList>`}),`, обеспечивая безопасную локализацию на каждый SSR-запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамические функции-резолверы`}),` — поддерживает как статические строки, так и колбэки `,c.jsx(n.code,{children:`() => string`}),` через `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Недеструктивное обновление`}),` — `,c.jsx(n.code,{children:`initText()`}),` объединяет частичные переопределения через `,c.jsx(n.code,{children:`getObjectNoUndefined`}),`, сохраняя существующие ключи при `,c.jsx(n.code,{children:`undefined`}),` и блокируя ключи загрязнения прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный поиск собственных свойств`}),` — `,c.jsx(n.code,{children:`getGlobalText()`}),` проверяет наличие ключа через `,c.jsx(n.code,{children:`hasKey()`}),`, исключая чтение унаследованных свойств `,c.jsx(n.code,{children:`Object.prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`чтение-и-обновление-текстов`,children:`Чтение и обновление текстов`}),`
`,c.jsx(n.h4,{id:`getglobaltext`,children:c.jsx(n.code,{children:`getGlobalText`})}),`
`,c.jsxs(n.p,{children:[`Возвращает текстовое значение из реестра экземпляра по ключу `,c.jsx(n.code,{children:`TextIndex`}),`, динамически вызывая функции-резолверы.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: TextIndex`}),` — Ключ текста (например, `,c.jsx(n.code,{children:`'cancel'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'search'`}),` или пользовательский ключ).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Разрешённая строка текста или `,c.jsx(n.code,{children:`undefined`}),`, если ключ отсутствует либо пуст.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TextIncludeInstance } from '@dxtmisha/constructor'

const registry = new TextIncludeInstance()
const cancelLabel = registry.getGlobalText('cancel') // 'Cancel'
`})}),`
`,c.jsx(n.h4,{id:`inittext`,children:c.jsx(n.code,{children:`initText`})}),`
`,c.jsxs(n.p,{children:[`Недеструктивно объединяет частичные переопределения текстов с `,c.jsx(n.code,{children:`list.value`}),` (сохраняя остальные значения по умолчанию и игнорируя `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`texts?: Readonly<Partial<TextList>>`}),` — Частичный словарь статических строк или функций `,c.jsx(n.code,{children:`() => string`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`registry.initText({
  cancel: 'Отмена',
  loading: () => 'Загрузка данных...'
})
`})}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly list: ShallowRef<TextList>`}),` — Реактивная ссылка `,c.jsx(n.code,{children:`shallowRef`}),`, содержащая текущий словарь текстов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`textvalue`,children:`TextValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | (() => string) | undefined`}),` — Статическая строка текста или динамическая функция-геттер.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`textlist`,children:`TextList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<TextIndex, TextValue>`}),` — Словарь, сопоставляющий стандартные ключи `,c.jsx(n.code,{children:`TextIndex`}),` (и произвольные строки) со значениями `,c.jsx(n.code,{children:`TextValue`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};