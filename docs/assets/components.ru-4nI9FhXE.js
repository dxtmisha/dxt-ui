import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/4. Создание компонентов`}),`
`,c.jsx(n.h1,{id:`создание-и-разработка-компонентов`,children:`Создание и разработка компонентов`}),`
`,c.jsxs(n.p,{children:[`В дизайн-системе `,c.jsx(n.strong,{children:`DXT UI`}),` процесс создания новых компонентов полностью автоматизирован с помощью команды `,c.jsx(n.code,{children:`dxt-component`}),`. Разработчику больше не нужно вручную создавать папки, настраивать шаблонные файлы, прописывать экспорты и конфигурации Storybook.`]}),`
`,c.jsx(n.p,{children:`Инструмент берет на себя рутину и за доли секунды разворачивает эталонную архитектуру для каждого нового компонента.`}),`
`,c.jsx(n.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(n.h3,{id:`1-эталонная-структура-без-рутины-zero-boilerplate`,children:`1. Эталонная структура без рутины (Zero Boilerplate)`}),`
`,c.jsxs(n.p,{children:[`Вместо ручного создания файлов со сложными связями и импортами, разработчик создает только одну пустую папку. Команда `,c.jsx(n.code,{children:`dxt-component`}),` автоматически генерирует полную структуру, исключая опечатки в BEM-классах, путях и именах интерфейсов.`]}),`
`,c.jsxs(n.h3,{id:`2-строгая-типизация-через-definesetupfncomponent`,children:[`2. Строгая типизация через `,c.jsx(n.code,{children:`DefineSetupFnComponent`})]}),`
`,c.jsxs(n.p,{children:[`Сгенерированная точка входа `,c.jsx(n.code,{children:`index.ts`}),` использует типизированную обертку Vue 3, которая обеспечивает идеальный IntelliSense и точную проверку пропсов, слотов и событий в шаблонах проектов.`]}),`
`,c.jsx(n.h3,{id:`3-готовая-интеграция-со-storybook-и-ии`,children:`3. Готовая интеграция со Storybook и ИИ`}),`
`,c.jsxs(n.p,{children:[`Каждый новый компонент сразу готов к запуску в Storybook и содержит специализированные промпты `,c.jsx(n.code,{children:`prompt.md`}),` для совместной разработки с AI-ассистентами.`]}),`
`,c.jsx(n.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(n.h3,{id:`шаг-1-создайте-пустую-папку-компонента`,children:`Шаг 1. Создайте пустую папку компонента`}),`
`,c.jsxs(n.p,{children:[`В директории `,c.jsx(n.code,{children:`src/components/`}),` создайте новую пустую папку с именем компонента в PascalCase (например, `,c.jsx(n.code,{children:`Badge`}),` или `,c.jsx(n.code,{children:`UserAvatar`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`mkdir src/components/Badge
`})}),`
`,c.jsx(n.h3,{id:`шаг-2-запустите-команду-генерации`,children:`Шаг 2. Запустите команду генерации`}),`
`,c.jsxs(n.p,{children:[`Выполните команду `,c.jsx(n.code,{children:`dxt-component`}),` в терминале:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsx(n.p,{children:`Генератор автоматически найдет пустую папку и создаст в ней полный комплект файлов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Component create: Badge
path: Badge
end
`})}),`
`,c.jsx(n.h3,{id:`шаг-3-изучите-сгенерированную-структуру`,children:`Шаг 3. Изучите сгенерированную структуру`}),`
`,c.jsx(n.p,{children:`В папке компонента появится 8 готовых файлов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`src/components/Badge/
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
`,c.jsx(n.h3,{id:`шаг-4-опишите-свойства-и-типы-компонента`,children:`Шаг 4. Опишите свойства и типы компонента`}),`
`,c.jsxs(n.p,{children:[`Откройте `,c.jsx(n.code,{children:`types.ts`}),` и определите необходимые входные свойства (`,c.jsx(n.code,{children:`Props`}),`), события (`,c.jsx(n.code,{children:`Emits`}),`) и слоты (`,c.jsx(n.code,{children:`Slots`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`export type BadgeEmits = {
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
`,c.jsx(n.h3,{id:`шаг-5-реализуйте-разметку-и-стили`,children:`Шаг 5. Реализуйте разметку и стили`}),`
`,c.jsxs(n.p,{children:[`Откройте `,c.jsx(n.code,{children:`Badge.vue`}),` и добавьте логику компонента и SCSS-стили:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<script setup lang="ts">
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
`,c.jsx(n.h3,{id:`шаг-6-настройте-документацию-и-превью-в-storybook`,children:`Шаг 6. Настройте документацию и превью в Storybook`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Для генерации историй и документации перетащите файл `,c.jsx(n.code,{children:`wiki/prompt.md`}),` в чат ИИ и попросите выполнить задачу (если кнопка отправки активна сразу после прикрепления файла, текст можно не писать).`]}),`
`,c.jsxs(n.li,{children:[`В файле `,c.jsx(n.code,{children:`wiki/Badge.stories.ts`}),` настройте тестовые сценарии использования компонента.`]}),`
`,c.jsxs(n.li,{children:[`В файле `,c.jsx(n.code,{children:`wiki/Badge.mdx`}),` добавьте текстовое описание, свойства и интерактивные демо.`]}),`
`,c.jsxs(n.li,{children:[`Запустите Storybook (`,c.jsx(n.code,{children:`npm run storybook`}),`) для проверки отображения компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`работа-с-директорией-materials-дизайн-материалы`,children:`Работа с директорией materials (Дизайн-материалы)`}),`
`,c.jsxs(n.p,{children:[`Папка `,c.jsx(n.code,{children:`materials/`}),` — это изолированное рабочее пространство компонента для сбора исходных дизайн-материалов, спецификаций и контекста разработки:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Файл `,c.jsx(n.code,{children:`prompt.md`})]}),`: Системный файл инструкций для ИИ-ассистентов, автоматически связанный со стандартами дизайн-системы (`,c.jsx(n.code,{children:`componentMaterials.md`}),`). В него разработчик вносит ссылки на Figma, описание состояний, пропсов и любые требования к реализации — всё, что должен знать ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дизайн-ассеты и скриншоты`}),`: Сюда сохраняются снимки экранов макетов Figma, SVG-иконки, схемы и варианты оформления компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разработка через ИИ`}),`: Перетащите файл `,c.jsx(n.code,{children:`materials/prompt.md`}),` в чат ИИ и попросите выполнить задачу (если в окне чата сразу активна кнопка отправки, текст можно не писать). ИИ создаст готовый код строго по требованиям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение контекста`}),`: Папка остаётся в репозитории как единый источник проектных решений, позволяя в будущем легко восстановить контекст создания компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`работа-с-директорией-wiki-документация-и-storybook`,children:`Работа с директорией wiki (Документация и Storybook)`}),`
`,c.jsxs(n.p,{children:[`Папка `,c.jsx(n.code,{children:`wiki/`}),` — это пространство компонента, предназначенное для интерактивных историй Storybook и технической документации:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Файл `,c.jsx(n.code,{children:`[ComponentName].mdx`})]}),`: Основная статья документации в формате MDX с интеграцией компонента `,c.jsx(n.code,{children:`<StorybookMain />`}),` из `,c.jsx(n.code,{children:`@dxtmisha/wiki/storybook`}),`, описанием пропсов и интерактивными демо.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Файл `,c.jsx(n.code,{children:`[ComponentName].stories.ts`})]}),`: Исполняемые истории Storybook Vue 3, демонстрирующие различные состояния и сценарии использования компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Файл `,c.jsx(n.code,{children:`prompt.md`})]}),`: Системный файл инструкций для ИИ-ассистентов, автоматически связанный со стандартами документации (`,c.jsx(n.code,{children:`componentWiki.md`}),`). В него разработчик может вписать любые пожелания по описанию компонента, примеры или особенности использования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация через ИИ`}),`: Перетащите файл `,c.jsx(n.code,{children:`wiki/prompt.md`}),` в чат ИИ и попросите выполнить задачу (если в окне чата сразу активна кнопка отправки, текст можно не писать). ИИ автоматически проанализирует код компонента, типы и сформирует готовые истории и документацию.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`преимущества-перед-ручным-созданием`,children:`Преимущества перед ручным созданием`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мгновенная скорость`}),`: Создание всех 8 файлов занимает менее 1 секунды вместо 5–10 минут ручной рутины.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная архитектурная целостность`}),`: Автоматически создаются все обязательные файлы, включая Storybook-истории, типизацию и промпты для ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`100% точность кода`}),`: Исключены человеческие ошибки, опечатки в BEM-классах, относительных путях и именах типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовность к разработке`}),`: Компонент готов к открытию в Storybook сразу после выполнения команды.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};