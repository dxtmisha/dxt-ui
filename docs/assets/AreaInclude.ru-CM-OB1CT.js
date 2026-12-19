import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/AreaInclude - Провайдер контекста области макета`}),`
`,c.jsx(n.h1,{id:`класс-areainclude`,children:`Класс AreaInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AreaInclude`}),` — это `,c.jsx(n.strong,{children:`вспомогательный класс внедрения зависимостей (DI)`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для управления значением области макета компонента и его реактивной передачи дочерним компонентам через механизм `,c.jsx(n.code,{children:`provide/inject`}),` во Vue.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронная регистрация контекста`}),` — вызывает `,c.jsx(n.code,{children:`setAreaValue(this.value)`}),` немедленно во время `,c.jsx(n.code,{children:`setup()`}),`, даже если изначально `,c.jsx(n.code,{children:`props.area === undefined`}),`, чтобы последующие реактивные изменения корректно доставлялись потомкам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивная синхронизация`}),` — отслеживает изменения `,c.jsx(n.code,{children:`props.area`}),` через `,c.jsx(n.code,{children:`watch`}),` и обновляет переданный `,c.jsx(n.code,{children:`Ref<string | undefined>`}),` без повторного вызова `,c.jsx(n.code,{children:`provide`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка наследования от предков (Fallback)`}),` — работает в паре с `,c.jsx(n.code,{children:`getAreaValue()`}),` (`,c.jsx(n.code,{children:`getInjectNearest`}),`), позволяя вложенным компонентам с `,c.jsx(n.code,{children:`area: undefined`}),` наследовать область ближайшего предка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с оркестраторами через DI`}),` — подключается в подклассах `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` через `,c.jsx(n.code,{children:`constructorItems`}),` и допускает переопределение конструктора для кастомизации и тестирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — использует исключительно привязанные к экземпляру компонента Vue `,c.jsx(n.code,{children:`ref`}),`, `,c.jsx(n.code,{children:`provide`}),` и `,c.jsx(n.code,{children:`watch`}),`, гарантируя полную изоляцию между параллельными SSR-запросами.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует реактивную ссылку области значением `,c.jsx(n.code,{children:`props.area`}),`, регистрирует её в контексте инъекций Vue через `,c.jsx(n.code,{children:`setAreaValue`}),` и подписывается на реактивные обновления `,c.jsx(n.code,{children:`props.area`}),`. Должен создаваться синхронно на этапе `,c.jsx(n.code,{children:`setup()`}),` компонента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<AreaPropsInclude>`}),` — Объект входных свойств компонента с необязательным идентификатором области `,c.jsx(n.code,{children:`area`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AreaInclude`}),` — Созданный экземпляр менеджера области.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { defineComponent } from 'vue'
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
`,c.jsx(n.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): void`}),` — Останавливает реактивный наблюдатель `,c.jsx(n.code,{children:`props.area`}),` и очищает сохранённый `,c.jsx(n.code,{children:`WatchStopHandle`}),`. Безопасен для повторного вызова.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`areapropsinclude`,children:`AreaPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`area?: string`}),` — Необязательный идентификатор области макета, передаваемый дочерним компонентам.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-инъекции`,children:`Архитектура инъекции`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AreaInclude`}),` выступает реактивным связующим звеном между входными свойствами компонента и `,c.jsx(n.code,{children:`setAreaValue`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация (`,c.jsx(n.code,{children:`setup()`}),`)`]}),`: записывает начальное значение в `,c.jsx(n.code,{children:`protected readonly value: Ref<string | undefined>`}),` через `,c.jsx(n.code,{children:`updateValue()`}),`, вызывает `,c.jsx(n.code,{children:`setAreaValue(this.value)`}),` (`,c.jsx(n.code,{children:`provide(AREA_PROP_NAME, this.value)`}),`) и подключает `,c.jsx(n.code,{children:`watch(() => props.area, this.updateValue)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Немедленное создание в оркестраторах`}),`: подклассы `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`Header`}),`, `,c.jsx(n.code,{children:`Block`}),`, `,c.jsx(n.code,{children:`Actions`}),`, `,c.jsx(n.code,{children:`Section`}),`, `,c.jsx(n.code,{children:`Container`}),`, `,c.jsx(n.code,{children:`SnackbarItem`}),` и др.) создают `,c.jsx(n.code,{children:`AreaInclude`}),` сразу в конструкторе через `,c.jsx(n.code,{children:`this.i('area')`}),` без `,c.jsx(n.code,{children:`canCreate`}),`, поскольку во Vue вызов `,c.jsx(n.code,{children:`provide()`}),` должен выполняться синхронно в `,c.jsx(n.code,{children:`setup()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наследование и переопределение`}),`: пока `,c.jsx(n.code,{children:`props.area`}),` равно `,c.jsx(n.code,{children:`undefined`}),`, функция `,c.jsx(n.code,{children:`getAreaValue()`}),` пропускает этот уровень и ищет значение выше по дереву; как только `,c.jsx(n.code,{children:`props.area`}),` принимает строковое значение (включая `,c.jsx(n.code,{children:`''`}),`), контекст для всех потомков переопределяется.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};