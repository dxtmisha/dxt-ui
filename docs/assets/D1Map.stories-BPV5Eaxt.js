import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{i,n as m,r,t as g}from"./D1Map-B18wQMm8.js";import{n as _,t as v}from"./D1MapControlScale-CrmLbJte.js";import{n as y,t as b}from"./D1Skeleton-CPlE4ah8.js";import{n as x,t as S}from"./D1MapControls-CaRQJgCQ.js";import{n as C,t as w}from"./D1MapControlMapType-CW9pa2Z1.js";import{n as T,t as E}from"./D1MapControlZoom-B_0BjBUH.js";import{n as D,t as O}from"./D1MapMarker-Ctivncvj.js";import{n as k,t as A}from"./D1MapOverlay-B7XDYd0u.js";var j,M,N,P;function F(){return(F=e((()=>{c(),i(),j=[{name:`ariaLabel`,type:`string`},{name:`aspectRatio`,type:`string`,option:[`wide`,`standard`,`square`,`auto`]},{name:`bordered`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`center`,type:`MapCoordinates`},{name:`circles`,type:`readonly MapCircleItem[]`},{name:`clientOnly`,type:`boolean`},{name:`controlsDirection`,type:`string`,option:[`vertical`,`horizontal`]},{name:`controlsMode`,type:`string`,option:[`custom`,`native`]},{name:`controlsPosition`,type:`string`,option:[`topStart`,`topEnd`,`bottomStart`,`bottomEnd`]},{name:`disabled`,type:`boolean`},{name:`elevated`,type:`boolean`},{name:`error`,type:`boolean`},{name:`errorMessage`,type:`string`},{name:`geolocation`,type:`MapGeolocationContract`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconEmpty`,type:`IconValue`},{name:`iconError`,type:`IconValue`},{name:`interactive`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`mapControlGeolocationAttrs`,type:`ConstrBind<MapControlGeolocationProps>`},{name:`mapControlMapTypeAttrs`,type:`ConstrBind<MapControlMapTypeProps>`},{name:`mapControlsAttrs`,type:`ConstrBind<MapControlsProps>`},{name:`mapControlScaleAttrs`,type:`ConstrBind<MapControlScaleProps>`},{name:`mapControlSearchAttrs`,type:`ConstrBind<MapControlSearchProps>`},{name:`mapControlZoomAttrs`,type:`ConstrBind<MapControlZoomProps>`},{name:`mapId`,type:`string`},{name:`mapStyle`,type:`string`},{name:`mapType`,type:`string`,option:[`roadmap`,`satellite`,`hybrid`,`terrain`]},{name:`mapView`,type:`MapViewAny`},{name:`markers`,type:`readonly MapMarkerItem[]`},{name:`maxZoom`,type:`number`},{name:`minZoom`,type:`number`},{name:`modelCenter`,type:`MapCoordinates`},{name:`modelMapType`,type:`string`,option:[`roadmap`,`satellite`,`hybrid`,`terrain`]},{name:`modelZoom`,type:`string`,option:[`world`,`continent`,`country`,`region`,`city`,`district`,`street`,`building`]},{name:`moveMarkerOnClick`,type:`boolean`},{name:`nativeControls`,type:`MapControlsOptions`},{name:`onUpdate:center`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:mapType`,type:`ModelUpdateHandler<MapType>`},{name:`onUpdate:modelCenter`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:modelMapType`,type:`ModelUpdateHandler<MapType>`},{name:`onUpdate:modelZoom`,type:`ModelUpdateHandler<MapZoom>`},{name:`onUpdate:zoom`,type:`ModelUpdateHandler<MapZoom>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`polygons`,type:`readonly MapPolygonItem[]`},{name:`polylines`,type:`readonly MapPolylineItem[]`},{name:`provider`,type:`string`,option:[`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`,`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`]},{name:`providerCountryCode`,type:`string`},{name:`rounded`,type:`string`,option:[`none`,`sm`,`md`,`lg`,`xl`]},{name:`scalePosition`,type:`string`,option:[`topStart`,`topEnd`,`bottomStart`,`bottomEnd`]},{name:`searchPlaceholder`,type:`string`},{name:`searchPosition`,type:`string`,option:[`topStart`,`topEnd`,`bottomStart`,`bottomEnd`]},{name:`showControls`,type:`boolean`},{name:`showFitMarkers`,type:`boolean`},{name:`showFullscreen`,type:`boolean`},{name:`showGeolocation`,type:`boolean`},{name:`showMainMarker`,type:`boolean`},{name:`showMapType`,type:`boolean`},{name:`showScale`,type:`boolean`},{name:`showSearch`,type:`boolean`},{name:`showZoom`,type:`boolean`},{name:`tabindex`,type:`number`},{name:`textLoading`,type:`TextValue`},{name:`textMap`,type:`TextValue`},{name:`textMapEmpty`,type:`TextValue`},{name:`textMapError`,type:`TextValue`},{name:`textRetry`,type:`TextValue`},{name:`theme`,type:`string`,option:[`light`,`dark`]},{name:`zoom`,type:`string`,option:[`world`,`continent`,`country`,`region`,`city`,`district`,`street`,`building`]}],M=[{name:`bottomEnd`,description:`Bottom-end corner custom controls slot / Слот пользовательских контролов в нижнем конечном углу`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`bottomStart`,description:`Bottom-start corner custom controls slot / Слот пользовательских контролов в нижнем начальном углу`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`controls`,description:`Full custom controls layer replacing built-in auto controls / Полностью пользовательский слой элементов управления`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`default`,description:`Default slot for declarative MapMarker, MapOverlay, MapControls, and custom overlays / Основной слот для MapMarker, MapOverlay, MapControls и пользовательского содержимого`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`empty`,description:`Custom empty state slot / Пользовательский слот пустого состояния`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`error`,description:`Custom error state slot / Пользовательский слот ошибки`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`loading`,description:`Custom loading state slot / Пользовательский слот загрузки`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`overlay`,description:`Persistent overlay slot rendered above the canvas / Постоянный оверлей поверх карты`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`topEnd`,description:`Top-end corner custom controls slot / Слот пользовательских контролов в верхнем конечном углу`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]},{name:`topStart`,description:`Top-start corner custom controls slot / Слот пользовательских контролов в верхнем начальном углу`,properties:[{name:`props`,type:`(MapSlotData) | undefined`}]}],N=[{name:`click`,description:`Emitted when user clicks on the map / Событие клика по карте`,properties:[{name:`event`,type:`MapClickEvent`}]},{name:`error`,description:`Emitted on map initialization or geolocation error / Событие ошибки карты или геолокации`,properties:[{name:`event`,type:`MapErrorEvent`}]},{name:`fullscreenChange`,description:`Emitted when fullscreen state changes / Событие изменения полноэкранного режима`,properties:[{name:`fullscreen`,type:`boolean`}]},{name:`locate`,description:`Emitted when geolocation succeeds / Событие определения геолокации`,properties:[{name:`event`,type:`MapGeolocationEvent`}]},{name:`mapTypeChange`,description:`Emitted when base map layer type changes / Событие изменения типа базового слоя`,properties:[{name:`mapType`,type:`MapType`}]},{name:`markerClick`,description:`Emitted when any marker is clicked / Событие клика по метке`,properties:[{name:`event`,type:`MapMarkerEvent`}]},{name:`markerDragEnd`,description:`Emitted when any draggable marker drag ends / Событие завершения перетаскивания метки`,properties:[{name:`event`,type:`MapMarkerEvent`}]},{name:`moveEnd`,description:`Emitted when map viewport movement completes / Событие завершения перемещения области просмотра`,properties:[{name:`state`,type:`MapViewportState`}]},{name:`ready`,description:`Emitted when map finishes initial rendering / Событие готовности карты`,properties:[{name:`mapView`,type:`MapViewAny`}]},{name:`searchSelect`,description:`Emitted when a place is selected in the built-in MapControlSearch / Событие выбора места во встроенном поиске по карте`,properties:[{name:`event`,type:`InputPlaceSelectEvent`}]},{name:`update:center`,description:`Update center event/ Событие обновления центра`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:mapType`,description:`Update map type event/ Событие обновления типа карты`,properties:[{name:`value`,type:`MapType`}]},{name:`update:modelCenter`,description:`Update model center event/ Событие обновления центра модели`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:modelMapType`,description:`Update model map type event/ Событие обновления типа карты модели`,properties:[{name:`value`,type:`MapType`}]},{name:`update:modelZoom`,description:`Update model zoom event/ Событие обновления масштаба модели`,properties:[{name:`value`,type:`MapZoom`}]},{name:`update:zoom`,description:`Update zoom event/ Событие обновления масштаба`,properties:[{name:`value`,type:`MapZoom`}]},{name:`zoomChange`,description:`Emitted when zoom level changes / Событие изменения масштаба`,properties:[{name:`zoom`,type:`number`}]}],P={component:`Map`,props:j,slots:M,events:N,defaults:r,wikiDesign:l}})))()}var I;function L(){return(L=e((()=>{f(),o(),F(),I=new d(P.component,P.props,P.defaults,P.wikiDesign,s,u)})))()}var R=t({Map:()=>W,MapAspectRatio:()=>q,MapDeclarativeControls:()=>G,MapExposeApi:()=>Y,MapModularComposition:()=>K,MapSlots:()=>J,MapTestStatesAndModes:()=>X,__namedExportsOrder:()=>Z,default:()=>U}),z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{p(),m(),L(),x(),T(),C(),_(),D(),k(),y(),h(),a(),{expect:z,within:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Map`,component:g,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},W={render:e=>({components:{D1Map:g},setup:()=>({args:e}),template:`
      <D1Map v-bind="args" :center="args.center ?? { latitude: 16.0544, longitude: 108.2022 }" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-map`);await z(t).toBeInTheDocument(),await z(t).toHaveAttribute(`role`,`region`)}},G={name:`Декларативные контролы и слои`,render:()=>({components:{D1Map:g},setup(){let e=(e,t)=>{let n,h=!1,p={...e},a=t,u=`roadmap`,d=new globalThis.Map,f=new globalThis.Map,l=()=>{n&&(n.textContent=`MapView | `+u+` | z=`+a+` | markers=`+d.size+` | overlays=`+f.size)};return{getElement:()=>n,setElement:async e=>{n=e,l()},isReady:()=>h,render:async()=>{h=!0,l()},destroy:()=>{h=!1},resize:()=>{},getCenter:()=>p,setCenter:e=>{p={...e},l()},getZoomNumber:()=>a,setZoom:e=>{a=Number(e),l()},zoomIn:(e=1)=>{a+=e,l()},zoomOut:(e=1)=>{a-=e,l()},getMapType:()=>u,setMapType:e=>{u=e,l()},getBounds:()=>void 0,flyTo:(e,t)=>{p={...e},t!==void 0&&(a=Number(t)),l()},panTo:e=>{p={...e},l()},fitBounds:()=>{},fitMarkers:()=>{},onClick:()=>()=>{},onMoveEnd:()=>()=>{},onZoomChange:()=>()=>{},addMarker:async(e,t)=>{let n=t?.id??`marker-`+(d.size+1);return d.set(n,{position:e,title:t?.title}),l(),n},getMarker:e=>d.has(e)?{openPopup:()=>{}}:void 0,updateMarker:(e,t)=>{let n=d.get(e);n&&t.position&&(n.position=t.position)},removeMarker:e=>{d.delete(e),l()},addPolyline:(e,t)=>{let n=t?.id??`polyline-`+(f.size+1);return f.set(n,`polyline`),l(),{id:n,remove:()=>{f.delete(n),l()}}},addPolygon:(e,t)=>{let n=t?.id??`polygon-`+(f.size+1);return f.set(n,`polygon`),l(),{id:n,remove:()=>{f.delete(n),l()}}},addCircle:(e,t,n)=>{let h=n?.id??`circle-`+(f.size+1);return f.set(h,`circle`),l(),{id:h,remove:()=>{f.delete(h),l()}}}}},t={latitude:16.0544,longitude:108.2022};return{center:t,mapView:e(t,13),markers:[{id:`danang-bridge`,coordinates:{latitude:16.0611,longitude:108.2275},title:`Dragon Bridge`},{id:`my-khe`,coordinates:{latitude:16.0596,longitude:108.2456},title:`My Khe Beach`}],circles:[{id:`service-zone`,center:t,radius:1500}]}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Map
            :map-view="mapView"
            :center="center"
            :zoom="13"
            show-controls
            show-zoom
            show-geolocation
            show-map-type
            show-scale
            show-fullscreen
            show-fit-markers
            :markers="markers"
            :circles="circles"
            data-testid="map-declarative"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e).getByTestId(`map-declarative`);await z(t).toHaveAttribute(`role`,`region`),await H(async()=>{await z(t.querySelector(`.d1-map__controls`)).toBeInTheDocument(),await z(t.querySelector(`.d1-map__canvas`)).toHaveTextContent(`markers=2`),await z(t.querySelector(`.d1-map__canvas`)).toHaveTextContent(`overlays=1`)})}},K={name:`Модульная композиция в слотах`,render:()=>({components:{D1Map:g,D1MapControls:S,D1MapControlZoom:E,D1MapControlMapType:w,D1MapControlScale:v,D1MapMarker:O,D1MapOverlay:A},setup(){let e={latitude:10.7769,longitude:106.7009},t=n(12),h=n(`roadmap`),p=!1,a,u=new Set,d=new Set,f=()=>{a&&(a.textContent=`Composed Map | `+h.value+` | z=`+t.value+` | markers=`+u.size+` | overlays=`+d.size)};return{center:e,zoom:t,mapType:h,mapView:{getElement:()=>a,setElement:async e=>{a=e,f()},isReady:()=>p,render:async()=>{p=!0,f()},destroy:()=>{p=!1},resize:()=>{},getCenter:()=>e,setCenter:()=>{},getZoomNumber:()=>t.value,setZoom:e=>{t.value=Number(e),f()},zoomIn:(e=1)=>{t.value+=e,f()},zoomOut:(e=1)=>{t.value-=e,f()},getMapType:()=>h.value,setMapType:e=>{h.value=e,f()},getBounds:()=>void 0,flyTo:()=>{},panTo:()=>{},fitBounds:()=>{},fitMarkers:()=>{},onClick:()=>()=>{},onMoveEnd:()=>()=>{},onZoomChange:()=>()=>{},addMarker:async(e,t)=>{let n=t?.id??`slot-marker`;return u.add(n),f(),n},getMarker:e=>u.has(e)?{openPopup:()=>{}}:void 0,updateMarker:()=>{},removeMarker:e=>{u.delete(e),f()},addPolyline:(e,t)=>{let n=t?.id??`slot-line`;return d.add(n),f(),{id:n,remove:()=>{d.delete(n),f()}}},addPolygon:()=>({id:`polygon`,remove:()=>{}}),addCircle:()=>({id:`circle`,remove:()=>{}})},routePoints:[{latitude:10.7769,longitude:106.7009},{latitude:10.7825,longitude:106.7052}]}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Map
            v-model:zoom="zoom"
            v-model:map-type="mapType"
            :map-view="mapView"
            :center="center"
            :show-controls="false"
            data-testid="map-modular"
          >
            <D1MapMarker id="saigon-hq" :coordinates="center" title="Saigon HQ" />
            <D1MapOverlay id="saigon-route" type="polyline" :points="routePoints" />
            <D1MapControls position="topEnd" direction="vertical">
              <D1MapControlZoom show-level />
              <D1MapControlMapType mode="buttons" :types="['roadmap', 'satellite']" />
            </D1MapControls>
            <D1MapControls position="bottomStart">
              <D1MapControlScale unit="metric" />
            </D1MapControls>
          </D1Map>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e).getByTestId(`map-modular`);await H(async()=>{await z(t.querySelector(`.d1-map__canvas`)).toHaveTextContent(`markers=1`),await z(t.querySelector(`.d1-map__canvas`)).toHaveTextContent(`overlays=1`)})}},q={name:`Соотношения сторон`,render:()=>({components:{D1Map:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">wide (16 / 9)</div>
            <D1Map aspect-ratio="wide" data-testid="map-aspect-wide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">standard (4 / 3)</div>
            <D1Map aspect-ratio="standard" data-testid="map-aspect-standard" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">square (1 / 1)</div>
            <D1Map aspect-ratio="square" data-testid="map-aspect-square" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e);await z(t.getByTestId(`map-aspect-wide`)).toHaveClass(`d1-map--aspectRatio--wide`),await z(t.getByTestId(`map-aspect-standard`)).toHaveClass(`d1-map--aspectRatio--standard`),await z(t.getByTestId(`map-aspect-square`)).toHaveClass(`d1-map--aspectRatio--square`)}},J={name:`Угловые слоты, оверлей и состояния`,render:()=>({components:{D1Map:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :show-controls="false" data-testid="map-slots-empty">
              <template #topStart>
                <span class="wiki-storybook-card">TopStart Slot</span>
              </template>
              <template #overlay>
                <span class="wiki-storybook-card">Overlay Slot</span>
              </template>
              <template #empty>
                <span class="wiki-storybook-card">Custom Empty Slot</span>
              </template>
            </D1Map>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e).getByTestId(`map-slots-empty`);await z(t.querySelector(`.d1-map__controlsTopStart`)).toHaveTextContent(`TopStart Slot`),await z(t.querySelector(`.d1-map__overlay`)).toHaveTextContent(`Overlay Slot`),await z(t.querySelector(`.d1-map__empty`)).toHaveTextContent(`Custom Empty Slot`)}},Y={name:`Экспортируемый императивный API`,render:()=>({components:{D1Map:g},setup(){let e=n(),t=n(`12`),h=n(`roadmap`),p={latitude:21.0285,longitude:105.8542},a=!1,u=12,d=`roadmap`;return{mapReference:e,zoomSnapshot:t,layerSnapshot:h,center:p,mapView:{getElement:()=>void 0,setElement:async()=>{},isReady:()=>a,render:async()=>{a=!0},destroy:()=>{a=!1},resize:()=>{},getCenter:()=>p,setCenter:()=>{},getZoomNumber:()=>u,setZoom:e=>{u=Number(e)},zoomIn:(e=1)=>{u+=e},zoomOut:(e=1)=>{u-=e},getMapType:()=>d,setMapType:e=>{d=e},getBounds:()=>void 0,flyTo:()=>{},panTo:()=>{},fitBounds:()=>{},fitMarkers:()=>{},onClick:()=>()=>{},onMoveEnd:()=>()=>{},onZoomChange:()=>()=>{},addMarker:async()=>`marker-1`,getMarker:()=>void 0,updateMarker:()=>{},removeMarker:()=>{},addPolyline:()=>({id:`polyline`,remove:()=>{}}),addPolygon:()=>({id:`polygon`,remove:()=>{}}),addCircle:()=>({id:`circle`,remove:()=>{}})},triggerZoomIn:()=>{e.value?.zoomIn(2),t.value=String(e.value?.zoom??``)},switchSatellite:()=>{e.value?.setMapType(`satellite`),h.value=String(e.value?.mapType??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map
              ref="mapReference"
              :map-view="mapView"
              :center="center"
              :zoom="12"
              data-testid="map-expose"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="button-expose-zoom" @click="triggerZoomIn">
              zoomIn(2)
            </button>
            <button type="button" class="wiki-storybook-button" data-testid="button-expose-layer" @click="switchSatellite">
              setMapType("satellite")
            </button>
            <span class="wiki-storybook-card" data-testid="expose-zoom">{{ zoomSnapshot }}</span>
            <span class="wiki-storybook-card" data-testid="expose-layer">{{ layerSnapshot }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e);await t(`Invoke exposed zoomIn and setMapType`,async()=>{await V.click(n.getByTestId(`button-expose-zoom`)),await V.click(n.getByTestId(`button-expose-layer`))}),await z(n.getByTestId(`expose-zoom`)).toHaveTextContent(`14`),await z(n.getByTestId(`expose-layer`)).toHaveTextContent(`satellite`)}},X={name:`Тест: Пустое, ошибка, загрузка, отключённое, нативный режим и скелетон`,render:()=>({components:{D1Map:g,D1Skeleton:b},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">empty</div>
            <D1Map data-testid="map-state-empty" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">error</div>
            <D1Map error error-message="Map provider failed" data-testid="map-state-error" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">loading</div>
            <D1Map loading data-testid="map-state-loading" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Map disabled data-testid="map-state-disabled" />
          </div>
          <D1Skeleton :active="true">
            <div class="wiki-storybook-item wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label">isSkeleton</div>
              <D1Map is-skeleton data-testid="map-state-skeleton" />
            </div>
          </D1Skeleton>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e);await z(t.getByTestId(`map-state-empty`).querySelector(`.d1-map__empty`)).toBeInTheDocument(),await z(t.getByTestId(`map-state-error`).querySelector(`.d1-map__error`)).toHaveTextContent(`Map provider failed`),await z(t.getByTestId(`map-state-loading`).querySelector(`.d1-map__loading`)).toBeInTheDocument(),await z(t.getByTestId(`map-state-disabled`)).toHaveClass(`d1-map--disabled`),await z(t.getByTestId(`map-state-disabled`)).toHaveAttribute(`aria-disabled`,`true`),await z(t.getByTestId(`map-state-skeleton`)).toHaveClass(`d1-map--skeleton`)}},Z=[`Map`,`MapDeclarativeControls`,`MapModularComposition`,`MapAspectRatio`,`MapSlots`,`MapExposeApi`,`MapTestStatesAndModes`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Map },
    setup: () => ({ args }),
    template: \`
      <D1Map v-bind="args" :center="args.center ?? { latitude: 16.0544, longitude: 108.2022 }" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-map')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'region')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Декларативные контролы и слои',
  render: () => ({
    components: { D1Map },
    setup() {
      const createMockMapView = (initialCenter: MapCoordinates, initialZoom: number): MapViewAny => {
        let hostElement: HTMLElement | undefined
        let ready = false
        let currentCenter: MapCoordinates = { ...initialCenter }
        let currentZoom = initialZoom
        let currentMapType: MapType = 'roadmap'
        const markerStore = new globalThis.Map<string, { position: MapCoordinates, title?: string }>()
        const overlayStore = new globalThis.Map<string, string>()

        const paint = () => {
          if (!hostElement) {
            return
          }
          hostElement.textContent = 'MapView | ' + currentMapType + ' | z=' + currentZoom + ' | markers=' + markerStore.size + ' | overlays=' + overlayStore.size
        }

        const view = {
          getElement: () => hostElement,
          setElement: async (element: HTMLElement) => {
            hostElement = element
            paint()
          },
          isReady: () => ready,
          render: async () => {
            ready = true
            paint()
          },
          destroy: () => {
            ready = false
          },
          resize: () => {},
          getCenter: () => currentCenter,
          setCenter: (nextCenter: MapCoordinates) => {
            currentCenter = { ...nextCenter }
            paint()
          },
          getZoomNumber: () => currentZoom,
          setZoom: (nextZoom: number) => {
            currentZoom = Number(nextZoom)
            paint()
          },
          zoomIn: (step = 1) => {
            currentZoom += step
            paint()
          },
          zoomOut: (step = 1) => {
            currentZoom -= step
            paint()
          },
          getMapType: () => currentMapType,
          setMapType: (nextMapType: MapType) => {
            currentMapType = nextMapType
            paint()
          },
          getBounds: () => undefined,
          flyTo: (nextCenter: MapCoordinates, nextZoom?: number) => {
            currentCenter = { ...nextCenter }
            if (nextZoom !== undefined) {
              currentZoom = Number(nextZoom)
            }
            paint()
          },
          panTo: (nextCenter: MapCoordinates) => {
            currentCenter = { ...nextCenter }
            paint()
          },
          fitBounds: () => {},
          fitMarkers: () => {},
          onClick: () => () => {},
          onMoveEnd: () => () => {},
          onZoomChange: () => () => {},
          addMarker: async (position: MapCoordinates, options?: MapMarkerOptions) => {
            const identifier = options?.id ?? 'marker-' + (markerStore.size + 1)
            markerStore.set(identifier, { position, title: options?.title })
            paint()
            return identifier
          },
          getMarker: (identifier: string) => markerStore.has(identifier) ? { openPopup: () => {} } : undefined,
          updateMarker: (identifier: string, update: { position?: MapCoordinates }) => {
            const existing = markerStore.get(identifier)
            if (existing && update.position) {
              existing.position = update.position
            }
          },
          removeMarker: (identifier: string) => {
            markerStore.delete(identifier)
            paint()
          },
          addPolyline: (_points: readonly MapCoordinates[], options?: { id?: string }): MapOverlayHandle => {
            const identifier = options?.id ?? 'polyline-' + (overlayStore.size + 1)
            overlayStore.set(identifier, 'polyline')
            paint()
            return {
              id: identifier,
              remove: () => {
                overlayStore.delete(identifier)
                paint()
              }
            }
          },
          addPolygon: (_points: readonly MapCoordinates[], options?: { id?: string }): MapOverlayHandle => {
            const identifier = options?.id ?? 'polygon-' + (overlayStore.size + 1)
            overlayStore.set(identifier, 'polygon')
            paint()
            return {
              id: identifier,
              remove: () => {
                overlayStore.delete(identifier)
                paint()
              }
            }
          },
          addCircle: (_center: MapCoordinates, _radius: number, options?: { id?: string }): MapOverlayHandle => {
            const identifier = options?.id ?? 'circle-' + (overlayStore.size + 1)
            overlayStore.set(identifier, 'circle')
            paint()
            return {
              id: identifier,
              remove: () => {
                overlayStore.delete(identifier)
                paint()
              }
            }
          }
        }
        return view as unknown as MapViewAny
      }
      const center: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
      const mapView = createMockMapView(center, 13)
      const markers = [
        { id: 'danang-bridge', coordinates: { latitude: 16.0611, longitude: 108.2275 }, title: 'Dragon Bridge' },
        { id: 'my-khe', coordinates: { latitude: 16.0596, longitude: 108.2456 }, title: 'My Khe Beach' }
      ]
      const circles = [
        { id: 'service-zone', center, radius: 1500 }
      ]
      return { center, mapView, markers, circles }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Map
            :map-view="mapView"
            :center="center"
            :zoom="13"
            show-controls
            show-zoom
            show-geolocation
            show-map-type
            show-scale
            show-fullscreen
            show-fit-markers
            :markers="markers"
            :circles="circles"
            data-testid="map-declarative"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('map-declarative')
    await expect(root).toHaveAttribute('role', 'region')
    await waitFor(async () => {
      await expect(root.querySelector('.d1-map__controls')).toBeInTheDocument()
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('markers=2')
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('overlays=1')
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Модульная композиция в слотах',
  render: () => ({
    components: { D1Map, D1MapControls, D1MapControlZoom, D1MapControlMapType, D1MapControlScale, D1MapMarker, D1MapOverlay },
    setup() {
      const center: MapCoordinates = { latitude: 10.7769, longitude: 106.7009 }
      const zoom = ref(12)
      const mapType = ref<MapType>('roadmap')
      let ready = false
      let hostElement: HTMLElement | undefined
      const markerIds = new Set<string>()
      const overlayIds = new Set<string>()
      const paint = () => {
        if (hostElement) {
          hostElement.textContent = 'Composed Map | ' + mapType.value + ' | z=' + zoom.value + ' | markers=' + markerIds.size + ' | overlays=' + overlayIds.size
        }
      }
      const mapView = {
        getElement: () => hostElement,
        setElement: async (element: HTMLElement) => {
          hostElement = element
          paint()
        },
        isReady: () => ready,
        render: async () => {
          ready = true
          paint()
        },
        destroy: () => {
          ready = false
        },
        resize: () => {},
        getCenter: () => center,
        setCenter: () => {},
        getZoomNumber: () => zoom.value,
        setZoom: (nextZoom: number) => {
          zoom.value = Number(nextZoom)
          paint()
        },
        zoomIn: (step = 1) => {
          zoom.value += step
          paint()
        },
        zoomOut: (step = 1) => {
          zoom.value -= step
          paint()
        },
        getMapType: () => mapType.value,
        setMapType: (nextMapType: MapType) => {
          mapType.value = nextMapType
          paint()
        },
        getBounds: () => undefined,
        flyTo: () => {},
        panTo: () => {},
        fitBounds: () => {},
        fitMarkers: () => {},
        onClick: () => () => {},
        onMoveEnd: () => () => {},
        onZoomChange: () => () => {},
        addMarker: async (_position: MapCoordinates, options?: MapMarkerOptions) => {
          const identifier = options?.id ?? 'slot-marker'
          markerIds.add(identifier)
          paint()
          return identifier
        },
        getMarker: (identifier: string) => markerIds.has(identifier) ? { openPopup: () => {} } : undefined,
        updateMarker: () => {},
        removeMarker: (identifier: string) => {
          markerIds.delete(identifier)
          paint()
        },
        addPolyline: (_points: readonly MapCoordinates[], options?: { id?: string }): MapOverlayHandle => {
          const identifier = options?.id ?? 'slot-line'
          overlayIds.add(identifier)
          paint()
          return {
            id: identifier,
            remove: () => {
              overlayIds.delete(identifier)
              paint()
            }
          }
        },
        addPolygon: (): MapOverlayHandle => ({ id: 'polygon', remove: () => {} }),
        addCircle: (): MapOverlayHandle => ({ id: 'circle', remove: () => {} })
      } as unknown as MapViewAny
      const routePoints: MapCoordinates[] = [
        { latitude: 10.7769, longitude: 106.7009 },
        { latitude: 10.7825, longitude: 106.7052 }
      ]
      return { center, zoom, mapType, mapView, routePoints }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1Map
            v-model:zoom="zoom"
            v-model:map-type="mapType"
            :map-view="mapView"
            :center="center"
            :show-controls="false"
            data-testid="map-modular"
          >
            <D1MapMarker id="saigon-hq" :coordinates="center" title="Saigon HQ" />
            <D1MapOverlay id="saigon-route" type="polyline" :points="routePoints" />
            <D1MapControls position="topEnd" direction="vertical">
              <D1MapControlZoom show-level />
              <D1MapControlMapType mode="buttons" :types="['roadmap', 'satellite']" />
            </D1MapControls>
            <D1MapControls position="bottomStart">
              <D1MapControlScale unit="metric" />
            </D1MapControls>
          </D1Map>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('map-modular')
    await waitFor(async () => {
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('markers=1')
      await expect(root.querySelector('.d1-map__canvas')).toHaveTextContent('overlays=1')
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Соотношения сторон',
  render: () => ({
    components: { D1Map },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">wide (16 / 9)</div>
            <D1Map aspect-ratio="wide" data-testid="map-aspect-wide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">standard (4 / 3)</div>
            <D1Map aspect-ratio="standard" data-testid="map-aspect-standard" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">square (1 / 1)</div>
            <D1Map aspect-ratio="square" data-testid="map-aspect-square" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('map-aspect-wide')).toHaveClass('d1-map--aspectRatio--wide')
    await expect(canvas.getByTestId('map-aspect-standard')).toHaveClass('d1-map--aspectRatio--standard')
    await expect(canvas.getByTestId('map-aspect-square')).toHaveClass('d1-map--aspectRatio--square')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Угловые слоты, оверлей и состояния',
  render: () => ({
    components: { D1Map },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :show-controls="false" data-testid="map-slots-empty">
              <template #topStart>
                <span class="wiki-storybook-card">TopStart Slot</span>
              </template>
              <template #overlay>
                <span class="wiki-storybook-card">Overlay Slot</span>
              </template>
              <template #empty>
                <span class="wiki-storybook-card">Custom Empty Slot</span>
              </template>
            </D1Map>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('map-slots-empty')
    await expect(root.querySelector('.d1-map__controlsTopStart')).toHaveTextContent('TopStart Slot')
    await expect(root.querySelector('.d1-map__overlay')).toHaveTextContent('Overlay Slot')
    await expect(root.querySelector('.d1-map__empty')).toHaveTextContent('Custom Empty Slot')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемый императивный API',
  render: () => ({
    components: { D1Map },
    setup() {
      const mapReference = ref<MapExpose>()
      const zoomSnapshot = ref('12')
      const layerSnapshot = ref('roadmap')
      const center: MapCoordinates = { latitude: 21.0285, longitude: 105.8542 }
      let ready = false
      let currentZoom = 12
      let currentMapType: MapType = 'roadmap'
      const mapView = {
        getElement: () => undefined,
        setElement: async () => {},
        isReady: () => ready,
        render: async () => { ready = true },
        destroy: () => { ready = false },
        resize: () => {},
        getCenter: () => center,
        setCenter: () => {},
        getZoomNumber: () => currentZoom,
        setZoom: (nextZoom: number) => { currentZoom = Number(nextZoom) },
        zoomIn: (step = 1) => { currentZoom += step },
        zoomOut: (step = 1) => { currentZoom -= step },
        getMapType: () => currentMapType,
        setMapType: (nextMapType: MapType) => { currentMapType = nextMapType },
        getBounds: () => undefined,
        flyTo: () => {},
        panTo: () => {},
        fitBounds: () => {},
        fitMarkers: () => {},
        onClick: () => () => {},
        onMoveEnd: () => () => {},
        onZoomChange: () => () => {},
        addMarker: async () => 'marker-1',
        getMarker: () => undefined,
        updateMarker: () => {},
        removeMarker: () => {},
        addPolyline: (): MapOverlayHandle => ({ id: 'polyline', remove: () => {} }),
        addPolygon: (): MapOverlayHandle => ({ id: 'polygon', remove: () => {} }),
        addCircle: (): MapOverlayHandle => ({ id: 'circle', remove: () => {} })
      } as unknown as MapViewAny
      const triggerZoomIn = () => {
        mapReference.value?.zoomIn(2)
        zoomSnapshot.value = String(mapReference.value?.zoom ?? '')
      }
      const switchSatellite = () => {
        mapReference.value?.setMapType('satellite')
        layerSnapshot.value = String(mapReference.value?.mapType ?? '')
      }
      return { mapReference, zoomSnapshot, layerSnapshot, center, mapView, triggerZoomIn, switchSatellite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map
              ref="mapReference"
              :map-view="mapView"
              :center="center"
              :zoom="12"
              data-testid="map-expose"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="button-expose-zoom" @click="triggerZoomIn">
              zoomIn(2)
            </button>
            <button type="button" class="wiki-storybook-button" data-testid="button-expose-layer" @click="switchSatellite">
              setMapType("satellite")
            </button>
            <span class="wiki-storybook-card" data-testid="expose-zoom">{{ zoomSnapshot }}</span>
            <span class="wiki-storybook-card" data-testid="expose-layer">{{ layerSnapshot }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Invoke exposed zoomIn and setMapType', async () => {
      await userEvent.click(canvas.getByTestId('button-expose-zoom'))
      await userEvent.click(canvas.getByTestId('button-expose-layer'))
    })
    await expect(canvas.getByTestId('expose-zoom')).toHaveTextContent('14')
    await expect(canvas.getByTestId('expose-layer')).toHaveTextContent('satellite')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустое, ошибка, загрузка, отключённое, нативный режим и скелетон',
  render: () => ({
    components: { D1Map, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">empty</div>
            <D1Map data-testid="map-state-empty" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">error</div>
            <D1Map error error-message="Map provider failed" data-testid="map-state-error" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">loading</div>
            <D1Map loading data-testid="map-state-loading" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Map disabled data-testid="map-state-disabled" />
          </div>
          <D1Skeleton :active="true">
            <div class="wiki-storybook-item wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label">isSkeleton</div>
              <D1Map is-skeleton data-testid="map-state-skeleton" />
            </div>
          </D1Skeleton>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('map-state-empty').querySelector('.d1-map__empty')).toBeInTheDocument()
    await expect(canvas.getByTestId('map-state-error').querySelector('.d1-map__error')).toHaveTextContent('Map provider failed')
    await expect(canvas.getByTestId('map-state-loading').querySelector('.d1-map__loading')).toBeInTheDocument()
    await expect(canvas.getByTestId('map-state-disabled')).toHaveClass('d1-map--disabled')
    await expect(canvas.getByTestId('map-state-disabled')).toHaveAttribute('aria-disabled', 'true')
    await expect(canvas.getByTestId('map-state-skeleton')).toHaveClass('d1-map--skeleton')
  }
}`,...X.parameters?.docs?.source}}}})))()}export{Y as a,Q as c,G as i,I as l,W as n,K as o,q as r,J as s,R as t,L as u};