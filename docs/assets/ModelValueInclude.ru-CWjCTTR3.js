import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/ModelValueInclude - Помощник реактивного значения модели и выбора`}),`
`,c.jsx(n.h1,{id:`класс-modelvalueinclude`,children:`Класс ModelValueInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ModelValueInclude<Value = unknown>`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` управляет реактивным состоянием значения и выбора компонента, синхронизирует внешнюю входную ссылку (`,c.jsx(n.code,{children:`inputValue`}),`) с локальным состоянием (`,c.jsx(n.code,{children:`value`}),`), отправляет двусторонние обновления `,c.jsx(n.code,{children:`v-model`}),` через `,c.jsx(n.code,{children:`ModelInclude`}),` и обрабатывает одиночный или множественный выбор по клику с учётом флага `,c.jsx(n.code,{children:`readonly`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое контролируемое и локальное состояние`}),` — синхронно инициализирует `,c.jsx(n.code,{children:`value`}),` из `,c.jsx(n.code,{children:`inputValue`}),` и отслеживает последующие изменения без преждевременного стартового эмита.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Встроенная синхронизация `,c.jsx(n.code,{children:`ModelInclude`})]}),` — делегирует исходящие события `,c.jsx(n.code,{children:`update:<name>`}),` и `,c.jsx(n.code,{children:`update:model<Name>`}),` внутреннему экземпляру `,c.jsx(n.code,{children:`ModelInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Одиночный и множественный выбор через `,c.jsx(n.code,{children:`setValues`})]}),` — обрабатывает клики по элементам без мутации исходных массивов и поддерживает динамические флаги `,c.jsx(n.code,{children:`multiple`}),` и `,c.jsx(n.code,{children:`readonly`}),` в виде примитивов, Vue `,c.jsx(n.code,{children:`Ref`}),` или функций-геттеров (`,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Привязанные обработчики`}),` — объявляет все методы доступа и обработчики (`,c.jsx(n.code,{children:`isMultiple`}),`, `,c.jsx(n.code,{children:`isReadonly`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`onClick`}),`, `,c.jsx(n.code,{children:`onUpdate`}),`) как `,c.jsx(n.code,{children:`readonly`}),` стрелочные функции, безопасные для прямой передачи в качестве коллбэков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Надёжная очистка ресурсов и SSR-изоморфизм`}),` — останавливает оба наблюдателя (`,c.jsx(n.code,{children:`inputValue`}),` и внутреннего `,c.jsx(n.code,{children:`ModelInclude`}),`) при завершении `,c.jsx(n.code,{children:`effectScope()`}),` или при явном вызове идемпотентного `,c.jsx(n.code,{children:`destroy()`}),`, не обращаясь к браузерным API при SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly value: Ref<Value | undefined>`}),` — Внутренняя реактивная ссылка, хранящая текущее значение модели.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует внутреннюю реактивную ссылку `,c.jsx(n.code,{children:`value`}),` из `,c.jsx(n.code,{children:`inputValue`}),` (если передан `,c.jsx(n.code,{children:`Ref`}),`), регистрирует наблюдатель за входным значением и создаёт внутренний экземпляр `,c.jsx(n.code,{children:`ModelInclude`}),` для исходящих эмитов `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Уникальный ключ свойства для генерируемых событий `,c.jsx(n.code,{children:`update:*`}),` (например, `,c.jsx(n.code,{children:`'selected'`}),`, `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: (...args: never[]) => unknown`}),` — Необязательная функция испускания событий компонента Vue (`,c.jsx(n.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: EventClickInclude`}),` — Необязательный помощник обработки кликов, в который делегируется вызов из `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputValue?: RefType<unknown> | Readonly<Ref<unknown>>`}),` — Необязательная внешняя реактивная ссылка (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),` или `,c.jsx(n.code,{children:`Readonly<Ref>`}),`) для синхронизации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly?: RefOrNormalOrFunction<boolean | undefined>`}),` — Необязательный флаг, `,c.jsx(n.code,{children:`Ref`}),` или геттер режима «только для чтения», блокирующий изменение значения в `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: RefOrNormalOrFunction<boolean | undefined>`}),` — Необязательный флаг, `,c.jsx(n.code,{children:`Ref`}),` или геттер режима множественного выбора, передаваемый в `,c.jsx(n.code,{children:`setValues`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ModelValueInclude<Value>`}),` — Инициализированный экземпляр помощника значения модели.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`,c.jsx(n.h3,{id:`проверки-состояния-и-методы-доступа`,children:`Проверки состояния и методы доступа`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMultiple(): boolean`}),` — Определяет, включён ли в данный момент режим множественного выбора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReadonly(): boolean`}),` — Определяет, активен ли в данный момент режим «только для чтения».`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Value | undefined`}),` — Возвращает текущее значение `,c.jsx(n.code,{children:`value.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: Value): void`}),` — Записывает новое значение в `,c.jsx(n.code,{children:`value.value`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`взаимодействие-и-жизненный-цикл`,children:`Взаимодействие и жизненный цикл`}),`
`,c.jsx(n.h4,{id:`onclick`,children:c.jsx(n.code,{children:`onClick`})}),`
`,c.jsxs(n.p,{children:[`Обрабатывает клики по выбираемым дочерним элементам. Если объект `,c.jsx(n.code,{children:`options`}),` содержит ключ `,c.jsx(n.code,{children:`value`}),` и `,c.jsx(n.code,{children:`isReadonly()`}),` возвращает `,c.jsx(n.code,{children:`false`}),`, обновляет `,c.jsx(n.code,{children:`value.value`}),` с помощью `,c.jsx(n.code,{children:`setValues`}),` (с учётом `,c.jsx(n.code,{children:`isMultiple()`}),`), после чего делегирует событие в `,c.jsx(n.code,{children:`event?.onClick(event, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: MouseEvent`}),` — Нативное событие клика мыши.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Данные клика, содержащие `,c.jsx(n.code,{children:`value`}),` элемента и метаданные.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.onClick(mouseEvent, { type: 'item', value: 'option-a', detail: undefined })
`})}),`
`,c.jsx(n.h4,{id:`onupdate`,children:c.jsx(n.code,{children:`onUpdate`})}),`
`,c.jsxs(n.p,{children:[`Напрямую записывает переданное значение в `,c.jsx(n.code,{children:`value.value`}),` (удобно использовать в качестве коллбэка `,c.jsx(n.code,{children:`onUpdate:*`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Новое значение модели.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.onUpdate('option-b')
`})}),`
`,c.jsx(n.h4,{id:`destroy`,children:c.jsx(n.code,{children:`destroy`})}),`
`,c.jsxs(n.p,{children:[`Останавливает реактивный наблюдатель за `,c.jsx(n.code,{children:`inputValue`}),` и освобождает внутренний экземпляр `,c.jsx(n.code,{children:`ModelInclude`}),`. Безопасен при повторных вызовах. Вызов `,c.jsx(n.code,{children:`destroy()`}),` до следующего такта Vue отменяет ожидающие синхронизацию и отправку событий модели. Локальное значение остаётся доступным через `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ModelValueInclude`}),` используется в интерактивных конструкторах `,c.jsx(n.code,{children:`ChipGroup`}),`, `,c.jsx(n.code,{children:`ClockDial`}),`, `,c.jsx(n.code,{children:`Collage`}),`, `,c.jsx(n.code,{children:`InputPhoneDialCode`}),` и `,c.jsx(n.code,{children:`Slider`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};