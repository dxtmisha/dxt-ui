import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1MapControlSearch-CSxcBleg.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`bounds`,type:`MapBounds`},{name:`city`,type:`string`},{name:`clearable`,type:`boolean`},{name:`coordinates`,type:`MapCoordinates`},{name:`country`,type:`string`},{name:`countryCode`,type:`string`},{name:`delay`,type:`number`},{name:`disabled`,type:`boolean`},{name:`iconSearch`,type:`IconValue<IconProps>`},{name:`inputPlaceAttrs`,type:`ConstrBind<InputPlaceProps>`},{name:`language`,type:`string`},{name:`limit`,type:`number`},{name:`markerId`,type:`string`},{name:`minQuery`,type:`number`},{name:`modelCoordinates`,type:`MapCoordinates`},{name:`modelPlace`,type:`MapPlaceData`},{name:`modelValue`,type:`InputPlaceValue`},{name:`moveMap`,type:`boolean`},{name:`near`,type:`MapCoordinates`},{name:`onUpdate:coordinates`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:modelCoordinates`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:modelPlace`,type:`ModelUpdateHandler<MapPlaceData > | undefined`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<InputPlaceValue>`},{name:`onUpdate:place`,type:`ModelUpdateHandler<MapPlaceData > | undefined`},{name:`onUpdate:value`,type:`ModelUpdateHandler<InputPlaceValue>`},{name:`place`,type:`MapPlaceData`},{name:`placeholder`,type:`string`},{name:`placesService`,type:`PlacesServiceContract<PlaceAbstract<unknown>>`},{name:`placeType`,type:`string`,option:[`region`,`country`,`city`,`district`,`street`,`address`,`pointOfInterest`]},{name:`provider`,type:`string`,option:[`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`,`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`]},{name:`providerCountryCode`,type:`string`},{name:`queryPrefix`,type:`string | readonly string[]`},{name:`radius`,type:`number`},{name:`region`,type:`string`},{name:`rules`,type:`MapPlaceRulesInput`},{name:`showMarker`,type:`boolean`},{name:`strict`,type:`boolean`},{name:`textMapSearch`,type:`TextValue`},{name:`value`,type:`InputPlaceValue`},{name:`zoom`,type:`string`,option:[`world`,`continent`,`country`,`region`,`city`,`district`,`street`,`building`]}],v=[{name:`default`,description:`Custom search control presentation / Пользовательское отображение контрола поиска`,properties:[{name:`props`,type:`(MapControlSearchSlotData) | undefined`}]}],y=[{name:`clear`,description:`Emitted when search input is cleared / Событие очистки поля поиска`},{name:`error`,description:`Emitted when places service lookup fails / Событие ошибки сервиса поиска мест`,properties:[{name:`event`,type:`InputPlaceErrorEvent`}]},{name:`select`,description:`Emitted when a place suggestion is selected / Событие выбора найденного места`,properties:[{name:`event`,type:`InputPlaceSelectEvent`}]},{name:`update:coordinates`,description:`Update coordinates event/ Событие обновления координат`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:modelCoordinates`,description:`Update model coordinates event/ Событие обновления координат модели`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:modelPlace`,description:`Update model place event/ Событие обновления места модели`,properties:[{name:`value`,type:`MapPlaceData | undefined`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`InputPlaceValue`}]},{name:`update:place`,description:`Update place event/ Событие обновления места`,properties:[{name:`value`,type:`MapPlaceData | undefined`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`InputPlaceValue`}]}],b={component:`MapControlSearch`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({MapControlSearch:()=>k,MapControlSearchStates:()=>A,MapControlSearchTestSlotAndExpose:()=>j,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{a(),m(),C(),c(),p(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MapControlSearch`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1MapControlSearch:g},setup:()=>({args:n}),template:`
      <D1MapControlSearch v-bind="args" :placeholder="args.placeholder ?? 'Search on map'" />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-mapControlSearch`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`search`)}},A={name:`Поле поиска и состояния`,render:()=>({components:{D1MapControlSearch:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">default</div>
            <D1MapControlSearch placeholder="Search places, streets, cities..." data-testid="search-default" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1MapControlSearch placeholder="Disabled search" disabled data-testid="search-disabled" />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`search-default`)).toHaveAttribute(`role`,`search`),await T(r.getByTestId(`search-disabled`)).toHaveClass(`d1-mapControlSearch--disabled`)}},j={name:`Тест: Пользовательский слот default и метод clear()`,render:()=>({components:{D1MapControlSearch:g},setup(){let n=e(),r=e(0);return{searchReference:n,clearedCount:r,handleClear:()=>{r.value+=1},triggerClear:()=>{n.value?.clear()}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MapControlSearch
            ref="searchReference"
            placeholder="Custom slot search"
            data-testid="search-slotted"
            @clear="handleClear"
          >
            <template #default="{ clear }">
              <button type="button" class="wiki-storybook-button" data-testid="search-slot-clear" @click="clear">
                Reset Search
              </button>
            </template>
          </D1MapControlSearch>
          <button type="button" class="wiki-storybook-button" data-testid="search-expose-clear" @click="triggerClear">
            clear()
          </button>
          <span class="wiki-storybook-card" data-testid="search-clear-count">{{ clearedCount }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await D.click(r.getByTestId(`search-slot-clear`)),await T(r.getByTestId(`search-clear-count`).textContent?.trim()).toBe(`1`),await D.click(r.getByTestId(`search-expose-clear`)),await T(r.getByTestId(`search-clear-count`).textContent?.trim()).toBe(`2`)}},M=[`MapControlSearch`,`MapControlSearchStates`,`MapControlSearchTestSlotAndExpose`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlSearch },
    setup: () => ({ args }),
    template: \`
      <D1MapControlSearch v-bind="args" :placeholder="args.placeholder ?? 'Search on map'" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlSearch')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'search')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Поле поиска и состояния',
  render: () => ({
    components: { D1MapControlSearch },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">default</div>
            <D1MapControlSearch placeholder="Search places, streets, cities..." data-testid="search-default" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1MapControlSearch placeholder="Disabled search" disabled data-testid="search-disabled" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('search-default')).toHaveAttribute('role', 'search')
    await expect(canvas.getByTestId('search-disabled')).toHaveClass('d1-mapControlSearch--disabled')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательский слот default и метод clear()',
  render: () => ({
    components: { D1MapControlSearch },
    setup() {
      const searchReference = ref<MapControlSearchExpose>()
      const clearedCount = ref(0)
      const handleClear = () => {
        clearedCount.value += 1
      }
      const triggerClear = () => {
        searchReference.value?.clear()
      }
      return { searchReference, clearedCount, handleClear, triggerClear }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MapControlSearch
            ref="searchReference"
            placeholder="Custom slot search"
            data-testid="search-slotted"
            @clear="handleClear"
          >
            <template #default="{ clear }">
              <button type="button" class="wiki-storybook-button" data-testid="search-slot-clear" @click="clear">
                Reset Search
              </button>
            </template>
          </D1MapControlSearch>
          <button type="button" class="wiki-storybook-button" data-testid="search-expose-clear" @click="triggerClear">
            clear()
          </button>
          <span class="wiki-storybook-card" data-testid="search-clear-count">{{ clearedCount }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('search-slot-clear'))
    await expect(canvas.getByTestId('search-clear-count').textContent?.trim()).toBe('1')
    await userEvent.click(canvas.getByTestId('search-expose-clear'))
    await expect(canvas.getByTestId('search-clear-count').textContent?.trim()).toBe('2')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,A as r,w as t};