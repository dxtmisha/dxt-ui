import type { ConstrClass, ConstrStyles } from '@dxtmisha/functional'

declare module '@vue/reactivity' {
  /** Preserve recursive class and style arrays that contain no refs / Сохраняем тип рекурсивных массивов классов и стилей без ref */
  interface RefUnwrapBailTypes {
    /** Nested class and style arrays / Вложенные массивы классов и стилей */
    dxtClassAndStyleArrays: Extract<ConstrClass | ConstrStyles, unknown[]>
  }
}
