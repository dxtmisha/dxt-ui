import { computed, type ComputedRef } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { computedByLanguage, executeUseLocal, RegistryRef } from '@dxtmisha/functional'
import {
  isArray,
  isFunction,
  isObjectNotArray,
  isString,
  Registry,
  type RegistryItem,
  Translate
} from '@dxtmisha/functional-basic'

import { CmsIcon } from '../classes/CmsIcon'

import {
  type CmsNavigationClickValue,
  CmsNavigationGroup,
  type CmsNavigationItemData,
  type CmsNavigationItemRecord
} from '../types/cmsNavigationTypes'

/**
 * Return contract for `useCmsSections` /
 * Возвращаемый контракт `useCmsSections`
 */
export interface UseCmsSectionsReturn {
  /** Reactive active `Registry` entries for the top section group / Реактивные активные записи `Registry` для верхней группы разделов */
  sectionsTopEntries: ComputedRef<RegistryItem<CmsNavigationItemData>[]>
  /** Reactive active `Registry` entries for the bottom section group / Реактивные активные записи `Registry` для нижней группы разделов */
  sectionsBottomEntries: ComputedRef<RegistryItem<CmsNavigationItemData>[]>
  /** Normalized top section items for UI navigation / Нормализованные верхние разделы для UI-навигации */
  sectionsListTop: ComputedRef<CmsNavigationItemRecord[]>
  /** Normalized bottom section items for UI navigation / Нормализованные нижние разделы для UI-навигации */
  sectionsListBottom: ComputedRef<CmsNavigationItemRecord[]>
  /** Flat list of `vue-router` route records (excluding entries with `href` or `execute`) / Единый список маршрутов для `vue-router` (исключая записи с `href` или `execute`) */
  sectionsRoutes: ComputedRef<RouteRecordRaw[]>
}

/**
 * Checks whether a `Registry` section entry should be included in the `vue-router` routes list.
 * Entries with an external link (`href`) or an `execute` action are excluded.
 *
 * Проверяет, должна ли запись раздела `Registry` попасть в список маршрутов `vue-router`.
 * Записи со ссылкой (`href`) или обработчиком `execute` исключаются.
 * @param entry Source registry entry / Исходная запись реестра
 * @returns true if the entry represents a route / true, если запись является маршрутом
 */
function isCmsSectionRouteEntry(
  entry: RegistryItem<CmsNavigationItemData>
): boolean {
  if (entry.execute) {
    return false
  }

  const data = isObjectNotArray(entry.data) ? entry.data : {}

  return !(isString(data.href) && data.href)
}

/**
 * Converts a route-eligible `RegistryItem` into a `RouteRecordRaw` for `vue-router`.
 *
 * Преобразует подходящую запись `RegistryItem` в объект маршрута `RouteRecordRaw` для `vue-router`.
 * @param entry Source registry entry / Исходная запись реестра
 * @returns Prepared route record / Подготовленная запись маршрута
 */
function toCmsSectionRoute(
  entry: RegistryItem<CmsNavigationItemData>
): RouteRecordRaw {
  const data = isObjectNotArray(entry.data) ? entry.data : {}
  const defaultPath = entry.id.startsWith('/') ? entry.id : `/${entry.id}`
  const path = isString(data.path) && data.path
    ? data.path
    : isString(data.to) && data.to
      ? data.to
      : defaultPath

  const route: Record<string, unknown> = {
    path,
    name: data.name || entry.id
  }

  if (data.component) {
    route.component = data.component
  }

  if (data.redirect !== undefined) {
    route.redirect = data.redirect
  }

  if (isObjectNotArray(data.meta)) {
    route.meta = data.meta
  }

  if (isArray(data.children)) {
    route.children = data.children
  }

  return route as unknown as RouteRecordRaw
}

/**
 * Builds the flat list of `vue-router` route records directly from active `Registry` entries
 * without touching request-scoped `ServerStorage` (safe at SSR module/app init time).
 *
 * Формирует единый список маршрутов `vue-router` напрямую из активных записей `Registry`
 * без обращения к `ServerStorage` (безопасно на этапе SSR-инициализации).
 * @returns Prepared route records / Подготовленные маршруты
 */
export function getCmsSectionRoutes(): RouteRecordRaw[] {
  return [
    ...Registry.getByGroup<CmsNavigationItemData>(CmsNavigationGroup.top),
    ...Registry.getByGroup<CmsNavigationItemData>(CmsNavigationGroup.bottom)
  ]
    .filter(isCmsSectionRouteEntry)
    .map(toCmsSectionRoute)
}

/** Internal request-scoped singleton managing active CMS sections from `Registry` / Внутренний изолированный по области видимости синглтон активных разделов CMS из `Registry` */
const useCmsSectionsItem = /* #__PURE__ */ executeUseLocal((): UseCmsSectionsReturn => {
  const topEntries = RegistryRef.getByGroup<CmsNavigationItemData>(CmsNavigationGroup.top)
  const bottomEntries = RegistryRef.getByGroup<CmsNavigationItemData>(CmsNavigationGroup.bottom)

  /**
   * Converts a `RegistryItem` into a `navigation-panel` menu item record
   * with localized labels and an `onClick` handler executing the corresponding `Registry` entry.
   *
   * Преобразует `RegistryItem` в элемент списка для `navigation-panel`
   * с локализованными подписями и обработчиком `onClick`, выполняющим запись `Registry`.
   * @param entry Source registry entry / Исходная запись реестра
   * @returns Normalized navigation item / Нормализованный пункт навигации
   */
  const toItem = (
    entry: RegistryItem<CmsNavigationItemData>
  ): CmsNavigationItemRecord => {
    const data = isObjectNotArray(entry.data) ? entry.data : {}
    const {
      path: _path,
      name: _name,
      component: _component,
      redirect: _redirect,
      meta: _meta,
      children: _children,
      ...itemData
    } = data

    const item: CmsNavigationItemRecord = {
      ...itemData,
      label: Translate.getSync(data.label || entry.id),
      value: data.value ?? entry.id
    }

    if (isString(data.labelShort) && data.labelShort) {
      item.labelShort = Translate.getSync(data.labelShort)
    }

    if (isString(data.icon) && data.icon) {
      item.icon = CmsIcon.get(data.icon)
    }

    if (isString(data.iconTrailing) && data.iconTrailing) {
      item.iconTrailing = CmsIcon.get(data.iconTrailing)
    }

    if (entry.execute) {
      const itemOnClick = isFunction(data.onClick) ? data.onClick : undefined

      item.onClick = (
        event: MouseEvent,
        eventValue?: CmsNavigationClickValue
      ): void => {
        if (Registry.is(entry.id)) {
          Registry.execute(entry.id)
        }

        itemOnClick?.(event, eventValue)
      }
    }

    return item
  }

  const listTop = computedByLanguage<CmsNavigationItemRecord[], CmsNavigationItemRecord[]>(
    () => topEntries.value.map(toItem),
    []
  )
  const listBottom = computedByLanguage<CmsNavigationItemRecord[], CmsNavigationItemRecord[]>(
    () => bottomEntries.value.map(toItem),
    []
  )

  const routes = computed<RouteRecordRaw[]>(() => [
    ...topEntries.value,
    ...bottomEntries.value
  ]
    .filter(isCmsSectionRouteEntry)
    .map(toCmsSectionRoute))

  return {
    sectionsTopEntries: topEntries,
    sectionsBottomEntries: bottomEntries,
    sectionsListTop: listTop,
    sectionsListBottom: listBottom,
    sectionsRoutes: routes
  }
})

/**
 * Scope-isolated reactive composable (`executeUseLocal`) that reads active CMS sections
 * from `Registry` (`CmsNavigationGroup.top` and `CmsNavigationGroup.bottom`) and derives
 * localized UI navigation lists and `vue-router` route records.
 *
 * Изолированный по области видимости реактивный composable (`executeUseLocal`),
 * читающий активные разделы CMS из `Registry` (`CmsNavigationGroup.top` и `CmsNavigationGroup.bottom`)
 * и формирующий локализованные списки для UI-навигации и маршруты для `vue-router`.
 * @returns Reactive CMS sections, navigation lists, and routes / Реактивные разделы CMS, списки навигации и маршруты
 */
export const useCmsSections = (): ReturnType<typeof useCmsSectionsItem> => useCmsSectionsItem()
