import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as h,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{r as p,s as m}from"./library-MsQTcSJJ.js";import{i,n as g,r as _,t as v}from"./D1MapControlGeolocation-BBUDmhPW.js";var y,b,x,S;function C(){return(C=n((()=>{t(),i(),y=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`disabled`,type:`boolean`},{name:`flyTo`,type:`boolean`},{name:`geolocation`,type:`MapGeolocationContract`},{name:`geolocationOptions`,type:`MapGeolocationOptions`},{name:`iconGeolocation`,type:`IconValue`},{name:`provider`,type:`string`,option:[`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`,`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`]},{name:`providerCountryCode`,type:`string`},{name:`resolvePlace`,type:`boolean`},{name:`textMapGeolocation`,type:`TextValue`},{name:`zoom`,type:`string`,option:[`world`,`continent`,`country`,`region`,`city`,`district`,`street`,`building`]}],b=[{name:`default`,description:`Custom button content / Пользовательское содержимое кнопки`,properties:[{name:`props`,type:`({ loading: boolean; disabled: boolean; }) | undefined`}]}],x=[{name:`error`,description:`Emitted when geolocation fails / Событие ошибки определения геолокации`,properties:[{name:`event`,type:`MapErrorEvent`}]},{name:`locate`,description:`Emitted when user position is located / Событие определения местоположения пользователя`,properties:[{name:`event`,type:`MapGeolocationEvent`}]}],S={component:`MapControlGeolocation`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=r({MapControlGeolocation:()=>M,MapControlGeolocationLocate:()=>N,MapControlGeolocationTestErrorAndDisabled:()=>P,__namedExportsOrder:()=>F,default:()=>j}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{h(),g(),T(),c(),m(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/MapControlGeolocation`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:n=>({components:{D1MapControlGeolocation:v},setup:()=>({args:n}),template:`
      <D1MapControlGeolocation v-bind="args" />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-mapControlGeolocation`);await D(r).toBeInTheDocument();let e=n.querySelector(`button`);await D(e).toBeInTheDocument()}},N={name:`Определение текущего местоположения`,render:()=>({components:{D1MapControlGeolocation:v},setup(){let n=e(`not located`);class r extends p{readId(){return this.item?.id??``}readName(){return this.item?.name??``}readFormattedAddress(){return this.item?.formattedAddress??``}readCountry(){return this.item?.country??``}readCountryCode(){return this.item?.countryCode??``}readRegion(){return this.item?.region??``}readCity(){return this.item?.city??``}readCoordinates(){return this.item?.coordinates}}let c={id:`geo-1`,name:`Hoan Kiem Lake`,formattedAddress:`Hoan Kiem, Hanoi, Vietnam`,country:`Vietnam`,countryCode:`VN`,region:`Hanoi`,city:`Hanoi`,district:`Hoan Kiem`,street:``,houseNumber:``,postalCode:`100000`,coordinates:{latitude:21.0285,longitude:105.8542},types:[`point_of_interest`]};return{locatedText:n,mockGeolocation:{getCoordinates:async()=>c.coordinates,getPlace:async()=>new r(c)},onLocate:r=>{n.value=(r.data?.city??``)+` `+r.coordinates.latitude.toFixed(4)+`,`+r.coordinates.longitude.toFixed(4)}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MapControlGeolocation
            :geolocation="mockGeolocation"
            resolve-place
            :zoom="15"
            data-testid="geo-control"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="geo-result">{{ locatedText }}</span>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=O(n),c=e.getByTestId(`geo-control`).querySelector(`button`);await r(`Locate current coordinates and reverse geocode place`,async()=>{await k.click(c)}),await A(async()=>{await D(e.getByTestId(`geo-result`)).toHaveTextContent(`Hanoi 21.0285,105.8542`)})}},P={name:`Тест: Обработка ошибок, отключённое состояние и expose API`,render:()=>({components:{D1MapControlGeolocation:v},setup(){let n=e(),r=e(`none`);return{geoReference:n,errorText:r,failingGeolocation:{getCoordinates:async()=>{throw Error(`Permission denied`)},getPlace:async()=>{throw Error(`Permission denied`)}},onError:n=>{r.value=n.message},runExpose:()=>{n.value?.locate()}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MapControlGeolocation
            ref="geoReference"
            :geolocation="failingGeolocation"
            data-testid="geo-error"
            @error="onError"
          />
          <D1MapControlGeolocation disabled data-testid="geo-disabled" />
          <button type="button" class="wiki-storybook-button" data-testid="geo-expose-trigger" @click="runExpose">
            Call locate()
          </button>
          <span class="wiki-storybook-card" data-testid="geo-error-output">{{ errorText }}</span>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=O(n);await D(e.getByTestId(`geo-disabled`)).toHaveClass(`d1-mapControlGeolocation--disabled`),await D(e.getByTestId(`geo-disabled`).querySelector(`button`)).toBeDisabled(),await r(`Trigger geolocation failure via exposed locate()`,async()=>{await k.click(e.getByTestId(`geo-expose-trigger`))}),await A(async()=>{await D(e.getByTestId(`geo-error-output`)).toHaveTextContent(`Permission denied`)})}},F=[`MapControlGeolocation`,`MapControlGeolocationLocate`,`MapControlGeolocationTestErrorAndDisabled`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlGeolocation },
    setup: () => ({ args }),
    template: \`
      <D1MapControlGeolocation v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlGeolocation')
    await expect(component).toBeInTheDocument()
    const button = canvasElement.querySelector('button')
    await expect(button).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Определение текущего местоположения',
  render: () => ({
    components: { D1MapControlGeolocation },
    setup() {
      const locatedText = ref('not located')
      class GeoPlace extends PlaceAbstract<MapPlaceData> {
        protected readId(): string { return this.item?.id ?? '' }
        protected readName(): string { return this.item?.name ?? '' }
        protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
        protected readCountry(): string { return this.item?.country ?? '' }
        protected readCountryCode(): string { return this.item?.countryCode ?? '' }
        protected readRegion(): string { return this.item?.region ?? '' }
        protected readCity(): string { return this.item?.city ?? '' }
        protected readCoordinates() { return this.item?.coordinates }
      }
      const mockData: MapPlaceData = {
        id: 'geo-1',
        name: 'Hoan Kiem Lake',
        formattedAddress: 'Hoan Kiem, Hanoi, Vietnam',
        country: 'Vietnam',
        countryCode: 'VN',
        region: 'Hanoi',
        city: 'Hanoi',
        district: 'Hoan Kiem',
        street: '',
        houseNumber: '',
        postalCode: '100000',
        coordinates: { latitude: 21.0285, longitude: 105.8542 },
        types: ['point_of_interest']
      }
      const mockGeolocation: MapGeolocationContract = {
        getCoordinates: async () => mockData.coordinates,
        getPlace: async () => new GeoPlace(mockData)
      }
      const onLocate = (event: MapGeolocationEvent) => {
        locatedText.value = (event.data?.city ?? '') + ' ' + event.coordinates.latitude.toFixed(4) + ',' + event.coordinates.longitude.toFixed(4)
      }
      return { locatedText, mockGeolocation, onLocate }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MapControlGeolocation
            :geolocation="mockGeolocation"
            resolve-place
            :zoom="15"
            data-testid="geo-control"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="geo-result">{{ locatedText }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('geo-control').querySelector('button') as HTMLButtonElement
    await step('Locate current coordinates and reverse geocode place', async () => {
      await userEvent.click(button)
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('geo-result')).toHaveTextContent('Hanoi 21.0285,105.8542')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Обработка ошибок, отключённое состояние и expose API',
  render: () => ({
    components: { D1MapControlGeolocation },
    setup() {
      const geoReference = ref<MapControlGeolocationExpose>()
      const errorText = ref('none')
      const failingGeolocation: MapGeolocationContract = {
        getCoordinates: async () => {
          throw new Error('Permission denied')
        },
        getPlace: async () => {
          throw new Error('Permission denied')
        }
      }
      const onError = (event: MapErrorEvent) => {
        errorText.value = event.message
      }
      const runExpose = () => {
        void geoReference.value?.locate()
      }
      return { geoReference, errorText, failingGeolocation, onError, runExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MapControlGeolocation
            ref="geoReference"
            :geolocation="failingGeolocation"
            data-testid="geo-error"
            @error="onError"
          />
          <D1MapControlGeolocation disabled data-testid="geo-disabled" />
          <button type="button" class="wiki-storybook-button" data-testid="geo-expose-trigger" @click="runExpose">
            Call locate()
          </button>
          <span class="wiki-storybook-card" data-testid="geo-error-output">{{ errorText }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('geo-disabled')).toHaveClass('d1-mapControlGeolocation--disabled')
    await expect(canvas.getByTestId('geo-disabled').querySelector('button')).toBeDisabled()
    await step('Trigger geolocation failure via exposed locate()', async () => {
      await userEvent.click(canvas.getByTestId('geo-expose-trigger'))
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('geo-error-output')).toHaveTextContent('Permission denied')
    })
  }
}`,...P.parameters?.docs?.source}}}})))()}export{w as a,I as i,M as n,T as o,N as r,E as t};