import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignLogicAbstract`}),`
`,c.jsx(t.h1,{id:`класс-designlogicabstract`,children:`Класс DesignLogicAbstract`}),`
`,c.jsx(t.p,{children:`Абстрактный координатор зависимостей логики компонента. Сохраняет текущую область эффектов Vue и общие входные данные, лениво создаёт и кэширует зависимости по строковому ключу.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое создание`}),` — фабрики параметров вызываются при первом создании.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Владение эффектами`}),` — эффекты зависимостей принадлежат сохранённой активной области.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Жизненный цикл`}),` — синхронные обработчики распознаются через `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P>, slots?: SLOTS, emits?: ConstrEmit<EMITS>, constructors?: Partial<CONSTRUCTORS>, hasLifecycle: boolean = true )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<P>`}),` — Входные свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<E | undefined>`}),` — Ссылка на корневой элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Общий помощник DesignName.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: DesignComponents<COMP, P>`}),` — Реестр подключённых компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: SLOTS`}),` — Реестр именованных слотов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<EMITS>`}),` — Функция событий компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`constructors?: Partial<CONSTRUCTORS>`}),` — Переопределения конструкторов зависимостей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasLifecycle: boolean = true`}),` — Регистрировать ли хуки компонента; по умолчанию true.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Параметры типов: E — корневой элемент, COMP — реестр компонентов, EMITS — события, SLOTS — слоты, P — свойства, CONSTRUCTORS — карта конструкторов зависимостей. Создавайте объект в `,c.jsx(t.code,{children:`setup()`}),` или активной `,c.jsx(t.code,{children:`effectScope()`}),`. Без сохранённой активной области или доступного конструктора поиск фактически возвращает `,c.jsx(t.code,{children:`undefined`}),`, несмотря на объявленный тип экземпляра. Переопределения `,c.jsx(t.code,{children:`constructors`}),` имеют приоритет над `,c.jsx(t.code,{children:`constructorItems[name].item`}),`. Условия начинают отслеживаться при монтировании: истинное условие создаёт зависимость, ложное не уничтожает её. Хуки регистрируются только в компонентах Vue; `,c.jsx(t.code,{children:`hasLifecycle = false`}),` отключает регистрацию. SSR не вызывает клиентские обработчики. При монтировании сначала вызываются обработчики существующих зависимостей, затем инициализируются условия и вызывается обработчик логики. Поздние зависимости монтируются сразу. При инициализации `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` передаёт сохранённую `,c.jsx(t.code,{children:`EffectScope`}),` через `,c.jsx(t.code,{children:`setScope()`}),` каждой зависимости `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`. При размонтировании `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` автоматически вызывает `,c.jsx(t.code,{children:`stopAll()`}),` (`,c.jsx(t.code,{children:`stopWatch()`}),`, `,c.jsx(t.code,{children:`stopAnimationFrame()`}),` и `,c.jsx(t.code,{children:`stopEventAll()`}),`) у каждой зависимости `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` до вызова её `,c.jsx(t.code,{children:`onUnmounted`}),` (даже если `,c.jsx(t.code,{children:`onUnmounted`}),` не реализован).`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignLogicAbstract, DesignName } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

class Dependency {}

class Logic extends DesignLogicAbstract<
  HTMLElement, {}, {}, {}, {}, { dependency: typeof Dependency }
> {
  protected readonly constructorItems = { dependency: { item: Dependency } }

  constructor() {
    super({}, ref<HTMLElement>(), new DesignName('d1.example'))
  }
}

const scope = /* #__PURE__ */ effectScope()
const logic = /* #__PURE__ */ scope.run(() => new Logic())
const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-зависимостям`,children:`Доступ к зависимостям`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean`}),` — Проверяет, был ли уже создан и сохранён экземпляр зависимости.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`})}),`
`,c.jsxs(t.p,{children:[`Возвращает кэшированную зависимость или создаёт её в сохранённой активной области. Аргументы берутся из необязательной фабрики `,c.jsx(t.code,{children:`parameters()`}),`. Ошибка конструктора не кэшируется и допускает повторную попытку.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K`}),` — Строковый ключ конструктора зависимости.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrInstance<CONSTRUCTORS, K>`}),` — Кэшированный либо созданный экземпляр зависимости.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
`})}),`
`,c.jsxs(t.h3,{id:`условный-вызов-cancreate`,children:[`Условный вызов (`,c.jsx(t.code,{children:`canCreate`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstance<K, R = void, D = undefined>(name: K, callback: (instance) => R, defaultValue?: D | (() => D)): R | D`}),` — Выполняет `,c.jsx(t.code,{children:`callback`}),` с экземпляром зависимости, если он уже создан, отсутствует `,c.jsx(t.code,{children:`canCreate`}),` или `,c.jsx(t.code,{children:`canCreate()`}),` возвращает `,c.jsx(t.code,{children:`true`}),` (и экземпляр доступен); иначе возвращает `,c.jsx(t.code,{children:`defaultValue`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstanceArray<K, T = unknown>(name: K, callback: (instance) => T[]): T[]`}),` — Хелпер для вызовов, возвращающих массив (`,c.jsx(t.code,{children:`[]`}),` по умолчанию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callInstanceBoolean<K>(name: K, callback: (instance) => boolean): boolean`}),` — Хелпер для вызовов, возвращающих булево значение (`,c.jsx(t.code,{children:`false`}),` по умолчанию).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сокращённый-доступ`,children:`Сокращённый доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`}),` — Вызывает `,c.jsx(t.code,{children:`getInstance()`}),` с тем же ключом и результатом.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMounted: Ref<boolean>`}),` — Реактивный признак того, что компонент смонтирован.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};