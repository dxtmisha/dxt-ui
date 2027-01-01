import{n as G,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O as n,Pr as r,Tr as i,V,Vn as o,Yn as s,b,dr as l,fn as u,fr as d,i as ee,n as te,or as f,rr,vi as re,w as ie,yi as ae}from"./iframe-iCmjGDZ9.js";import{t as oe}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as p,t as se}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as ce,t as le}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as ue,t as de}from"./EnabledInclude-DhOm4h2O-6slEkaUP.js";import{i as et,r as tt}from"./button-hpbF030r.js";import{d as nt,f as rt,n as it,o as at,s as ot,t as st}from"./wiki-DYkaeY2K.js";import{n as ct,t as lt}from"./Button-DAdgroZg.js";import{n as m,t as ut}from"./CalendarDate-DZ0vwm3j-vCqtF059.js";import{a as dt,n as en,o as tn,s as nn,t as rn}from"./D1CalendarBoardViews-ChiJWDsE.js";import{a as an,n as on,o as sn,t as cn}from"./D1CalendarBoardDay-DQiJ01lF.js";import{a as ln,n as un,o as dn,t as er}from"./D1CalendarBoardMonth-QeXtCuYf.js";import{a as tr,n as nr,o as ne,t as ir}from"./D1CalendarBoardWeek-CC9TLcc7.js";import{a as ar,n as or,o as sr,t as cr}from"./D1CalendarBoardYear-DdECn1de.js";var h,g,_,v,y;function c(){return(c=G((()=>{o(),b(),ut(),tn(),se(),ue(),le(),tt(),sn(),dn(),ne(),sr(),h=`2000-01-01`,g=class extends ie{props;emits;isMounted;internalView=r(void 0);internalViewDate=r(void 0);constructor(e,t,n){super(),this.props=e,this.emits=t,this.isMounted=n}views=s(()=>nn.resolveViews(this.props));activeView=s(()=>{let e=this.internalView.value??this.props.view??`month`,t=this.views.value;return t.length>0&&!t.includes(e)?t[0]:e});activeViewDate=s(()=>this.internalViewDate.value?this.internalViewDate.value:m.normalize(this.props.viewDate)||m.normalize(this.props.today)||(this.isMounted&&!this.isMounted.value?h:new u(void 0,`date`,this.locale).standard()));titleParts=s(()=>{let e=this.activeView.value,t=this.activeViewDate.value,[n,r,i]=m.parseYearMonthDay(t),V=this.locale;if(e===`year`)return{primary:String(n)};if(e===`day`){let e=new Date(n,r-1,i);return{primary:this.formatDate(e,V,{day:`numeric`,month:`long`,year:`numeric`})??t}}if(e===`week`){let e=this.props.firstDayOfWeek??new u(t,`date`,V).getFirstDayCode(),n=m.getWeekStart(t,e),r=m.addDays(n,6),[i,o,s]=m.parseYearMonthDay(n),[b,l,d]=m.parseYearMonthDay(r);return{primary:`${this.formatDate(new Date(i,o-1,s),V,{day:`numeric`,month:`short`})??n} – ${this.formatDate(new Date(b,l-1,d),V,{day:`numeric`,month:`short`})??r}`,secondary:i===b?String(i):`${i}–${b}`}}let o=new Date(n,r-1,1),s=this.formatDate(o,V,{month:`long`})??String(r);return{primary:s.length>0?s[0].toUpperCase()+s.slice(1):s,secondary:String(n)}});onMounted=()=>{this.stopWatch(),this.registerWatch(i(()=>this.props.view,()=>{this.internalView.value=void 0})),this.registerWatch(i(()=>this.props.viewDate,()=>{this.internalViewDate.value=void 0}))};get locale(){return this.props.locale||te.getLocation().value}getView(){return this.activeView.value}setView(e){this.activeView.value!==e&&(this.internalView.value=e,this.emits?.(`update:view`,e),this.emits?.(`navigate`,{view:e,viewDate:this.activeViewDate.value}))}getViewDate(){return this.activeViewDate.value}setViewDate(e){let t=m.normalize(e);t&&(this.internalViewDate.value=t,this.emits?.(`update:viewDate`,t),this.emits?.(`navigate`,{view:this.activeView.value,viewDate:t}))}previous(){this.step(-1)}next(){this.step(1)}goToday(){let e=m.normalize(this.props.today)??new u(void 0,`date`,this.locale).standard();this.setViewDate(e)}step(e){let t=this.activeView.value,n=this.activeViewDate.value;t===`day`?this.setViewDate(m.addDays(n,e)):t===`week`?this.setViewDate(m.addDays(n,e*7)):t===`year`?this.setViewDate(m.addYears(n,e)):this.setViewDate(m.addMonths(n,e))}formatDate(e,t,n){if(typeof Intl<`u`&&Intl.DateTimeFormat!==void 0)try{return new Intl.DateTimeFormat(t,n).format(e)}catch{}}},_=class extends ee{constructorItems={button:{item:et,parameters:()=>[this.props,this.naming,this.components]},day:{item:an,parameters:()=>[this.props,this.naming,this.components]},enabled:{item:de,canCreate:()=>!!(this.props.disabled||this.props.readonly),parameters:()=>[this.props]},month:{item:ln,parameters:()=>[this.props,this.naming,this.components]},state:{item:g,parameters:()=>[this.props,this.emits,this.isMounted]},text:ce.getConstrItem(this.props),views:{item:dt,canCreate:()=>!this.slots?.toolbarCenter&&this.i(`state`).views.value.length>1,parameters:()=>[this.props,this.naming,this.components]},week:{item:tr,parameters:()=>[this.props,this.naming,this.components]},year:{item:ar,parameters:()=>[this.props,this.naming,this.components]}};constructor(e,t,n,r,i,V,o){super(e,t,n,r,i,V,o)}get aria(){return{...p.role(`region`),...p.label(this.i(`text`).calendar),...this.callInstance(`enabled`,e=>e.aria)}}get navigationNextAria(){return p.label(this.i(`text`).next??`Next`)}get navigationPreviousAria(){return p.label(this.i(`text`).previous??`Previous`)}get navigationTodayAria(){return p.label(this.i(`text`).today??`Today`)}get toolbarAria(){return p.role(`toolbar`)}get toolbarSlotData(){let e=this.i(`state`);return{view:e.getView(),viewDate:e.getViewDate(),setView:t=>e.setView(t),previous:()=>e.previous(),next:()=>e.next(),goToday:()=>e.goToday()}}onViewSelect=e=>{this.callInstance(`enabled`,e=>e.isEnabled,!0)&&this.i(`state`).setView(e)};onDayClick=e=>{this.emits?.(`dayClick`,e)};onEventClick=e=>{this.emits?.(`eventClick`,e)};onMoreClick=e=>{this.emits?.(`moreClick`,e)};onSlotClick=e=>{this.emits?.(`slotClick`,e)};onYearMonthClick=e=>{let t=this.i(`state`);t.setViewDate(e.viewDate),t.views.value.includes(`month`)&&t.setView(`month`)}},v=class extends n{item;constructor(e,t,n,r=_){super(e,t,n),this.item=this.createLogic(r)}renderTitle=()=>{let e=this.item.i(`state`).titleParts.value;return f(`div`,{class:this.classes?.value.title},[f(`span`,{class:this.classes?.value.titleMonth},e.primary),e.secondary?f(`span`,{class:this.classes?.value.titleYear},e.secondary):null])};renderViews=()=>{if(this.slots?.toolbarCenter){let e=[];return this.initSlot(`toolbarCenter`,e,this.item.toolbarSlotData),e}return this.item.callInstance(`views`,e=>[f(`div`,{class:this.classes?.value.views},e.render(void 0,{modelValue:this.item.i(`state`).getView(),views:this.props.views,showDay:this.props.showDay,showWeek:this.props.showWeek,showMonth:this.props.showMonth,showYear:this.props.showYear,disabled:this.props.disabled,readonly:this.props.readonly,textDay:this.props.textDay,textWeek:this.props.textWeek,textMonth:this.props.textMonth,textYear:this.props.textYear,"onUpdate:modelValue":e=>this.item.onViewSelect(e)}))],[])};renderNavigation=()=>{let e=this.item.i(`state`),t=this.item.i(`button`),n=this.props.navigationButtonAttrs??{},r=!!this.props.disabled;return f(`div`,{class:this.classes?.value.navigation},[...t.render(void 0,d(n,this.item.navigationPreviousAria,{icon:this.props.iconPrevious,iconDir:!0,disabled:r,onClick:()=>e.previous()}),()=>!0,`navigationPrevious`),...this.props.showToday===!1?[]:t.render(void 0,d(n,this.item.navigationTodayAria,{icon:this.props.iconToday,disabled:r,onClick:()=>e.goToday()}),()=>!0,`navigationToday`),...t.render(void 0,d(n,this.item.navigationNextAria,{icon:this.props.iconNext,iconDir:!0,disabled:r,onClick:()=>e.next()}),()=>!0,`navigationNext`)])};renderToolbar=()=>{let e=this.item.toolbarSlotData,t=[this.renderTitle()],n=[this.renderNavigation()];return this.initSlot(`toolbarStart`,t,e),this.initSlot(`toolbarEnd`,n,e),f(`div`,{class:this.classes?.value.toolbar,...this.item.toolbarAria},[f(`div`,{class:this.classes?.value.toolbarStart},t),f(`div`,{class:this.classes?.value.toolbarCenter},this.renderViews()),f(`div`,{class:this.classes?.value.toolbarEnd},n)])};renderActiveView=()=>{let e=this.item.i(`state`),t=e.getView(),n=e.getViewDate();if(t===`year`)return this.item.i(`year`).render(void 0,{viewDate:n,events:this.props.events,locale:this.props.locale,firstDayOfWeek:this.props.firstDayOfWeek,today:this.props.today,showToday:this.props.showToday,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,onMonthClick:this.item.onYearMonthClick,onDayClick:this.item.onDayClick});if(t===`week`||t===`day`){let e={...this.slots?.event?{event:this.slots.event}:{},...this.slots?.timeLabel?{timeLabel:this.slots.timeLabel}:{}},r={viewDate:n,events:this.props.events,locale:this.props.locale,firstDayOfWeek:this.props.firstDayOfWeek,today:this.props.today,startHour:this.props.startHour,endHour:this.props.endHour,showToday:this.props.showToday,showNowIndicator:this.props.showNowIndicator,highlightWeekends:this.props.highlightWeekends,bordered:this.props.bordered,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,textAllDay:this.props.textAllDay,onEventClick:this.item.onEventClick,onDayClick:this.item.onDayClick,onSlotClick:this.item.onSlotClick};return t===`day`?this.item.i(`day`).render(e,r):this.item.i(`week`).render(e,r)}let r={...this.slots?.dayHeader?{dayHeader:this.slots.dayHeader}:{},...this.slots?.event?{event:this.slots.event}:{},...this.slots?.dayExtra?{dayExtra:this.slots.dayExtra}:{},...this.slots?.morePopover?{morePopover:this.slots.morePopover}:{}};return this.item.i(`month`).render(r,{viewDate:n,events:this.props.events,locale:this.props.locale,firstDayOfWeek:this.props.firstDayOfWeek,today:this.props.today,showToday:this.props.showToday,showOutsideDays:this.props.showOutsideDays,fixedWeeks:this.props.fixedWeeks,maxVisibleEvents:this.props.maxVisibleEvents,highlightWeekends:this.props.highlightWeekends,bordered:this.props.bordered,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,textMoreEvents:this.props.textMoreEvents,textNoEvents:this.props.textNoEvents,onEventClick:this.item.onEventClick,onDayClick:this.item.onDayClick,onMoreClick:this.item.onMoreClick})};initExpose(){return{getView:()=>this.item.i(`state`).getView(),setView:e=>this.item.i(`state`).setView(e),getViewDate:()=>this.item.i(`state`).getViewDate(),setViewDate:e=>this.item.i(`state`).setViewDate(e),previous:()=>this.item.i(`state`).previous(),next:()=>this.item.i(`state`).next(),goToday:()=>this.item.i(`state`).goToday()}}initClasses(){return{main:{},toolbar:this.naming.getSubClass(`toolbar`),toolbarStart:this.naming.getSubClass(`toolbarStart`),toolbarCenter:this.naming.getSubClass(`toolbarCenter`),toolbarEnd:this.naming.getSubClass(`toolbarEnd`),title:this.naming.getSubClass(`title`),titleMonth:this.naming.getSubClass(`titleMonth`),titleYear:this.naming.getSubClass(`titleYear`),views:this.naming.getSubClass(`views`),navigation:this.naming.getSubClass(`navigation`),body:this.naming.getSubClass(`body`)}}initRender(){return f(`div`,d(this.item.aria,this.getAttrs(),this.getRootBindings()),[this.renderToolbar(),f(`div`,{class:this.classes?.value.body},this.renderActiveView())])}},y={view:`month`,views:[`day`,`week`,`month`,`year`],showDay:!0,showWeek:!0,showMonth:!0,showYear:!0,showToday:!0,showOutsideDays:!0,fixedWeeks:!1,maxVisibleEvents:3,startHour:0,endHour:24,showNowIndicator:!0,highlightWeekends:!0,bordered:!0}})))()}var x;function S(){return(S=G((()=>{on(),x=cn})))()}var C;function w(){return(w=G((()=>{un(),C=er})))()}var T;function E(){return(E=G((()=>{en(),T=rn})))()}var D;function O(){return(O=G((()=>{nr(),D=ir})))()}var k;function A(){return(A=G((()=>{or(),k=cr})))()}var j,M;function N(){return(N=G((()=>{c(),j={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},M={...y,iconPrevious:`chevron_left`,iconToday:`today`,iconNext:`chevron_right`,bordered:!0}})))()}var P;function F(){return(F=G((()=>{o(),b(),c(),ct(),S(),w(),E(),O(),A(),N(),P=rr({name:`D1CalendarBoard`,inheritAttrs:!1,__name:`D1CalendarBoard`,props:l({readonly:{type:Boolean},disabled:{type:Boolean},dayAttrs:{},monthAttrs:{},viewsAttrs:{},weekAttrs:{},yearAttrs:{},isSkeleton:{type:Boolean},textAllDay:{type:[String,Function]},textCalendar:{type:[String,Function]},textDay:{type:[String,Function]},textMonth:{type:[String,Function]},textMoreEvents:{type:[String,Function]},textNext:{type:[String,Function]},textNoEvents:{type:[String,Function]},textPrevious:{type:[String,Function]},textToday:{type:[String,Function]},textWeek:{type:[String,Function]},textYear:{type:[String,Function]},view:{},views:{},showDay:{type:Boolean},showWeek:{type:Boolean},showMonth:{type:Boolean},showYear:{type:Boolean},viewDate:{},events:{},locale:{},firstDayOfWeek:{},today:{},showToday:{type:Boolean},showOutsideDays:{type:Boolean},fixedWeeks:{type:Boolean},maxVisibleEvents:{},startHour:{},endHour:{},showNowIndicator:{type:Boolean},highlightWeekends:{type:Boolean},iconPrevious:{},iconToday:{},iconNext:{},navigationButtonAttrs:{},bordered:{type:Boolean},palette:{}},M),emits:[`update:view`,`update:viewDate`,`navigate`,`eventClick`,`dayClick`,`slotClick`,`moreClick`],setup(e,{expose:t,emit:n}){let r=e,i=s(()=>({main:{"d1-calendarBoard":!0,"d1-calendarBoard--bordered":r.bordered,"d1-calendarBoard--disabled":r.disabled,"d1-calendarBoard--readonly":r.readonly,[`d1-palette d1-palette--${r.palette}`]:V(j.palette,r.palette)}})),o=s(()=>({})),b=new v(`d1.calendarBoard`,r,{emits:n,classes:i,styles:o,components:{button:lt,calendarBoardDay:x,calendarBoardMonth:C,calendarBoardViews:T,calendarBoardWeek:D,calendarBoardYear:k},compMod:{navigationPrevious:{text:!0,inverse:!0,roundedFull:!0,size:`sm`},navigationToday:{text:!0,inverse:!0,roundedFull:!0,size:`sm`},navigationNext:{text:!0,inverse:!0,roundedFull:!0,size:`sm`}}}),l=b.render();return t(b.expose()),l}})})))()}var I;function L(){return(L=G((()=>{F(),I=P})))()}var R,z,B,a;function H(){return(H=G((()=>{st(),N(),R=[{name:`bordered`,type:`boolean`},{name:`dayAttrs`,type:`ConstrBind<CalendarBoardDayProps>`},{name:`disabled`,type:`boolean`},{name:`endHour`,type:`number`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`fixedWeeks`,type:`boolean`},{name:`highlightWeekends`,type:`boolean`},{name:`iconNext`,type:`IconValue`},{name:`iconPrevious`,type:`IconValue`},{name:`iconToday`,type:`IconValue`},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`maxVisibleEvents`,type:`number`},{name:`monthAttrs`,type:`ConstrBind<CalendarBoardMonthProps>`},{name:`navigationButtonAttrs`,type:`Partial<ButtonProps>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`showDay`,type:`boolean`},{name:`showMonth`,type:`boolean`},{name:`showNowIndicator`,type:`boolean`},{name:`showOutsideDays`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`showWeek`,type:`boolean`},{name:`showYear`,type:`boolean`},{name:`startHour`,type:`number`},{name:`textAllDay`,type:`TextValue`},{name:`textCalendar`,type:`TextValue`},{name:`textDay`,type:`TextValue`},{name:`textMonth`,type:`TextValue`},{name:`textMoreEvents`,type:`TextValue`},{name:`textNext`,type:`TextValue`},{name:`textNoEvents`,type:`TextValue`},{name:`textPrevious`,type:`TextValue`},{name:`textToday`,type:`TextValue`},{name:`textWeek`,type:`TextValue`},{name:`textYear`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`view`,type:`string`,option:[`day`,`week`,`month`,`year`]},{name:`viewDate`,type:`NumberOrStringOrDate`},{name:`views`,type:`readonly CalendarBoardView[]`},{name:`viewsAttrs`,type:`ConstrBind<CalendarBoardViewsProps>`},{name:`weekAttrs`,type:`ConstrBind<CalendarBoardWeekProps>`},{name:`yearAttrs`,type:`ConstrBind<CalendarBoardYearProps>`}],z=[{name:`dayExtra`,description:`Extra markers in Month day cell header / Дополнительные метки в заголовке ячейки дня`,properties:[{name:`props`,type:`(CalendarBoardMonthDayExtraSlot) | undefined`}]},{name:`dayHeader`,description:`Customizes Month day cell header / Кастомизирует заголовок ячейки дня в виде месяца`,properties:[{name:`props`,type:`(CalendarBoardMonthDayHeaderSlot) | undefined`}]},{name:`event`,description:`Customizes event pill/card rendering across Month, Week, and Day views / Кастомизирует рендеринг события`,properties:[{name:`props`,type:`(CalendarBoardMonthEventSlot | CalendarBoardTimelineEventSlot) | undefined`}]},{name:`morePopover`,description:`Customizes Month overflow popover / Кастомизирует попап «+N ещё»`,properties:[{name:`props`,type:`(CalendarBoardMonthMorePopoverSlot) | undefined`}]},{name:`timeLabel`,description:`Customizes timeline hour labels / Кастомизирует подписи часов в расписании`,properties:[{name:`props`,type:`(CalendarBoardTimelineTimeLabelSlot) | undefined`}]},{name:`toolbarCenter`,description:`Custom center toolbar slot overriding the default CalendarBoardViews switcher / Слот центра тулбара, заменяющий CalendarBoardViews`,properties:[{name:`props`,type:`(CalendarBoardToolbarSlot) | undefined`}]},{name:`toolbarEnd`,description:`Extra content at the end of the toolbar (e.g. search or filter) / Доп. контент в конце тулбара`,properties:[{name:`props`,type:`(CalendarBoardToolbarSlot) | undefined`}]},{name:`toolbarStart`,description:`Extra content at the start of the toolbar (e.g. add button) / Доп. контент в начале тулбара`,properties:[{name:`props`,type:`(CalendarBoardToolbarSlot) | undefined`}]}],B=[{name:`dayClick`,description:`Emitted when a user clicks a day cell or day header / Генерируется при клике по дню`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`eventClick`,description:`Emitted when a user clicks an event / Генерируется при клике по событию`,properties:[{name:`payload`,type:`CalendarBoardEventClickPayload`}]},{name:`moreClick`,description:`Emitted when a user clicks "+N more" in Month view / Генерируется при клике по «+N ещё»`,properties:[{name:`payload`,type:`CalendarBoardMoreClickPayload`}]},{name:`navigate`,description:`Emitted when view or anchor date changes via toolbar or drill-down / Генерируется при навигации`,properties:[{name:`payload`,type:`CalendarBoardNavigatePayload`}]},{name:`slotClick`,description:`Emitted when a user clicks an hour slot in Day/Week view / Генерируется при клике по часовому слоту`,properties:[{name:`payload`,type:`CalendarBoardSlotClickPayload`}]},{name:`update:view`,description:`Two-way binding update for view / Обновление активного режима просмотра`,properties:[{name:`view`,type:`CalendarBoardView`}]},{name:`update:viewDate`,description:`Two-way binding update for viewDate / Обновление активной опорной даты`,properties:[{name:`date`,type:`string`}]}],a={component:`CalendarBoard`,props:R,slots:z,events:B,defaults:M,wikiDesign:it}})))()}var U;function W(){return(W=G((()=>{rt(),at(),H(),U=new nt(a.component,a.props,a.defaults,a.wikiDesign,ot,oe)})))()}var t=e({CalendarBoard:()=>X,CalendarBoardTestNavigationAndExpose:()=>Q,CalendarBoardToolbarSlots:()=>Z,__namedExportsOrder:()=>lr,default:()=>Y}),K,q,J,Y,X,Z,Q,lr;function $(){return($=G((()=>{re(),L(),W(),o(),ae(),{expect:K,within:q,userEvent:J}=__STORYBOOK_MODULE_TEST__,Y={title:`Ui/CalendarBoard`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},X={render:e=>({components:{D1CalendarBoard:I},setup:()=>({args:e}),template:`
      <D1CalendarBoard
      v-bind="args"
      :view="args.view || 'month'"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :start-hour="args.startHour ?? 8"
      :end-hour="args.endHour ?? 18"
      :events="args.events || [
        { id: 'b1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'b2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'b3', title: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' },
        { id: 'b4', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' }
      ]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarBoard`),n=e.querySelector(`.d1-calendarBoard__toolbar`),r=e.querySelector(`.d1-calendarBoard__body`);await K(t).toBeInTheDocument(),await K(n).toBeInTheDocument(),await K(r).toBeInTheDocument()}},Z={name:`Слоты тулбара`,render:()=>({components:{D1CalendarBoard:I},template:`
        
        <D1CalendarBoard
          view="month"
          view-date="2026-12-27"
          today="2026-12-27"
          :events="[
            { id: 's1', title: 'Team Sync', start: '2026-12-27T10:00', end: '2026-12-27T11:00' }
          ]"
        >
          <template #toolbarCenter>
            <div class="wiki-storybook-card test-custom-center">Custom Center Slot</div>
          </template>
          <template #toolbarEnd>
            <button class="wiki-storybook-button test-custom-end">+ Add event</button>
          </template>
        </D1CalendarBoard>
      
    `}),play:async({canvasElement:e})=>{await K(e.querySelector(`.test-custom-center`)).toBeInTheDocument(),await K(e.querySelector(`.test-custom-end`)).toBeInTheDocument()}},Q={name:`Тест: Переключение видов, методы навигации expose и фильтрация видов`,render:()=>({components:{D1CalendarBoard:I},setup(){let e=r();return{boardReference:e,currentView:r(`month`),currentDate:r(`2026-12-27`),sampleEvents:[{id:`n1`,title:`Daily Standup`,start:`2026-12-27T09:00`,end:`2026-12-27T09:30`}],goNext:()=>{e.value?.next()},switchToDay:()=>{e.value?.setView(`day`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="goNext">Next Period</button>
            <button class="wiki-storybook-button" @click="switchToDay">Switch Day</button>
            <div class="wiki-storybook-card">View: {{ currentView }} | Date: {{ currentDate }}</div>
          </div>
          <D1CalendarBoard
            ref="boardReference"
            v-model:view="currentView"
            v-model:view-date="currentDate"
            today="2026-12-27"
            :start-hour="8"
            :end-hour="14"
            :events="sampleEvents"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=q(e),n=e.querySelector(`.wiki-storybook-card`);await J.click(t.getByRole(`button`,{name:`Next Period`})),await K(n).toHaveTextContent(`Date: 2027-01-01`),await J.click(t.getByRole(`button`,{name:`Switch Day`})),await K(n).toHaveTextContent(`View: day`)}},lr=[`CalendarBoard`,`CalendarBoardToolbarSlots`,`CalendarBoardTestNavigationAndExpose`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoard },
    setup: () => ({ args }),
    template: \`
      <D1CalendarBoard
      v-bind="args"
      :view="args.view || 'month'"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :start-hour="args.startHour ?? 8"
      :end-hour="args.endHour ?? 18"
      :events="args.events || [
        { id: 'b1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'b2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'b3', title: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' },
        { id: 'b4', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-calendarBoard')
    const toolbar = canvasElement.querySelector('.d1-calendarBoard__toolbar')
    const body = canvasElement.querySelector('.d1-calendarBoard__body')
    await expect(rootElement).toBeInTheDocument()
    await expect(toolbar).toBeInTheDocument()
    await expect(body).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Слоты тулбара',
  render: () => ({
    components: { D1CalendarBoard },
    template: \`
        
        <D1CalendarBoard
          view="month"
          view-date="2026-12-27"
          today="2026-12-27"
          :events="[
            { id: 's1', title: 'Team Sync', start: '2026-12-27T10:00', end: '2026-12-27T11:00' }
          ]"
        >
          <template #toolbarCenter>
            <div class="wiki-storybook-card test-custom-center">Custom Center Slot</div>
          </template>
          <template #toolbarEnd>
            <button class="wiki-storybook-button test-custom-end">+ Add event</button>
          </template>
        </D1CalendarBoard>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.test-custom-center')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.test-custom-end')).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Переключение видов, методы навигации expose и фильтрация видов',
  render: () => ({
    components: { D1CalendarBoard },
    setup() {
      const boardReference: Ref<CalendarBoardExpose | undefined> = ref()
      const currentView: Ref<CalendarBoardView> = ref('month')
      const currentDate: Ref<string> = ref('2026-12-27')
      const sampleEvents: CalendarBoardEventInput[] = [
        { id: 'n1', title: 'Daily Standup', start: '2026-12-27T09:00', end: '2026-12-27T09:30' }
      ]

      const goNext = (): void => {
        boardReference.value?.next()
      }

      const switchToDay = (): void => {
        boardReference.value?.setView('day')
      }

      return { boardReference, currentView, currentDate, sampleEvents, goNext, switchToDay }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="goNext">Next Period</button>
            <button class="wiki-storybook-button" @click="switchToDay">Switch Day</button>
            <div class="wiki-storybook-card">View: {{ currentView }} | Date: {{ currentDate }}</div>
          </div>
          <D1CalendarBoard
            ref="boardReference"
            v-model:view="currentView"
            v-model:view-date="currentDate"
            today="2026-12-27"
            :start-hour="8"
            :end-hour="14"
            :events="sampleEvents"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await userEvent.click(canvas.getByRole('button', { name: 'Next Period' }))
    await expect(card).toHaveTextContent('Date: 2027-01-01')

    await userEvent.click(canvas.getByRole('button', { name: 'Switch Day' }))
    await expect(card).toHaveTextContent('View: day')
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{U as a,$ as i,Z as n,W as o,t as r,X as t};