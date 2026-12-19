import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/1. Дизайн система`}),`
`,c.jsx(n.h1,{id:`архитектура-и-преимущества-дизайн-системы`,children:`Архитектура и преимущества дизайн-системы`}),`
`,c.jsxs(n.p,{children:[`Пакет `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` — это инфраструктурное ядро и кодогенератор дизайн-системы `,c.jsx(n.strong,{children:`DXT UI`}),`. Он реализует передовую архитектуру разделения абстрактной поведенческой логики и визуального представления, автоматизируя создание, связывание, типизацию и документирование всех компонентов библиотеки.`]}),`
`,c.jsx(n.p,{children:`Главная цель системы — предоставить разработчикам полностью автоматизированный конвейер, исключающий рутинный шаблонный код (boilerplate), предотвращающий ошибки человеческого фактора и обеспечивающий сквозную согласованность между дизайном, стилями, логикой и типами TypeScript.`}),`
`,c.jsx(n.h2,{id:`архитектурная-схема`,children:`Архитектурная схема`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`​
 ┌──────────────────────────────────────────────┐
 │ @dxtmisha/constructor (Headless-ядро)        │
 │ • Логика, WAI-ARIA доступность, стейт, фокус │
 └──────────────────────┬───────────────────────┘
                        │
                        │ + properties.json (Дизайн-токены)
                        ▼
 ┌──────────────────────────────────────────────┐
 │ @dxtmisha/scripts (CLI: dxt-ui)              │
 │ • Парсинг токенов и автоматическая сборка    │
 └──────────────────────┬───────────────────────┘
                        │
      ┌─────────────────┼─────────────────┐
      ▼                 ▼                 ▼
 ┌──────────┐     ┌───────────┐     ┌───────────┐
 │ props.ts │     │styleToken │     │ D1*.vue   │
 │ TS-типы  │     │CSS-токены │     │ BEM-карты │
 └────┬─────┘     └─────┬─────┘     └─────┬─────┘
      │                 │                 │
      └─────────────────┼─────────────────┘
                        ▼
 ┌──────────────────────────────────────────────┐
 │ Готовый UI-компонент                         │
 │ • 100% Type-Safe & Autocomplete              │
 │ • WAI-ARIA доступность & Zero-Boilerplate    │
 └──────────────────────────────────────────────┘
`})}),`
`,c.jsx(n.h2,{id:`ключевые-преимущества-реализации`,children:`Ключевые преимущества реализации`}),`
`,c.jsx(n.h3,{id:`1-строгая-изоляция-логики-от-визуального-слоя-headless--design-system`,children:`1. Строгая изоляция логики от визуального слоя (Headless + Design System)`}),`
`,c.jsxs(n.p,{children:[`Поведенческая логика (обработка клавиатуры, фокус-ловушки, расчет позиционирования, доступность ARIA, синхронизация состояний) полностью вынесена в `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Легкость создания новых UI-китов:`}),` Для создания альтернативной темы оформления (например, `,c.jsx(n.code,{children:`d2`}),` или кастомной темы бренда) не нужно переписывать ни строчки сложной логики компонентов — достаточно определить новые `,c.jsx(n.code,{children:`properties.json`}),` и файлы стилей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гарантированная надежность:`}),` Исправление бага в логике конструктора автоматически чинит поведение во всех дизайн-системах, использующих этот конструктор.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-нулевой-бойлерплейт-и-колоссальная-скорость-разработки-zero-boilerplate`,children:`2. Нулевой бойлерплейт и колоссальная скорость разработки (Zero-Boilerplate)`}),`
`,c.jsx(n.p,{children:`В классическом подходе добавление каждого нового пропса требует правок в 5–7 местах (типы, пропсы Vue, валидаторы, шаблон классов, SCSS-селекторы, документация).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`В DXT UI разработчик добавляет `,c.jsx(n.strong,{children:`одну строку`}),` в `,c.jsx(n.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Команда `,c.jsx(n.code,{children:`dxt-ui`}),` за секунду автоматически генерирует обновленный `,c.jsx(n.code,{children:`props.ts`}),`, BEM-маппинг в `,c.jsx(n.code,{children:`.vue`}),` файле, SCSS-переменные в `,c.jsx(n.code,{children:`styleToken.scss`}),` и метаданные для автодополнения в IDE.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-единый-источник-правды-и-сквозная-типизация-100-type-safety`,children:`3. Единый источник правды и сквозная типизация (100% Type Safety)`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`properties.json`}),` выступает абсолютным источником правды для всей инфраструктуры:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TypeScript`}),`: строго типизирует все возможные значения свойств (`,c.jsx(n.code,{children:`size: 'sm' | 'md' | 'lg'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Runtime-проверки`}),`: генерирует массивы допустимых значений (`,c.jsx(n.code,{children:`propsValues`}),`) для мгновенной валидации через хелперы `,c.jsx(n.code,{children:`inArray`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IDE подсказки`}),`: автоматически обновляет `,c.jsx(n.code,{children:`web-types.json`}),`, обеспечивая полноценный IntelliSense в WebStorm и VS Code.`]}),`
`,c.jsx(n.li,{children:`Полностью исключены человеческие ошибки: опечатки в названиях классов, расхождения типов и CSS-селекторов, забытые экспорты.`}),`
`]}),`
`,c.jsx(n.h3,{id:`4-мгновенный-глобальный-рефакторинг-всей-дизайн-системы`,children:`4. Мгновенный глобальный рефакторинг всей дизайн-системы`}),`
`,c.jsx(n.p,{children:`Если требуется изменить префикс BEM-классов, скорректировать правила формирования CSS-переменных или поддержать новые стандарты браузеров во всех 100+ компонентах:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Достаточно внести изменение в один генератор в `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`.`]}),`
`,c.jsx(n.li,{children:`Запуск сборки мгновенно пересобирает все компоненты монорепозитория в соответствии с новыми правилами за считанные секунды.`}),`
`]}),`
`,c.jsx(n.h3,{id:`5-декларативное-управление-палитрами-и-темами-без-раздувания-css`,children:`5. Декларативное управление палитрами и темами без раздувания CSS`}),`
`,c.jsx(n.p,{children:`Парсер дизайн-токенов поддерживает сложные паттерны оформления:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`flag-theme`}),` и палитры`]}),`: динамическое переключение темной/светлой темы и цветовых схем без дублирования CSS-кода через CSS-переменные палитр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разделение цвета и прозрачности`}),`: использование токенов с независимой прозрачностью (`,c.jsx(n.code,{children:`backgroundOpacity`}),`, `,c.jsx(n.code,{children:`colorOpacity`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Умные BEM-модификаторы (`,c.jsx(n.code,{children:`flag-subclass`}),`, `,c.jsx(n.code,{children:`flag-replace`}),`)`]}),`: классы-модификаторы добавляются в DOM только тогда, когда активны соответствующие флаги.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`6-автоматическая-композиция-и-dependency-injection-подкомпонентов`,children:`6. Автоматическая композиция и Dependency Injection подкомпонентов`}),`
`,c.jsxs(n.p,{children:[`Сгенерированный `,c.jsx(n.code,{children:`.vue`}),` компонент автоматически связывает и передает вспомогательные элементы (иконки `,c.jsx(n.code,{children:`D1Icon`}),`, индикаторы загрузки `,c.jsx(n.code,{children:`D1Progress`}),`, эффекты нажатия `,c.jsx(n.code,{children:`D1Ripple`}),`) напрямую в класс `,c.jsx(n.code,{children:`Design`}),`. Шаблон компонента остается предельно чистым:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<script setup lang="ts">
// Вся связка сгенерирована автоматически
const design = new ButtonDesign('d1.button', props, {
  emits,
  classes: classesToken,
  styles: stylesToken,
  components: { icon: D1Icon, progress: D1Progress, ripple: D1Ripple }
})
const render = design.render()
defineRender(render)
<\/script>
`})}),`
`,c.jsx(n.h3,{id:`7-ai-native-экосистема-и-автоматизация-документации`,children:`7. AI-Native экосистема и автоматизация документации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Генерация `,c.jsx(n.code,{children:`ai-types.md`})]}),`: пакет компилирует сжатые справочники типов, позволяющие LLM-моделям мгновенно понимать API библиотек без чтения гигантских файлов исходников.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI-генерация справочников и Storybook MDX`}),`: автоматическое наполнение документации описаниями и интерактивными примерами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Figma API синхронизация`}),`: прямой импорт фреймов, токенов и стилей из макетов Figma в кодовую базу.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-устроено-под-капотом`,children:`Как это устроено под капотом`}),`
`,c.jsxs(n.h3,{id:`1-описание-визуального-контракта-propertiesjson`,children:[`1. Описание визуального контракта (`,c.jsx(n.code,{children:`properties.json`}),`)`]}),`
`,c.jsx(n.p,{children:`Разработчик описывает дизайн-свойства компонента в декларативном формате:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "size": {
    "type": "type-var",
    "value": ["sm", "md", "lg"],
    "default": "md"
  },
  "palette": {
    "type": "flag-theme",
    "value": ["primary", "secondary", "tertiary", "error"]
  },
  "outline": {
    "type": "flag-subclass"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`2-автоматическая-генерация-файлов`,children:`2. Автоматическая генерация файлов`}),`
`,c.jsxs(n.p,{children:[`Инструмент `,c.jsx(n.code,{children:`dxt-ui`}),` компилирует JSON-конфигурацию в набор взаимосвязанных файлов:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`props.ts`})}),`: объединяет базовые свойства логического конструктора и визуальные дизайн-токены с дефолтными значениями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`styleToken.scss`})}),`: генерирует SCSS-миксины и CSS-переменные для каждого значения токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`D1[Component].vue`})}),`: формирует реактивную BEM-карту классов (`,c.jsx(n.code,{children:`classesToken`}),`) и инициирует экземпляр `,c.jsx(n.code,{children:`Design`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`index.ts`})}),`: собирает и экспортирует компонент и все связанные типы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`основные-cli-команды-экосистемы`,children:`Основные CLI-команды экосистемы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-ui [--name NAME]`})}),` — главный оркестратор сборки UI. Сканирует `,c.jsx(n.code,{children:`properties.json`}),`, генерирует шаблоны, BEM-карты, типизированные пропсы и связывает их с классами Конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-constructor`})}),` — компилирует глобальные классы и интерфейсы конструктора логики, актуализируя типы компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-library`})}),` — сканирует структуру проекта и автоматически обновляет индексные файлы экспорта во всех пакетах монорепозитория.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-screenshot`})}),` — автоматизированная среда регрессионного визуального аудита на базе Puppeteer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`dxt-types-save`})}),` — генерирует AI-оптимизированные справочники типов `,c.jsx(n.code,{children:`ai-types.md`}),` для интеграции с языковыми моделями.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};