import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignLogicAbstract`}),`
`,c.jsx(n.h1,{id:`класс-designlogicabstract`,children:`Класс DesignLogicAbstract`}),`
`,c.jsx(n.p,{children:`Абстрактный координатор зависимостей логики компонента. Сохраняет текущую область эффектов Vue и общие входные данные, лениво создаёт и кэширует зависимости по строковому ключу.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое создание`}),` — фабрики параметров вызываются при первом создании.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Владение эффектами`}),` — эффекты зависимостей принадлежат сохранённой активной области.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Жизненный цикл`}),` — синхронные обработчики распознаются через `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P>, slots?: SLOTS, emits?: ConstrEmit<EMITS>, constructors?: Partial<CONSTRUCTORS>, hasLifecycle: boolean = true )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<P>`}),` — Входные свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<E | undefined>`}),` — Ссылка на корневой элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Общий помощник DesignName.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: DesignComponents<COMP, P>`}),` — Реестр подключённых компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: SLOTS`}),` — Реестр именованных слотов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<EMITS>`}),` — Функция событий компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`constructors?: Partial<CONSTRUCTORS>`}),` — Переопределения конструкторов зависимостей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasLifecycle: boolean = true`}),` — Регистрировать ли хуки компонента; по умолчанию true.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Параметры типов: E — корневой элемент, COMP — реестр компонентов, EMITS — события, SLOTS — слоты, P — свойства, CONSTRUCTORS — карта конструкторов зависимостей. Создавайте объект в `,c.jsx(n.code,{children:`setup()`}),` или активной `,c.jsx(n.code,{children:`effectScope()`}),`. Без сохранённой активной области или доступного конструктора поиск фактически возвращает `,c.jsx(n.code,{children:`undefined`}),`, несмотря на объявленный тип экземпляра. Переопределения `,c.jsx(n.code,{children:`constructors`}),` имеют приоритет над `,c.jsx(n.code,{children:`constructorItems[name].item`}),`. Условия начинают отслеживаться при монтировании: истинное условие создаёт зависимость, ложное не уничтожает её. Хуки регистрируются только в компонентах Vue; `,c.jsx(n.code,{children:`hasLifecycle = false`}),` отключает регистрацию. SSR не вызывает клиентские обработчики. При монтировании сначала вызываются обработчики существующих зависимостей, затем инициализируются условия и вызывается обработчик логики. Поздние зависимости монтируются сразу. При инициализации `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` передаёт сохранённую `,c.jsx(n.code,{children:`EffectScope`}),` через `,c.jsx(n.code,{children:`setScope()`}),` каждой зависимости `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`. При размонтировании `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` автоматически вызывает `,c.jsx(n.code,{children:`stopAll()`}),` (`,c.jsx(n.code,{children:`stopWatch()`}),`, `,c.jsx(n.code,{children:`stopAnimationFrame()`}),` и `,c.jsx(n.code,{children:`stopEventAll()`}),`) у каждой зависимости `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` до вызова её `,c.jsx(n.code,{children:`onUnmounted`}),` (даже если `,c.jsx(n.code,{children:`onUnmounted`}),` не реализован).`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignLogicAbstract, DesignName } from '@dxtmisha/functional'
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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-зависимостям`,children:`Доступ к зависимостям`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean`}),` — Проверяет, был ли уже создан и сохранён экземпляр зависимости.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`})}),`
`,c.jsxs(n.p,{children:[`Возвращает кэшированную зависимость или создаёт её в сохранённой активной области. Аргументы берутся из необязательной фабрики `,c.jsx(n.code,{children:`parameters()`}),`. Ошибка конструктора не кэшируется и допускает повторную попытку.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K`}),` — Строковый ключ конструктора зависимости.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrInstance<CONSTRUCTORS, K>`}),` — Кэшированный либо созданный экземпляр зависимости.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dependency = /* #__PURE__ */ logic?.getInstance('dependency')
`})}),`
`,c.jsxs(n.h3,{id:`условный-вызов-cancreate`,children:[`Условный вызов (`,c.jsx(n.code,{children:`canCreate`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstance<K, R = void, D = undefined>(name: K, callback: (instance) => R, defaultValue?: D | (() => D)): R | D`}),` — Выполняет `,c.jsx(n.code,{children:`callback`}),` с экземпляром зависимости, если он уже создан, отсутствует `,c.jsx(n.code,{children:`canCreate`}),` или `,c.jsx(n.code,{children:`canCreate()`}),` возвращает `,c.jsx(n.code,{children:`true`}),` (и экземпляр доступен); иначе возвращает `,c.jsx(n.code,{children:`defaultValue`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstanceArray<K, T = unknown>(name: K, callback: (instance) => T[]): T[]`}),` — Хелпер для вызовов, возвращающих массив (`,c.jsx(n.code,{children:`[]`}),` по умолчанию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callInstanceBoolean<K>(name: K, callback: (instance) => boolean): boolean`}),` — Хелпер для вызовов, возвращающих булево значение (`,c.jsx(n.code,{children:`false`}),` по умолчанию).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сокращённый-доступ`,children:`Сокращённый доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>`}),` — Вызывает `,c.jsx(n.code,{children:`getInstance()`}),` с тем же ключом и результатом.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMounted: Ref<boolean>`}),` — Реактивный признак того, что компонент смонтирован.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};