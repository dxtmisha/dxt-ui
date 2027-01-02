import type { StorybookArgsToList } from '../../types/storybookTypes'

import { wikiAria } from './wikiAria'
import { wikiAttributes } from './wikiAttributes'
import { wikiCardMedia } from './wikiCardMedia'
import { wikiFeatureCard } from './wikiFeatureCard'
import { wikiForm } from './wikiForm'
import { wikiFormattedDate } from './wikiFormattedDate'
import { wikiPrice } from './wikiPrice'
import { wikiPricingCard } from './wikiPricingCard'
import { wikiProductCard } from './wikiProductCard'
import { wikiRating } from './wikiRating'
import { wikiSocialItem } from './wikiSocialItem'
import { wikiSocialList } from './wikiSocialList'
import { wikiStatus } from './wikiStatus'
import { wikiInformation } from './wikiInformation'
import { wikiValue } from './wikiValue'
import { wikiSearch } from './wikiSearch'
import { wikiSort } from './wikiSort'
import { wikiStyle } from './wikiStyle'
import { wikiOption } from './wikiOption'
import { wikiTechnical } from './wikiTechnical'
import { wikiText } from './wikiText'
import { wikiHook } from './wikiHook'

import { wikiActionsInclude } from './wikiActionsInclude'
import { wikiArrowInclude } from './wikiArrowInclude'
import { wikiBarsInclude } from './wikiBarsInclude'
import { wikiFieldCounterInclude } from './wikiFieldCounterInclude'
import { wikiIconInclude } from './wikiIconInclude'
import { wikiMaskInclude } from './wikiMaskInclude'

import { wikiAccordion } from './wikiAccordion'
import { wikiActions } from './wikiActions'
import { wikiAlert } from './wikiAlert'
import { wikiAlertLink } from './wikiAlertLink'
import { wikiAnchor } from './wikiAnchor'
import { wikiArrow } from './wikiArrow'
import { wikiBadge } from './wikiBadge'
import { wikiBars } from './wikiBars'
import { wikiBreadcrumbItem } from './wikiBreadcrumbItem'
import { wikiBreadcrumbs } from './wikiBreadcrumbs'
import { wikiBullet } from './wikiBullet'
import { wikiButton } from './wikiButton'
import { wikiButtonGroup } from './wikiButtonGroup'
import { wikiCalendar } from './wikiCalendar'
import { wikiCalendarBoard } from './wikiCalendarBoard'
import { wikiCalendarEvent } from './wikiCalendarEvent'
import { wikiCalendarItem } from './wikiCalendarItem'
import { wikiCalendarMultiple } from './wikiCalendarMultiple'
import { wikiCalendarSelect } from './wikiCalendarSelect'
import { wikiCalendarWeekdays } from './wikiCalendarWeekdays'
import { wikiCarousel } from './wikiCarousel'
import { wikiCarouselItem } from './wikiCarouselItem'
import { wikiCarouselMultiple } from './wikiCarouselMultiple'
import { wikiCarouselPagination } from './wikiCarouselPagination'
import { wikiCarouselPaginationItem } from './wikiCarouselPaginationItem'
import { wikiCartItem } from './wikiCartItem'
import { wikiChart } from './wikiChart'
import { wikiChartAxis } from './wikiChartAxis'
import { wikiChartBarSimple } from './wikiChartBarSimple'
import { wikiChartBulletSimple } from './wikiChartBulletSimple'
import { wikiChartFunnelSimple } from './wikiChartFunnelSimple'
import { wikiChartGaugeSimple } from './wikiChartGaugeSimple'
import { wikiChartGrid } from './wikiChartGrid'
import { wikiChartLegend } from './wikiChartLegend'
import { wikiChartPieSimple } from './wikiChartPieSimple'
import { wikiChartRadarSimple } from './wikiChartRadarSimple'
import { wikiChartReferenceLine } from './wikiChartReferenceLine'
import { wikiChartSeriesBar } from './wikiChartSeriesBar'
import { wikiChartSeriesBoxplot } from './wikiChartSeriesBoxplot'
import { wikiChartSeriesCandlestick } from './wikiChartSeriesCandlestick'
import { wikiChartSeriesHeatmap } from './wikiChartSeriesHeatmap'
import { wikiChartSeriesLine } from './wikiChartSeriesLine'
import { wikiChartSeriesLollipop } from './wikiChartSeriesLollipop'
import { wikiChartSeriesRange } from './wikiChartSeriesRange'
import { wikiChartSeriesScatter } from './wikiChartSeriesScatter'
import { wikiChartSeriesWaterfall } from './wikiChartSeriesWaterfall'
import { wikiChartSparkline } from './wikiChartSparkline'
import { wikiChartStackedSimple } from './wikiChartStackedSimple'
import { wikiChartTooltip } from './wikiChartTooltip'
import { wikiChartTreemapSimple } from './wikiChartTreemapSimple'
import { wikiCheckbox } from './wikiCheckbox'
import { wikiChip } from './wikiChip'
import { wikiChipGroup } from './wikiChipGroup'
import { wikiClockDial } from './wikiClockDial'
import { wikiClockInput } from './wikiClockInput'
import { wikiCollage } from './wikiCollage'
import { wikiCollageItem } from './wikiCollageItem'
import { wikiComponentOutlet } from './wikiComponentOutlet'
import { wikiCropArea } from './wikiCropArea'
import { wikiDatePicker } from './wikiDatePicker'
import { wikiDescriptionsProps } from './wikiDescriptionsProps'
import { wikiDialog } from './wikiDialog'
import { wikiDraggableWrapper } from './wikiDraggableWrapper'
import { wikiDrawer } from './wikiDrawer'
import { wikiField } from './wikiField'
import { wikiFormattedGeo } from './wikiFormattedGeo'
import { wikiFormattedNumber } from './wikiFormattedNumber'
import { wikiFormattedUnit } from './wikiFormattedUnit'
import { wikiFormattedList } from './wikiFormattedList'
import { wikiFormattedPercent } from './wikiFormattedPercent'
import { wikiFormattedPlural } from './wikiFormattedPlural'
import { wikiFormattedFileSize } from './wikiFormattedFileSize'
import { wikiFormattedPhone } from './wikiFormattedPhone'
import { wikiFormattedName } from './wikiFormattedName'
import { wikiGridItem } from './wikiGridItem'
import { wikiHeadroom } from './wikiHeadroom'
import { wikiHero } from './wikiHero'
import { wikiIcon } from './wikiIcon'
import { wikiImage } from './wikiImage'
import { wikiImageCrop } from './wikiImageCrop'
import { wikiInput } from './wikiInput'
import { wikiInputAddress } from './wikiInputAddress'
import { wikiInputCode } from './wikiInputCode'
import { wikiInputCodeItem } from './wikiInputCodeItem'
import { wikiInputCountry } from './wikiInputCountry'
import { wikiInputDate } from './wikiInputDate'
import { wikiInputFileItem } from './wikiInputFileItem'
import { wikiInputLanguage } from './wikiInputLanguage'
import { wikiInputPlace } from './wikiInputPlace'
import { wikiInputSocial } from './wikiInputSocial'
import { wikiInputTime } from './wikiInputTime'
import { wikiList } from './wikiList'
import { wikiListItem } from './wikiListItem'
import { wikiMap } from './wikiMap'
import { wikiMapControlGeolocation } from './wikiMapControlGeolocation'
import { wikiMapControlMapType } from './wikiMapControlMapType'
import { wikiMapControls } from './wikiMapControls'
import { wikiMapControlScale } from './wikiMapControlScale'
import { wikiMapControlSearch } from './wikiMapControlSearch'
import { wikiMapControlZoom } from './wikiMapControlZoom'
import { wikiMapMarker } from './wikiMapMarker'
import { wikiMapOverlay } from './wikiMapOverlay'
import { wikiNavigationItem } from './wikiNavigationItem'
import { wikiNavigationList } from './wikiNavigationList'
import { wikiNavigationPanel } from './wikiNavigationPanel'
import { wikiNavigationRail } from './wikiNavigationRail'
import { wikiNavigationRailItem } from './wikiNavigationRailItem'
import { wikiMask } from './wikiMask'
import { wikiMenu } from './wikiMenu'
import { wikiMenuCountry } from './wikiMenuCountry'
import { wikiMenuLanguage } from './wikiMenuLanguage'
import { wikiMenuButton } from './wikiMenuButton'
import { wikiMenuChip } from './wikiMenuChip'
import { wikiMotionAxis } from './wikiMotionAxis'
import { wikiMotionFade } from './wikiMotionFade'
import { wikiMotionFlip } from './wikiMotionFlip'
import { wikiMotionScroll } from './wikiMotionScroll'
import { wikiMotionSticky } from './wikiMotionSticky'
import { wikiMotionTransform } from './wikiMotionTransform'
import { wikiPagination } from './wikiPagination'
import { wikiProgress } from './wikiProgress'
import { wikiProgressBar } from './wikiProgressBar'
import { wikiQuantity } from './wikiQuantity'
import { wikiRadio } from './wikiRadio'
import { wikiResult } from './wikiResult'
import { wikiPropsTextarea } from './wikiPropsTextarea'
import { wikiScrollbar } from './wikiScrollbar'
import { wikiSelect } from './wikiSelect'
import { wikiSelectableArea } from './wikiSelectableArea'
import { wikiSelectionCard } from './wikiSelectionCard'
import { wikiSelectValue } from './wikiSelectValue'
import { wikiSnackbar } from './wikiSnackbar'
import { wikiSnackbarItem } from './wikiSnackbarItem'
import { wikiSnippet } from './wikiSnippet'
import { wikiSidebar } from './wikiSidebar'
import { wikiSkeletonItem } from './wikiSkeletonItem'
import { wikiSlider } from './wikiSlider'
import { wikiSliderField } from './wikiSliderField'
import { wikiSteps } from './wikiSteps'
import { wikiSurface } from './wikiSurface'
import { wikiSwatch } from './wikiSwatch'
import { wikiSwitch } from './wikiSwitch'
import { wikiTabs } from './wikiTabs'
import { wikiSegmentControl } from './wikiSegmentControl'
import { wikiTabsNavigation } from './wikiTabsNavigation'
import { wikiTable } from './wikiTable'
import { wikiTableFlex } from './wikiTableFlex'
import { wikiTableRecord } from './wikiTableRecord'
import { wikiTableFlexRecord } from './wikiTableFlexRecord'
import { wikiTableHeaderItem } from './wikiTableHeaderItem'
import { wikiTableFlexHeaderItem } from './wikiTableFlexHeaderItem'
import { wikiTag } from './wikiTag'
import { wikiTimeline } from './wikiTimeline'
import { wikiTimePicker } from './wikiTimePicker'
import { wikiTooltip } from './wikiTooltip'
import { wikiVideo } from './wikiVideo'
import { wikiWindow } from './wikiWindow'

export const wiki: StorybookArgsToList = {
  ...wikiAria,
  ...wikiAttributes,
  ...wikiCardMedia,
  ...wikiFeatureCard,
  ...wikiForm,
  ...wikiFormattedDate,
  ...wikiPrice,
  ...wikiPricingCard,
  ...wikiProductCard,
  ...wikiRating,
  ...wikiSocialItem,
  ...wikiSocialList,
  ...wikiStatus,
  ...wikiInformation,
  ...wikiValue,
  ...wikiSearch,
  ...wikiSort,
  ...wikiStyle,
  ...wikiOption,
  ...wikiTechnical,
  ...wikiText,
  ...wikiHook,

  ...wikiActionsInclude,
  ...wikiArrowInclude,
  ...wikiBarsInclude,
  ...wikiFieldCounterInclude,
  ...wikiIconInclude,
  ...wikiMaskInclude,

  ...wikiAccordion,
  ...wikiActions,
  ...wikiAlert,
  ...wikiAlertLink,
  ...wikiAnchor,
  ...wikiArrow,
  ...wikiBadge,
  ...wikiBars,
  ...wikiBreadcrumbItem,
  ...wikiBreadcrumbs,
  ...wikiBullet,
  ...wikiButton,
  ...wikiButtonGroup,
  ...wikiCalendar,
  ...wikiCalendarBoard,
  ...wikiCalendarEvent,
  ...wikiCalendarItem,
  ...wikiCalendarMultiple,
  ...wikiCalendarSelect,
  ...wikiCalendarWeekdays,
  ...wikiCarousel,
  ...wikiCarouselItem,
  ...wikiCarouselMultiple,
  ...wikiCarouselPagination,
  ...wikiCarouselPaginationItem,
  ...wikiCartItem,
  ...wikiChart,
  ...wikiChartAxis,
  ...wikiChartBarSimple,
  ...wikiChartBulletSimple,
  ...wikiChartFunnelSimple,
  ...wikiChartGaugeSimple,
  ...wikiChartGrid,
  ...wikiChartLegend,
  ...wikiChartPieSimple,
  ...wikiChartRadarSimple,
  ...wikiChartReferenceLine,
  ...wikiChartSeriesBar,
  ...wikiChartSeriesBoxplot,
  ...wikiChartSeriesCandlestick,
  ...wikiChartSeriesHeatmap,
  ...wikiChartSeriesLine,
  ...wikiChartSeriesLollipop,
  ...wikiChartSeriesRange,
  ...wikiChartSeriesScatter,
  ...wikiChartSeriesWaterfall,
  ...wikiChartSparkline,
  ...wikiChartStackedSimple,
  ...wikiChartTooltip,
  ...wikiChartTreemapSimple,
  ...wikiCheckbox,
  ...wikiChip,
  ...wikiChipGroup,
  ...wikiClockDial,
  ...wikiClockInput,
  ...wikiCollage,
  ...wikiCollageItem,
  ...wikiComponentOutlet,
  ...wikiCropArea,
  ...wikiDatePicker,
  ...wikiDescriptionsProps,
  ...wikiDialog,
  ...wikiDraggableWrapper,
  ...wikiDrawer,
  ...wikiField,
  ...wikiFormattedGeo,
  ...wikiFormattedNumber,
  ...wikiFormattedUnit,
  ...wikiFormattedList,
  ...wikiFormattedPercent,
  ...wikiFormattedPlural,
  ...wikiFormattedFileSize,
  ...wikiFormattedPhone,
  ...wikiFormattedName,
  ...wikiGridItem,
  ...wikiHeadroom,
  ...wikiHero,
  ...wikiIcon,
  ...wikiImage,
  ...wikiImageCrop,
  ...wikiInput,
  ...wikiInputAddress,
  ...wikiInputCode,
  ...wikiInputCodeItem,
  ...wikiInputCountry,
  ...wikiInputDate,
  ...wikiInputFileItem,
  ...wikiInputLanguage,
  ...wikiInputPlace,
  ...wikiInputSocial,
  ...wikiInputTime,
  ...wikiList,
  ...wikiListItem,
  ...wikiMap,
  ...wikiMapControlGeolocation,
  ...wikiMapControlMapType,
  ...wikiMapControls,
  ...wikiMapControlScale,
  ...wikiMapControlSearch,
  ...wikiMapControlZoom,
  ...wikiMapMarker,
  ...wikiMapOverlay,
  ...wikiNavigationItem,
  ...wikiNavigationList,
  ...wikiNavigationPanel,
  ...wikiNavigationRail,
  ...wikiNavigationRailItem,
  ...wikiMask,
  ...wikiMenu,
  ...wikiMenuCountry,
  ...wikiMenuLanguage,
  ...wikiMenuButton,
  ...wikiMenuChip,
  ...wikiMotionAxis,
  ...wikiMotionFade,
  ...wikiMotionFlip,
  ...wikiMotionScroll,
  ...wikiMotionSticky,
  ...wikiMotionTransform,
  ...wikiPagination,
  ...wikiProgress,
  ...wikiProgressBar,
  ...wikiQuantity,
  ...wikiRadio,
  ...wikiResult,
  ...wikiPropsTextarea,
  ...wikiScrollbar,
  ...wikiSelect,
  ...wikiSelectableArea,
  ...wikiSelectionCard,
  ...wikiSelectValue,
  ...wikiSnackbar,
  ...wikiSnackbarItem,
  ...wikiSnippet,
  ...wikiSidebar,
  ...wikiSkeletonItem,
  ...wikiSlider,
  ...wikiSliderField,
  ...wikiSteps,
  ...wikiSurface,
  ...wikiSwatch,
  ...wikiSwitch,
  ...wikiTabs,
  ...wikiSegmentControl,
  ...wikiTabsNavigation,
  ...wikiTable,
  ...wikiTableFlex,
  ...wikiTableRecord,
  ...wikiTableFlexRecord,
  ...wikiTableHeaderItem,
  ...wikiTableFlexHeaderItem,
  ...wikiTag,
  ...wikiTimeline,
  ...wikiTimePicker,
  ...wikiTooltip,
  ...wikiVideo,
  ...wikiWindow
}
