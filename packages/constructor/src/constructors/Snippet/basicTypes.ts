import type { NumberOrString } from '@dxtmisha/functional'

/** Data passed to the default slot of Snippet / Данные, передаваемые в слот по умолчанию компонента Snippet */
export type SnippetSlotData = {
  /** Whether the value is displayed as code / Отображается ли значение как код */
  code: boolean
  /** Value that is displayed and copied / Значение, которое отображается и копируется */
  value?: NumberOrString
}
