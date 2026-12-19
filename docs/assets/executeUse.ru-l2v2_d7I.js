import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/executeUse - Синглтон с управлением жизненным циклом`}),`
`,c.jsx(n.h1,{id:`executeuse`,children:c.jsx(n.code,{children:`executeUse`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`executeUse`}),` — это фабрика, которая оборачивает любую функцию-инициализатор и превращает её результат в `,c.jsx(n.strong,{children:`управляемый синглтон`}),`. Объект создаётся ровно один раз, замораживается (`,c.jsx(n.code,{children:`Object.freeze`}),`) и переиспользуется при каждом последующем вызове. В зависимости от выбранного типа синглтон может быть компонентным, глобальным или локальным.`]}),`
`,c.jsx(n.p,{children:`Для изоляции инстансов используется уникальный ключ на основе монотонного счётчика модуля, что гарантирует надёжное разделение сущностей без коллизий.`}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`R extends object | void`}),` — обычный объект-контейнер, возвращаемый инициализатором, либо `,c.jsx(n.code,{children:`void`}),` для инициализации без результата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`O extends unknown[]`}),` — типы аргументов, которые принимает `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`RI extends ExecuteUseReturn<R>`}),` — результирующий тип синглтона, включающий методы управления.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`function executeUse<R extends object | void, O extends unknown[], RI extends ExecuteUseReturn<R>>(
  callback: (...args: O) => R,
  type: ExecuteUseType = ExecuteUseType.provide
): (...args: O) => RI

function executeUseGlobal<R extends object | void>(callback: () => R): () => ExecuteUseReturn<R>
function executeUseProvide<R extends object | void, O extends unknown[]>(callback: (...args: O) => R): (...args: O) => ExecuteUseReturn<R>
function executeUseLocal<R extends object | void, O extends unknown[]>(callback: (...args: O) => R): (...args: O) => ExecuteUseReturn<R>
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (...args: O) => R`}),` — Функция-инициализатор. Вызывается при первом обращении и возвращает объект, который будет заморожен и закеширован. Аргументы передаются только при первом вызове.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: ExecuteUseType`}),` — Тип синглтона (по умолчанию `,c.jsx(n.code,{children:`ExecuteUseType.provide`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ExecuteUseReturn<R>`}),` — замороженный объект, расширяющий `,c.jsx(n.code,{children:`R`}),` следующими методами:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): Readonly<R>`}),` — возвращает исходный результат `,c.jsx(n.code,{children:`callback`}),` без методов управления (если имя `,c.jsx(n.code,{children:`init`}),` занято в контейнере, доступен резервный метод `,c.jsx(n.code,{children:`_init()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_init(): Readonly<R>`}),` — резервный метод, возвращающий исходный результат фабрики.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroyExecute?(): void`}),` — только у `,c.jsx(n.code,{children:`local`}),` и `,c.jsx(n.code,{children:`global`}),`. Сбрасывает кеш и останавливает область эффектов (если имя занято в контейнере, доступен резервный метод `,c.jsx(n.code,{children:`_destroyExecute()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_destroyExecute?(): void`}),` — резервный метод для сброса кеша и остановки области эффектов у `,c.jsx(n.code,{children:`local`}),` и `,c.jsx(n.code,{children:`global`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`экземпляры-классов-внутри-контейнера`,children:`Экземпляры классов внутри контейнера`}),`
`,c.jsxs(n.p,{children:[`Возвращайте обычный объект с собственными перечислимыми свойствами либо `,c.jsx(n.code,{children:`void`}),`, если фабрика нужна только для инициализации. Управляющая оболочка копирует поля контейнера. Прямой возврат экземпляра класса не поддерживается: проверка во время выполнения выбрасывает `,c.jsx(n.code,{children:`TypeError`}),`, предотвращая молчаливую потерю методов прототипа.`]}),`
`,c.jsx(n.p,{children:`Тип контейнера можно объявить через именованный интерфейс; индексная сигнатура не требуется. TypeScript использует структурную типизацию, поэтому требование обычного объекта проверяется во время выполнения.`}),`
`,c.jsxs(n.p,{children:[`Размещайте экземпляры классов внутри контейнера. Поверхностно замораживается только контейнер: вложенный экземпляр сохраняет идентичность, методы прототипа, аксессоры, приватные поля и изменяемое состояние. Это правило действует для `,c.jsx(n.code,{children:`executeUse`}),`, `,c.jsx(n.code,{children:`executeUseGlobal`}),`, `,c.jsx(n.code,{children:`executeUseLocal`}),` и `,c.jsx(n.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executeUseLocal } from '@dxtmisha/functional'

class Service {
  #value = 'ready'

  read(): string {
    return this.#value
  }
}

export const useService = /*#__PURE__*/ executeUseLocal(() => ({ service: new Service() }))

// Оба способа доступа возвращают один и тот же исходный экземпляр класса.
useService().service.read()
useService().init().service.read()
`})}),`
`,c.jsxs(n.h3,{id:`функция-инициализатор-callback-и-её-аргументы-args-o`,children:[`Функция-инициализатор (`,c.jsx(n.code,{children:`callback`}),`) и её аргументы (`,c.jsx(n.code,{children:`...args: O`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Главная особенность `,c.jsx(n.code,{children:`executeUse`}),` заключается в том, что фабричная функция (`,c.jsx(n.code,{children:`callback`}),`) и переданные в неё аргументы (`,c.jsx(n.code,{children:`...args`}),`) используются `,c.jsx(n.strong,{children:`только один раз`}),` — во время фактической инициализации (самого первого вызова).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`callback`})}),`: Это фабрика, описывающая логику создания состояния. Внутри неё обычно объявляются реактивные переменные (`,c.jsx(n.code,{children:`ref`}),`, `,c.jsx(n.code,{children:`reactive`}),`), функции для их изменения и вычисляемые значения (`,c.jsx(n.code,{children:`computed`}),`). Возвращаемый из `,c.jsx(n.code,{children:`callback`}),` объект будет "заморожен" и закеширован.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`...args: O`})}),`: Вы можете передавать любые аргументы в ваш инициализатор (например, начальное состояние, ID загружаемой сущности или API-клиент). Эти аргументы будут прокинуты внутрь `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Важно об аргументах:`}),` Так как `,c.jsx(n.code,{children:`executeUse`}),` жестко кеширует результат первого вызова, любые аргументы, переданные при `,c.jsx(n.strong,{children:`последующих`}),` вызовах этого же хука в других компонентах, `,c.jsx(n.strong,{children:`будут полностью проигнорированы`}),`. Объект не будет пересоздан, и функция `,c.jsx(n.code,{children:`callback`}),` не выполнится повторно с новыми аргументами (если только вы предварительно не сбросили кеш через `,c.jsx(n.code,{children:`destroyExecute()`}),`).`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`метод-заглушка-init`,children:[`Метод-заглушка `,c.jsx(n.code,{children:`init()`})]}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`init`}),` — это просто пустая функция-заглушка, которая возвращает тот же самый замороженный объект состояния. Она нужна `,c.jsx(n.strong,{children:`исключительно для удобства чтения кода (Developer Experience)`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Её главная цель — дать возможность разработчику явно и визуально выделить в коде то самое место, где происходит фактическая (первая) инициализация синглтона. С технической точки зрения `,c.jsx(n.code,{children:`const state = useTheme()`}),` и `,c.jsx(n.code,{children:`const state = useTheme().init()`}),` делают абсолютно одно и то же.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Где-то глубоко в дереве компонентов мы просто получаем готовый стейт
const theme = useTheme()

// А здесь, в корневом компоненте (или main.ts), 
// мы явно показываем другим разработчикам: "Инициализация происходит именно ТУТ"
const theme = useTheme().init()
`})}),`
`,c.jsx(n.h2,{id:`пошаговая-инструкция-как-создать-и-использовать-свой-сервис`,children:`Пошаговая инструкция: Как создать и использовать свой сервис`}),`
`,c.jsxs(n.p,{children:[`Создание управляемого синглтона с помощью `,c.jsx(n.code,{children:`executeUse`}),` обычно состоит из трёх простых шагов.`]}),`
`,c.jsx(n.h3,{id:`шаг-1-определение-состояния-фабрика`,children:`Шаг 1: Определение состояния (Фабрика)`}),`
`,c.jsxs(n.p,{children:[`Сначала решите, какой тип стейта вам нужен (`,c.jsx(n.code,{children:`global`}),`, `,c.jsx(n.code,{children:`local`}),` или `,c.jsx(n.code,{children:`provide`}),`). Создайте отдельный файл (например, `,c.jsx(n.code,{children:`useMyService.ts`}),`). Используйте одну из функций-фабрик (например, `,c.jsx(n.code,{children:`executeUseGlobal`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Внутри функции-колбека опишите все ваши реактивные переменные (`,c.jsx(n.code,{children:`ref`}),`, `,c.jsx(n.code,{children:`reactive`}),`), вычисляемые свойства (`,c.jsx(n.code,{children:`computed`}),`) и функции для изменения состояния:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/composables/useMyService.ts
import { ref, computed } from 'vue'
import { executeUseGlobal } from '@dxtmisha/functional'

// Создаем синглтон и инкапсулируем логику
const instance = executeUseGlobal(() => {
  // 1. Реактивное состояние
  const count = ref(0)
  
  // 2. Вычисляемые свойства
  const isPositive = computed(() => count.value > 0)
  
  // 3. Методы управления
  const increment = () => count.value++
  const reset = () => { count.value = 0 }

  // Возвращаем то, что должно быть доступно снаружи
  return {
    count,
    isPositive,
    increment,
    reset
  }
})

// Экспортируем функцию-обертку.
// Конструкция () => instance() нужна для того, чтобы редакторы кода (IDE)
// корректно распознавали useMyService именно как функцию-composable.
// Это обеспечивает корректную работу автокомплита и вывода типов.
export const useMyService = () => instance()
`})}),`
`,c.jsx(n.h3,{id:`шаг-2-инициализация-только-для-global`,children:`Шаг 2: Инициализация (Только для global)`}),`
`,c.jsxs(n.p,{children:[`Если вы выбрали режим `,c.jsx(n.code,{children:`global`}),` (как в примере выше), вам необходимо указать приложению, когда именно создать этот экземпляр. Обычно это делается однократно в точке входа (`,c.jsx(n.code,{children:`main.ts`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/main.ts
import { createApp } from 'vue'
import { executeUseGlobalInit } from '@dxtmisha/functional'
import App from './App.vue'

// Инициализируем абсолютно все global-синглтоны разом
executeUseGlobalInit() 

createApp(App).mount('#app')
`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Примечание:`}),` Если в вашем приложении подключен плагин `,c.jsx(n.code,{children:`dxtFunctionalPlugin`}),`, вызывать `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),` вручную при старте приложения `,c.jsx(n.strong,{children:`не нужно`}),` — плагин делает это автоматически под капотом.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`шаг-3-использование-в-компоненте`,children:`Шаг 3: Использование в компоненте`}),`
`,c.jsxs(n.p,{children:[`Теперь вы можете импортировать вашу функцию `,c.jsx(n.code,{children:`useMyService`}),` в любой Vue-компонент. При самом первом логическом вызове для наглядности используйте метод `,c.jsx(n.code,{children:`init()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-vue`,children:`<!-- src/components/MyComponent.vue -->
<script setup lang="ts">
import { useMyService } from '@/composables/useMyService'

// Получаем стейт напрямую. Метод init() подсказывает, 
// что здесь происходит первичное обращение в рамках этого компонента.
const { count, isPositive, increment } = useMyService().init()
<\/script>

<template>
  <div>
    <p>Текущий счетчик: {{ count }}</p>
    <p>Больше нуля? {{ isPositive ? 'Да' : 'Нет' }}</p>
    <button @click="increment">Увеличить</button>
  </div>
</template>
`})}),`
`,c.jsxs(n.p,{children:[`Для сброса общего сервиса вызовите встроенный метод. При SSR сброс `,c.jsx(n.code,{children:`global`}),` действует на весь серверный процесс:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const service = useMyService()
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(n.h2,{id:`тип-executeusetype`,children:[`Тип `,c.jsx(n.code,{children:`ExecuteUseType`})]}),`
`,c.jsxs(n.h3,{id:`provide-компонентный-синглтон-по-умолчанию`,children:[c.jsx(n.code,{children:`provide`}),` (компонентный синглтон, по умолчанию)`]}),`
`,c.jsx(n.p,{children:`Это компонентно-ориентированный синглтон, который жестко привязан к жизненному циклу компонента Vue и всего его поддерева. Он использует под капотом встроенный в Vue механизм реактивности и передачи контекста (provide/inject), позволяя безопасно прокидывать один и тот же экземпляр состояния глубоко вниз по дереву без необходимости передавать его через props.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Когда использовать:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Для совместного использования состояния между строго определенной веткой компонентов (родитель -> много уровней вложенности -> дочерний), без засорения глобального хранилища.`}),`
`,c.jsx(n.li,{children:`Когда на одной странице нужно вывести несколько независимых блоков (например, несколько сложных виджетов загрузки файлов), у каждого из которых должно быть своё уникальное состояние, разделяемое только внутри этого виджета.`}),`
`,c.jsx(n.li,{children:`Если нужно автоматическое удаление данных из памяти (garbage collection) при размонтировании "компонента-владельца".`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Как работает:`}),`
Компонент, который первым вызывает эту функцию внутри своего активного `,c.jsx(n.code,{children:`setup()`}),`, автоматически становится «владельцем» (owner). Функция выполняет генерацию объекта и сразу же делает `,c.jsx(n.code,{children:`provide(id, instance)`}),`. Все вложенные компоненты при вызове этой же функции внутри себя не создают новый объект, а получают ранее созданный через `,c.jsx(n.code,{children:`inject(id)`}),`. При вызове в `,c.jsx(n.code,{children:`app.runWithContext()`}),` (где контекст инъекции активен, но экземпляр компонента отсутствует) `,c.jsx(n.code,{children:`inject`}),` читает значения уровня приложения, а `,c.jsx(n.code,{children:`provide`}),` безопасно пропускается без предупреждений Vue. Вне контекста внедрения каждый вызов возвращает новый изолированный экземпляр.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Примечание: У этого типа отсутствует метод `,c.jsx(n.code,{children:`destroyExecute()`}),`, так как память освобождается автоматически системой реактивности Vue при уничтожении компонента-владельца.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'
import { ref } from 'vue'

const useTheme = executeUseProvide(() => {
  const mode = ref<'light' | 'dark'>('light')
  const toggle = () => { mode.value = mode.value === 'light' ? 'dark' : 'light' }
  return { mode, toggle }
})

// В родительском компоненте (владелец) — объект создаётся и публикуется (provide):
const theme = useTheme()
theme.toggle()

// В глубоко вложенном дочернем компоненте — получает тот же объект (inject):
const theme = useTheme()

// В совершенно другом, независимом дереве компонентов — создастся НОВЫЙ независимый экземпляр:
const theme2 = useTheme()
`})}),`
`,c.jsxs(n.h3,{id:`global-синглтон-всей-среды-выполнения`,children:[c.jsx(n.code,{children:`global`}),` (синглтон всей среды выполнения)`]}),`
`,c.jsxs(n.p,{children:[`Реестр фабрик и каждый экземпляр `,c.jsx(n.code,{children:`global`}),` общие для всей среды выполнения JavaScript. В браузере экземпляр живёт в пределах загруженного модуля. При SSR `,c.jsx(n.strong,{children:`все запросы одного серверного процесса используют один и тот же экземпляр`}),`. У отдельных процессов, воркеров, реплик и браузера свои экземпляры.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Когда использовать:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Для публичной конфигурации, справочников и сервисов, состояние которых не зависит от пользователя, сессии, арендатора или запроса.`}),`
`,c.jsx(n.li,{children:`Когда независимым частям приложения нужен один общий сервис на весь процесс.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Как работает:`}),`
`,c.jsx(n.code,{children:`executeUseGlobal(callback)`}),` регистрирует фабрику без её выполнения. Первый вызов возвращённого хука или `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),` создаёт экземпляр в собственной отсоединённой области эффектов. Последующие вызовы используют его независимо от контекста SSR-запроса. Общий реестр сохраняется, поэтому повторная инициализация обнаруживает и фабрики, зарегистрированные после старта.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Предупреждения для SSR:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Не храните в глобальном экземпляре авторизацию, токены, cookie, профиль пользователя, корзину и настройки языка или арендатора конкретного запроса: другой запрос может прочитать то же состояние.`}),`
`,c.jsxs(n.li,{children:[`Не захватывайте зависимости конкретного запроса: заголовки, текущий роутер или экземпляр `,c.jsx(n.code,{children:`Api`}),`, полученный в контексте запроса. Синглтон сохраняет зависимости своей первой инициализации.`]}),`
`,c.jsxs(n.li,{children:[`Объявляйте фабрику один раз на уровне модуля, а не внутри обработчика запроса или компонента. Для состояния запроса используйте `,c.jsx(n.code,{children:`executeUseLocal`}),` с настроенным контекстом `,c.jsx(n.code,{children:`ServerStorage`}),` либо `,c.jsx(n.code,{children:`executeUseProvide`}),` внутри дерева компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroyExecute()`}),` сбрасывает синглтон для всего процесса и останавливает его эффекты. Следующее обращение к хуку или вызов инициализации создаст новый общий экземпляр; ранее возвращённые ссылки продолжат указывать на старый объект. Серверный и браузерный экземпляры независимы; этот помощник не выполняет автоматическую гидратацию их состояния.`]}),`
`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executeUseGlobal, executeUseGlobalInit } from '@dxtmisha/functional'
import { ref } from 'vue'

// Публичная конфигурация, общая для всех запросов серверного процесса.
export const usePublicConfig = /*#__PURE__*/ executeUseGlobal(() => {
  const apiVersion = ref('v1')
  return { apiVersion }
})

executeUseGlobalInit()

const configuration = /*#__PURE__*/ usePublicConfig()
// Изменения видны всем потребителям этой среды выполнения.
configuration.apiVersion.value = 'v2'
`})}),`
`,c.jsxs(n.h3,{id:`local-ленивый-синглтон-в-контексте`,children:[c.jsx(n.code,{children:`local`}),` (ленивый синглтон в контексте)`]}),`
`,c.jsxs(n.p,{children:[`Это ленивый синглтон, экземпляр которого хранится через `,c.jsx(n.code,{children:`ServerStorage`}),`. В браузере вызовы используют общий закешированный экземпляр. При SSR инициализированный контекст запроса обеспечивает отдельный экземпляр для каждого запроса.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Когда использовать:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Для утилит, фабрик или сервисов, которые не привязаны к Vue (`,c.jsx(n.code,{children:`provide`}),`/`,c.jsx(n.code,{children:`inject`}),` не работают вне setup-функции компонента).`]}),`
`,c.jsx(n.li,{children:`Когда вам нужен изолированный инстанс тяжелого класса или сервиса только тогда, когда он реально понадобится (ленивая инициализация по первому требованию), а не при старте всего приложения.`}),`
`,c.jsx(n.li,{children:`Для кэширования результатов сложных математических вычислений или преобразований конфигураций.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Как работает:`}),`
Первый вызов выполняет инициализатор с переданными аргументами, замораживает результат (`,c.jsx(n.code,{children:`Object.freeze`}),`) и сохраняет его в `,c.jsx(n.code,{children:`ServerStorage`}),`. Последующие вызовы в том же контексте возвращают готовый экземпляр и игнорируют новые аргументы. `,c.jsx(n.code,{children:`destroyExecute()`}),` удаляет запись кеша текущего контекста. Для изоляции SSR необходимо настроить контекст запроса `,c.jsx(n.code,{children:`ServerStorage`}),`; без него резервное хранилище не изолировано между запросами.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executeUseLocal } from '@dxtmisha/functional'
import { ref } from 'vue'

const useHeavyConfig = executeUseLocal((env: string) => {
  // Тяжелая операция вычисления конфигурации...
  const config = ref({ api: \`https://\${env}.example.com\` })
  return { config }
})

// Первый вызов — инициализация
const devConfig = useHeavyConfig('dev')
console.log(devConfig.config.value.api) // https://dev.example.com

// Второй вызов в другом файле — вернет тот же объект, аргумент игнорируется!
const sameConfig = useHeavyConfig('prod') 
console.log(sameConfig.config.value.api) // Всё еще https://dev.example.com

// Принудительная очистка кэша
sameConfig.destroyExecute?.()
const newConfig = useHeavyConfig('prod') // Инициализация запустится заново
`})}),`
`,c.jsx(n.h2,{id:`executeuseglobalinit`,children:c.jsx(n.code,{children:`executeUseGlobalInit`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`function executeUseGlobalInit(): void
`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует все зарегистрированные глобальные синглтоны (`,c.jsx(n.code,{children:`ExecuteUseType.global`}),`) и сохраняет их общий реестр. Повторные вызовы используют готовые экземпляры и инициализируют новые либо явно сброшенные фабрики. Импортируйте модули сервисов до вызова функции. При SSR плагин может вызывать её для каждого приложения/запроса, но каждый глобальный экземпляр остаётся общим для серверного процесса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { executeUseGlobalInit } from '@dxtmisha/functional'
import App from './App.vue'

executeUseGlobalInit()
createApp(App).mount('#app')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};