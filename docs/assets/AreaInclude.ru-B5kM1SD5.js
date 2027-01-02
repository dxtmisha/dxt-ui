import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/AreaInclude - Провайдер контекста области макета`}),`
`,c.jsx(t.h1,{id:`класс-areainclude`,children:`Класс AreaInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AreaInclude`}),` — это `,c.jsx(t.strong,{children:`вспомогательный класс внедрения зависимостей (DI)`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для управления значением области макета компонента и его реактивной передачи дочерним компонентам через механизм `,c.jsx(t.code,{children:`provide/inject`}),` во Vue.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронная регистрация контекста`}),` — вызывает `,c.jsx(t.code,{children:`setAreaValue(this.value)`}),` немедленно во время `,c.jsx(t.code,{children:`setup()`}),`, даже если изначально `,c.jsx(t.code,{children:`props.area === undefined`}),`, чтобы последующие реактивные изменения корректно доставлялись потомкам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивная синхронизация`}),` — отслеживает изменения `,c.jsx(t.code,{children:`props.area`}),` через `,c.jsx(t.code,{children:`watch`}),` и обновляет переданный `,c.jsx(t.code,{children:`Ref<string | undefined>`}),` без повторного вызова `,c.jsx(t.code,{children:`provide`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка наследования от предков (Fallback)`}),` — работает в паре с `,c.jsx(t.code,{children:`getAreaValue()`}),` (`,c.jsx(t.code,{children:`getInjectNearest`}),`), позволяя вложенным компонентам с `,c.jsx(t.code,{children:`area: undefined`}),` наследовать область ближайшего предка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с оркестраторами через DI`}),` — подключается в подклассах `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` через `,c.jsx(t.code,{children:`constructorItems`}),` и допускает переопределение конструктора для кастомизации и тестирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — использует исключительно привязанные к экземпляру компонента Vue `,c.jsx(t.code,{children:`ref`}),`, `,c.jsx(t.code,{children:`provide`}),` и `,c.jsx(t.code,{children:`watch`}),`, гарантируя полную изоляцию между параллельными SSR-запросами.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует реактивную ссылку области значением `,c.jsx(t.code,{children:`props.area`}),`, регистрирует её в контексте инъекций Vue через `,c.jsx(t.code,{children:`setAreaValue`}),` и подписывается на реактивные обновления `,c.jsx(t.code,{children:`props.area`}),`. Должен создаваться синхронно на этапе `,c.jsx(t.code,{children:`setup()`}),` компонента.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<AreaPropsInclude>`}),` — Объект входных свойств компонента с необязательным идентификатором области `,c.jsx(t.code,{children:`area`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AreaInclude`}),` — Созданный экземпляр менеджера области.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { defineComponent } from 'vue'
import { AreaInclude, type AreaPropsInclude } from '@dxtmisha/constructor'

export default defineComponent({
  props: {
    area: String
  },
  setup(props: Readonly<AreaPropsInclude>) {
    new AreaInclude(props)
    return () => null
  }
})
`})}),`
`,c.jsx(t.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): void`}),` — Останавливает реактивный наблюдатель `,c.jsx(t.code,{children:`props.area`}),` и очищает сохранённый `,c.jsx(t.code,{children:`WatchStopHandle`}),`. Безопасен для повторного вызова.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`areapropsinclude`,children:`AreaPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`area?: string`}),` — Необязательный идентификатор области макета, передаваемый дочерним компонентам.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-инъекции`,children:`Архитектура инъекции`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AreaInclude`}),` выступает реактивным связующим звеном между входными свойствами компонента и `,c.jsx(t.code,{children:`setAreaValue`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Инициализация (`,c.jsx(t.code,{children:`setup()`}),`)`]}),`: записывает начальное значение в `,c.jsx(t.code,{children:`protected readonly value: Ref<string | undefined>`}),` через `,c.jsx(t.code,{children:`updateValue()`}),`, вызывает `,c.jsx(t.code,{children:`setAreaValue(this.value)`}),` (`,c.jsx(t.code,{children:`provide(AREA_PROP_NAME, this.value)`}),`) и подключает `,c.jsx(t.code,{children:`watch(() => props.area, this.updateValue)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Немедленное создание в оркестраторах`}),`: подклассы `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`Header`}),`, `,c.jsx(t.code,{children:`Block`}),`, `,c.jsx(t.code,{children:`Actions`}),`, `,c.jsx(t.code,{children:`Section`}),`, `,c.jsx(t.code,{children:`Container`}),`, `,c.jsx(t.code,{children:`SnackbarItem`}),` и др.) создают `,c.jsx(t.code,{children:`AreaInclude`}),` сразу в конструкторе через `,c.jsx(t.code,{children:`this.i('area')`}),` без `,c.jsx(t.code,{children:`canCreate`}),`, поскольку во Vue вызов `,c.jsx(t.code,{children:`provide()`}),` должен выполняться синхронно в `,c.jsx(t.code,{children:`setup()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наследование и переопределение`}),`: пока `,c.jsx(t.code,{children:`props.area`}),` равно `,c.jsx(t.code,{children:`undefined`}),`, функция `,c.jsx(t.code,{children:`getAreaValue()`}),` пропускает этот уровень и ищет значение выше по дереву; как только `,c.jsx(t.code,{children:`props.area`}),` принимает строковое значение (включая `,c.jsx(t.code,{children:`''`}),`), контекст для всех потомков переопределяется.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'
import { AreaInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    area: {
      item: AreaInclude,
      parameters: () => [this.props]
    }
  }

  constructor(...args) {
    super(...args)
    this.i('area')
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};