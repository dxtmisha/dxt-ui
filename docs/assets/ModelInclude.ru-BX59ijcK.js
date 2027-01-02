import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ModelInclude - Помощник двусторонней синхронизации v-model`}),`
`,c.jsx(t.h1,{id:`класс-modelinclude`,children:`Класс ModelInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ModelInclude<Value = string>`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` обеспечивает реактивную двустороннюю синхронизацию `,c.jsx(t.code,{children:`v-model`}),`, генерацию событий обновления (`,c.jsx(t.code,{children:`update:<name>`}),` и `,c.jsx(t.code,{children:`update:model<Name>`}),`) и формирование привязок для конструкторов компонентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Двойное соглашение имён событий`}),` — однократно нормализует индекс модели в конструкторе и отправляет оба события `,c.jsx(t.code,{children:`update:<camelCase>`}),` и `,c.jsx(t.code,{children:`update:model<PascalCase>`}),` для полной совместимости с `,c.jsx(t.code,{children:`v-model:<name>`}),` и `,c.jsx(t.code,{children:`v-model:model<Name>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Разделение изменяемых и `,c.jsx(t.code,{children:`readonly`}),`-ссылок`]}),` — использует `,c.jsx(t.code,{children:`isRef`}),` и `,c.jsx(t.code,{children:`isReadonly`}),` внутри `,c.jsx(t.code,{children:`isValue()`}),`, разрешая запись и генерацию привязок `,c.jsx(t.code,{children:`v-model`}),` только для изменяемых `,c.jsx(t.code,{children:`Ref`}),` и writable `,c.jsx(t.code,{children:`ComputedRef`}),`, при этом сохраняя отслеживание изменений `,c.jsx(t.code,{children:`readonly(ref(...))`}),` и read-only `,c.jsx(t.code,{children:`computed()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стабильный привязанный обработчик`}),` — объявляет `,c.jsx(t.code,{children:`update`}),` как `,c.jsx(t.code,{children:`readonly`}),` стрелочную функцию, гарантируя сохранение контекста `,c.jsx(t.code,{children:`this`}),` и стабильность ссылки при передаче `,c.jsx(t.code,{children:`getBinds()`}),` в VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная очистка ресурсов`}),` — автоматически останавливает наблюдатель при завершении `,c.jsx(t.code,{children:`effectScope()`}),` / `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`, а также предоставляет идемпотентный метод `,c.jsx(t.code,{children:`destroy()`}),` для автономного использования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — регистрирует наблюдатель без `,c.jsx(t.code,{children:`{ immediate: true }`}),` и не обращается к API браузера при серверном рендеринге.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует синхронизацию модели для указанного индекса, заранее вычисляет имена свойств и событий в `,c.jsx(t.code,{children:`camelCase`}),` и подписывает реактивный наблюдатель, если `,c.jsx(t.code,{children:`syncValue`}),` является Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Ключ свойства модели (например, `,c.jsx(t.code,{children:`'value'`}),`, `,c.jsx(t.code,{children:`'open'`}),`, `,c.jsx(t.code,{children:`'user-name'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: (...args: never[]) => unknown`}),` — Необязательная функция испускания событий компонента Vue (`,c.jsx(t.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`syncValue?: RefType<Value> | Readonly<Ref<Value>>`}),` — Необязательная реактивная ссылка (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),` или `,c.jsx(t.code,{children:`Readonly<Ref>`}),`) для отслеживания и синхронизации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ModelInclude<Value>`}),` — Инициализированный экземпляр помощника синхронизации модели.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ModelInclude } from '@dxtmisha/constructor'

const open = ref(false)
const model = new ModelInclude<boolean>('open', emits, open)
`})}),`
`,c.jsx(t.h3,{id:`состояние-и-привязки`,children:`Состояние и привязки`}),`
`,c.jsx(t.h4,{id:`isvalue`,children:c.jsx(t.code,{children:`isValue`})}),`
`,c.jsxs(t.p,{children:[`Предикат типа (type guard), проверяющий, является ли `,c.jsx(t.code,{children:`syncValue`}),` изменяемым Vue `,c.jsx(t.code,{children:`Ref`}),` (`,c.jsx(t.code,{children:`isRef(this.syncValue) && !isReadonly(this.syncValue)`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this is { syncValue: Ref<Value> }`}),` — `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`syncValue`}),` можно безопасно изменять; `,c.jsx(t.code,{children:`false`}),` для `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`readonly(ref(...))`}),` или read-only `,c.jsx(t.code,{children:`computed()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (model.isValue()) {
  console.log(model.syncValue.value)
}
`})}),`
`,c.jsx(t.h4,{id:`getbinds`,children:c.jsx(t.code,{children:`getBinds`})}),`
`,c.jsxs(t.p,{children:[`Формирует объект привязок (`,c.jsx(t.code,{children:`model<Name>`}),`, `,c.jsx(t.code,{children:`onUpdate:<name>`}),`, `,c.jsx(t.code,{children:`onUpdate:model<Name>`}),`) для проброса двусторонней связи `,c.jsx(t.code,{children:`v-model`}),` в дочерние компоненты.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ConstrBind`}),` — Объект привязок, если `,c.jsx(t.code,{children:`isValue()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`; иначе пустой объект `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const binds = model.getBinds()
// { modelOpen: false, 'onUpdate:open': model.update, 'onUpdate:modelOpen': model.update }
`})}),`
`,c.jsx(t.h3,{id:`синхронизация-и-жизненный-цикл`,children:`Синхронизация и жизненный цикл`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Привязанный к контексту стрелочный метод, обновляющий `,c.jsx(t.code,{children:`syncValue.value`}),`, если `,c.jsx(t.code,{children:`isValue()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Новое значение для записи в синхронизируемый `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.update(true)
`})}),`
`,c.jsx(t.h4,{id:`emit`,children:c.jsx(t.code,{children:`emit`})}),`
`,c.jsxs(t.p,{children:[`Отправляет оба события `,c.jsx(t.code,{children:`update:<camelCase>`}),` и `,c.jsx(t.code,{children:`update:model<PascalCase>`}),`, если `,c.jsx(t.code,{children:`emits`}),` является функцией.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Передаваемое значение события.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.emit(true)
`})}),`
`,c.jsx(t.h4,{id:`destroy`,children:c.jsx(t.code,{children:`destroy`})}),`
`,c.jsxs(t.p,{children:[`Останавливает внутренний реактивный наблюдатель за `,c.jsx(t.code,{children:`syncValue`}),` и освобождает `,c.jsx(t.code,{children:`WatchStopHandle`}),`. Безопасен при повторных вызовах.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ModelInclude`}),` подключается внутри наследников `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (таких как `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`Bars`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`ModalAbstract`}),`, `,c.jsx(t.code,{children:`Pagination`}),`, `,c.jsx(t.code,{children:`Tabs`}),`, `,c.jsx(t.code,{children:`Window`}),`), благодаря чему его наблюдатель автоматически привязывается к сохранённой области `,c.jsx(t.code,{children:`effectScope`}),` компонента:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ModelInclude } from '@dxtmisha/constructor'

export class CustomAccordion extends DesignLogicAbstract<...> {
  readonly open = ref(false)

  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    model: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'open',
        this.emits,
        this.open
      ]
    }
  }

  get modelBinds() {
    return this.i('model').getBinds()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};