import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,Vt as i,Yn as p,b,dr as m,fr as ee,jn as x,mt as te,rr as ne,vi as re,w as ie,yi as ae}from"./iframe-BzIxgMt0.js";import{n as oe}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as l,t as se}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{d,f,n as u,o,s,t as h}from"./wiki-B-HQl-Q9.js";import{n as g,t as _}from"./Button-CZyuTPKY.js";import{n as v,t as y}from"./Field-DKjXZ_tw.js";import{a,c,r as ce,s as S}from"./library-MsQTcSJJ.js";import{i as le,n as ue,r as de,t as et}from"./props-CsrB4_Jl-CNPTsw8q.js";import{n as C,t as tt}from"./Menu-BIxdYUVv.js";var w,T,E,D;function O(){return(O=H((()=>{r(),b(),S(),se(),le(),w=class extends ie{props;event;query;service;text;emits;static is(e){return!!e.showGeolocation}loading=n(!1);isDisposed=!1;requestId=0;constructor(e,t,n,r,i,p){super(),this.props=e,this.event=t,this.query=n,this.service=r,this.text=i,this.emits=p}get buttonBinds(){let e=this.text().mapGeolocation,t=this.loading.value;return{...l.label(e),...t?l.busy(!0):{},type:`button`,...this.props.iconGeolocation===void 0?{}:{icon:this.props.iconGeolocation},loading:t,disabled:!!this.props.buttonAttrs?.disabled||!this.event().isEnabled()||t,onClick:this.onClick}}async locate(e){if(this.isDisposed||!this.event().isEnabled()||this.loading.value)return;let t=this.resolveGeolocation();if(!t)return;let n=++this.requestId;this.loading.value=!0;try{let r=await t.getPlace(this.props.geolocationOptions);if(!this.isActiveRequest(n)||!this.event().isEnabled())return;if(r&&r.hasData()){let i=r.toJSON(),p=i.coordinates??await t.getCoordinates(this.getFallbackCoordinatesOptions());if(!this.isActiveRequest(n)||!this.event().isEnabled())return;let b=p&&!i.coordinates?{...i,coordinates:p}:i;this.query().commitPlace(b,r,void 0,e);let m={coordinates:b.coordinates??{latitude:0,longitude:0},place:r,data:b};return this.emits?.(`locate`,m),m}let i=await t.getCoordinates(this.getFallbackCoordinatesOptions());if(!this.isActiveRequest(n)||!this.event().isEnabled()||!i)return;let p={coordinates:i};return this.emits?.(`locate`,p),p}catch(e){this.isActiveRequest(n)&&(i.on({group:`maps`,code:`addressGeolocation`,details:e}),this.emits?.(`error`,{query:``,serverQuery:``,error:e}));return}finally{this.isActiveRequest(n)&&(this.loading.value=!1)}}onClick=e=>{e?.stopPropagation(),this.locate(e)};onMounted=()=>{this.isDisposed=!1};onUnmounted=()=>{this.isDisposed=!0,this.requestId+=1,this.loading.value=!1};isActiveRequest(e){return!this.isDisposed&&this.requestId===e}getFallbackCoordinatesOptions(){return this.props.geolocationOptions?.force?{...this.props.geolocationOptions,force:!1}:this.props.geolocationOptions}resolveGeolocation(){if(this.props.geolocation)return this.props.geolocation;if(this.props.placesService)return new c(this.props.placesService);try{return a({provider:this.props.provider,countryCode:this.props.providerCountryCode,rules:this.props.rules,withPlacesService:!0})}catch(e){i.on({group:`maps`,code:`addressGeolocationResolve`,details:e});let t=this.service().resolveService();return t?new c(t):void 0}}},T=class extends et{geolocationReady=n(!1);locating=p(()=>(this.geolocationReady.value,this.callInstanceBoolean(`geolocation`,e=>e.loading.value)));get expose(){return{...super.expose,locating:this.locating,locate:()=>{let e=this.i(`geolocation`);return e?(this.geolocationReady.value=!0,e.locate()):Promise.resolve(void 0)}}}getDefaultPlaceholder(){return this.props.placeholder??this.i(`text`).enterAddress}getFieldExtra(){let e=super.getFieldExtra();return{...e,loading:e.loading||this.locating.value}}getInputAddressItems(){return{...this.getInputPlaceItems(),geolocation:{item:w,canCreate:()=>w.is(this.props),parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`query`),()=>this.i(`service`),()=>this.i(`text`),this.emits]}}}createConstructorItems(){return this.getInputAddressItems()}},E=class extends ue{constructor(e,t,n,r=T){super(e,t,n,r)}renderGeolocationButton=()=>{if(!this.props.showGeolocation)return[];let e=this.item.callInstance(`geolocation`,e=>e.buttonBinds);return e?this.components?.render(`button`,ee(this.props.buttonAttrs??{},e,{class:this.classes?.value.geolocation}),void 0,`geolocation`)??[]:[]};getFieldSlots(){let e=super.getFieldSlots();if(!this.props.showGeolocation||!this.components?.is(`button`))return e;let t=this.slots?.trailing;return{...e,trailing:e=>{let n=[];if(te(t)){let r=t(e);x(r)?n.push(...r):r!=null&&n.push(r)}return n.push(...this.renderGeolocationButton()),n}}}initClasses(){return{main:{},input:this.naming.getSubClass(`input`),menu:this.naming.getSubClass(`menu`),geolocation:this.naming.getSubClass(`geolocation`)}}},D={...de,placeType:`address`,autocomplete:`street-address`,showGeolocation:!1,iconGeolocation:`my_location`}})))()}var k;function A(){return(A=H((()=>{O(),k={...D}})))()}var j;function M(){return(M=H((()=>{r(),O(),g(),v(),C(),A(),j=ne({name:`D1InputAddress`,inheritAttrs:!1,__name:`D1InputAddress`,props:m({icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},target:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},spaceValue:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},disableFocusReturn:{type:Boolean},menuAttrs:{},place:{},modelPlace:{},"onUpdate:place":{type:[Function,Array]},"onUpdate:modelPlace":{type:[Function,Array]},coordinates:{},modelCoordinates:{},"onUpdate:coordinates":{type:[Function,Array]},"onUpdate:modelCoordinates":{type:[Function,Array]},textNotFound:{type:[String,Function]},textSelectPlace:{type:[String,Function]},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},value:{},name:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},match:{},inputAttrs:{},minlength:{},maxlength:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},type:{},placeType:{},valueMode:{},country:{},countryCode:{},region:{},city:{},district:{},street:{},queryPrefix:{},querySeparator:{},placesService:{},provider:{},providerCountryCode:{},rules:{},language:{},near:{},radius:{},bounds:{},limit:{},strict:{type:Boolean},fetchDetails:{type:Boolean},minQuery:{},delay:{},openOnFocus:{type:Boolean},buttonAttrs:{},textEnterAddress:{type:[String,Function]},textMapGeolocation:{type:[String,Function]},showGeolocation:{type:Boolean},geolocation:{},geolocationOptions:{},iconGeolocation:{}},k),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`,`update:place`,`update:modelPlace`,`update:coordinates`,`update:modelCoordinates`,`select`,`suggestions`,`error`,`locate`],setup(e,{expose:t,emit:n}){let r=p(()=>({main:{"d1-inputAddress":!0}})),i=p(()=>({})),b=new E(`d1.inputAddress`,e,{emits:n,classes:r,styles:i,components:{button:_,field:y,menu:tt},compMod:{geolocation:{text:!0,roundedFull:!0,size:`xs`,hasLabelMinWidth:!1}}}),m=b.render();return t(b.expose()),m}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{h(),A(),F=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`bounds`,type:`MapBounds`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`cancel`,type:`string`,option:[`none`,`auto`,`always`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`city`,type:`string`},{name:`coordinates`,type:`MapCoordinates`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`country`,type:`string`},{name:`countryCode`,type:`string`},{name:`delay`,type:`number`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`district`,type:`string`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fetchDetails`,type:`boolean`},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`geolocation`,type:`MapGeolocationContract`},{name:`geolocationOptions`,type:`MapGeolocationOptions`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconGeolocation`,type:`IconValue`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`language`,type:`string`},{name:`limit`,type:`number`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`match`,type:`FieldMatch`},{name:`maxlength`,type:`NumberOrString`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`minlength`,type:`NumberOrString`},{name:`minQuery`,type:`number`},{name:`modelCoordinates`,type:`MapCoordinates`},{name:`modelPlace`,type:`MapPlaceData`},{name:`modelValue`,type:`InputPlaceValue`},{name:`name`,type:`string`},{name:`near`,type:`MapCoordinates`},{name:`onUpdate:coordinates`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:modelCoordinates`,type:`ModelUpdateHandler<MapCoordinates > | undefined`},{name:`onUpdate:modelPlace`,type:`ModelUpdateHandler<MapPlaceData > | undefined`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<InputPlaceValue>`},{name:`onUpdate:place`,type:`ModelUpdateHandler<MapPlaceData > | undefined`},{name:`onUpdate:value`,type:`ModelUpdateHandler<InputPlaceValue>`},{name:`openOnFocus`,type:`boolean`},{name:`place`,type:`MapPlaceData`},{name:`placeholder`,type:`string`},{name:`placesService`,type:`PlacesServiceContract<PlaceAbstract<unknown>>`},{name:`placeType`,type:`string`,option:[`country`,`region`,`city`,`district`,`street`,`address`,`pointOfInterest`]},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`provider`,type:`string`,option:[`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`,`google`,`openStreetMap`,`mapbox`,`yandex`,`twoGis`,`amap`,`baidu`,`goong`,`vietmap`]},{name:`providerCountryCode`,type:`string`},{name:`queryPrefix`,type:`string | readonly string[]`},{name:`querySeparator`,type:`string`},{name:`radius`,type:`number`},{name:`readonly`,type:`boolean`},{name:`region`,type:`string`},{name:`required`,type:`boolean`},{name:`rules`,type:`MapPlaceRulesInput`},{name:`selected`,type:`boolean`},{name:`showGeolocation`,type:`boolean`},{name:`spaceValue`,type:`string`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`street`,type:`string`},{name:`strict`,type:`boolean`},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textCancel`,type:`TextValue`},{name:`textEnterAddress`,type:`TextValue`},{name:`textMapGeolocation`,type:`TextValue`},{name:`textNotFound`,type:`TextValue`},{name:`textSelectPlace`,type:`TextValue`},{name:`type`,type:`string`,option:[`search`,`text`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`InputPlaceValue`},{name:`valueMode`,type:`string`,option:[`string`,`object`]},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],I=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],L=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<InputPlaceValue>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<InputPlaceValue>`}]},{name:`error`,description:`Emitted when places service lookup fails / Событие ошибки запроса к сервису мест`,properties:[{name:`event`,type:`InputPlaceErrorEvent`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<InputPlaceValue>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<InputPlaceValue>`}]},{name:`locate`,description:`Emitted when current user address/coordinates are resolved via geolocation / Событие определения текущего адреса/координат через геолокацию`,properties:[{name:`event`,type:`MapGeolocationEvent`}]},{name:`select`,description:`Emitted when a place is selected, providing both specific value and place objects / Событие выбора места с конкретным значением и объектами данных`,properties:[{name:`event`,type:`InputPlaceSelectEvent`}]},{name:`suggestions`,description:`Emitted when autocomplete suggestions are loaded / Событие получения списка подсказок автодополнения`,properties:[{name:`items`,type:`PlaceSuggestion[]`},{name:`serverQuery`,type:`string`}]},{name:`update:coordinates`,description:`Update coordinates event/ Событие обновления координат`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:modelCoordinates`,description:`Update model coordinates event/ Событие обновления координат модели`,properties:[{name:`value`,type:`MapCoordinates | undefined`}]},{name:`update:modelPlace`,description:`Update model place event/ Событие обновления места модели`,properties:[{name:`value`,type:`MapPlaceData | undefined`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`InputPlaceValue`}]},{name:`update:place`,description:`Update place event/ Событие обновления места`,properties:[{name:`value`,type:`MapPlaceData | undefined`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`InputPlaceValue`}]}],R={component:`InputAddress`,props:F,slots:I,events:L,defaults:k,wikiDesign:u}})))()}var B;function V(){return(V=H((()=>{f(),o(),z(),B=new d(R.component,R.props,R.defaults,R.wikiDesign,s,oe)})))()}var t=e({InputAddress:()=>J,InputAddressGeolocation:()=>Y,InputAddressHiddenContext:()=>X,InputAddressTestStatesAndExpose:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=H((()=>{re(),P(),V(),r(),S(),ae(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/InputAddress`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},J={render:e=>({components:{D1InputAddress:N},setup:()=>({args:e}),template:`
      <D1InputAddress v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputAddress`);await U(t).toBeInTheDocument();let n=e.querySelector(`input`);await U(n).toHaveAttribute(`autocomplete`,`street-address`)}},Y={name:`Автозаполнение по геолокации`,render:()=>({components:{D1InputAddress:N},setup(){let e=n(``),t=n(`none`);class r extends ce{readId(){return this.item?.id??``}readName(){return this.item?.name??``}readFormattedAddress(){return this.item?.formattedAddress??``}readCountry(){return this.item?.country??``}readCountryCode(){return this.item?.countryCode??``}readRegion(){return this.item?.region??``}readCity(){return this.item?.city??``}readCoordinates(){return this.item?.coordinates}}let i={id:`addr-1`,name:`42 Bach Dang`,formattedAddress:`42 Bach Dang, Hai Chau, Da Nang, Vietnam`,country:`Vietnam`,countryCode:`VN`,region:`Da Nang`,city:`Da Nang`,district:`Hai Chau`,street:`Bach Dang`,houseNumber:`42`,postalCode:`550000`,coordinates:{latitude:16.0678,longitude:108.2208},types:[`street_address`]};return{address:e,locatedCoordinates:t,mockGeolocation:{getCoordinates:async()=>i.coordinates,getPlace:async()=>new r(i)},onLocate:e=>{t.value=e.coordinates.latitude.toFixed(4)+`, `+e.coordinates.longitude.toFixed(4)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            v-model="address"
            label="Delivery address"
            show-geolocation
            :geolocation="mockGeolocation"
            data-testid="input-address-geo"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="located-address">{{ address || 'empty' }}</span>
          <span class="wiki-storybook-card" data-testid="located-coords">{{ locatedCoordinates }}</span>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e),r=n.getByTestId(`input-address-geo`).querySelector(`.d1-inputAddress__geolocation`);await U(r).toBeInTheDocument(),await t(`Click geolocation trigger to reverse-geocode current address`,async()=>{await G.click(r)}),await K(async()=>{await U(n.getByTestId(`located-address`)).toHaveTextContent(`42 Bach Dang, Hai Chau, Da Nang, Vietnam`),await U(n.getByTestId(`located-coords`)).toHaveTextContent(`16.0678, 108.2208`)})}},X={name:`Скрытый контекст города и страны`,render:()=>({components:{D1InputAddress:N},setup(){let e=n(),t=n(``);return{addressReference:e,outgoingQuery:t,readServerQuery:()=>{t.value=e.value?.getServerQuery(`12 Le Loi`)??``}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            ref="addressReference"
            label="Street and house"
            country="Vietnam"
            country-code="VN"
            city="Ho Chi Minh City"
            data-testid="input-address-scoped"
          />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="read-address-query" @click="readServerQuery">
              Preview server query
            </button>
            <span class="wiki-storybook-card" data-testid="address-query-output">{{ outgoingQuery }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await t(`Compose full server query with hidden country and city`,async()=>{await G.click(n.getByTestId(`read-address-query`))}),await U(n.getByTestId(`address-query-output`)).toHaveTextContent(`Vietnam, Ho Chi Minh City, 12 Le Loi`)}},Z={name:`Тест: Отключённое, readonly и объектный valueMode`,render:()=>({components:{D1InputAddress:N},setup(){return{objectAddress:n({id:`addr-2`,name:`10 Tverskaya`,formattedAddress:`10 Tverskaya St, Moscow, Russia`,country:`Russia`,countryCode:`RU`,region:`Moscow`,city:`Moscow`,district:`Tverskoy`,street:`Tverskaya St`,houseNumber:`10`,postalCode:`101000`,coordinates:{latitude:55.7616,longitude:37.6095},types:[`street_address`]})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            v-model="objectAddress"
            label="Object address"
            value-mode="object"
            data-testid="address-test-object"
          />
          <D1InputAddress label="Disabled address" disabled show-geolocation value="Blocked street" data-testid="address-test-disabled" />
          <D1InputAddress label="Readonly address" readonly show-geolocation value="Fixed street" data-testid="address-test-readonly" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByTestId(`address-test-object`).querySelector(`input`);await U(n.value).toBe(`10 Tverskaya St, Moscow, Russia`),await U(t.getByTestId(`address-test-disabled`).querySelector(`input`)).toBeDisabled(),await U(t.getByTestId(`address-test-readonly`).querySelector(`input`)).toHaveAttribute(`readonly`)}},Q=[`InputAddress`,`InputAddressGeolocation`,`InputAddressHiddenContext`,`InputAddressTestStatesAndExpose`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputAddress },
    setup: () => ({ args }),
    template: \`
      <D1InputAddress v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-inputAddress')
    await expect(component).toBeInTheDocument()
    const input = canvasElement.querySelector('input')
    await expect(input).toHaveAttribute('autocomplete', 'street-address')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Автозаполнение по геолокации',
  render: () => ({
    components: { D1InputAddress },
    setup() {
      const address = ref('')
      const locatedCoordinates = ref('none')
      class LocatedPlace extends PlaceAbstract<MapPlaceData> {
        protected readId(): string { return this.item?.id ?? '' }
        protected readName(): string { return this.item?.name ?? '' }
        protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
        protected readCountry(): string { return this.item?.country ?? '' }
        protected readCountryCode(): string { return this.item?.countryCode ?? '' }
        protected readRegion(): string { return this.item?.region ?? '' }
        protected readCity(): string { return this.item?.city ?? '' }
        protected readCoordinates() { return this.item?.coordinates }
      }
      const placeData: MapPlaceData = {
        id: 'addr-1',
        name: '42 Bach Dang',
        formattedAddress: '42 Bach Dang, Hai Chau, Da Nang, Vietnam',
        country: 'Vietnam',
        countryCode: 'VN',
        region: 'Da Nang',
        city: 'Da Nang',
        district: 'Hai Chau',
        street: 'Bach Dang',
        houseNumber: '42',
        postalCode: '550000',
        coordinates: { latitude: 16.0678, longitude: 108.2208 },
        types: ['street_address']
      }
      const mockGeolocation: MapGeolocationContract = {
        getCoordinates: async () => placeData.coordinates,
        getPlace: async () => new LocatedPlace(placeData)
      }
      const onLocate = (event: MapGeolocationEvent) => {
        locatedCoordinates.value = event.coordinates.latitude.toFixed(4) + ', ' + event.coordinates.longitude.toFixed(4)
      }
      return { address, locatedCoordinates, mockGeolocation, onLocate }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            v-model="address"
            label="Delivery address"
            show-geolocation
            :geolocation="mockGeolocation"
            data-testid="input-address-geo"
            @locate="onLocate"
          />
          <span class="wiki-storybook-card" data-testid="located-address">{{ address || 'empty' }}</span>
          <span class="wiki-storybook-card" data-testid="located-coords">{{ locatedCoordinates }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const geolocationButton = canvas.getByTestId('input-address-geo').querySelector('.d1-inputAddress__geolocation') as HTMLButtonElement
    await expect(geolocationButton).toBeInTheDocument()
    await step('Click geolocation trigger to reverse-geocode current address', async () => {
      await userEvent.click(geolocationButton)
    })
    await waitFor(async () => {
      await expect(canvas.getByTestId('located-address')).toHaveTextContent('42 Bach Dang, Hai Chau, Da Nang, Vietnam')
      await expect(canvas.getByTestId('located-coords')).toHaveTextContent('16.0678, 108.2208')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скрытый контекст города и страны',
  render: () => ({
    components: { D1InputAddress },
    setup() {
      const addressReference = ref<InputAddressExpose>()
      const outgoingQuery = ref('')
      const readServerQuery = () => {
        outgoingQuery.value = addressReference.value?.getServerQuery('12 Le Loi') ?? ''
      }
      return { addressReference, outgoingQuery, readServerQuery }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            ref="addressReference"
            label="Street and house"
            country="Vietnam"
            country-code="VN"
            city="Ho Chi Minh City"
            data-testid="input-address-scoped"
          />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="read-address-query" @click="readServerQuery">
              Preview server query
            </button>
            <span class="wiki-storybook-card" data-testid="address-query-output">{{ outgoingQuery }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Compose full server query with hidden country and city', async () => {
      await userEvent.click(canvas.getByTestId('read-address-query'))
    })
    await expect(canvas.getByTestId('address-query-output')).toHaveTextContent('Vietnam, Ho Chi Minh City, 12 Le Loi')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, readonly и объектный valueMode',
  render: () => ({
    components: { D1InputAddress },
    setup() {
      const objectAddress = ref<MapPlaceData | undefined>({
        id: 'addr-2',
        name: '10 Tverskaya',
        formattedAddress: '10 Tverskaya St, Moscow, Russia',
        country: 'Russia',
        countryCode: 'RU',
        region: 'Moscow',
        city: 'Moscow',
        district: 'Tverskoy',
        street: 'Tverskaya St',
        houseNumber: '10',
        postalCode: '101000',
        coordinates: { latitude: 55.7616, longitude: 37.6095 },
        types: ['street_address']
      })
      return { objectAddress }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputAddress
            v-model="objectAddress"
            label="Object address"
            value-mode="object"
            data-testid="address-test-object"
          />
          <D1InputAddress label="Disabled address" disabled show-geolocation value="Blocked street" data-testid="address-test-disabled" />
          <D1InputAddress label="Readonly address" readonly show-geolocation value="Fixed street" data-testid="address-test-readonly" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const objectInput = canvas.getByTestId('address-test-object').querySelector('input') as HTMLInputElement
    await expect(objectInput.value).toBe('10 Tverskaya St, Moscow, Russia')
    await expect(canvas.getByTestId('address-test-disabled').querySelector('input')).toBeDisabled()
    await expect(canvas.getByTestId('address-test-readonly').querySelector('input')).toHaveAttribute('readonly')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,B as o,Y as r,V as s,t};