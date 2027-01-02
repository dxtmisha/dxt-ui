import type { RouteRecordRaw } from 'vue-router'

import DemoHomePage from './pages/DemoHomePage.vue'

import DemoApiPage from './pages/DemoApiPage.vue'
import DemoGeoRefPage from './pages/DemoGeoRefPage.vue'
import DemoCmsAuthenticatedWarningPage from './pages/cms/DemoCmsAuthenticatedWarningPage.vue'
import DemoCmsAuthorizationPage from './pages/cms/DemoCmsAuthorizationPage.vue'
import DemoCmsAuthorizationFormPage from './pages/cms/DemoCmsAuthorizationFormPage.vue'
import DemoCmsNavigationPage from './pages/cms/DemoCmsNavigationPage.vue'
import DemoCmsPasswordResetFormPage from './pages/cms/DemoCmsPasswordResetFormPage.vue'
import DemoCmsThemeSwitchPage from './pages/cms/DemoCmsThemeSwitchPage.vue'

import DemoAccordionPage from './pages/components/DemoAccordionPage.vue'
import DemoActionSheetPage from './pages/components/DemoActionSheetPage.vue'
import DemoActionsPage from './pages/components/DemoActionsPage.vue'
import DemoAlertPage from './pages/components/DemoAlertPage.vue'
import DemoAlertLinkPage from './pages/components/DemoAlertLinkPage.vue'
import DemoAnchorPage from './pages/components/DemoAnchorPage.vue'
import DemoAreaPage from './pages/components/DemoAreaPage.vue'
import DemoArrowPage from './pages/components/DemoArrowPage.vue'
import DemoAvatarPage from './pages/components/DemoAvatarPage.vue'
import DemoBadgePage from './pages/components/DemoBadgePage.vue'
import DemoBarsPage from './pages/components/DemoBarsPage.vue'
import DemoBleedPage from './pages/components/DemoBleedPage.vue'
import DemoBlockPage from './pages/components/DemoBlockPage.vue'
import DemoBreadcrumbItemPage from './pages/components/DemoBreadcrumbItemPage.vue'
import DemoBreadcrumbsPage from './pages/components/DemoBreadcrumbsPage.vue'
import DemoBulletPage from './pages/components/DemoBulletPage.vue'
import DemoBulletItemPage from './pages/components/DemoBulletItemPage.vue'
import DemoButtonPage from './pages/components/DemoButtonPage.vue'
import DemoButtonGroupPage from './pages/components/DemoButtonGroupPage.vue'
import DemoCalendarPage from './pages/components/DemoCalendarPage.vue'
import DemoCalendarBoardPage from './pages/components/DemoCalendarBoardPage.vue'
import DemoCalendarBoardDayPage from './pages/components/DemoCalendarBoardDayPage.vue'
import DemoCalendarBoardMonthPage from './pages/components/DemoCalendarBoardMonthPage.vue'
import DemoCalendarBoardTimelinePage from './pages/components/DemoCalendarBoardTimelinePage.vue'
import DemoCalendarBoardViewsPage from './pages/components/DemoCalendarBoardViewsPage.vue'
import DemoCalendarBoardWeekPage from './pages/components/DemoCalendarBoardWeekPage.vue'
import DemoCalendarBoardYearPage from './pages/components/DemoCalendarBoardYearPage.vue'
import DemoCalendarEventPage from './pages/components/DemoCalendarEventPage.vue'
import DemoCalendarItemPage from './pages/components/DemoCalendarItemPage.vue'
import DemoCalendarMultiplePage from './pages/components/DemoCalendarMultiplePage.vue'
import DemoCalendarSelectPage from './pages/components/DemoCalendarSelectPage.vue'
import DemoCalendarWeekdaysPage from './pages/components/DemoCalendarWeekdaysPage.vue'
import DemoCarouselPage from './pages/components/DemoCarouselPage.vue'
import DemoCarouselItemPage from './pages/components/DemoCarouselItemPage.vue'
import DemoCarouselMultiplePage from './pages/components/DemoCarouselMultiplePage.vue'
import DemoCarouselPaginationPage from './pages/components/DemoCarouselPaginationPage.vue'
import DemoCarouselPaginationItemPage from './pages/components/DemoCarouselPaginationItemPage.vue'
import DemoCartItemPage from './pages/components/DemoCartItemPage.vue'
import DemoChatDividerPage from './pages/components/DemoChatDividerPage.vue'
import DemoChatListPage from './pages/components/DemoChatListPage.vue'
import DemoChatListItemPage from './pages/components/DemoChatListItemPage.vue'
import DemoChatReactionsPage from './pages/components/DemoChatReactionsPage.vue'
import DemoCommentPage from './pages/components/DemoCommentPage.vue'
import DemoCommentListPage from './pages/components/DemoCommentListPage.vue'
import DemoImageZoomPage from './pages/components/DemoImageZoomPage.vue'
import DemoNotificationItemPage from './pages/components/DemoNotificationItemPage.vue'
import DemoNotificationListPage from './pages/components/DemoNotificationListPage.vue'
import DemoWidgetPage from './pages/components/DemoWidgetPage.vue'
import DemoWidgetGridPage from './pages/components/DemoWidgetGridPage.vue'
import DemoGalleryThumbnailsPage from './pages/components/DemoGalleryThumbnailsPage.vue'
import DemoGalleryPage from './pages/components/DemoGalleryPage.vue'
import DemoCellPage from './pages/components/DemoCellPage.vue'
import DemoChartPage from './pages/components/DemoChartPage.vue'
import DemoChartAxisPage from './pages/components/DemoChartAxisPage.vue'
import DemoChartBarSimplePage from './pages/components/DemoChartBarSimplePage.vue'
import DemoChartBulletSimplePage from './pages/components/DemoChartBulletSimplePage.vue'
import DemoChartFunnelSimplePage from './pages/components/DemoChartFunnelSimplePage.vue'
import DemoChartGaugeSimplePage from './pages/components/DemoChartGaugeSimplePage.vue'
import DemoChartGridPage from './pages/components/DemoChartGridPage.vue'
import DemoChartLegendPage from './pages/components/DemoChartLegendPage.vue'
import DemoChartPieSimplePage from './pages/components/DemoChartPieSimplePage.vue'
import DemoChartRadarSimplePage from './pages/components/DemoChartRadarSimplePage.vue'
import DemoChartReferenceLinePage from './pages/components/DemoChartReferenceLinePage.vue'
import DemoChartSeriesBarPage from './pages/components/DemoChartSeriesBarPage.vue'
import DemoChartSeriesBoxplotPage from './pages/components/DemoChartSeriesBoxplotPage.vue'
import DemoChartSeriesCandlestickPage from './pages/components/DemoChartSeriesCandlestickPage.vue'
import DemoChartSeriesHeatmapPage from './pages/components/DemoChartSeriesHeatmapPage.vue'
import DemoChartSeriesLinePage from './pages/components/DemoChartSeriesLinePage.vue'
import DemoChartSeriesLollipopPage from './pages/components/DemoChartSeriesLollipopPage.vue'
import DemoChartSeriesRangePage from './pages/components/DemoChartSeriesRangePage.vue'
import DemoChartSeriesScatterPage from './pages/components/DemoChartSeriesScatterPage.vue'
import DemoChartSeriesWaterfallPage from './pages/components/DemoChartSeriesWaterfallPage.vue'
import DemoChartSparklinePage from './pages/components/DemoChartSparklinePage.vue'
import DemoChartStackedSimplePage from './pages/components/DemoChartStackedSimplePage.vue'
import DemoChartTooltipPage from './pages/components/DemoChartTooltipPage.vue'
import DemoChartTreemapSimplePage from './pages/components/DemoChartTreemapSimplePage.vue'
import DemoChatPage from './pages/components/DemoChatPage.vue'
import DemoChatChoicesPage from './pages/components/DemoChatChoicesPage.vue'
import DemoChatComposerPage from './pages/components/DemoChatComposerPage.vue'
import DemoChatMessagePage from './pages/components/DemoChatMessagePage.vue'
import DemoChatQuotePage from './pages/components/DemoChatQuotePage.vue'
import DemoCheckboxPage from './pages/components/DemoCheckboxPage.vue'
import DemoChipPage from './pages/components/DemoChipPage.vue'
import DemoChipGroupPage from './pages/components/DemoChipGroupPage.vue'
import DemoClientOnlyPage from './pages/components/DemoClientOnlyPage.vue'
import DemoClockDialPage from './pages/components/DemoClockDialPage.vue'
import DemoClockInputPage from './pages/components/DemoClockInputPage.vue'
import DemoClockPeriodPage from './pages/components/DemoClockPeriodPage.vue'
import DemoCollagePage from './pages/components/DemoCollagePage.vue'
import DemoCollageBarPage from './pages/components/DemoCollageBarPage.vue'
import DemoCollageItemPage from './pages/components/DemoCollageItemPage.vue'
import DemoComponentOutletPage from './pages/components/DemoComponentOutletPage.vue'
import DemoContainerPage from './pages/components/DemoContainerPage.vue'
import DemoCropAreaPage from './pages/components/DemoCropAreaPage.vue'
import DemoDatePickerPage from './pages/components/DemoDatePickerPage.vue'
import DemoDescriptionsPage from './pages/components/DemoDescriptionsPage.vue'
import DemoDialogPage from './pages/components/DemoDialogPage.vue'
import DemoDividerPage from './pages/components/DemoDividerPage.vue'
import DemoDraggableWrapperPage from './pages/components/DemoDraggableWrapperPage.vue'
import DemoDrawerPage from './pages/components/DemoDrawerPage.vue'
import DemoDropzonePage from './pages/components/DemoDropzonePage.vue'
import DemoDummyPage from './pages/components/DemoDummyPage.vue'
import DemoEcommercePage from './pages/components/DemoEcommercePage.vue'
import DemoFieldPage from './pages/components/DemoFieldPage.vue'
import DemoFieldCounterPage from './pages/components/DemoFieldCounterPage.vue'
import DemoFieldLabelPage from './pages/components/DemoFieldLabelPage.vue'
import DemoFieldMessagePage from './pages/components/DemoFieldMessagePage.vue'
import DemoFormPage from './pages/components/DemoFormPage.vue'
import DemoFormattedPage from './pages/components/DemoFormattedPage.vue'
import DemoFormattedNumberPage from './pages/components/DemoFormattedNumberPage.vue'
import DemoCardMediaPage from './pages/components/DemoCardMediaPage.vue'
import DemoFormattedDatePage from './pages/components/DemoFormattedDatePage.vue'
import DemoPricePage from './pages/components/DemoPricePage.vue'
import DemoProductCardPage from './pages/components/DemoProductCardPage.vue'
import DemoFeatureCardPage from './pages/components/DemoFeatureCardPage.vue'
import DemoPricingCardPage from './pages/components/DemoPricingCardPage.vue'
import DemoArticleCardPage from './pages/components/DemoArticleCardPage.vue'
import DemoArticleContentPage from './pages/components/DemoArticleContentPage.vue'
import DemoArticleMetaPage from './pages/components/DemoArticleMetaPage.vue'
import DemoFigurePage from './pages/components/DemoFigurePage.vue'
import DemoQuotePage from './pages/components/DemoQuotePage.vue'
import DemoSharePage from './pages/components/DemoSharePage.vue'
import DemoTableOfContentsPage from './pages/components/DemoTableOfContentsPage.vue'
import DemoTickerPage from './pages/components/DemoTickerPage.vue'
import DemoRatingPage from './pages/components/DemoRatingPage.vue'
import DemoFormattedUnitPage from './pages/components/DemoFormattedUnitPage.vue'
import DemoFormattedGeoPage from './pages/components/DemoFormattedGeoPage.vue'
import DemoFormattedListPage from './pages/components/DemoFormattedListPage.vue'
import DemoFormattedPercentPage from './pages/components/DemoFormattedPercentPage.vue'
import DemoFormattedPluralPage from './pages/components/DemoFormattedPluralPage.vue'
import DemoFormattedFileSizePage from './pages/components/DemoFormattedFileSizePage.vue'
import DemoFormattedPhonePage from './pages/components/DemoFormattedPhonePage.vue'
import DemoFormattedNamePage from './pages/components/DemoFormattedNamePage.vue'
import DemoGridPage from './pages/components/DemoGridPage.vue'
import DemoGridItemPage from './pages/components/DemoGridItemPage.vue'
import DemoGroupPage from './pages/components/DemoGroupPage.vue'
import DemoHeaderPage from './pages/components/DemoHeaderPage.vue'
import DemoHeadroomPage from './pages/components/DemoHeadroomPage.vue'
import DemoHorizontalScrollPage from './pages/components/DemoHorizontalScrollPage.vue'
import DemoIconPage from './pages/components/DemoIconPage.vue'
import DemoImagePage from './pages/components/DemoImagePage.vue'
import DemoImageCropPage from './pages/components/DemoImageCropPage.vue'
import DemoInputPage from './pages/components/DemoInputPage.vue'
import DemoInputAddressPage from './pages/components/DemoInputAddressPage.vue'
import DemoInputCodePage from './pages/components/DemoInputCodePage.vue'
import DemoInputCodeItemPage from './pages/components/DemoInputCodeItemPage.vue'
import DemoInputCountryPage from './pages/components/DemoInputCountryPage.vue'
import DemoInputDatePage from './pages/components/DemoInputDatePage.vue'
import DemoInputTimePage from './pages/components/DemoInputTimePage.vue'
import DemoInputFilePage from './pages/components/DemoInputFilePage.vue'
import DemoInputFileDropzonePage from './pages/components/DemoInputFileDropzonePage.vue'
import DemoInputFileItemPage from './pages/components/DemoInputFileItemPage.vue'
import DemoInputImagePage from './pages/components/DemoInputImagePage.vue'
import DemoInputLanguagePage from './pages/components/DemoInputLanguagePage.vue'
import DemoInputPhonePage from './pages/components/DemoInputPhonePage.vue'
import DemoInputPhoneDialCodePage from './pages/components/DemoInputPhoneDialCodePage.vue'
import DemoInputPlacePage from './pages/components/DemoInputPlacePage.vue'
import DemoInputSearchPage from './pages/components/DemoInputSearchPage.vue'
import DemoInputSocialPage from './pages/components/DemoInputSocialPage.vue'
import DemoLinkPage from './pages/components/DemoLinkPage.vue'
import DemoListPage from './pages/components/DemoListPage.vue'
import DemoListGroupPage from './pages/components/DemoListGroupPage.vue'
import DemoListItemPage from './pages/components/DemoListItemPage.vue'
import DemoListMenuPage from './pages/components/DemoListMenuPage.vue'
import DemoMapPage from './pages/components/DemoMapPage.vue'
import DemoMapControlGeolocationPage from './pages/components/DemoMapControlGeolocationPage.vue'
import DemoMapControlMapTypePage from './pages/components/DemoMapControlMapTypePage.vue'
import DemoMapControlsPage from './pages/components/DemoMapControlsPage.vue'
import DemoMapControlScalePage from './pages/components/DemoMapControlScalePage.vue'
import DemoMapControlZoomPage from './pages/components/DemoMapControlZoomPage.vue'
import DemoMapMarkerPage from './pages/components/DemoMapMarkerPage.vue'
import DemoMapOverlayPage from './pages/components/DemoMapOverlayPage.vue'
import DemoMaskPage from './pages/components/DemoMaskPage.vue'
import DemoModalPage from './pages/components/DemoModalPage.vue'
import DemoMenuPage from './pages/components/DemoMenuPage.vue'
import DemoMenuButtonPage from './pages/components/DemoMenuButtonPage.vue'
import DemoMenuChipPage from './pages/components/DemoMenuChipPage.vue'
import DemoMenuCountryPage from './pages/components/DemoMenuCountryPage.vue'
import DemoMenuLanguagePage from './pages/components/DemoMenuLanguagePage.vue'
import DemoMotionAxisPage from './pages/components/DemoMotionAxisPage.vue'
import DemoMotionFadePage from './pages/components/DemoMotionFadePage.vue'
import DemoMotionFlipPage from './pages/components/DemoMotionFlipPage.vue'
import DemoMotionScrollPage from './pages/components/DemoMotionScrollPage.vue'
import DemoMotionStickyPage from './pages/components/DemoMotionStickyPage.vue'
import DemoMotionTransformPage from './pages/components/DemoMotionTransformPage.vue'
import DemoNavigationItemPage from './pages/components/DemoNavigationItemPage.vue'
import DemoNavigationListPage from './pages/components/DemoNavigationListPage.vue'
import DemoNavigationPanelPage from './pages/components/DemoNavigationPanelPage.vue'
import DemoNavigationRailPage from './pages/components/DemoNavigationRailPage.vue'
import DemoNavigationRailItemPage from './pages/components/DemoNavigationRailItemPage.vue'
import DemoPagePage from './pages/components/DemoPagePage.vue'
import DemoPageAreaPage from './pages/components/DemoPageAreaPage.vue'
import DemoPageMainPage from './pages/components/DemoPageMainPage.vue'
import DemoFooterPage from './pages/components/DemoFooterPage.vue'
import DemoHeroPage from './pages/components/DemoHeroPage.vue'
import DemoSocialItemPage from './pages/components/DemoSocialItemPage.vue'
import DemoSocialListPage from './pages/components/DemoSocialListPage.vue'
import DemoPaginationPage from './pages/components/DemoPaginationPage.vue'
import DemoPanelPage from './pages/components/DemoPanelPage.vue'
import DemoPlaceholderPage from './pages/components/DemoPlaceholderPage.vue'
import DemoPlatePage from './pages/components/DemoPlatePage.vue'
import DemoProgressPage from './pages/components/DemoProgressPage.vue'
import DemoProgressBarPage from './pages/components/DemoProgressBarPage.vue'
import DemoQuantityPage from './pages/components/DemoQuantityPage.vue'
import DemoRadioPage from './pages/components/DemoRadioPage.vue'
import DemoResultPage from './pages/components/DemoResultPage.vue'
import DemoRipplePage from './pages/components/DemoRipplePage.vue'
import DemoScrollbarPage from './pages/components/DemoScrollbarPage.vue'
import DemoScrollStickyPage from './pages/components/DemoScrollStickyPage.vue'
import DemoSectionPage from './pages/components/DemoSectionPage.vue'
import DemoSegmentControlPage from './pages/components/DemoSegmentControlPage.vue'
import DemoSegmentControlItemPage from './pages/components/DemoSegmentControlItemPage.vue'
import DemoSelectableAreaPage from './pages/components/DemoSelectableAreaPage.vue'
import DemoSelectPage from './pages/components/DemoSelectPage.vue'
import DemoSelectValuePage from './pages/components/DemoSelectValuePage.vue'
import DemoSelectionCardPage from './pages/components/DemoSelectionCardPage.vue'
import DemoSidebarPage from './pages/components/DemoSidebarPage.vue'
import DemoSkeletonPage from './pages/components/DemoSkeletonPage.vue'
import DemoSkeletonItemPage from './pages/components/DemoSkeletonItemPage.vue'
import DemoSliderPage from './pages/components/DemoSliderPage.vue'
import DemoSliderFieldPage from './pages/components/DemoSliderFieldPage.vue'
import DemoSnackbarPage from './pages/components/DemoSnackbarPage.vue'
import DemoSnackbarItemPage from './pages/components/DemoSnackbarItemPage.vue'
import DemoSnippetPage from './pages/components/DemoSnippetPage.vue'
import DemoStepsPage from './pages/components/DemoStepsPage.vue'
import DemoSurfacePage from './pages/components/DemoSurfacePage.vue'
import DemoSwatchPage from './pages/components/DemoSwatchPage.vue'
import DemoSwitchPage from './pages/components/DemoSwitchPage.vue'
import DemoTabItemPage from './pages/components/DemoTabItemPage.vue'
import DemoTablePage from './pages/components/DemoTablePage.vue'
import DemoTableFlexPage from './pages/components/DemoTableFlexPage.vue'
import DemoTableFlexHeaderItemPage from './pages/components/DemoTableFlexHeaderItemPage.vue'
import DemoTableFlexItemPage from './pages/components/DemoTableFlexItemPage.vue'
import DemoTableFlexRecordPage from './pages/components/DemoTableFlexRecordPage.vue'
import DemoTableHeaderItemPage from './pages/components/DemoTableHeaderItemPage.vue'
import DemoTableItemPage from './pages/components/DemoTableItemPage.vue'
import DemoTableRecordPage from './pages/components/DemoTableRecordPage.vue'
import DemoTabsPage from './pages/components/DemoTabsPage.vue'
import DemoTabsNavigationPage from './pages/components/DemoTabsNavigationPage.vue'
import DemoTagPage from './pages/components/DemoTagPage.vue'
import DemoTextareaPage from './pages/components/DemoTextareaPage.vue'
import DemoTextareaAutosizePage from './pages/components/DemoTextareaAutosizePage.vue'
import DemoTextDescriptionPage from './pages/components/DemoTextDescriptionPage.vue'
import DemoTextLabelPage from './pages/components/DemoTextLabelPage.vue'
import DemoTimelinePage from './pages/components/DemoTimelinePage.vue'
import DemoTimePickerPage from './pages/components/DemoTimePickerPage.vue'
import DemoTooltipPage from './pages/components/DemoTooltipPage.vue'
import DemoVideoPage from './pages/components/DemoVideoPage.vue'
import DemoWindowPage from './pages/components/DemoWindowPage.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: DemoHomePage
  },
  {
    path: '/test-api',
    name: 'test-api',
    component: DemoApiPage
  },
  {
    path: '/geo-ref',
    name: 'geo-ref',
    component: DemoGeoRefPage
  },
  {
    path: '/component-accordion',
    name: 'component-accordion',
    component: DemoAccordionPage
  },
  {
    path: '/component-action-sheet',
    name: 'component-action-sheet',
    component: DemoActionSheetPage
  },
  {
    path: '/component-actions',
    name: 'component-actions',
    component: DemoActionsPage
  },
  {
    path: '/component-alert',
    name: 'component-alert',
    component: DemoAlertPage
  },
  {
    path: '/component-alert-link',
    name: 'component-alert-link',
    component: DemoAlertLinkPage
  },
  {
    path: '/component-anchor',
    name: 'component-anchor',
    component: DemoAnchorPage
  },
  {
    path: '/component-area',
    name: 'component-area',
    component: DemoAreaPage
  },
  {
    path: '/component-arrow',
    name: 'component-arrow',
    component: DemoArrowPage
  },
  {
    path: '/component-avatar',
    name: 'component-avatar',
    component: DemoAvatarPage
  },
  {
    path: '/component-badge',
    name: 'component-badge',
    component: DemoBadgePage
  },
  {
    path: '/component-bars',
    name: 'component-bars',
    component: DemoBarsPage
  },
  {
    path: '/component-bleed',
    name: 'component-bleed',
    component: DemoBleedPage
  },
  {
    path: '/component-block',
    name: 'component-block',
    component: DemoBlockPage
  },
  {
    path: '/component-breadcrumb-item',
    name: 'component-breadcrumb-item',
    component: DemoBreadcrumbItemPage
  },
  {
    path: '/component-breadcrumbs',
    name: 'component-breadcrumbs',
    component: DemoBreadcrumbsPage
  },
  {
    path: '/component-bullet',
    name: 'component-bullet',
    component: DemoBulletPage
  },
  {
    path: '/component-bullet-item',
    name: 'component-bullet-item',
    component: DemoBulletItemPage
  },
  {
    path: '/component-button',
    name: 'component-button',
    component: DemoButtonPage
  },
  {
    path: '/component-button-group',
    name: 'component-button-group',
    component: DemoButtonGroupPage
  },
  {
    path: '/component-calendar',
    name: 'component-calendar',
    component: DemoCalendarPage
  },
  {
    path: '/component-calendar-board',
    name: 'component-calendar-board',
    component: DemoCalendarBoardPage
  },
  {
    path: '/component-calendar-board-day',
    name: 'component-calendar-board-day',
    component: DemoCalendarBoardDayPage
  },
  {
    path: '/component-calendar-board-month',
    name: 'component-calendar-board-month',
    component: DemoCalendarBoardMonthPage
  },
  {
    path: '/component-calendar-board-timeline',
    name: 'component-calendar-board-timeline',
    component: DemoCalendarBoardTimelinePage
  },
  {
    path: '/component-calendar-board-views',
    name: 'component-calendar-board-views',
    component: DemoCalendarBoardViewsPage
  },
  {
    path: '/component-calendar-board-week',
    name: 'component-calendar-board-week',
    component: DemoCalendarBoardWeekPage
  },
  {
    path: '/component-calendar-board-year',
    name: 'component-calendar-board-year',
    component: DemoCalendarBoardYearPage
  },
  {
    path: '/component-calendar-event',
    name: 'component-calendar-event',
    component: DemoCalendarEventPage
  },
  {
    path: '/component-calendar-item',
    name: 'component-calendar-item',
    component: DemoCalendarItemPage
  },
  {
    path: '/component-calendar-multiple',
    name: 'component-calendar-multiple',
    component: DemoCalendarMultiplePage
  },
  {
    path: '/component-calendar-select',
    name: 'component-calendar-select',
    component: DemoCalendarSelectPage
  },
  {
    path: '/component-calendar-weekdays',
    name: 'component-calendar-weekdays',
    component: DemoCalendarWeekdaysPage
  },
  {
    path: '/component-chat-divider',
    name: 'component-chat-divider',
    component: DemoChatDividerPage
  },
  {
    path: '/component-chat-list',
    name: 'component-chat-list',
    component: DemoChatListPage
  },
  {
    path: '/component-chat-list-item',
    name: 'component-chat-list-item',
    component: DemoChatListItemPage
  },
  {
    path: '/component-chat-reactions',
    name: 'component-chat-reactions',
    component: DemoChatReactionsPage
  },
  {
    path: '/component-comment',
    name: 'component-comment',
    component: DemoCommentPage
  },
  {
    path: '/component-comment-list',
    name: 'component-comment-list',
    component: DemoCommentListPage
  },
  {
    path: '/component-notification-item',
    name: 'component-notification-item',
    component: DemoNotificationItemPage
  },
  {
    path: '/component-notification-list',
    name: 'component-notification-list',
    component: DemoNotificationListPage
  },
  {
    path: '/component-widget',
    name: 'component-widget',
    component: DemoWidgetPage
  },
  {
    path: '/component-widget-grid',
    name: 'component-widget-grid',
    component: DemoWidgetGridPage
  },
  {
    path: '/component-image-zoom',
    name: 'component-image-zoom',
    component: DemoImageZoomPage
  },
  {
    path: '/component-gallery-thumbnails',
    name: 'component-gallery-thumbnails',
    component: DemoGalleryThumbnailsPage
  },
  {
    path: '/component-gallery',
    name: 'component-gallery',
    component: DemoGalleryPage
  },
  {
    path: '/component-carousel',
    name: 'component-carousel',
    component: DemoCarouselPage
  },
  {
    path: '/component-carousel-item',
    name: 'component-carousel-item',
    component: DemoCarouselItemPage
  },
  {
    path: '/component-carousel-multiple',
    name: 'component-carousel-multiple',
    component: DemoCarouselMultiplePage
  },
  {
    path: '/component-cart-item',
    name: 'component-cart-item',
    component: DemoCartItemPage
  },
  {
    path: '/component-carousel-pagination',
    name: 'component-carousel-pagination',
    component: DemoCarouselPaginationPage
  },
  {
    path: '/component-carousel-pagination-item',
    name: 'component-carousel-pagination-item',
    component: DemoCarouselPaginationItemPage
  },
  {
    path: '/component-cell',
    name: 'component-cell',
    component: DemoCellPage
  },
  {
    path: '/component-chart',
    name: 'component-chart',
    component: DemoChartPage
  },
  {
    path: '/component-chart-axis',
    name: 'component-chart-axis',
    component: DemoChartAxisPage
  },
  {
    path: '/component-chart-bar-simple',
    name: 'component-chart-bar-simple',
    component: DemoChartBarSimplePage
  },
  {
    path: '/component-chart-bullet-simple',
    name: 'component-chart-bullet-simple',
    component: DemoChartBulletSimplePage
  },
  {
    path: '/component-chart-funnel-simple',
    name: 'component-chart-funnel-simple',
    component: DemoChartFunnelSimplePage
  },
  {
    path: '/component-chart-gauge-simple',
    name: 'component-chart-gauge-simple',
    component: DemoChartGaugeSimplePage
  },
  {
    path: '/component-chart-grid',
    name: 'component-chart-grid',
    component: DemoChartGridPage
  },
  {
    path: '/component-chart-legend',
    name: 'component-chart-legend',
    component: DemoChartLegendPage
  },
  {
    path: '/component-chart-pie-simple',
    name: 'component-chart-pie-simple',
    component: DemoChartPieSimplePage
  },
  {
    path: '/component-chart-radar-simple',
    name: 'component-chart-radar-simple',
    component: DemoChartRadarSimplePage
  },
  {
    path: '/component-chart-reference-line',
    name: 'component-chart-reference-line',
    component: DemoChartReferenceLinePage
  },
  {
    path: '/component-chart-series-bar',
    name: 'component-chart-series-bar',
    component: DemoChartSeriesBarPage
  },
  {
    path: '/component-chart-series-boxplot',
    name: 'component-chart-series-boxplot',
    component: DemoChartSeriesBoxplotPage
  },
  {
    path: '/component-chart-series-candlestick',
    name: 'component-chart-series-candlestick',
    component: DemoChartSeriesCandlestickPage
  },
  {
    path: '/component-chart-series-heatmap',
    name: 'component-chart-series-heatmap',
    component: DemoChartSeriesHeatmapPage
  },
  {
    path: '/component-chart-series-line',
    name: 'component-chart-series-line',
    component: DemoChartSeriesLinePage
  },
  {
    path: '/component-chart-series-lollipop',
    name: 'component-chart-series-lollipop',
    component: DemoChartSeriesLollipopPage
  },
  {
    path: '/component-chart-series-range',
    name: 'component-chart-series-range',
    component: DemoChartSeriesRangePage
  },
  {
    path: '/component-chart-series-scatter',
    name: 'component-chart-series-scatter',
    component: DemoChartSeriesScatterPage
  },
  {
    path: '/component-chart-series-waterfall',
    name: 'component-chart-series-waterfall',
    component: DemoChartSeriesWaterfallPage
  },
  {
    path: '/component-chart-sparkline',
    name: 'component-chart-sparkline',
    component: DemoChartSparklinePage
  },
  {
    path: '/component-chart-stacked-simple',
    name: 'component-chart-stacked-simple',
    component: DemoChartStackedSimplePage
  },
  {
    path: '/component-chart-tooltip',
    name: 'component-chart-tooltip',
    component: DemoChartTooltipPage
  },
  {
    path: '/component-chart-treemap-simple',
    name: 'component-chart-treemap-simple',
    component: DemoChartTreemapSimplePage
  },
  {
    path: '/component-chat',
    name: 'component-chat',
    component: DemoChatPage
  },
  {
    path: '/component-chat-choices',
    name: 'component-chat-choices',
    component: DemoChatChoicesPage
  },
  {
    path: '/component-chat-composer',
    name: 'component-chat-composer',
    component: DemoChatComposerPage
  },
  {
    path: '/component-chat-message',
    name: 'component-chat-message',
    component: DemoChatMessagePage
  },
  {
    path: '/component-chat-quote',
    name: 'component-chat-quote',
    component: DemoChatQuotePage
  },
  {
    path: '/component-checkbox',
    name: 'component-checkbox',
    component: DemoCheckboxPage
  },
  {
    path: '/component-chip',
    name: 'component-chip',
    component: DemoChipPage
  },
  {
    path: '/component-chip-group',
    name: 'component-chip-group',
    component: DemoChipGroupPage
  },
  {
    path: '/component-client-only',
    name: 'component-client-only',
    component: DemoClientOnlyPage
  },
  {
    path: '/component-clock-dial',
    name: 'component-clock-dial',
    component: DemoClockDialPage
  },
  {
    path: '/component-clock-input',
    name: 'component-clock-input',
    component: DemoClockInputPage
  },
  {
    path: '/component-clock-period',
    name: 'component-clock-period',
    component: DemoClockPeriodPage
  },
  {
    path: '/component-collage',
    name: 'component-collage',
    component: DemoCollagePage
  },
  {
    path: '/component-collage-bar',
    name: 'component-collage-bar',
    component: DemoCollageBarPage
  },
  {
    path: '/component-collage-item',
    name: 'component-collage-item',
    component: DemoCollageItemPage
  },
  {
    path: '/component-component-outlet',
    name: 'component-component-outlet',
    component: DemoComponentOutletPage
  },
  {
    path: '/component-container',
    name: 'component-container',
    component: DemoContainerPage
  },
  {
    path: '/component-crop-area',
    name: 'component-crop-area',
    component: DemoCropAreaPage
  },
  {
    path: '/component-date-picker',
    name: 'component-date-picker',
    component: DemoDatePickerPage
  },
  {
    path: '/component-descriptions',
    name: 'component-descriptions',
    component: DemoDescriptionsPage
  },
  {
    path: '/component-dialog',
    name: 'component-dialog',
    component: DemoDialogPage
  },
  {
    path: '/component-divider',
    name: 'component-divider',
    component: DemoDividerPage
  },
  {
    path: '/component-draggable-wrapper',
    name: 'component-draggable-wrapper',
    component: DemoDraggableWrapperPage
  },
  {
    path: '/component-drawer',
    name: 'component-drawer',
    component: DemoDrawerPage
  },
  {
    path: '/component-dropzone',
    name: 'component-dropzone',
    component: DemoDropzonePage
  },
  {
    path: '/component-dummy',
    name: 'component-dummy',
    component: DemoDummyPage
  },
  {
    path: '/demo-ecommerce',
    name: 'demo-ecommerce',
    component: DemoEcommercePage
  },
  {
    path: '/component-field',
    name: 'component-field',
    component: DemoFieldPage
  },
  {
    path: '/component-field-counter',
    name: 'component-field-counter',
    component: DemoFieldCounterPage
  },
  {
    path: '/component-field-label',
    name: 'component-field-label',
    component: DemoFieldLabelPage
  },
  {
    path: '/component-field-message',
    name: 'component-field-message',
    component: DemoFieldMessagePage
  },
  {
    path: '/component-form',
    name: 'component-form',
    component: DemoFormPage
  },
  {
    path: '/component-formatted',
    name: 'component-formatted',
    component: DemoFormattedPage
  },
  {
    path: '/component-formatted-number',
    name: 'component-formatted-number',
    component: DemoFormattedNumberPage
  },
  {
    path: '/component-card-media',
    name: 'component-card-media',
    component: DemoCardMediaPage
  },
  {
    path: '/component-formatted-date',
    name: 'component-formatted-date',
    component: DemoFormattedDatePage
  },
  {
    path: '/component-price',
    name: 'component-price',
    component: DemoPricePage
  },
  {
    path: '/component-product-card',
    name: 'component-product-card',
    component: DemoProductCardPage
  },
  {
    path: '/component-feature-card',
    name: 'component-feature-card',
    component: DemoFeatureCardPage
  },
  {
    path: '/component-pricing-card',
    name: 'component-pricing-card',
    component: DemoPricingCardPage
  },
  {
    path: '/component-article-card',
    name: 'component-article-card',
    component: DemoArticleCardPage
  },
  {
    path: '/component-article-content',
    name: 'component-article-content',
    component: DemoArticleContentPage
  },
  {
    path: '/component-article-meta',
    name: 'component-article-meta',
    component: DemoArticleMetaPage
  },
  {
    path: '/component-figure',
    name: 'component-figure',
    component: DemoFigurePage
  },
  {
    path: '/component-quote',
    name: 'component-quote',
    component: DemoQuotePage
  },
  {
    path: '/component-share',
    name: 'component-share',
    component: DemoSharePage
  },
  {
    path: '/component-table-of-contents',
    name: 'component-table-of-contents',
    component: DemoTableOfContentsPage
  },
  {
    path: '/component-ticker',
    name: 'component-ticker',
    component: DemoTickerPage
  },
  {
    path: '/component-rating',
    name: 'component-rating',
    component: DemoRatingPage
  },
  {
    path: '/component-formatted-name',
    name: 'component-formatted-name',
    component: DemoFormattedNamePage
  },
  {
    path: '/component-formatted-phone',
    name: 'component-formatted-phone',
    component: DemoFormattedPhonePage
  },
  {
    path: '/component-formatted-file-size',
    name: 'component-formatted-file-size',
    component: DemoFormattedFileSizePage
  },
  {
    path: '/component-formatted-plural',
    name: 'component-formatted-plural',
    component: DemoFormattedPluralPage
  },
  {
    path: '/component-formatted-percent',
    name: 'component-formatted-percent',
    component: DemoFormattedPercentPage
  },
  {
    path: '/component-formatted-list',
    name: 'component-formatted-list',
    component: DemoFormattedListPage
  },
  {
    path: '/component-formatted-geo',
    name: 'component-formatted-geo',
    component: DemoFormattedGeoPage
  },
  {
    path: '/component-formatted-unit',
    name: 'component-formatted-unit',
    component: DemoFormattedUnitPage
  },
  {
    path: '/component-grid',
    name: 'component-grid',
    component: DemoGridPage
  },
  {
    path: '/component-grid-item',
    name: 'component-grid-item',
    component: DemoGridItemPage
  },
  {
    path: '/component-group',
    name: 'component-group',
    component: DemoGroupPage
  },
  {
    path: '/component-header',
    name: 'component-header',
    component: DemoHeaderPage
  },
  {
    path: '/component-headroom',
    name: 'component-headroom',
    component: DemoHeadroomPage
  },
  {
    path: '/component-horizontal-scroll',
    name: 'component-horizontal-scroll',
    component: DemoHorizontalScrollPage
  },
  {
    path: '/component-icon',
    name: 'component-icon',
    component: DemoIconPage
  },
  {
    path: '/component-image',
    name: 'component-image',
    component: DemoImagePage
  },
  {
    path: '/component-image-crop',
    name: 'component-image-crop',
    component: DemoImageCropPage
  },
  {
    path: '/component-input',
    name: 'component-input',
    component: DemoInputPage
  },
  {
    path: '/component-input-address',
    name: 'component-input-address',
    component: DemoInputAddressPage
  },
  {
    path: '/component-input-code',
    name: 'component-input-code',
    component: DemoInputCodePage
  },
  {
    path: '/component-input-code-item',
    name: 'component-input-code-item',
    component: DemoInputCodeItemPage
  },
  {
    path: '/component-input-country',
    name: 'component-input-country',
    component: DemoInputCountryPage
  },
  {
    path: '/component-input-date',
    name: 'component-input-date',
    component: DemoInputDatePage
  },
  {
    path: '/component-input-time',
    name: 'component-input-time',
    component: DemoInputTimePage
  },
  {
    path: '/component-input-file-dropzone',
    name: 'component-input-file-dropzone',
    component: DemoInputFileDropzonePage
  },
  {
    path: '/component-input-file',
    name: 'component-input-file',
    component: DemoInputFilePage
  },
  {
    path: '/component-input-file-item',
    name: 'component-input-file-item',
    component: DemoInputFileItemPage
  },
  {
    path: '/component-input-image',
    name: 'component-input-image',
    component: DemoInputImagePage
  },
  {
    path: '/component-input-language',
    name: 'component-input-language',
    component: DemoInputLanguagePage
  },
  {
    path: '/component-input-phone',
    name: 'component-input-phone',
    component: DemoInputPhonePage
  },
  {
    path: '/component-input-phone-dial-code',
    name: 'component-input-phone-dial-code',
    component: DemoInputPhoneDialCodePage
  },
  {
    path: '/component-input-place',
    name: 'component-input-place',
    component: DemoInputPlacePage
  },
  {
    path: '/component-input-search',
    name: 'component-input-search',
    component: DemoInputSearchPage
  },
  {
    path: '/component-input-social',
    name: 'component-input-social',
    component: DemoInputSocialPage
  },
  {
    path: '/component-link',
    name: 'component-link',
    component: DemoLinkPage
  },
  {
    path: '/component-list',
    name: 'component-list',
    component: DemoListPage
  },
  {
    path: '/component-list-group',
    name: 'component-list-group',
    component: DemoListGroupPage
  },
  {
    path: '/component-list-item',
    name: 'component-list-item',
    component: DemoListItemPage
  },
  {
    path: '/component-list-menu',
    name: 'component-list-menu',
    component: DemoListMenuPage
  },
  {
    path: '/component-map',
    name: 'component-map',
    component: DemoMapPage
  },
  {
    path: '/component-map-control-geolocation',
    name: 'component-map-control-geolocation',
    component: DemoMapControlGeolocationPage
  },
  {
    path: '/component-map-control-map-type',
    name: 'component-map-control-map-type',
    component: DemoMapControlMapTypePage
  },
  {
    path: '/component-map-controls',
    name: 'component-map-controls',
    component: DemoMapControlsPage
  },
  {
    path: '/component-map-control-scale',
    name: 'component-map-control-scale',
    component: DemoMapControlScalePage
  },
  {
    path: '/component-map-control-zoom',
    name: 'component-map-control-zoom',
    component: DemoMapControlZoomPage
  },
  {
    path: '/component-map-marker',
    name: 'component-map-marker',
    component: DemoMapMarkerPage
  },
  {
    path: '/component-map-overlay',
    name: 'component-map-overlay',
    component: DemoMapOverlayPage
  },
  {
    path: '/component-mask',
    name: 'component-mask',
    component: DemoMaskPage
  },
  {
    path: '/component-modal',
    name: 'component-modal',
    component: DemoModalPage
  },
  {
    path: '/component-menu',
    name: 'component-menu',
    component: DemoMenuPage
  },
  {
    path: '/component-menu-button',
    name: 'component-menu-button',
    component: DemoMenuButtonPage
  },
  {
    path: '/component-menu-chip',
    name: 'component-menu-chip',
    component: DemoMenuChipPage
  },
  {
    path: '/component-menu-country',
    name: 'component-menu-country',
    component: DemoMenuCountryPage
  },
  {
    path: '/component-menu-language',
    name: 'component-menu-language',
    component: DemoMenuLanguagePage
  },
  {
    path: '/component-motion-axis',
    name: 'component-motion-axis',
    component: DemoMotionAxisPage
  },
  {
    path: '/component-motion-fade',
    name: 'component-motion-fade',
    component: DemoMotionFadePage
  },
  {
    path: '/component-motion-flip',
    name: 'component-motion-flip',
    component: DemoMotionFlipPage
  },
  {
    path: '/component-motion-scroll',
    name: 'component-motion-scroll',
    component: DemoMotionScrollPage
  },
  {
    path: '/component-motion-sticky',
    name: 'component-motion-sticky',
    component: DemoMotionStickyPage
  },
  {
    path: '/component-motion-transform',
    name: 'component-motion-transform',
    component: DemoMotionTransformPage
  },
  {
    path: '/component-navigation-item',
    name: 'component-navigation-item',
    component: DemoNavigationItemPage
  },
  {
    path: '/component-navigation-list',
    name: 'component-navigation-list',
    component: DemoNavigationListPage
  },
  {
    path: '/component-navigation-panel',
    name: 'component-navigation-panel',
    component: DemoNavigationPanelPage
  },
  {
    path: '/component-navigation-rail',
    name: 'component-navigation-rail',
    component: DemoNavigationRailPage
  },
  {
    path: '/component-navigation-rail-item',
    name: 'component-navigation-rail-item',
    component: DemoNavigationRailItemPage
  },
  {
    path: '/component-page',
    name: 'component-page',
    component: DemoPagePage
  },
  {
    path: '/component-page-area',
    name: 'component-page-area',
    component: DemoPageAreaPage
  },
  {
    path: '/component-footer',
    name: 'component-footer',
    component: DemoFooterPage
  },
  {
    path: '/component-hero',
    name: 'component-hero',
    component: DemoHeroPage
  },
  {
    path: '/component-social-item',
    name: 'component-social-item',
    component: DemoSocialItemPage
  },
  {
    path: '/component-social-list',
    name: 'component-social-list',
    component: DemoSocialListPage
  },
  {
    path: '/component-page-main',
    name: 'component-page-main',
    component: DemoPageMainPage
  },
  {
    path: '/component-pagination',
    name: 'component-pagination',
    component: DemoPaginationPage
  },
  {
    path: '/component-panel',
    name: 'component-panel',
    component: DemoPanelPage
  },
  {
    path: '/component-placeholder',
    name: 'component-placeholder',
    component: DemoPlaceholderPage
  },
  {
    path: '/component-plate',
    name: 'component-plate',
    component: DemoPlatePage
  },
  {
    path: '/component-progress',
    name: 'component-progress',
    component: DemoProgressPage
  },
  {
    path: '/component-progress-bar',
    name: 'component-progress-bar',
    component: DemoProgressBarPage
  },
  {
    path: '/component-quantity',
    name: 'component-quantity',
    component: DemoQuantityPage
  },
  {
    path: '/component-radio',
    name: 'component-radio',
    component: DemoRadioPage
  },
  {
    path: '/component-result',
    name: 'component-result',
    component: DemoResultPage
  },
  {
    path: '/component-ripple',
    name: 'component-ripple',
    component: DemoRipplePage
  },
  {
    path: '/component-scrollbar',
    name: 'component-scrollbar',
    component: DemoScrollbarPage
  },
  {
    path: '/component-scroll-sticky',
    name: 'component-scroll-sticky',
    component: DemoScrollStickyPage
  },
  {
    path: '/component-section',
    name: 'component-section',
    component: DemoSectionPage
  },
  {
    path: '/component-segment-control',
    name: 'component-segment-control',
    component: DemoSegmentControlPage
  },
  {
    path: '/component-segment-control-item',
    name: 'component-segment-control-item',
    component: DemoSegmentControlItemPage
  },
  {
    path: '/component-selectable-area',
    name: 'component-selectable-area',
    component: DemoSelectableAreaPage
  },
  {
    path: '/component-select',
    name: 'component-select',
    component: DemoSelectPage
  },
  {
    path: '/component-select-value',
    name: 'component-select-value',
    component: DemoSelectValuePage
  },
  {
    path: '/component-selection-card',
    name: 'component-selection-card',
    component: DemoSelectionCardPage
  },
  {
    path: '/component-sidebar',
    name: 'component-sidebar',
    component: DemoSidebarPage
  },
  {
    path: '/component-skeleton',
    name: 'component-skeleton',
    component: DemoSkeletonPage
  },
  {
    path: '/component-skeleton-item',
    name: 'component-skeleton-item',
    component: DemoSkeletonItemPage
  },
  {
    path: '/component-slider',
    name: 'component-slider',
    component: DemoSliderPage
  },
  {
    path: '/component-slider-field',
    name: 'component-slider-field',
    component: DemoSliderFieldPage
  },
  {
    path: '/component-snackbar',
    name: 'component-snackbar',
    component: DemoSnackbarPage
  },
  {
    path: '/component-snackbar-item',
    name: 'component-snackbar-item',
    component: DemoSnackbarItemPage
  },
  {
    path: '/component-snippet',
    name: 'component-snippet',
    component: DemoSnippetPage
  },
  {
    path: '/component-steps',
    name: 'component-steps',
    component: DemoStepsPage
  },
  {
    path: '/component-surface',
    name: 'component-surface',
    component: DemoSurfacePage
  },
  {
    path: '/component-swatch',
    name: 'component-swatch',
    component: DemoSwatchPage
  },
  {
    path: '/component-switch',
    name: 'component-switch',
    component: DemoSwitchPage
  },
  {
    path: '/component-tab-item',
    name: 'component-tab-item',
    component: DemoTabItemPage
  },
  {
    path: '/component-table',
    name: 'component-table',
    component: DemoTablePage
  },
  {
    path: '/component-table-flex',
    name: 'component-table-flex',
    component: DemoTableFlexPage
  },
  {
    path: '/component-table-flex-header-item',
    name: 'component-table-flex-header-item',
    component: DemoTableFlexHeaderItemPage
  },
  {
    path: '/component-table-flex-item',
    name: 'component-table-flex-item',
    component: DemoTableFlexItemPage
  },
  {
    path: '/component-table-flex-record',
    name: 'component-table-flex-record',
    component: DemoTableFlexRecordPage
  },
  {
    path: '/component-table-header-item',
    name: 'component-table-header-item',
    component: DemoTableHeaderItemPage
  },
  {
    path: '/component-table-item',
    name: 'component-table-item',
    component: DemoTableItemPage
  },
  {
    path: '/component-table-record',
    name: 'component-table-record',
    component: DemoTableRecordPage
  },
  {
    path: '/component-tabs',
    name: 'component-tabs',
    component: DemoTabsPage
  },
  {
    path: '/component-tabs-navigation',
    name: 'component-tabs-navigation',
    component: DemoTabsNavigationPage
  },
  {
    path: '/component-tag',
    name: 'component-tag',
    component: DemoTagPage
  },
  {
    path: '/component-textarea',
    name: 'component-textarea',
    component: DemoTextareaPage
  },
  {
    path: '/component-textarea-autosize',
    name: 'component-textarea-autosize',
    component: DemoTextareaAutosizePage
  },
  {
    path: '/component-text-description',
    name: 'component-text-description',
    component: DemoTextDescriptionPage
  },
  {
    path: '/component-text-label',
    name: 'component-text-label',
    component: DemoTextLabelPage
  },
  {
    path: '/component-timeline',
    name: 'component-timeline',
    component: DemoTimelinePage
  },
  {
    path: '/component-time-picker',
    name: 'component-time-picker',
    component: DemoTimePickerPage
  },
  {
    path: '/component-tooltip',
    name: 'component-tooltip',
    component: DemoTooltipPage
  },
  {
    path: '/component-video',
    name: 'component-video',
    component: DemoVideoPage
  },
  {
    path: '/component-window',
    name: 'component-window',
    component: DemoWindowPage
  },
  {
    path: '/cms-authenticated-warning',
    name: 'cms-authenticated-warning',
    component: DemoCmsAuthenticatedWarningPage
  },
  {
    path: '/cms-authorization',
    name: 'cms-authorization',
    component: DemoCmsAuthorizationPage
  },
  {
    path: '/cms-authorization-form',
    name: 'cms-authorization-form',
    component: DemoCmsAuthorizationFormPage
  },
  {
    path: '/cms-navigation',
    name: 'cms-navigation',
    component: DemoCmsNavigationPage
  },
  {
    path: '/cms-password-reset-form',
    name: 'cms-password-reset-form',
    component: DemoCmsPasswordResetFormPage
  },
  {
    path: '/cms-theme-switch',
    name: 'cms-theme-switch',
    component: DemoCmsThemeSwitchPage
  }
]
