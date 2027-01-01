import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as u,vi as h,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{n as p,t as m}from"./D1Map-CsiiF5z5.js";import{i,n as g,r as _,t as v}from"./D1MapMarker-CNXRWVM7.js";var y,b,x,S;function C(){return(C=n((()=>{c(),i(),y=[{name:`color`,type:`string`},{name:`coordinates`,type:`MapCoordinates`},{name:`description`,type:`string`},{name:`draggable`,type:`boolean`},{name:`icon`,type:`MapMarkerIcon`},{name:`id`,type:`string`},{name:`label`,type:`string`},{name:`modelCoordinates`,type:`MapCoordinates`},{name:`onUpdate:coordinates`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:modelCoordinates`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`openPopup`,type:`boolean`},{name:`title`,type:`string`},{name:`zIndex`,type:`number`}],b=[],x=[{name:`click`,description:`Emitted when the marker is clicked / Событие клика по метке`,properties:[{name:`event`,type:`MapMarkerEvent`}]},{name:`dragEnd`,description:`Emitted when dragging the marker completes / Событие завершения перетаскивания метки`,properties:[{name:`event`,type:`MapMarkerEvent`}]},{name:`update:coordinates`,description:`Update coordinates event/ Событие обновления координат`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:modelCoordinates`,description:`Update model coordinates event/ Событие обновления координат модели`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]}],S={component:`MapMarker`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,t)})))()}var E=r({MapMarker:()=>M,MapMarkerDeclarative:()=>N,MapMarkerTestStandaloneAndExpose:()=>P,__namedExportsOrder:()=>F,default:()=>j}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{h(),g(),T(),p(),u(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/MapMarker`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:n=>({components:{D1MapMarker:v},setup:()=>({args:n}),template:`
      <D1MapMarker v-bind="args" :coordinates="args.coordinates ?? { latitude: 16.0544, longitude: 108.2022 }" />
    `}),play:async({canvasElement:n})=>{await D(n).toBeInTheDocument()}},N={name:`Декларативные метки внутри Map`,render:()=>({components:{D1MapMarker:v,D1Map:m},setup(){let n={latitude:16.0544,longitude:108.2022},r=e([]),u=!1;return{center:n,registeredTitles:r,mapView:{getElement:()=>void 0,setElement:async()=>{},isReady:()=>u,render:async()=>{u=!0},destroy:()=>{u=!1},resize:()=>{},getCenter:()=>n,setCenter:()=>{},getZoomNumber:()=>13,setZoom:()=>{},zoomIn:()=>{},zoomOut:()=>{},getMapType:()=>`roadmap`,setMapType:()=>{},getBounds:()=>void 0,flyTo:()=>{},panTo:()=>{},fitBounds:()=>{},fitMarkers:()=>{},onClick:()=>()=>{},onMoveEnd:()=>()=>{},onZoomChange:()=>()=>{},addMarker:async(n,e)=>{let u=e?.title??e?.id??`marker`;return r.value.includes(u)||(r.value=[...r.value,u]),e?.id??u},getMarker:()=>({openPopup:()=>{}}),updateMarker:()=>{},removeMarker:()=>{},addPolyline:()=>({id:`polyline`,remove:()=>{}}),addPolygon:()=>({id:`polygon`,remove:()=>{}}),addCircle:()=>({id:`circle`,remove:()=>{}})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <D1MapMarker
                id="marker-dragon"
                :coordinates="{ latitude: 16.0611, longitude: 108.2275 }"
                title="Dragon Bridge"
                description="Iconic landmark"
                draggable
              />
              <D1MapMarker
                id="marker-beach"
                :coordinates="{ latitude: 16.0596, longitude: 108.2456 }"
                title="My Khe Beach"
              />
            </D1Map>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-markers">{{ registeredTitles.join(', ') }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await A(async()=>{await D(r.getByTestId(`registered-markers`)).toHaveTextContent(`Dragon Bridge, My Khe Beach`)})}},P={name:`Тест: Безопасный автономный рендер и метод getId()`,render:()=>({components:{D1MapMarker:v},setup(){let n=e(),r=e(``);return{markerReference:n,resolvedId:r,inspectId:()=>{r.value=n.value?.getId()??``}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MapMarker
            ref="markerReference"
            id="standalone-pin"
            :coordinates="{ latitude: 21.0285, longitude: 105.8542 }"
          />
          <button type="button" class="wiki-storybook-button" data-testid="marker-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="marker-id-output">{{ resolvedId }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await k.click(r.getByTestId(`marker-id-button`)),await D(r.getByTestId(`marker-id-output`)).toHaveTextContent(`standalone-pin`)}},F=[`MapMarker`,`MapMarkerDeclarative`,`MapMarkerTestStandaloneAndExpose`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapMarker },
    setup: () => ({ args }),
    template: \`
      <D1MapMarker v-bind="args" :coordinates="args.coordinates ?? { latitude: 16.0544, longitude: 108.2022 }" />
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Декларативные метки внутри Map',
  render: () => ({
    components: { D1MapMarker, D1Map },
    setup() {
      const center: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
      const registeredTitles = ref<string[]>([])
      let ready = false
      const mapView = {
        getElement: () => undefined,
        setElement: async () => {},
        isReady: () => ready,
        render: async () => { ready = true },
        destroy: () => { ready = false },
        resize: () => {},
        getCenter: () => center,
        setCenter: () => {},
        getZoomNumber: () => 13,
        setZoom: () => {},
        zoomIn: () => {},
        zoomOut: () => {},
        getMapType: () => 'roadmap',
        setMapType: () => {},
        getBounds: () => undefined,
        flyTo: () => {},
        panTo: () => {},
        fitBounds: () => {},
        fitMarkers: () => {},
        onClick: () => () => {},
        onMoveEnd: () => () => {},
        onZoomChange: () => () => {},
        addMarker: async (_position: MapCoordinates, options?: MapMarkerOptions) => {
          const title = options?.title ?? options?.id ?? 'marker'
          if (!registeredTitles.value.includes(title)) {
            registeredTitles.value = [...registeredTitles.value, title]
          }
          return options?.id ?? title
        },
        getMarker: () => ({ openPopup: () => {} }),
        updateMarker: () => {},
        removeMarker: () => {},
        addPolyline: (): MapOverlayHandle => ({ id: 'polyline', remove: () => {} }),
        addPolygon: (): MapOverlayHandle => ({ id: 'polygon', remove: () => {} }),
        addCircle: (): MapOverlayHandle => ({ id: 'circle', remove: () => {} })
      } as unknown as MapViewAny
      return { center, registeredTitles, mapView }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <D1MapMarker
                id="marker-dragon"
                :coordinates="{ latitude: 16.0611, longitude: 108.2275 }"
                title="Dragon Bridge"
                description="Iconic landmark"
                draggable
              />
              <D1MapMarker
                id="marker-beach"
                :coordinates="{ latitude: 16.0596, longitude: 108.2456 }"
                title="My Khe Beach"
              />
            </D1Map>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-markers">{{ registeredTitles.join(', ') }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(async () => {
      await expect(canvas.getByTestId('registered-markers')).toHaveTextContent('Dragon Bridge, My Khe Beach')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Безопасный автономный рендер и метод getId()',
  render: () => ({
    components: { D1MapMarker },
    setup() {
      const markerReference = ref<MapMarkerExpose>()
      const resolvedId = ref('')
      const inspectId = () => {
        resolvedId.value = markerReference.value?.getId() ?? ''
      }
      return { markerReference, resolvedId, inspectId }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MapMarker
            ref="markerReference"
            id="standalone-pin"
            :coordinates="{ latitude: 21.0285, longitude: 105.8542 }"
          />
          <button type="button" class="wiki-storybook-button" data-testid="marker-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="marker-id-output">{{ resolvedId }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('marker-id-button'))
    await expect(canvas.getByTestId('marker-id-output')).toHaveTextContent('standalone-pin')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{w as a,I as i,M as n,T as o,N as r,E as t};