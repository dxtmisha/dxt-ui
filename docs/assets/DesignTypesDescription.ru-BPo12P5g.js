import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesDescription - Генератор описания пакета для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypesdescription`,children:`Класс DesignTypesDescription`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesDescription`}),` отвечает за автоматическую генерацию, форматирование и сохранение файла описания пакета (`,c.jsx(t.code,{children:`ai-description.md`}),`), содержащего ключевые возможности, триггеры изучения типов и правила для ИИ-ассистентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический анализ API`}),` — отправляет скомпилированные типы и JavaScript-код ИИ для создания высокоточного резюме пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция промптов и правил`}),` — объединяет техническое описание пакета со списком специализированных промптов из `,c.jsx(t.code,{children:`DesignTypesPrompts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгий формат вывода`}),` — генерирует сжатый обзор без шаблонного текста: назначение пакета, триггеры чтения `,c.jsx(t.code,{children:`ai-types.md`}),` и список ключевых возможностей (1–3 слова на пункт).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение артефакта`}),` — записывает результат в файл `,c.jsx(t.code,{children:`ai-description.md`}),` в корне пакета и кэширует копию в `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для выполнения запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeTypes: DesignTypesMake`}),` — генератор определений типов для получения полного контента деклараций и JS-кода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompts: DesignTypesPrompts`}),` — менеджер промптов для интеграции правил и ресурсов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesMake,
  DesignTypesPrompts,
  DesignTypesDescription
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
const prompts = new DesignTypesPrompts('ai-resources', ai)
const desc = new DesignTypesDescription(ai, makeTypes, prompts)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`is-boolean`,children:c.jsx(t.code,{children:`is(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Проверяет наличие файла `,c.jsx(t.code,{children:`ai-description.md`}),` в проекте.`]}),`
`,c.jsx(t.h3,{id:`iscache-boolean`,children:c.jsx(t.code,{children:`isCache(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Проверяет наличие кэшированного файла `,c.jsx(t.code,{children:`ai-description.md`}),` в директории `,c.jsx(t.code,{children:`ai-types-list`}),`.`]}),`
`,c.jsx(t.h3,{id:`getfulldescription-string`,children:c.jsx(t.code,{children:`getFullDescription(): string`})}),`
`,c.jsx(t.p,{children:`Возвращает сгенерированный текст полного описания.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Запускает процесс генерации описания через ИИ, сохраняет `,c.jsx(t.code,{children:`ai-description.md`}),` и обновляет кэш в `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`,c.jsx(t.h3,{id:`makesave-this`,children:c.jsx(t.code,{children:`makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Восстанавливает `,c.jsx(t.code,{children:`ai-description.md`}),` из кэша `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` без вызова ИИ.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const desc = new DesignTypesDescription(ai, makeTypes, prompts)
await desc.make()

console.log(desc.getFullDescription())
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};