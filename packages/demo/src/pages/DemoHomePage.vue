<script setup lang="ts">
import DemoLink from '../components/DemoLink.vue'
</script>

<template>
  <D1Page label="Demo">
    <D1Section description="Directory of interactive demo pages for D1 components and SSR utilities">
      <D1Group label="Test SSR">
        <DemoLink label="Api" name="test-api"/>
        <DemoLink label="GeoRef" name="geo-ref"/>
      </D1Group>
      <D1Group label="E-Commerce">
        <DemoLink label="DemoEcommerce (All Wave 1 Flows)" name="demo-ecommerce"/>
      </D1Group>
      <D1Group label="CMS">
        <DemoLink label="CmsAuthenticatedWarning" name="cms-authenticated-warning"/>
        <DemoLink label="CmsAuthorization" name="cms-authorization"/>
        <DemoLink label="CmsAuthorizationForm" name="cms-authorization-form"/>
        <DemoLink label="CmsPasswordResetForm" name="cms-password-reset-form"/>
        <DemoLink label="CmsThemeSwitch" name="cms-theme-switch"/>
      </D1Group>
      <D1Group label="Components">
        <DemoLink label="Accordion" name="component-accordion"/>
        <DemoLink label="ActionSheet" name="component-action-sheet"/>
        <DemoLink label="Actions" name="component-actions"/>
        <DemoLink label="Alert" name="component-alert"/>
        <DemoLink label="AlertLink" name="component-alert-link"/>
        <DemoLink label="Anchor" name="component-anchor"/>
        <DemoLink label="Area" name="component-area"/>
        <DemoLink label="Arrow" name="component-arrow"/>
        <DemoLink label="Avatar" name="component-avatar"/>
        <DemoLink label="Badge" name="component-badge"/>
        <DemoLink label="Bars" name="component-bars"/>
        <DemoLink label="Bleed" name="component-bleed"/>
        <DemoLink label="Block" name="component-block"/>
        <DemoLink label="BreadcrumbItem" name="component-breadcrumb-item"/>
        <DemoLink label="Breadcrumbs" name="component-breadcrumbs"/>
        <DemoLink label="Bullet" name="component-bullet"/>
        <DemoLink label="BulletItem" name="component-bullet-item"/>
        <DemoLink label="Button" name="component-button"/>
        <DemoLink label="ButtonGroup" name="component-button-group"/>
        <DemoLink label="Calendar" name="component-calendar"/>
        <DemoLink label="CalendarBoard" name="component-calendar-board"/>
        <DemoLink label="CalendarBoardDay" name="component-calendar-board-day"/>
        <DemoLink label="CalendarBoardMonth" name="component-calendar-board-month"/>
        <DemoLink label="CalendarBoardTimeline" name="component-calendar-board-timeline"/>
        <DemoLink label="CalendarBoardViews" name="component-calendar-board-views"/>
        <DemoLink label="CalendarBoardWeek" name="component-calendar-board-week"/>
        <DemoLink label="CalendarBoardYear" name="component-calendar-board-year"/>
        <DemoLink label="CalendarEvent" name="component-calendar-event"/>
        <DemoLink label="CalendarItem" name="component-calendar-item"/>
        <DemoLink label="CalendarMultiple" name="component-calendar-multiple"/>
        <DemoLink label="CalendarSelect" name="component-calendar-select"/>
        <DemoLink label="CalendarWeekdays" name="component-calendar-weekdays"/>
        <DemoLink label="CardMedia" name="component-card-media"/>
        <DemoLink label="Carousel" name="component-carousel"/>
        <DemoLink label="CarouselItem" name="component-carousel-item"/>
        <DemoLink label="CarouselMultiple" name="component-carousel-multiple"/>
        <DemoLink label="CarouselPagination" name="component-carousel-pagination"/>
        <DemoLink label="CarouselPaginationItem" name="component-carousel-pagination-item"/>
        <DemoLink label="CartItem" name="component-cart-item"/>
        <DemoLink label="Cell" name="component-cell"/>
        <DemoLink label="Chart" name="component-chart"/>
        <DemoLink label="ChartAxis" name="component-chart-axis"/>
        <DemoLink label="ChartBarSimple" name="component-chart-bar-simple"/>
        <DemoLink label="ChartBulletSimple" name="component-chart-bullet-simple"/>
        <DemoLink label="ChartFunnelSimple" name="component-chart-funnel-simple"/>
        <DemoLink label="ChartGaugeSimple" name="component-chart-gauge-simple"/>
        <DemoLink label="ChartGrid" name="component-chart-grid"/>
        <DemoLink label="ChartLegend" name="component-chart-legend"/>
        <DemoLink label="ChartPieSimple" name="component-chart-pie-simple"/>
        <DemoLink label="ChartRadarSimple" name="component-chart-radar-simple"/>
        <DemoLink label="ChartReferenceLine" name="component-chart-reference-line"/>
        <DemoLink label="ChartSeriesBar" name="component-chart-series-bar"/>
        <DemoLink label="ChartSeriesBoxplot" name="component-chart-series-boxplot"/>
        <DemoLink label="ChartSeriesCandlestick" name="component-chart-series-candlestick"/>
        <DemoLink label="ChartSeriesHeatmap" name="component-chart-series-heatmap"/>
        <DemoLink label="ChartSeriesLine" name="component-chart-series-line"/>
        <DemoLink label="ChartSeriesLollipop" name="component-chart-series-lollipop"/>
        <DemoLink label="ChartSeriesRange" name="component-chart-series-range"/>
        <DemoLink label="ChartSeriesScatter" name="component-chart-series-scatter"/>
        <DemoLink label="ChartSeriesWaterfall" name="component-chart-series-waterfall"/>
        <DemoLink label="ChartSparkline" name="component-chart-sparkline"/>
        <DemoLink label="ChartStackedSimple" name="component-chart-stacked-simple"/>
        <DemoLink label="ChartTooltip" name="component-chart-tooltip"/>
        <DemoLink label="ChartTreemapSimple" name="component-chart-treemap-simple"/>
        <DemoLink label="Chat" name="component-chat"/>
        <DemoLink label="ChatChoices" name="component-chat-choices"/>
        <DemoLink label="ChatComposer" name="component-chat-composer"/>
        <DemoLink label="ChatMessage" name="component-chat-message"/>
        <DemoLink label="ChatQuote" name="component-chat-quote"/>
        <DemoLink label="Checkbox" name="component-checkbox"/>
        <DemoLink label="Chip" name="component-chip"/>
        <DemoLink label="ChipGroup" name="component-chip-group"/>
        <DemoLink label="ClientOnly" name="component-client-only"/>
        <DemoLink label="ClockDial" name="component-clock-dial"/>
        <DemoLink label="ClockInput" name="component-clock-input"/>
        <DemoLink label="ClockPeriod" name="component-clock-period"/>
        <DemoLink label="Collage" name="component-collage"/>
        <DemoLink label="CollageBar" name="component-collage-bar"/>
        <DemoLink label="CollageItem" name="component-collage-item"/>
        <DemoLink label="ComponentOutlet" name="component-component-outlet"/>
        <DemoLink label="Container" name="component-container"/>
        <DemoLink label="CropArea" name="component-crop-area"/>
        <DemoLink label="DatePicker" name="component-date-picker"/>
        <DemoLink label="Descriptions" name="component-descriptions"/>
        <DemoLink label="Dialog" name="component-dialog"/>
        <DemoLink label="Divider" name="component-divider"/>
        <DemoLink label="DraggableWrapper" name="component-draggable-wrapper"/>
        <DemoLink label="Drawer" name="component-drawer"/>
        <DemoLink label="Dropzone" name="component-dropzone"/>
        <DemoLink label="Dummy" name="component-dummy"/>
        <DemoLink label="Field" name="component-field"/>
        <DemoLink label="FieldCounter" name="component-field-counter"/>
        <DemoLink label="FieldLabel" name="component-field-label"/>
        <DemoLink label="FieldMessage" name="component-field-message"/>
        <DemoLink label="Form" name="component-form"/>
        <DemoLink label="Formatted" name="component-formatted"/>
        <DemoLink label="FormattedDate" name="component-formatted-date"/>
        <DemoLink label="FormattedNumber" name="component-formatted-number"/>
        <DemoLink label="FormattedUnit" name="component-formatted-unit"/>
        <DemoLink label="Gallery" name="component-gallery"/>
        <DemoLink label="GalleryThumbnails" name="component-gallery-thumbnails"/>
        <DemoLink label="Grid" name="component-grid"/>
        <DemoLink label="GridItem" name="component-grid-item"/>
        <DemoLink label="Group" name="component-group"/>
        <DemoLink label="Header" name="component-header"/>
        <DemoLink label="Headroom" name="component-headroom"/>
        <DemoLink label="HorizontalScroll" name="component-horizontal-scroll"/>
        <DemoLink label="Icon" name="component-icon"/>
        <DemoLink label="Image" name="component-image"/>
        <DemoLink label="ImageCrop" name="component-image-crop"/>
        <DemoLink label="ImageZoom" name="component-image-zoom"/>
        <DemoLink label="Input" name="component-input"/>
        <DemoLink label="InputCode" name="component-input-code"/>
        <DemoLink label="InputCodeItem" name="component-input-code-item"/>
        <DemoLink label="InputCountry" name="component-input-country"/>
        <DemoLink label="InputDate" name="component-input-date"/>
        <DemoLink label="InputTime" name="component-input-time"/>
        <DemoLink label="InputFileDropzone" name="component-input-file-dropzone"/>
        <DemoLink label="InputFileItem" name="component-input-file-item"/>
        <DemoLink label="InputImage" name="component-input-image"/>
        <DemoLink label="InputLanguage" name="component-input-language"/>
        <DemoLink label="InputPhone" name="component-input-phone"/>
        <DemoLink label="InputPhoneDialCode" name="component-input-phone-dial-code"/>
        <DemoLink label="InputSearch" name="component-input-search"/>
        <DemoLink label="InputSocial" name="component-input-social"/>
        <DemoLink label="Link" name="component-link"/>
        <DemoLink label="List" name="component-list"/>
        <DemoLink label="ListGroup" name="component-list-group"/>
        <DemoLink label="ListItem" name="component-list-item"/>
        <DemoLink label="ListMenu" name="component-list-menu"/>
        <DemoLink label="Mask" name="component-mask"/>
        <DemoLink label="Modal" name="component-modal"/>
        <DemoLink label="Menu" name="component-menu"/>
        <DemoLink label="MenuButton" name="component-menu-button"/>
        <DemoLink label="MenuChip" name="component-menu-chip"/>
        <DemoLink label="MenuCountry" name="component-menu-country"/>
        <DemoLink label="MenuLanguage" name="component-menu-language"/>
        <DemoLink label="Motion Axis" name="component-motion-axis"/>
        <DemoLink label="Motion Fade" name="component-motion-fade"/>
        <DemoLink label="MotionFlip" name="component-motion-flip"/>
        <DemoLink label="MotionScroll" name="component-motion-scroll"/>
        <DemoLink label="MotionSticky" name="component-motion-sticky"/>
        <DemoLink label="Motion Transform" name="component-motion-transform"/>
        <DemoLink label="NavigationItem" name="component-navigation-item"/>
        <DemoLink label="NavigationList" name="component-navigation-list"/>
        <DemoLink label="NavigationPanel" name="component-navigation-panel"/>
        <DemoLink label="NavigationRail" name="component-navigation-rail"/>
        <DemoLink label="NavigationRailItem" name="component-navigation-rail-item"/>
        <DemoLink label="Page" name="component-page"/>
        <DemoLink label="Page Area" name="component-page-area"/>
        <DemoLink label="Pagination" name="component-pagination"/>
        <DemoLink label="Panel" name="component-panel"/>
        <DemoLink label="Placeholder" name="component-placeholder"/>
        <DemoLink label="Price" name="component-price"/>
        <DemoLink label="ProductCard" name="component-product-card"/>
        <DemoLink label="Progress" name="component-progress"/>
        <DemoLink label="ProgressBar" name="component-progress-bar"/>
        <DemoLink label="Quantity" name="component-quantity"/>
        <DemoLink label="Radio" name="component-radio"/>
        <DemoLink label="Rating" name="component-rating"/>
        <DemoLink label="Result" name="component-result"/>
        <DemoLink label="Ripple" name="component-ripple"/>
        <DemoLink label="Scrollbar" name="component-scrollbar"/>
        <DemoLink label="ScrollSticky" name="component-scroll-sticky"/>
        <DemoLink label="Section" name="component-section"/>
        <DemoLink label="SegmentControl" name="component-segment-control"/>
        <DemoLink label="SegmentControlItem" name="component-segment-control-item"/>
        <DemoLink label="SelectableArea" name="component-selectable-area"/>
        <DemoLink label="Select" name="component-select"/>
        <DemoLink label="SelectValue" name="component-select-value"/>
        <DemoLink label="SelectionCard" name="component-selection-card"/>
        <DemoLink label="Sidebar" name="component-sidebar"/>
        <DemoLink label="Skeleton" name="component-skeleton"/>
        <DemoLink label="SkeletonItem" name="component-skeleton-item"/>
        <DemoLink label="Slider" name="component-slider"/>
        <DemoLink label="SliderField" name="component-slider-field"/>
        <DemoLink label="Snackbar" name="component-snackbar"/>
        <DemoLink label="SnackbarItem" name="component-snackbar-item"/>
        <DemoLink label="Snippet" name="component-snippet"/>
        <DemoLink label="Steps" name="component-steps"/>
        <DemoLink label="Surface" name="component-surface"/>
        <DemoLink label="Swatch" name="component-swatch"/>
        <DemoLink label="Switch" name="component-switch"/>
        <DemoLink label="TabItem" name="component-tab-item"/>
        <DemoLink label="Table" name="component-table"/>
        <DemoLink label="TableFlex" name="component-table-flex"/>
        <DemoLink label="TableFlexHeaderItem" name="component-table-flex-header-item"/>
        <DemoLink label="TableFlexItem" name="component-table-flex-item"/>
        <DemoLink label="TableFlexRecord" name="component-table-flex-record"/>
        <DemoLink label="TableHeaderItem" name="component-table-header-item"/>
        <DemoLink label="TableItem" name="component-table-item"/>
        <DemoLink label="TableRecord" name="component-table-record"/>
        <DemoLink label="Tabs" name="component-tabs"/>
        <DemoLink label="TabsNavigation" name="component-tabs-navigation"/>
        <DemoLink label="Tag" name="component-tag"/>
        <DemoLink label="Textarea" name="component-textarea"/>
        <DemoLink label="TextareaAutosize" name="component-textarea-autosize"/>
        <DemoLink label="TextDescription" name="component-text-description"/>
        <DemoLink label="TextLabel" name="component-text-label"/>
        <DemoLink label="Timeline" name="component-timeline"/>
        <DemoLink label="TimePicker" name="component-time-picker"/>
        <DemoLink label="Tooltip" name="component-tooltip"/>
        <DemoLink label="Video" name="component-video"/>
        <DemoLink label="Widget" name="component-widget"/>
        <DemoLink label="WidgetGrid" name="component-widget-grid"/>
        <DemoLink label="Window" name="component-window"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss"></style>
