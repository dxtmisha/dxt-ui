import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/4. Создание компонентов`}),`
`,c.jsx(t.h1,{id:`создание-и-разработка-компонентов`,children:`Создание и разработка компонентов`}),`
`,c.jsxs(t.p,{children:[`В дизайн-системе `,c.jsx(t.strong,{children:`DXT UI`}),` процесс создания новых компонентов полностью автоматизирован с помощью команды `,c.jsx(t.code,{children:`dxt-component`}),`. Разработчику больше не нужно вручную создавать папки, настраивать шаблонные файлы, прописывать экспорты и конфигурации Storybook.`]}),`
`,c.jsx(t.p,{children:`Инструмент берет на себя рутину и за доли секунды разворачивает эталонную архитектуру для каждого нового компонента.`}),`
`,c.jsx(t.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(t.h3,{id:`1-эталонная-структура-без-рутины-zero-boilerplate`,children:`1. Эталонная структура без рутины (Zero Boilerplate)`}),`
`,c.jsxs(t.p,{children:[`Вместо ручного создания файлов со сложными связями и импортами, разработчик создает только одну пустую папку. Команда `,c.jsx(t.code,{children:`dxt-component`}),` автоматически генерирует полную структуру, исключая опечатки в BEM-классах, путях и именах интерфейсов.`]}),`
`,c.jsxs(t.h3,{id:`2-строгая-типизация-через-definesetupfncomponent`,children:[`2. Строгая типизация через `,c.jsx(t.code,{children:`DefineSetupFnComponent`})]}),`
`,c.jsxs(t.p,{children:[`Сгенерированная точка входа `,c.jsx(t.code,{children:`index.ts`}),` использует типизированную обертку Vue 3, которая обеспечивает идеальный IntelliSense и точную проверку пропсов, слотов и событий в шаблонах проектов.`]}),`
`,c.jsx(t.h3,{id:`3-готовая-интеграция-со-storybook-и-ии`,children:`3. Готовая интеграция со Storybook и ИИ`}),`
`,c.jsxs(t.p,{children:[`Каждый новый компонент сразу готов к запуску в Storybook и содержит специализированные промпты `,c.jsx(t.code,{children:`prompt.md`}),` для совместной разработки с AI-ассистентами.`]}),`
`,c.jsx(t.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(t.h3,{id:`шаг-1-создайте-пустую-папку-компонента`,children:`Шаг 1. Создайте пустую папку компонента`}),`
`,c.jsxs(t.p,{children:[`В директории `,c.jsx(t.code,{children:`src/components/`}),` создайте новую пустую папку с именем компонента в PascalCase (например, `,c.jsx(t.code,{children:`Badge`}),` или `,c.jsx(t.code,{children:`UserAvatar`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`mkdir src/components/Badge
`})}),`
`,c.jsx(t.h3,{id:`шаг-2-запустите-команду-генерации`,children:`Шаг 2. Запустите команду генерации`}),`
`,c.jsxs(t.p,{children:[`Выполните команду `,c.jsx(t.code,{children:`dxt-component`}),` в терминале:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsx(t.p,{children:`Генератор автоматически найдет пустую папку и создаст в ней полный комплект файлов:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Component create: Badge
path: Badge
end
`})}),`
`,c.jsx(t.h3,{id:`шаг-3-изучите-сгенерированную-структуру`,children:`Шаг 3. Изучите сгенерированную структуру`}),`
`,c.jsx(t.p,{children:`В папке компонента появится 8 готовых файлов:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`src/components/Badge/
├── Badge.vue                  # Шаблон Vue 3 SFC (<script setup>, типы, стили)
├── index.ts                   # Точка входа с типизацией DefineSetupFnComponent
├── types.ts                   # Интерфейсы Props, Emits, Slots и Defaults
├── materials/
│   └── prompt.md              # Промпт для ИИ по материалам компонента
├── subcomponents/
│   └── .gitignore             # Изоляция локальных подкомпонентов
└── wiki/
    ├── Badge.mdx              # Документация Storybook в формате MDX
    ├── Badge.stories.ts       # Интерактивные истории Storybook Vue 3
    └── prompt.md              # Промпт для ИИ по документированию в Wiki
`})}),`
`,c.jsx(t.h3,{id:`шаг-4-опишите-свойства-и-типы-компонента`,children:`Шаг 4. Опишите свойства и типы компонента`}),`
`,c.jsxs(t.p,{children:[`Откройте `,c.jsx(t.code,{children:`types.ts`}),` и определите необходимые входные свойства (`,c.jsx(t.code,{children:`Props`}),`), события (`,c.jsx(t.code,{children:`Emits`}),`) и слоты (`,c.jsx(t.code,{children:`Slots`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export type BadgeEmits = {
  click: [event: MouseEvent]
}

export interface BadgeSlots {
  default? (props: any): any
  icon? (props: any): any
}

export interface BadgeProps {
  label?: string
  color?: string
  outline?: boolean
}

export const BadgeDefaults: BadgeProps = {
  color: 'primary',
  outline: false
}
`})}),`
`,c.jsx(t.h3,{id:`шаг-5-реализуйте-разметку-и-стили`,children:`Шаг 5. Реализуйте разметку и стили`}),`
`,c.jsxs(t.p,{children:[`Откройте `,c.jsx(t.code,{children:`Badge.vue`}),` и добавьте логику компонента и SCSS-стили:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script setup lang="ts">
import {
  BadgeDefaults,
  type BadgeEmits,
  type BadgeProps,
  type BadgeSlots
} from './types'

defineOptions({
  name: 'Badge'
})

withDefaults(defineProps<BadgeProps>(), BadgeDefaults)
defineEmits<BadgeEmits>()
defineSlots<BadgeSlots>()
<\/script>

<template>
  <div class="badge">
    <slot name="icon" />
    <slot>{{ label }}</slot>
  </div>
</template>

<style lang="scss">
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
`})}),`
`,c.jsx(t.h3,{id:`шаг-6-настройте-документацию-и-превью-в-storybook`,children:`Шаг 6. Настройте документацию и превью в Storybook`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Для генерации историй и документации перетащите файл `,c.jsx(t.code,{children:`wiki/prompt.md`}),` в чат ИИ и попросите выполнить задачу (если кнопка отправки активна сразу после прикрепления файла, текст можно не писать).`]}),`
`,c.jsxs(t.li,{children:[`В файле `,c.jsx(t.code,{children:`wiki/Badge.stories.ts`}),` настройте тестовые сценарии использования компонента.`]}),`
`,c.jsxs(t.li,{children:[`В файле `,c.jsx(t.code,{children:`wiki/Badge.mdx`}),` добавьте текстовое описание, свойства и интерактивные демо.`]}),`
`,c.jsxs(t.li,{children:[`Запустите Storybook (`,c.jsx(t.code,{children:`npm run storybook`}),`) для проверки отображения компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`работа-с-директорией-materials-дизайн-материалы`,children:`Работа с директорией materials (Дизайн-материалы)`}),`
`,c.jsxs(t.p,{children:[`Папка `,c.jsx(t.code,{children:`materials/`}),` — это изолированное рабочее пространство компонента для сбора исходных дизайн-материалов, спецификаций и контекста разработки:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Файл `,c.jsx(t.code,{children:`prompt.md`})]}),`: Системный файл инструкций для ИИ-ассистентов, автоматически связанный со стандартами дизайн-системы (`,c.jsx(t.code,{children:`componentMaterials.md`}),`). В него разработчик вносит ссылки на Figma, описание состояний, пропсов и любые требования к реализации — всё, что должен знать ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дизайн-ассеты и скриншоты`}),`: Сюда сохраняются снимки экранов макетов Figma, SVG-иконки, схемы и варианты оформления компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разработка через ИИ`}),`: Перетащите файл `,c.jsx(t.code,{children:`materials/prompt.md`}),` в чат ИИ и попросите выполнить задачу (если в окне чата сразу активна кнопка отправки, текст можно не писать). ИИ создаст готовый код строго по требованиям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение контекста`}),`: Папка остаётся в репозитории как единый источник проектных решений, позволяя в будущем легко восстановить контекст создания компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`работа-с-директорией-wiki-документация-и-storybook`,children:`Работа с директорией wiki (Документация и Storybook)`}),`
`,c.jsxs(t.p,{children:[`Папка `,c.jsx(t.code,{children:`wiki/`}),` — это пространство компонента, предназначенное для интерактивных историй Storybook и технической документации:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Файл `,c.jsx(t.code,{children:`[ComponentName].mdx`})]}),`: Основная статья документации в формате MDX с интеграцией компонента `,c.jsx(t.code,{children:`<StorybookMain />`}),` из `,c.jsx(t.code,{children:`@dxtmisha/wiki/storybook`}),`, описанием пропсов и интерактивными демо.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Файл `,c.jsx(t.code,{children:`[ComponentName].stories.ts`})]}),`: Исполняемые истории Storybook Vue 3, демонстрирующие различные состояния и сценарии использования компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Файл `,c.jsx(t.code,{children:`prompt.md`})]}),`: Системный файл инструкций для ИИ-ассистентов, автоматически связанный со стандартами документации (`,c.jsx(t.code,{children:`componentWiki.md`}),`). В него разработчик может вписать любые пожелания по описанию компонента, примеры или особенности использования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация через ИИ`}),`: Перетащите файл `,c.jsx(t.code,{children:`wiki/prompt.md`}),` в чат ИИ и попросите выполнить задачу (если в окне чата сразу активна кнопка отправки, текст можно не писать). ИИ автоматически проанализирует код компонента, типы и сформирует готовые истории и документацию.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`преимущества-перед-ручным-созданием`,children:`Преимущества перед ручным созданием`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мгновенная скорость`}),`: Создание всех 8 файлов занимает менее 1 секунды вместо 5–10 минут ручной рутины.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная архитектурная целостность`}),`: Автоматически создаются все обязательные файлы, включая Storybook-истории, типизацию и промпты для ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100% точность кода`}),`: Исключены человеческие ошибки, опечатки в BEM-классах, относительных путях и именах типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовность к разработке`}),`: Компонент готов к открытию в Storybook сразу после выполнения команды.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};