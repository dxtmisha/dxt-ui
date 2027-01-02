import type { StorybookComponentsMdx } from '../../types/storybookTypes'

import { wikiMdxArticleCard } from './ArticleCard/wikiMdxArticleCard'
import { wikiMdxArticleContent } from './ArticleContent/wikiMdxArticleContent'
import { wikiMdxArticleMeta } from './ArticleMeta/wikiMdxArticleMeta'
import { wikiMdxCardMedia } from './CardMedia/wikiMdxCardMedia'
import { wikiMdxChatDivider } from './ChatDivider/wikiMdxChatDivider'
import { wikiMdxChatList } from './ChatList/wikiMdxChatList'
import { wikiMdxChatListItem } from './ChatListItem/wikiMdxChatListItem'
import { wikiMdxChatReactions } from './ChatReactions/wikiMdxChatReactions'
import { wikiMdxComment } from './Comment/wikiMdxComment'
import { wikiMdxCommentList } from './CommentList/wikiMdxCommentList'
import { wikiMdxEvent } from './event/wikiMdxEvent'
import { wikiMdxExpose } from './expose/wikiMdxExpose'
import { wikiMdxFeatureCard } from './FeatureCard/wikiMdxFeatureCard'
import { wikiMdxFigure } from './Figure/wikiMdxFigure'
import { wikiMdxFooter } from './Footer/wikiMdxFooter'
import { wikiMdxFormattedDate } from './FormattedDate/wikiMdxFormattedDate'
import { wikiMdxNotificationItem } from './NotificationItem/wikiMdxNotificationItem'
import { wikiMdxNotificationList } from './NotificationList/wikiMdxNotificationList'
import { wikiMdxPlate } from './Plate/wikiMdxPlate'
import { wikiMdxPrice } from './Price/wikiMdxPrice'
import { wikiMdxPricingCard } from './PricingCard/wikiMdxPricingCard'
import { wikiMdxProductCard } from './ProductCard/wikiMdxProductCard'
import { wikiMdxQuote } from './Quote/wikiMdxQuote'
import { wikiMdxRating } from './Rating/wikiMdxRating'
import { wikiMdxShare } from './Share/wikiMdxShare'
import { wikiMdxSlot } from './slot/wikiMdxSlot'
import { wikiMdxSocialItem } from './SocialItem/wikiMdxSocialItem'
import { wikiMdxSocialList } from './SocialList/wikiMdxSocialList'
import { wikiMdxStyle } from './style/wikiMdxStyle'
import { wikiMdxTableOfContents } from './TableOfContents/wikiMdxTableOfContents'
import { wikiMdxTicker } from './Ticker/wikiMdxTicker'
import { wikiMdxValue } from './value/wikiMdxValue'

import { wikiMdxAccordion } from './Accordion/wikiMdxAccordion'
import { wikiMdxActions } from './Actions/wikiMdxActions'
import { wikiMdxActionSheet } from './ActionSheet/wikiMdxActionSheet'
import { wikiMdxAlert } from './Alert/wikiMdxAlert'
import { wikiMdxAlertLink } from './AlertLink/wikiMdxAlertLink'
import { wikiMdxAnchor } from './Anchor/wikiMdxAnchor'
import { wikiMdxArea } from './Area/wikiMdxArea'
import { wikiMdxArrow } from './Arrow/wikiMdxArrow'
import { wikiMdxAvatar } from './Avatar/wikiMdxAvatar'
import { wikiMdxBadge } from './Badge/wikiMdxBadge'
import { wikiMdxBars } from './Bars/wikiMdxBars'
import { wikiMdxBleed } from './Bleed/wikiMdxBleed'
import { wikiMdxBlock } from './Block/wikiMdxBlock'
import { wikiMdxBreadcrumbItem } from './BreadcrumbItem/wikiMdxBreadcrumbItem'
import { wikiMdxBreadcrumbs } from './Breadcrumbs/wikiMdxBreadcrumbs'
import { wikiMdxBullet } from './Bullet/wikiMdxBullet'
import { wikiMdxBulletItem } from './BulletItem/wikiMdxBulletItem'
import { wikiMdxButton } from './Button/wikiMdxButton'
import { wikiMdxButtonGroup } from './ButtonGroup/wikiMdxButtonGroup'
import { wikiMdxCalendar } from './Calendar/wikiMdxCalendar'
import { wikiMdxCalendarBoard } from './CalendarBoard/wikiMdxCalendarBoard'
import { wikiMdxCalendarBoardDay } from './CalendarBoardDay/wikiMdxCalendarBoardDay'
import { wikiMdxCalendarBoardMonth } from './CalendarBoardMonth/wikiMdxCalendarBoardMonth'
import { wikiMdxCalendarBoardTimeline } from './CalendarBoardTimeline/wikiMdxCalendarBoardTimeline'
import { wikiMdxCalendarBoardViews } from './CalendarBoardViews/wikiMdxCalendarBoardViews'
import { wikiMdxCalendarBoardWeek } from './CalendarBoardWeek/wikiMdxCalendarBoardWeek'
import { wikiMdxCalendarBoardYear } from './CalendarBoardYear/wikiMdxCalendarBoardYear'
import { wikiMdxCalendarEvent } from './CalendarEvent/wikiMdxCalendarEvent'
import { wikiMdxCalendarItem } from './CalendarItem/wikiMdxCalendarItem'
import { wikiMdxCalendarMultiple } from './CalendarMultiple/wikiMdxCalendarMultiple'
import { wikiMdxCalendarSelect } from './CalendarSelect/wikiMdxCalendarSelect'
import { wikiMdxCalendarWeekdays } from './CalendarWeekdays/wikiMdxCalendarWeekdays'
import { wikiMdxCarousel } from './Carousel/wikiMdxCarousel'
import { wikiMdxCarouselItem } from './CarouselItem/wikiMdxCarouselItem'
import { wikiMdxCarouselMultiple } from './CarouselMultiple/wikiMdxCarouselMultiple'
import { wikiMdxCarouselPagination } from './CarouselPagination/wikiMdxCarouselPagination'
import { wikiMdxCarouselPaginationItem } from './CarouselPaginationItem/wikiMdxCarouselPaginationItem'
import { wikiMdxCartItem } from './CartItem/wikiMdxCartItem'
import { wikiMdxCell } from './Cell/wikiMdxCell'
import { wikiMdxChart } from './Chart/wikiMdxChart'
import { wikiMdxChartAxis } from './ChartAxis/wikiMdxChartAxis'
import { wikiMdxChartBarSimple } from './ChartBarSimple/wikiMdxChartBarSimple'
import { wikiMdxChartBulletSimple } from './ChartBulletSimple/wikiMdxChartBulletSimple'
import { wikiMdxChartFunnelSimple } from './ChartFunnelSimple/wikiMdxChartFunnelSimple'
import { wikiMdxChartGaugeSimple } from './ChartGaugeSimple/wikiMdxChartGaugeSimple'
import { wikiMdxChartGrid } from './ChartGrid/wikiMdxChartGrid'
import { wikiMdxChartLegend } from './ChartLegend/wikiMdxChartLegend'
import { wikiMdxChartPieSimple } from './ChartPieSimple/wikiMdxChartPieSimple'
import { wikiMdxChartRadarSimple } from './ChartRadarSimple/wikiMdxChartRadarSimple'
import { wikiMdxChartReferenceLine } from './ChartReferenceLine/wikiMdxChartReferenceLine'
import { wikiMdxChartSeriesBar } from './ChartSeriesBar/wikiMdxChartSeriesBar'
import { wikiMdxChartSeriesBoxplot } from './ChartSeriesBoxplot/wikiMdxChartSeriesBoxplot'
import { wikiMdxChartSeriesCandlestick } from './ChartSeriesCandlestick/wikiMdxChartSeriesCandlestick'
import { wikiMdxChartSeriesHeatmap } from './ChartSeriesHeatmap/wikiMdxChartSeriesHeatmap'
import { wikiMdxChartSeriesLine } from './ChartSeriesLine/wikiMdxChartSeriesLine'
import { wikiMdxChartSeriesLollipop } from './ChartSeriesLollipop/wikiMdxChartSeriesLollipop'
import { wikiMdxChartSeriesRange } from './ChartSeriesRange/wikiMdxChartSeriesRange'
import { wikiMdxChartSeriesScatter } from './ChartSeriesScatter/wikiMdxChartSeriesScatter'
import { wikiMdxChartSeriesWaterfall } from './ChartSeriesWaterfall/wikiMdxChartSeriesWaterfall'
import { wikiMdxChartSparkline } from './ChartSparkline/wikiMdxChartSparkline'
import { wikiMdxChartStackedSimple } from './ChartStackedSimple/wikiMdxChartStackedSimple'
import { wikiMdxChartTooltip } from './ChartTooltip/wikiMdxChartTooltip'
import { wikiMdxChartTreemapSimple } from './ChartTreemapSimple/wikiMdxChartTreemapSimple'
import { wikiMdxChat } from './Chat/wikiMdxChat'
import { wikiMdxChatChoices } from './ChatChoices/wikiMdxChatChoices'
import { wikiMdxChatComposer } from './ChatComposer/wikiMdxChatComposer'
import { wikiMdxChatMessage } from './ChatMessage/wikiMdxChatMessage'
import { wikiMdxChatQuote } from './ChatQuote/wikiMdxChatQuote'
import { wikiMdxCheckbox } from './Checkbox/wikiMdxCheckbox'
import { wikiMdxChip } from './Chip/wikiMdxChip'
import { wikiMdxChipGroup } from './ChipGroup/wikiMdxChipGroup'
import { wikiMdxClientOnly } from './ClientOnly/wikiMdxClientOnly'
import { wikiMdxClockDial } from './ClockDial/wikiMdxClockDial'
import { wikiMdxClockInput } from './ClockInput/wikiMdxClockInput'
import { wikiMdxClockPeriod } from './ClockPeriod/wikiMdxClockPeriod'
import { wikiMdxCollage } from './Collage/wikiMdxCollage'
import { wikiMdxCollageBar } from './CollageBar/wikiMdxCollageBar'
import { wikiMdxCollageItem } from './CollageItem/wikiMdxCollageItem'
import { wikiMdxComponentOutlet } from './ComponentOutlet/wikiMdxComponentOutlet'
import { wikiMdxContainer } from './Container/wikiMdxContainer'
import { wikiMdxCropArea } from './CropArea/wikiMdxCropArea'
import { wikiMdxDatePicker } from './DatePicker/wikiMdxDatePicker'
import { wikiMdxDescriptions } from './Descriptions/wikiMdxDescriptions'
import { wikiMdxDialog } from './Dialog/wikiMdxDialog'
import { wikiMdxDivider } from './Divider/wikiMdxDivider'
import { wikiMdxDraggableWrapper } from './DraggableWrapper/wikiMdxDraggableWrapper'
import { wikiMdxDrawer } from './Drawer/wikiMdxDrawer'
import { wikiMdxDropzone } from './Dropzone/wikiMdxDropzone'
import { wikiMdxDummy } from './Dummy/wikiMdxDummy'
import { wikiMdxField } from './Field/wikiMdxField'
import { wikiMdxFieldCounter } from './FieldCounter/wikiMdxFieldCounter'
import { wikiMdxFieldLabel } from './FieldLabel/wikiMdxFieldLabel'
import { wikiMdxFieldMessage } from './FieldMessage/wikiMdxFieldMessage'
import { wikiMdxFormattedGeo } from './FormattedGeo/wikiMdxFormattedGeo'
import { wikiMdxFormattedNumber } from './FormattedNumber/wikiMdxFormattedNumber'
import { wikiMdxFormattedUnit } from './FormattedUnit/wikiMdxFormattedUnit'
import { wikiMdxFormattedList } from './FormattedList/wikiMdxFormattedList'
import { wikiMdxFormattedPercent } from './FormattedPercent/wikiMdxFormattedPercent'
import { wikiMdxFormattedPlural } from './FormattedPlural/wikiMdxFormattedPlural'
import { wikiMdxFormattedFileSize } from './FormattedFileSize/wikiMdxFormattedFileSize'
import { wikiMdxFormattedPhone } from './FormattedPhone/wikiMdxFormattedPhone'
import { wikiMdxFormattedName } from './FormattedName/wikiMdxFormattedName'
import { wikiMdxForm } from './Form/wikiMdxForm'
import { wikiMdxGallery } from './Gallery/wikiMdxGallery'
import { wikiMdxGalleryThumbnails } from './GalleryThumbnails/wikiMdxGalleryThumbnails'
import { wikiMdxGrid } from './Grid/wikiMdxGrid'
import { wikiMdxGridItem } from './GridItem/wikiMdxGridItem'
import { wikiMdxGroup } from './Group/wikiMdxGroup'
import { wikiMdxHeader } from './Header/wikiMdxHeader'
import { wikiMdxHeadroom } from './Headroom/wikiMdxHeadroom'
import { wikiMdxHero } from './Hero/wikiMdxHero'
import { wikiMdxHorizontalScroll } from './HorizontalScroll/wikiMdxHorizontalScroll'
import { wikiMdxIcon } from './Icon/wikiMdxIcon'
import { wikiMdxImage } from './Image/wikiMdxImage'
import { wikiMdxImageCrop } from './ImageCrop/wikiMdxImageCrop'
import { wikiMdxImageZoom } from './ImageZoom/wikiMdxImageZoom'
import { wikiMdxInput } from './Input/wikiMdxInput'
import { wikiMdxInputAddress } from './InputAddress/wikiMdxInputAddress'
import { wikiMdxInputCode } from './InputCode/wikiMdxInputCode'
import { wikiMdxInputCodeItem } from './InputCodeItem/wikiMdxInputCodeItem'
import { wikiMdxInputCountry } from './InputCountry/wikiMdxInputCountry'
import { wikiMdxInputDate } from './InputDate/wikiMdxInputDate'
import { wikiMdxInputFile } from './InputFile/wikiMdxInputFile'
import { wikiMdxInputFileDropzone } from './InputFileDropzone/wikiMdxInputFileDropzone'
import { wikiMdxInputFileItem } from './InputFileItem/wikiMdxInputFileItem'
import { wikiMdxInputImage } from './InputImage/wikiMdxInputImage'
import { wikiMdxInputLanguage } from './InputLanguage/wikiMdxInputLanguage'
import { wikiMdxInputPhone } from './InputPhone/wikiMdxInputPhone'
import { wikiMdxInputPhoneDialCode } from './InputPhoneDialCode/wikiMdxInputPhoneDialCode'
import { wikiMdxInputPlace } from './InputPlace/wikiMdxInputPlace'
import { wikiMdxInputSearch } from './InputSearch/wikiMdxInputSearch'
import { wikiMdxInputSocial } from './InputSocial/wikiMdxInputSocial'
import { wikiMdxInputTime } from './InputTime/wikiMdxInputTime'
import { wikiMdxLink } from './Link/wikiMdxLink'
import { wikiMdxList } from './List/wikiMdxList'
import { wikiMdxListGroup } from './ListGroup/wikiMdxListGroup'
import { wikiMdxListItem } from './ListItem/wikiMdxListItem'
import { wikiMdxListMenu } from './ListMenu/wikiMdxListMenu'
import { wikiMdxMap } from './Map/wikiMdxMap'
import { wikiMdxMapControlGeolocation } from './MapControlGeolocation/wikiMdxMapControlGeolocation'
import { wikiMdxMapControlMapType } from './MapControlMapType/wikiMdxMapControlMapType'
import { wikiMdxMapControls } from './MapControls/wikiMdxMapControls'
import { wikiMdxMapControlScale } from './MapControlScale/wikiMdxMapControlScale'
import { wikiMdxMapControlSearch } from './MapControlSearch/wikiMdxMapControlSearch'
import { wikiMdxMapControlZoom } from './MapControlZoom/wikiMdxMapControlZoom'
import { wikiMdxMapMarker } from './MapMarker/wikiMdxMapMarker'
import { wikiMdxMapOverlay } from './MapOverlay/wikiMdxMapOverlay'
import { wikiMdxMask } from './Mask/wikiMdxMask'
import { wikiMdxMenu } from './Menu/wikiMdxMenu'
import { wikiMdxMenuButton } from './MenuButton/wikiMdxMenuButton'
import { wikiMdxMenuChip } from './MenuChip/wikiMdxMenuChip'
import { wikiMdxMenuCountry } from './MenuCountry/wikiMdxMenuCountry'
import { wikiMdxMenuLanguage } from './MenuLanguage/wikiMdxMenuLanguage'
import { wikiMdxModal } from './Modal/wikiMdxModal'
import { wikiMdxMotionAxis } from './MotionAxis/wikiMdxMotionAxis'
import { wikiMdxMotionFade } from './MotionFade/wikiMdxMotionFade'
import { wikiMdxMotionFlip } from './MotionFlip/wikiMdxMotionFlip'
import { wikiMdxMotionScroll } from './MotionScroll/wikiMdxMotionScroll'
import { wikiMdxMotionSticky } from './MotionSticky/wikiMdxMotionSticky'
import { wikiMdxMotionTransform } from './MotionTransform/wikiMdxMotionTransform'
import { wikiMdxNavigationItem } from './NavigationItem/wikiMdxNavigationItem'
import { wikiMdxNavigationList } from './NavigationList/wikiMdxNavigationList'
import { wikiMdxNavigationRail } from './NavigationRail/wikiMdxNavigationRail'
import { wikiMdxNavigationRailItem } from './NavigationRailItem/wikiMdxNavigationRailItem'
import { wikiMdxPage } from './Page/wikiMdxPage'
import { wikiMdxPageArea } from './PageArea/wikiMdxPageArea'
import { wikiMdxPageMain } from './PageMain/wikiMdxPageMain'
import { wikiMdxPagination } from './Pagination/wikiMdxPagination'
import { wikiMdxPanel } from './Panel/wikiMdxPanel'
import { wikiMdxPlaceholder } from './Placeholder/wikiMdxPlaceholder'
import { wikiMdxProgress } from './Progress/wikiMdxProgress'
import { wikiMdxProgressBar } from './ProgressBar/wikiMdxProgressBar'
import { wikiMdxQuantity } from './Quantity/wikiMdxQuantity'
import { wikiMdxRadio } from './Radio/wikiMdxRadio'
import { wikiMdxResult } from './Result/wikiMdxResult'
import { wikiMdxRipple } from './Ripple/wikiMdxRipple'
import { wikiMdxScrollbar } from './Scrollbar/wikiMdxScrollbar'
import { wikiMdxScrollSticky } from './ScrollSticky/wikiMdxScrollSticky'
import { wikiMdxSection } from './Section/wikiMdxSection'
import { wikiMdxSegmentControl } from './SegmentControl/wikiMdxSegmentControl'
import { wikiMdxSegmentControlItem } from './SegmentControlItem/wikiMdxSegmentControlItem'
import { wikiMdxSelect } from './Select/wikiMdxSelect'
import { wikiMdxSelectValue } from './SelectValue/wikiMdxSelectValue'
import { wikiMdxSelectableArea } from './SelectableArea/wikiMdxSelectableArea'
import { wikiMdxSelectionCard } from './SelectionCard/wikiMdxSelectionCard'
import { wikiMdxSidebar } from './Sidebar/wikiMdxSidebar'
import { wikiMdxSkeleton } from './Skeleton/wikiMdxSkeleton'
import { wikiMdxSkeletonItem } from './SkeletonItem/wikiMdxSkeletonItem'
import { wikiMdxSlider } from './Slider/wikiMdxSlider'
import { wikiMdxSliderField } from './SliderField/wikiMdxSliderField'
import { wikiMdxSnackbar } from './Snackbar/wikiMdxSnackbar'
import { wikiMdxSnackbarItem } from './SnackbarItem/wikiMdxSnackbarItem'
import { wikiMdxSnippet } from './Snippet/wikiMdxSnippet'
import { wikiMdxSteps } from './Steps/wikiMdxSteps'
import { wikiMdxSurface } from './Surface/wikiMdxSurface'
import { wikiMdxSwatch } from './Swatch/wikiMdxSwatch'
import { wikiMdxSwitch } from './Switch/wikiMdxSwitch'
import { wikiMdxTabItem } from './TabItem/wikiMdxTabItem'
import { wikiMdxTable } from './Table/wikiMdxTable'
import { wikiMdxTableFlex } from './TableFlex/wikiMdxTableFlex'
import { wikiMdxTableHeaderItem } from './TableHeaderItem/wikiMdxTableHeaderItem'
import { wikiMdxTableFlexHeaderItem } from './TableFlexHeaderItem/wikiMdxTableFlexHeaderItem'
import { wikiMdxTableItem } from './TableItem/wikiMdxTableItem'
import { wikiMdxTableFlexItem } from './TableFlexItem/wikiMdxTableFlexItem'
import { wikiMdxTableRecord } from './TableRecord/wikiMdxTableRecord'
import { wikiMdxTableFlexRecord } from './TableFlexRecord/wikiMdxTableFlexRecord'
import { wikiMdxTabs } from './Tabs/wikiMdxTabs'
import { wikiMdxTabsNavigation } from './TabsNavigation/wikiMdxTabsNavigation'
import { wikiMdxTag } from './Tag/wikiMdxTag'
import { wikiMdxTextarea } from './Textarea/wikiMdxTextarea'
import { wikiMdxTextareaAutosize } from './TextareaAutosize/wikiMdxTextareaAutosize'
import { wikiMdxTextDescription } from './TextDescription/wikiMdxTextDescription'
import { wikiMdxTextLabel } from './TextLabel/wikiMdxTextLabel'
import { wikiMdxTimeline } from './Timeline/wikiMdxTimeline'
import { wikiMdxTimePicker } from './TimePicker/wikiMdxTimePicker'
import { wikiMdxTooltip } from './Tooltip/wikiMdxTooltip'
import { wikiMdxVideo } from './Video/wikiMdxVideo'
import { wikiMdxWidget } from './Widget/wikiMdxWidget'
import { wikiMdxWidgetGrid } from './WidgetGrid/wikiMdxWidgetGrid'
import { wikiMdxWindow } from './Window/wikiMdxWindow'

export const wikiMdx: StorybookComponentsMdx = [
  wikiMdxArticleCard,
  wikiMdxArticleContent,
  wikiMdxArticleMeta,
  wikiMdxCardMedia,
  wikiMdxChatDivider,
  wikiMdxChatList,
  wikiMdxChatListItem,
  wikiMdxChatReactions,
  wikiMdxComment,
  wikiMdxCommentList,
  wikiMdxEvent,
  wikiMdxExpose,
  wikiMdxFeatureCard,
  wikiMdxFigure,
  wikiMdxFooter,
  wikiMdxFormattedDate,
  wikiMdxNotificationItem,
  wikiMdxNotificationList,
  wikiMdxPlate,
  wikiMdxPrice,
  wikiMdxPricingCard,
  wikiMdxProductCard,
  wikiMdxQuote,
  wikiMdxRating,
  wikiMdxShare,
  wikiMdxSlot,
  wikiMdxSocialItem,
  wikiMdxSocialList,
  wikiMdxStyle,
  wikiMdxTableOfContents,
  wikiMdxTicker,
  wikiMdxValue,

  wikiMdxAccordion,
  wikiMdxActions,
  wikiMdxActionSheet,
  wikiMdxAlert,
  wikiMdxAlertLink,
  wikiMdxAnchor,
  wikiMdxArea,
  wikiMdxArrow,
  wikiMdxAvatar,
  wikiMdxBadge,
  wikiMdxBars,
  wikiMdxBleed,
  wikiMdxBlock,
  wikiMdxBreadcrumbItem,
  wikiMdxBreadcrumbs,
  wikiMdxBullet,
  wikiMdxBulletItem,
  wikiMdxButton,
  wikiMdxButtonGroup,
  wikiMdxCalendar,
  wikiMdxCalendarBoard,
  wikiMdxCalendarBoardDay,
  wikiMdxCalendarBoardMonth,
  wikiMdxCalendarBoardTimeline,
  wikiMdxCalendarBoardViews,
  wikiMdxCalendarBoardWeek,
  wikiMdxCalendarBoardYear,
  wikiMdxCalendarEvent,
  wikiMdxCalendarItem,
  wikiMdxCalendarMultiple,
  wikiMdxCalendarSelect,
  wikiMdxCalendarWeekdays,
  wikiMdxCarousel,
  wikiMdxCarouselItem,
  wikiMdxCarouselMultiple,
  wikiMdxCarouselPagination,
  wikiMdxCarouselPaginationItem,
  wikiMdxCartItem,
  wikiMdxCell,
  wikiMdxChart,
  wikiMdxChartAxis,
  wikiMdxChartBarSimple,
  wikiMdxChartBulletSimple,
  wikiMdxChartFunnelSimple,
  wikiMdxChartGaugeSimple,
  wikiMdxChartGrid,
  wikiMdxChartLegend,
  wikiMdxChartPieSimple,
  wikiMdxChartRadarSimple,
  wikiMdxChartReferenceLine,
  wikiMdxChartSeriesBar,
  wikiMdxChartSeriesBoxplot,
  wikiMdxChartSeriesCandlestick,
  wikiMdxChartSeriesHeatmap,
  wikiMdxChartSeriesLine,
  wikiMdxChartSeriesLollipop,
  wikiMdxChartSeriesRange,
  wikiMdxChartSeriesScatter,
  wikiMdxChartSeriesWaterfall,
  wikiMdxChartSparkline,
  wikiMdxChartStackedSimple,
  wikiMdxChartTooltip,
  wikiMdxChartTreemapSimple,
  wikiMdxChat,
  wikiMdxChatChoices,
  wikiMdxChatComposer,
  wikiMdxChatMessage,
  wikiMdxChatQuote,
  wikiMdxCheckbox,
  wikiMdxChip,
  wikiMdxChipGroup,
  wikiMdxClientOnly,
  wikiMdxClockDial,
  wikiMdxClockInput,
  wikiMdxClockPeriod,
  wikiMdxCollage,
  wikiMdxCollageBar,
  wikiMdxCollageItem,
  wikiMdxComponentOutlet,
  wikiMdxContainer,
  wikiMdxCropArea,
  wikiMdxDatePicker,
  wikiMdxDescriptions,
  wikiMdxDialog,
  wikiMdxDivider,
  wikiMdxDraggableWrapper,
  wikiMdxDrawer,
  wikiMdxDropzone,
  wikiMdxDummy,
  wikiMdxField,
  wikiMdxFieldCounter,
  wikiMdxFieldLabel,
  wikiMdxFieldMessage,
  wikiMdxFormattedGeo,
  wikiMdxFormattedNumber,
  wikiMdxFormattedUnit,
  wikiMdxFormattedList,
  wikiMdxFormattedPercent,
  wikiMdxFormattedPlural,
  wikiMdxFormattedFileSize,
  wikiMdxFormattedPhone,
  wikiMdxFormattedName,
  wikiMdxForm,
  wikiMdxGallery,
  wikiMdxGalleryThumbnails,
  wikiMdxGrid,
  wikiMdxGridItem,
  wikiMdxGroup,
  wikiMdxHeader,
  wikiMdxHeadroom,
  wikiMdxHero,
  wikiMdxHorizontalScroll,
  wikiMdxIcon,
  wikiMdxImage,
  wikiMdxImageCrop,
  wikiMdxImageZoom,
  wikiMdxInput,
  wikiMdxInputAddress,
  wikiMdxInputCode,
  wikiMdxInputCodeItem,
  wikiMdxInputCountry,
  wikiMdxInputDate,
  wikiMdxInputFile,
  wikiMdxInputFileDropzone,
  wikiMdxInputFileItem,
  wikiMdxInputImage,
  wikiMdxInputLanguage,
  wikiMdxInputPhone,
  wikiMdxInputPhoneDialCode,
  wikiMdxInputPlace,
  wikiMdxInputSearch,
  wikiMdxInputSocial,
  wikiMdxInputTime,
  wikiMdxLink,
  wikiMdxList,
  wikiMdxListGroup,
  wikiMdxListItem,
  wikiMdxListMenu,
  wikiMdxMap,
  wikiMdxMapControlGeolocation,
  wikiMdxMapControlMapType,
  wikiMdxMapControls,
  wikiMdxMapControlScale,
  wikiMdxMapControlSearch,
  wikiMdxMapControlZoom,
  wikiMdxMapMarker,
  wikiMdxMapOverlay,
  wikiMdxMask,
  wikiMdxMenu,
  wikiMdxMenuButton,
  wikiMdxMenuChip,
  wikiMdxMenuCountry,
  wikiMdxMenuLanguage,
  wikiMdxModal,
  wikiMdxMotionAxis,
  wikiMdxMotionFade,
  wikiMdxMotionFlip,
  wikiMdxMotionScroll,
  wikiMdxMotionSticky,
  wikiMdxMotionTransform,
  wikiMdxNavigationItem,
  wikiMdxNavigationList,
  wikiMdxNavigationRail,
  wikiMdxNavigationRailItem,
  wikiMdxPage,
  wikiMdxPageArea,
  wikiMdxPageMain,
  wikiMdxPagination,
  wikiMdxPanel,
  wikiMdxPlaceholder,
  wikiMdxProgress,
  wikiMdxProgressBar,
  wikiMdxQuantity,
  wikiMdxRadio,
  wikiMdxResult,
  wikiMdxRipple,
  wikiMdxScrollbar,
  wikiMdxScrollSticky,
  wikiMdxSection,
  wikiMdxSegmentControl,
  wikiMdxSegmentControlItem,
  wikiMdxSelect,
  wikiMdxSelectValue,
  wikiMdxSelectableArea,
  wikiMdxSelectionCard,
  wikiMdxSidebar,
  wikiMdxSkeleton,
  wikiMdxSkeletonItem,
  wikiMdxSlider,
  wikiMdxSliderField,
  wikiMdxSnackbar,
  wikiMdxSnackbarItem,
  wikiMdxSnippet,
  wikiMdxSteps,
  wikiMdxSurface,
  wikiMdxSwatch,
  wikiMdxSwitch,
  wikiMdxTabItem,
  wikiMdxTable,
  wikiMdxTableFlex,
  wikiMdxTableHeaderItem,
  wikiMdxTableFlexHeaderItem,
  wikiMdxTableItem,
  wikiMdxTableFlexItem,
  wikiMdxTableRecord,
  wikiMdxTableFlexRecord,
  wikiMdxTabs,
  wikiMdxTabsNavigation,
  wikiMdxTag,
  wikiMdxTextarea,
  wikiMdxTextareaAutosize,
  wikiMdxTextDescription,
  wikiMdxTextLabel,
  wikiMdxTimeline,
  wikiMdxTimePicker,
  wikiMdxTooltip,
  wikiMdxVideo,
  wikiMdxWidget,
  wikiMdxWidgetGrid,
  wikiMdxWindow
]
