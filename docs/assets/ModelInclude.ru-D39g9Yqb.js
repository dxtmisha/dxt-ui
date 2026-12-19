import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/ModelInclude - Помощник двусторонней синхронизации v-model`}),`
`,c.jsx(n.h1,{id:`класс-modelinclude`,children:`Класс ModelInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ModelInclude<Value = string>`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` обеспечивает реактивную двустороннюю синхронизацию `,c.jsx(n.code,{children:`v-model`}),`, генерацию событий обновления (`,c.jsx(n.code,{children:`update:<name>`}),` и `,c.jsx(n.code,{children:`update:model<Name>`}),`) и формирование привязок для конструкторов компонентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Двойное соглашение имён событий`}),` — однократно нормализует индекс модели в конструкторе и отправляет оба события `,c.jsx(n.code,{children:`update:<camelCase>`}),` и `,c.jsx(n.code,{children:`update:model<PascalCase>`}),` для полной совместимости с `,c.jsx(n.code,{children:`v-model:<name>`}),` и `,c.jsx(n.code,{children:`v-model:model<Name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Разделение изменяемых и `,c.jsx(n.code,{children:`readonly`}),`-ссылок`]}),` — использует `,c.jsx(n.code,{children:`isRef`}),` и `,c.jsx(n.code,{children:`isReadonly`}),` внутри `,c.jsx(n.code,{children:`isValue()`}),`, разрешая запись и генерацию привязок `,c.jsx(n.code,{children:`v-model`}),` только для изменяемых `,c.jsx(n.code,{children:`Ref`}),` и writable `,c.jsx(n.code,{children:`ComputedRef`}),`, при этом сохраняя отслеживание изменений `,c.jsx(n.code,{children:`readonly(ref(...))`}),` и read-only `,c.jsx(n.code,{children:`computed()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стабильный привязанный обработчик`}),` — объявляет `,c.jsx(n.code,{children:`update`}),` как `,c.jsx(n.code,{children:`readonly`}),` стрелочную функцию, гарантируя сохранение контекста `,c.jsx(n.code,{children:`this`}),` и стабильность ссылки при передаче `,c.jsx(n.code,{children:`getBinds()`}),` в VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная очистка ресурсов`}),` — автоматически останавливает наблюдатель при завершении `,c.jsx(n.code,{children:`effectScope()`}),` / `,c.jsx(n.code,{children:`DesignLogicAbstract`}),`, а также предоставляет идемпотентный метод `,c.jsx(n.code,{children:`destroy()`}),` для автономного использования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — регистрирует наблюдатель без `,c.jsx(n.code,{children:`{ immediate: true }`}),` и не обращается к API браузера при серверном рендеринге.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует синхронизацию модели для указанного индекса, заранее вычисляет имена свойств и событий в `,c.jsx(n.code,{children:`camelCase`}),` и подписывает реактивный наблюдатель, если `,c.jsx(n.code,{children:`syncValue`}),` является Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Ключ свойства модели (например, `,c.jsx(n.code,{children:`'value'`}),`, `,c.jsx(n.code,{children:`'open'`}),`, `,c.jsx(n.code,{children:`'user-name'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: (...args: never[]) => unknown`}),` — Необязательная функция испускания событий компонента Vue (`,c.jsx(n.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`syncValue?: RefType<Value> | Readonly<Ref<Value>>`}),` — Необязательная реактивная ссылка (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),` или `,c.jsx(n.code,{children:`Readonly<Ref>`}),`) для отслеживания и синхронизации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ModelInclude<Value>`}),` — Инициализированный экземпляр помощника синхронизации модели.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ModelInclude } from '@dxtmisha/constructor'

const open = ref(false)
const model = new ModelInclude<boolean>('open', emits, open)
`})}),`
`,c.jsx(n.h3,{id:`состояние-и-привязки`,children:`Состояние и привязки`}),`
`,c.jsx(n.h4,{id:`isvalue`,children:c.jsx(n.code,{children:`isValue`})}),`
`,c.jsxs(n.p,{children:[`Предикат типа (type guard), проверяющий, является ли `,c.jsx(n.code,{children:`syncValue`}),` изменяемым Vue `,c.jsx(n.code,{children:`Ref`}),` (`,c.jsx(n.code,{children:`isRef(this.syncValue) && !isReadonly(this.syncValue)`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this is { syncValue: Ref<Value> }`}),` — `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`syncValue`}),` можно безопасно изменять; `,c.jsx(n.code,{children:`false`}),` для `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`readonly(ref(...))`}),` или read-only `,c.jsx(n.code,{children:`computed()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (model.isValue()) {
  console.log(model.syncValue.value)
}
`})}),`
`,c.jsx(n.h4,{id:`getbinds`,children:c.jsx(n.code,{children:`getBinds`})}),`
`,c.jsxs(n.p,{children:[`Формирует объект привязок (`,c.jsx(n.code,{children:`model<Name>`}),`, `,c.jsx(n.code,{children:`onUpdate:<name>`}),`, `,c.jsx(n.code,{children:`onUpdate:model<Name>`}),`) для проброса двусторонней связи `,c.jsx(n.code,{children:`v-model`}),` в дочерние компоненты.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ConstrBind`}),` — Объект привязок, если `,c.jsx(n.code,{children:`isValue()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`; иначе пустой объект `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const binds = model.getBinds()
// { modelOpen: false, 'onUpdate:open': model.update, 'onUpdate:modelOpen': model.update }
`})}),`
`,c.jsx(n.h3,{id:`синхронизация-и-жизненный-цикл`,children:`Синхронизация и жизненный цикл`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Привязанный к контексту стрелочный метод, обновляющий `,c.jsx(n.code,{children:`syncValue.value`}),`, если `,c.jsx(n.code,{children:`isValue()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Новое значение для записи в синхронизируемый `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.update(true)
`})}),`
`,c.jsx(n.h4,{id:`emit`,children:c.jsx(n.code,{children:`emit`})}),`
`,c.jsxs(n.p,{children:[`Отправляет оба события `,c.jsx(n.code,{children:`update:<camelCase>`}),` и `,c.jsx(n.code,{children:`update:model<PascalCase>`}),`, если `,c.jsx(n.code,{children:`emits`}),` является функцией.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Передаваемое значение события.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.emit(true)
`})}),`
`,c.jsx(n.h4,{id:`destroy`,children:c.jsx(n.code,{children:`destroy`})}),`
`,c.jsxs(n.p,{children:[`Останавливает внутренний реактивный наблюдатель за `,c.jsx(n.code,{children:`syncValue`}),` и освобождает `,c.jsx(n.code,{children:`WatchStopHandle`}),`. Безопасен при повторных вызовах.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ModelInclude`}),` подключается внутри наследников `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (таких как `,c.jsx(n.code,{children:`Accordion`}),`, `,c.jsx(n.code,{children:`Bars`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`ModalAbstract`}),`, `,c.jsx(n.code,{children:`Pagination`}),`, `,c.jsx(n.code,{children:`Tabs`}),`, `,c.jsx(n.code,{children:`Window`}),`), благодаря чему его наблюдатель автоматически привязывается к сохранённой области `,c.jsx(n.code,{children:`effectScope`}),` компонента:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};