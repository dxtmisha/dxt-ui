import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/1. Дизайн система`}),`
`,c.jsx(t.h1,{id:`архитектура-и-преимущества-дизайн-системы`,children:`Архитектура и преимущества дизайн-системы`}),`
`,c.jsxs(t.p,{children:[`Пакет `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` — это инфраструктурное ядро и кодогенератор дизайн-системы `,c.jsx(t.strong,{children:`DXT UI`}),`. Он реализует передовую архитектуру разделения абстрактной поведенческой логики и визуального представления, автоматизируя создание, связывание, типизацию и документирование всех компонентов библиотеки.`]}),`
`,c.jsx(t.p,{children:`Главная цель системы — предоставить разработчикам полностью автоматизированный конвейер, исключающий рутинный шаблонный код (boilerplate), предотвращающий ошибки человеческого фактора и обеспечивающий сквозную согласованность между дизайном, стилями, логикой и типами TypeScript.`}),`
`,c.jsx(t.h2,{id:`архитектурная-схема`,children:`Архитектурная схема`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`​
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
`,c.jsx(t.h2,{id:`ключевые-преимущества-реализации`,children:`Ключевые преимущества реализации`}),`
`,c.jsx(t.h3,{id:`1-строгая-изоляция-логики-от-визуального-слоя-headless--design-system`,children:`1. Строгая изоляция логики от визуального слоя (Headless + Design System)`}),`
`,c.jsxs(t.p,{children:[`Поведенческая логика (обработка клавиатуры, фокус-ловушки, расчет позиционирования, доступность ARIA, синхронизация состояний) полностью вынесена в `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Легкость создания новых UI-китов:`}),` Для создания альтернативной темы оформления (например, `,c.jsx(t.code,{children:`d2`}),` или кастомной темы бренда) не нужно переписывать ни строчки сложной логики компонентов — достаточно определить новые `,c.jsx(t.code,{children:`properties.json`}),` и файлы стилей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гарантированная надежность:`}),` Исправление бага в логике конструктора автоматически чинит поведение во всех дизайн-системах, использующих этот конструктор.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-нулевой-бойлерплейт-и-колоссальная-скорость-разработки-zero-boilerplate`,children:`2. Нулевой бойлерплейт и колоссальная скорость разработки (Zero-Boilerplate)`}),`
`,c.jsx(t.p,{children:`В классическом подходе добавление каждого нового пропса требует правок в 5–7 местах (типы, пропсы Vue, валидаторы, шаблон классов, SCSS-селекторы, документация).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`В DXT UI разработчик добавляет `,c.jsx(t.strong,{children:`одну строку`}),` в `,c.jsx(t.code,{children:`properties.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Команда `,c.jsx(t.code,{children:`dxt-ui`}),` за секунду автоматически генерирует обновленный `,c.jsx(t.code,{children:`props.ts`}),`, BEM-маппинг в `,c.jsx(t.code,{children:`.vue`}),` файле, SCSS-переменные в `,c.jsx(t.code,{children:`styleToken.scss`}),` и метаданные для автодополнения в IDE.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-единый-источник-правды-и-сквозная-типизация-100-type-safety`,children:`3. Единый источник правды и сквозная типизация (100% Type Safety)`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`properties.json`}),` выступает абсолютным источником правды для всей инфраструктуры:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`TypeScript`}),`: строго типизирует все возможные значения свойств (`,c.jsx(t.code,{children:`size: 'sm' | 'md' | 'lg'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Runtime-проверки`}),`: генерирует массивы допустимых значений (`,c.jsx(t.code,{children:`propsValues`}),`) для мгновенной валидации через хелперы `,c.jsx(t.code,{children:`inArray`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IDE подсказки`}),`: автоматически обновляет `,c.jsx(t.code,{children:`web-types.json`}),`, обеспечивая полноценный IntelliSense в WebStorm и VS Code.`]}),`
`,c.jsx(t.li,{children:`Полностью исключены человеческие ошибки: опечатки в названиях классов, расхождения типов и CSS-селекторов, забытые экспорты.`}),`
`]}),`
`,c.jsx(t.h3,{id:`4-мгновенный-глобальный-рефакторинг-всей-дизайн-системы`,children:`4. Мгновенный глобальный рефакторинг всей дизайн-системы`}),`
`,c.jsx(t.p,{children:`Если требуется изменить префикс BEM-классов, скорректировать правила формирования CSS-переменных или поддержать новые стандарты браузеров во всех 100+ компонентах:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Достаточно внести изменение в один генератор в `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),`.`]}),`
`,c.jsx(t.li,{children:`Запуск сборки мгновенно пересобирает все компоненты монорепозитория в соответствии с новыми правилами за считанные секунды.`}),`
`]}),`
`,c.jsx(t.h3,{id:`5-декларативное-управление-палитрами-и-темами-без-раздувания-css`,children:`5. Декларативное управление палитрами и темами без раздувания CSS`}),`
`,c.jsx(t.p,{children:`Парсер дизайн-токенов поддерживает сложные паттерны оформления:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`flag-theme`}),` и палитры`]}),`: динамическое переключение темной/светлой темы и цветовых схем без дублирования CSS-кода через CSS-переменные палитр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разделение цвета и прозрачности`}),`: использование токенов с независимой прозрачностью (`,c.jsx(t.code,{children:`backgroundOpacity`}),`, `,c.jsx(t.code,{children:`colorOpacity`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Умные BEM-модификаторы (`,c.jsx(t.code,{children:`flag-subclass`}),`, `,c.jsx(t.code,{children:`flag-replace`}),`)`]}),`: классы-модификаторы добавляются в DOM только тогда, когда активны соответствующие флаги.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`6-автоматическая-композиция-и-dependency-injection-подкомпонентов`,children:`6. Автоматическая композиция и Dependency Injection подкомпонентов`}),`
`,c.jsxs(t.p,{children:[`Сгенерированный `,c.jsx(t.code,{children:`.vue`}),` компонент автоматически связывает и передает вспомогательные элементы (иконки `,c.jsx(t.code,{children:`D1Icon`}),`, индикаторы загрузки `,c.jsx(t.code,{children:`D1Progress`}),`, эффекты нажатия `,c.jsx(t.code,{children:`D1Ripple`}),`) напрямую в класс `,c.jsx(t.code,{children:`Design`}),`. Шаблон компонента остается предельно чистым:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script setup lang="ts">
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
`,c.jsx(t.h3,{id:`7-ai-native-экосистема-и-автоматизация-документации`,children:`7. AI-Native экосистема и автоматизация документации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Генерация `,c.jsx(t.code,{children:`ai-types.md`})]}),`: пакет компилирует сжатые справочники типов, позволяющие LLM-моделям мгновенно понимать API библиотек без чтения гигантских файлов исходников.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-генерация справочников и Storybook MDX`}),`: автоматическое наполнение документации описаниями и интерактивными примерами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Figma API синхронизация`}),`: прямой импорт фреймов, токенов и стилей из макетов Figma в кодовую базу.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-устроено-под-капотом`,children:`Как это устроено под капотом`}),`
`,c.jsxs(t.h3,{id:`1-описание-визуального-контракта-propertiesjson`,children:[`1. Описание визуального контракта (`,c.jsx(t.code,{children:`properties.json`}),`)`]}),`
`,c.jsx(t.p,{children:`Разработчик описывает дизайн-свойства компонента в декларативном формате:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`,c.jsx(t.h3,{id:`2-автоматическая-генерация-файлов`,children:`2. Автоматическая генерация файлов`}),`
`,c.jsxs(t.p,{children:[`Инструмент `,c.jsx(t.code,{children:`dxt-ui`}),` компилирует JSON-конфигурацию в набор взаимосвязанных файлов:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`props.ts`})}),`: объединяет базовые свойства логического конструктора и визуальные дизайн-токены с дефолтными значениями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`styleToken.scss`})}),`: генерирует SCSS-миксины и CSS-переменные для каждого значения токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`D1[Component].vue`})}),`: формирует реактивную BEM-карту классов (`,c.jsx(t.code,{children:`classesToken`}),`) и инициирует экземпляр `,c.jsx(t.code,{children:`Design`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`index.ts`})}),`: собирает и экспортирует компонент и все связанные типы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`основные-cli-команды-экосистемы`,children:`Основные CLI-команды экосистемы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-ui [--name NAME]`})}),` — главный оркестратор сборки UI. Сканирует `,c.jsx(t.code,{children:`properties.json`}),`, генерирует шаблоны, BEM-карты, типизированные пропсы и связывает их с классами Конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-constructor`})}),` — компилирует глобальные классы и интерфейсы конструктора логики, актуализируя типы компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-library`})}),` — сканирует структуру проекта и автоматически обновляет индексные файлы экспорта во всех пакетах монорепозитория.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-screenshot`})}),` — автоматизированная среда регрессионного визуального аудита на базе Puppeteer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`dxt-types-save`})}),` — генерирует AI-оптимизированные справочники типов `,c.jsx(t.code,{children:`ai-types.md`}),` для интеграции с языковыми моделями.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};