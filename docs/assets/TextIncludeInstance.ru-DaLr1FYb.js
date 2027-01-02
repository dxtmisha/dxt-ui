import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/TextIncludeInstance - Изолированный реестр текстов`}),`
`,c.jsx(t.h1,{id:`класс-textincludeinstance`,children:`Класс TextIncludeInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`TextIncludeInstance`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` реализует изолированный в рамках запроса реактивный реестр (`,c.jsx(t.code,{children:`shallowRef<TextList>`}),`) стандартных UI-текстов компонентов, используемый внутри `,c.jsx(t.code,{children:`TextInclude`}),` через `,c.jsx(t.code,{children:`ServerStorage`}),` для исключения утечек локализации между запросами SSR.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированный реактивный реестр`}),` — хранит все 44 стандартных текста компонентов внутри `,c.jsx(t.code,{children:`shallowRef<TextList>`}),`, обеспечивая безопасную локализацию на каждый SSR-запрос.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамические функции-резолверы`}),` — поддерживает как статические строки, так и колбэки `,c.jsx(t.code,{children:`() => string`}),` через `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Недеструктивное обновление`}),` — `,c.jsx(t.code,{children:`initText()`}),` объединяет частичные переопределения через `,c.jsx(t.code,{children:`getObjectNoUndefined`}),`, сохраняя существующие ключи при `,c.jsx(t.code,{children:`undefined`}),` и блокируя ключи загрязнения прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный поиск собственных свойств`}),` — `,c.jsx(t.code,{children:`getGlobalText()`}),` проверяет наличие ключа через `,c.jsx(t.code,{children:`hasKey()`}),`, исключая чтение унаследованных свойств `,c.jsx(t.code,{children:`Object.prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение-и-обновление-текстов`,children:`Чтение и обновление текстов`}),`
`,c.jsx(t.h4,{id:`getglobaltext`,children:c.jsx(t.code,{children:`getGlobalText`})}),`
`,c.jsxs(t.p,{children:[`Возвращает текстовое значение из реестра экземпляра по ключу `,c.jsx(t.code,{children:`TextIndex`}),`, динамически вызывая функции-резолверы.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: TextIndex`}),` — Ключ текста (например, `,c.jsx(t.code,{children:`'cancel'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'search'`}),` или пользовательский ключ).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Разрешённая строка текста или `,c.jsx(t.code,{children:`undefined`}),`, если ключ отсутствует либо пуст.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TextIncludeInstance } from '@dxtmisha/constructor'

const registry = new TextIncludeInstance()
const cancelLabel = registry.getGlobalText('cancel') // 'Cancel'
`})}),`
`,c.jsx(t.h4,{id:`inittext`,children:c.jsx(t.code,{children:`initText`})}),`
`,c.jsxs(t.p,{children:[`Недеструктивно объединяет частичные переопределения текстов с `,c.jsx(t.code,{children:`list.value`}),` (сохраняя остальные значения по умолчанию и игнорируя `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`texts?: Readonly<Partial<TextList>>`}),` — Частичный словарь статических строк или функций `,c.jsx(t.code,{children:`() => string`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`registry.initText({
  cancel: 'Отмена',
  loading: () => 'Загрузка данных...'
})
`})}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly list: ShallowRef<TextList>`}),` — Реактивная ссылка `,c.jsx(t.code,{children:`shallowRef`}),`, содержащая текущий словарь текстов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`textvalue`,children:`TextValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | (() => string) | undefined`}),` — Статическая строка текста или динамическая функция-геттер.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`textlist`,children:`TextList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<TextIndex, TextValue>`}),` — Словарь, сопоставляющий стандартные ключи `,c.jsx(t.code,{children:`TextIndex`}),` (и произвольные строки) со значениями `,c.jsx(t.code,{children:`TextValue`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};