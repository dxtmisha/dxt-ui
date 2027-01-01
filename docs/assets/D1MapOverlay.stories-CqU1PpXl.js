import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as h,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as p,t as m}from"./D1Map-B18wQMm8.js";import{i,n as g,r as _,t as v}from"./D1MapOverlay-B7XDYd0u.js";var y,b,x,S;function C(){return(C=n((()=>{t(),i(),y=[{name:`center`,type:`MapCoordinates`},{name:`color`,type:`string`},{name:`dashed`,type:`boolean`},{name:`fillColor`,type:`string`},{name:`fillOpacity`,type:`number`},{name:`id`,type:`string`},{name:`opacity`,type:`number`},{name:`points`,type:`readonly MapCoordinates[]`},{name:`radius`,type:`number`},{name:`strokeColor`,type:`string`},{name:`strokeOpacity`,type:`number`},{name:`strokeWeight`,type:`number`},{name:`type`,type:`string`,option:[`polyline`,`polygon`,`circle`]},{name:`weight`,type:`number`}],b=[],x=[],S={component:`MapOverlay`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=r({MapOverlay:()=>M,MapOverlayGeometryTypes:()=>N,MapOverlayTestStandaloneAndExpose:()=>P,__namedExportsOrder:()=>F,default:()=>j}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{h(),g(),T(),p(),c(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/MapOverlay`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:n=>({components:{D1MapOverlay:v},setup:()=>({args:n}),template:`
      <D1MapOverlay v-bind="args" />
    `}),play:async({canvasElement:n})=>{await D(n).toBeInTheDocument()}},N={name:`Полилинии, многоугольники и окружности`,render:()=>({components:{D1MapOverlay:v,D1Map:m},setup(){let n={latitude:16.0544,longitude:108.2022},r=[{latitude:16.0544,longitude:108.2022},{latitude:16.0611,longitude:108.2275}],c=[{latitude:16.05,longitude:108.2},{latitude:16.065,longitude:108.21},{latitude:16.055,longitude:108.23}],h=e([]),a=!1,u=n=>{h.value.includes(n)||(h.value=[...h.value,n])};return{center:n,routePoints:r,zonePoints:c,registeredKinds:h,mapView:{getElement:()=>void 0,setElement:async()=>{},isReady:()=>a,render:async()=>{a=!0},destroy:()=>{a=!1},resize:()=>{},getCenter:()=>n,setCenter:()=>{},getZoomNumber:()=>13,setZoom:()=>{},zoomIn:()=>{},zoomOut:()=>{},getMapType:()=>`roadmap`,setMapType:()=>{},getBounds:()=>void 0,flyTo:()=>{},panTo:()=>{},fitBounds:()=>{},fitMarkers:()=>{},onClick:()=>()=>{},onMoveEnd:()=>()=>{},onZoomChange:()=>()=>{},addMarker:async()=>`marker`,getMarker:()=>void 0,updateMarker:()=>{},removeMarker:()=>{},addPolyline:()=>(u(`polyline`),{id:`polyline`,remove:()=>{}}),addPolygon:()=>(u(`polygon`),{id:`polygon`,remove:()=>{}}),addCircle:()=>(u(`circle`),{id:`circle`,remove:()=>{}})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <D1MapOverlay id="route-1" type="polyline" :points="routePoints" dashed />
              <D1MapOverlay id="zone-1" type="polygon" :points="zonePoints" :fill-opacity="0.2" />
              <D1MapOverlay id="radius-1" type="circle" :center="center" :radius="1200" :fill-opacity="0.15" />
            </D1Map>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-overlays">{{ registeredKinds.join(', ') }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await A(async()=>{await D(r.getByTestId(`registered-overlays`)).toHaveTextContent(`polyline, polygon, circle`)})}},P={name:`Тест: Безопасный автономный рендер и метод getId()`,render:()=>({components:{D1MapOverlay:v},setup(){let n=e(),r=e(``);return{overlayReference:n,resolvedId:r,inspectId:()=>{r.value=n.value?.getId()??``}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MapOverlay
            ref="overlayReference"
            id="standalone-circle"
            type="circle"
            :center="{ latitude: 16.0544, longitude: 108.2022 }"
            :radius="500"
          />
          <button type="button" class="wiki-storybook-button" data-testid="overlay-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="overlay-id-output">{{ resolvedId }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await k.click(r.getByTestId(`overlay-id-button`)),await D(r.getByTestId(`overlay-id-output`)).toHaveTextContent(`standalone-circle`)}},F=[`MapOverlay`,`MapOverlayGeometryTypes`,`MapOverlayTestStandaloneAndExpose`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapOverlay },
    setup: () => ({ args }),
    template: \`
      <D1MapOverlay v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Полилинии, многоугольники и окружности',
  render: () => ({
    components: { D1MapOverlay, D1Map },
    setup() {
      const center: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
      const routePoints: MapCoordinates[] = [
        { latitude: 16.0544, longitude: 108.2022 },
        { latitude: 16.0611, longitude: 108.2275 }
      ]
      const zonePoints: MapCoordinates[] = [
        { latitude: 16.0500, longitude: 108.2000 },
        { latitude: 16.0650, longitude: 108.2100 },
        { latitude: 16.0550, longitude: 108.2300 }
      ]
      const registeredKinds = ref<string[]>([])
      let ready = false
      const trackKind = (kind: string) => {
        if (!registeredKinds.value.includes(kind)) {
          registeredKinds.value = [...registeredKinds.value, kind]
        }
      }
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
        addMarker: async () => 'marker',
        getMarker: () => undefined,
        updateMarker: () => {},
        removeMarker: () => {},
        addPolyline: (): MapOverlayHandle => {
          trackKind('polyline')
          return { id: 'polyline', remove: () => {} }
        },
        addPolygon: (): MapOverlayHandle => {
          trackKind('polygon')
          return { id: 'polygon', remove: () => {} }
        },
        addCircle: (): MapOverlayHandle => {
          trackKind('circle')
          return { id: 'circle', remove: () => {} }
        }
      } as unknown as MapViewAny
      return { center, routePoints, zonePoints, registeredKinds, mapView }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1Map :map-view="mapView" :center="center" :zoom="13" :show-controls="false">
              <D1MapOverlay id="route-1" type="polyline" :points="routePoints" dashed />
              <D1MapOverlay id="zone-1" type="polygon" :points="zonePoints" :fill-opacity="0.2" />
              <D1MapOverlay id="radius-1" type="circle" :center="center" :radius="1200" :fill-opacity="0.15" />
            </D1Map>
          </div>
          <span class="wiki-storybook-card" data-testid="registered-overlays">{{ registeredKinds.join(', ') }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(async () => {
      await expect(canvas.getByTestId('registered-overlays')).toHaveTextContent('polyline, polygon, circle')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Безопасный автономный рендер и метод getId()',
  render: () => ({
    components: { D1MapOverlay },
    setup() {
      const overlayReference = ref<MapOverlayExpose>()
      const resolvedId = ref('')
      const inspectId = () => {
        resolvedId.value = overlayReference.value?.getId() ?? ''
      }
      return { overlayReference, resolvedId, inspectId }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MapOverlay
            ref="overlayReference"
            id="standalone-circle"
            type="circle"
            :center="{ latitude: 16.0544, longitude: 108.2022 }"
            :radius="500"
          />
          <button type="button" class="wiki-storybook-button" data-testid="overlay-id-button" @click="inspectId">
            Read getId()
          </button>
          <span class="wiki-storybook-card" data-testid="overlay-id-output">{{ resolvedId }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('overlay-id-button'))
    await expect(canvas.getByTestId('overlay-id-output')).toHaveTextContent('standalone-circle')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{w as a,I as i,M as n,T as o,N as r,E as t};