import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ModelValueInclude - Помощник реактивного значения модели и выбора`}),`
`,c.jsx(t.h1,{id:`класс-modelvalueinclude`,children:`Класс ModelValueInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ModelValueInclude<Value = unknown>`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` управляет реактивным состоянием значения и выбора компонента, синхронизирует внешнюю входную ссылку (`,c.jsx(t.code,{children:`inputValue`}),`) с локальным состоянием (`,c.jsx(t.code,{children:`value`}),`), отправляет двусторонние обновления `,c.jsx(t.code,{children:`v-model`}),` через `,c.jsx(t.code,{children:`ModelInclude`}),` и обрабатывает одиночный или множественный выбор по клику с учётом флага `,c.jsx(t.code,{children:`readonly`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое контролируемое и локальное состояние`}),` — синхронно инициализирует `,c.jsx(t.code,{children:`value`}),` из `,c.jsx(t.code,{children:`inputValue`}),` и отслеживает последующие изменения без преждевременного стартового эмита.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Встроенная синхронизация `,c.jsx(t.code,{children:`ModelInclude`})]}),` — делегирует исходящие события `,c.jsx(t.code,{children:`update:<name>`}),` и `,c.jsx(t.code,{children:`update:model<Name>`}),` внутреннему экземпляру `,c.jsx(t.code,{children:`ModelInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Одиночный и множественный выбор через `,c.jsx(t.code,{children:`setValues`})]}),` — обрабатывает клики по элементам без мутации исходных массивов и поддерживает динамические флаги `,c.jsx(t.code,{children:`multiple`}),` и `,c.jsx(t.code,{children:`readonly`}),` в виде примитивов, Vue `,c.jsx(t.code,{children:`Ref`}),` или функций-геттеров (`,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязанные обработчики`}),` — объявляет все методы доступа и обработчики (`,c.jsx(t.code,{children:`isMultiple`}),`, `,c.jsx(t.code,{children:`isReadonly`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`onClick`}),`, `,c.jsx(t.code,{children:`onUpdate`}),`) как `,c.jsx(t.code,{children:`readonly`}),` стрелочные функции, безопасные для прямой передачи в качестве коллбэков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Надёжная очистка ресурсов и SSR-изоморфизм`}),` — останавливает оба наблюдателя (`,c.jsx(t.code,{children:`inputValue`}),` и внутреннего `,c.jsx(t.code,{children:`ModelInclude`}),`) при завершении `,c.jsx(t.code,{children:`effectScope()`}),` или при явном вызове идемпотентного `,c.jsx(t.code,{children:`destroy()`}),`, не обращаясь к браузерным API при SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly value: Ref<Value | undefined>`}),` — Внутренняя реактивная ссылка, хранящая текущее значение модели.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует внутреннюю реактивную ссылку `,c.jsx(t.code,{children:`value`}),` из `,c.jsx(t.code,{children:`inputValue`}),` (если передан `,c.jsx(t.code,{children:`Ref`}),`), регистрирует наблюдатель за входным значением и создаёт внутренний экземпляр `,c.jsx(t.code,{children:`ModelInclude`}),` для исходящих эмитов `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Уникальный ключ свойства для генерируемых событий `,c.jsx(t.code,{children:`update:*`}),` (например, `,c.jsx(t.code,{children:`'selected'`}),`, `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: (...args: never[]) => unknown`}),` — Необязательная функция испускания событий компонента Vue (`,c.jsx(t.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: EventClickInclude`}),` — Необязательный помощник обработки кликов, в который делегируется вызов из `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputValue?: RefType<unknown> | Readonly<Ref<unknown>>`}),` — Необязательная внешняя реактивная ссылка (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),` или `,c.jsx(t.code,{children:`Readonly<Ref>`}),`) для синхронизации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly?: RefOrNormalOrFunction<boolean | undefined>`}),` — Необязательный флаг, `,c.jsx(t.code,{children:`Ref`}),` или геттер режима «только для чтения», блокирующий изменение значения в `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: RefOrNormalOrFunction<boolean | undefined>`}),` — Необязательный флаг, `,c.jsx(t.code,{children:`Ref`}),` или геттер режима множественного выбора, передаваемый в `,c.jsx(t.code,{children:`setValues`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ModelValueInclude<Value>`}),` — Инициализированный экземпляр помощника значения модели.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { ModelValueInclude } from '@dxtmisha/constructor'

const model = new ModelValueInclude<string | string[] | undefined>(
  'selected',
  emits,
  eventClick,
  computed(() => props.modelSelected ?? props.selected),
  () => props.readonly,
  () => props.multiple
)
`})}),`
`,c.jsx(t.h3,{id:`проверки-состояния-и-методы-доступа`,children:`Проверки состояния и методы доступа`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMultiple(): boolean`}),` — Определяет, включён ли в данный момент режим множественного выбора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReadonly(): boolean`}),` — Определяет, активен ли в данный момент режим «только для чтения».`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Value | undefined`}),` — Возвращает текущее значение `,c.jsx(t.code,{children:`value.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: Value): void`}),` — Записывает новое значение в `,c.jsx(t.code,{children:`value.value`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`взаимодействие-и-жизненный-цикл`,children:`Взаимодействие и жизненный цикл`}),`
`,c.jsx(t.h4,{id:`onclick`,children:c.jsx(t.code,{children:`onClick`})}),`
`,c.jsxs(t.p,{children:[`Обрабатывает клики по выбираемым дочерним элементам. Если объект `,c.jsx(t.code,{children:`options`}),` содержит ключ `,c.jsx(t.code,{children:`value`}),` и `,c.jsx(t.code,{children:`isReadonly()`}),` возвращает `,c.jsx(t.code,{children:`false`}),`, обновляет `,c.jsx(t.code,{children:`value.value`}),` с помощью `,c.jsx(t.code,{children:`setValues`}),` (с учётом `,c.jsx(t.code,{children:`isMultiple()`}),`), после чего делегирует событие в `,c.jsx(t.code,{children:`event?.onClick(event, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: MouseEvent`}),` — Нативное событие клика мыши.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Данные клика, содержащие `,c.jsx(t.code,{children:`value`}),` элемента и метаданные.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.onClick(mouseEvent, { type: 'item', value: 'option-a', detail: undefined })
`})}),`
`,c.jsx(t.h4,{id:`onupdate`,children:c.jsx(t.code,{children:`onUpdate`})}),`
`,c.jsxs(t.p,{children:[`Напрямую записывает переданное значение в `,c.jsx(t.code,{children:`value.value`}),` (удобно использовать в качестве коллбэка `,c.jsx(t.code,{children:`onUpdate:*`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Новое значение модели.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.onUpdate('option-b')
`})}),`
`,c.jsx(t.h4,{id:`destroy`,children:c.jsx(t.code,{children:`destroy`})}),`
`,c.jsxs(t.p,{children:[`Останавливает реактивный наблюдатель за `,c.jsx(t.code,{children:`inputValue`}),` и освобождает внутренний экземпляр `,c.jsx(t.code,{children:`ModelInclude`}),`. Безопасен при повторных вызовах. Вызов `,c.jsx(t.code,{children:`destroy()`}),` до следующего такта Vue отменяет ожидающие синхронизацию и отправку событий модели. Локальное значение остаётся доступным через `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ModelValueInclude`}),` используется в интерактивных конструкторах `,c.jsx(t.code,{children:`ChipGroup`}),`, `,c.jsx(t.code,{children:`ClockDial`}),`, `,c.jsx(t.code,{children:`Collage`}),`, `,c.jsx(t.code,{children:`InputPhoneDialCode`}),` и `,c.jsx(t.code,{children:`Slider`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ModelValueInclude, type ListSelectedList } from '@dxtmisha/constructor'

export class CustomChipGroup extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    model: {
      item: ModelValueInclude<ListSelectedList | undefined>,
      parameters: () => [
        'selected',
        this.emits,
        undefined,
        computed(() => this.props.modelSelected ?? this.props.selected),
        () => this.props.readonly,
        () => this.props.multiple
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};