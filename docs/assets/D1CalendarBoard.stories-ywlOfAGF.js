import{n as K,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O as n,Pr as r,Tr as i,V,Vn as o,Yn as s,b,bi as l,dr as u,fn as d,fr as f,i as ee,n as te,or as p,rr,w as re,yi as ie}from"./iframe-DcaNqZNv.js";import{n as ae}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as m,t as oe}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as se,t as ce}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as le,t as ue}from"./EnabledInclude-DhOm4h2O-CKGgPmp-.js";import{i as de,r as et}from"./button-B8or4IEw.js";import{d as tt,f as nt,l as rt,n as it,o as at,t as ot}from"./wiki-_4Is9OVk.js";import{n as st,t as ct}from"./Button-vVoLmbHD.js";import{n as h,t as lt}from"./CalendarDate-DZ0vwm3j-BMp7lSlK.js";import{a as ut,n as dt,o as en,s as tn,t as nn}from"./D1CalendarBoardViews-DKnkGyXK.js";import{a as rn,n as an,o as on,t as sn}from"./D1CalendarBoardDay-tYm5VcfQ.js";import{a as cn,n as ln,o as un,t as dn}from"./D1CalendarBoardMonth-Ciy_jDxR.js";import{a as er,n as tr,o as nr,t as ne}from"./D1CalendarBoardWeek-CYRJInDY.js";import{a as ir,n as ar,o as or,t as sr}from"./D1CalendarBoardYear-DSx-sAbo.js";var g,_,v,y,c;function x(){return(x=K((()=>{o(),b(),lt(),en(),oe(),le(),ce(),et(),on(),un(),nr(),or(),g=`2000-01-01`,_=class extends re{props;emits;isMounted;internalView=r(void 0);internalViewDate=r(void 0);constructor(e,t,n){super(),this.props=e,this.emits=t,this.isMounted=n}views=s(()=>tn.resolveViews(this.props));activeView=s(()=>{let e=this.internalView.value??this.props.view??`month`,t=this.views.value;return t.length>0&&!t.includes(e)?t[0]:e});activeViewDate=s(()=>this.internalViewDate.value?this.internalViewDate.value:h.normalize(this.props.viewDate)||h.normalize(this.props.today)||(this.isMounted&&!this.isMounted.value?g:new d(void 0,`date`,this.locale).standard()));titleParts=s(()=>{let e=this.activeView.value,t=this.activeViewDate.value,[n,r,i]=h.parseYearMonthDay(t),V=this.locale;if(e===`year`)return{primary:String(n)};if(e===`day`){let e=new Date(n,r-1,i);return{primary:this.formatDate(e,V,{day:`numeric`,month:`long`,year:`numeric`})??t}}if(e===`week`){let e=this.props.firstDayOfWeek??new d(t,`date`,V).getFirstDayCode(),n=h.getWeekStart(t,e),r=h.addDays(n,6),[i,o,s]=h.parseYearMonthDay(n),[b,l,u]=h.parseYearMonthDay(r);return{primary:`${this.formatDate(new Date(i,o-1,s),V,{day:`numeric`,month:`short`})??n} – ${this.formatDate(new Date(b,l-1,u),V,{day:`numeric`,month:`short`})??r}`,secondary:i===b?String(i):`${i}–${b}`}}let o=new Date(n,r-1,1),s=this.formatDate(o,V,{month:`long`})??String(r);return{primary:s.length>0?s[0].toUpperCase()+s.slice(1):s,secondary:String(n)}});onMounted=()=>{this.stopWatch(),this.registerWatch(i(()=>this.props.view,()=>{this.internalView.value=void 0})),this.registerWatch(i(()=>this.props.viewDate,()=>{this.internalViewDate.value=void 0}))};get locale(){return this.props.locale||te.getLocation().value}getView(){return this.activeView.value}setView(e){this.activeView.value!==e&&(this.internalView.value=e,this.emits?.(`update:view`,e),this.emits?.(`navigate`,{view:e,viewDate:this.activeViewDate.value}))}getViewDate(){return this.activeViewDate.value}setViewDate(e){let t=h.normalize(e);t&&(this.internalViewDate.value=t,this.emits?.(`update:viewDate`,t),this.emits?.(`navigate`,{view:this.activeView.value,viewDate:t}))}previous(){this.step(-1)}next(){this.step(1)}goToday(){let e=h.normalize(this.props.today)??new d(void 0,`date`,this.locale).standard();this.setViewDate(e)}step(e){let t=this.activeView.value,n=this.activeViewDate.value;t===`day`?this.setViewDate(h.addDays(n,e)):t===`week`?this.setViewDate(h.addDays(n,e*7)):t===`year`?this.setViewDate(h.addYears(n,e)):this.setViewDate(h.addMonths(n,e))}formatDate(e,t,n){if(typeof Intl<`u`&&Intl.DateTimeFormat!==void 0)try{return new Intl.DateTimeFormat(t,n).format(e)}catch{}}},v=class extends ee{constructorItems={button:{item:de,parameters:()=>[this.props,this.naming,this.components]},day:{item:rn,parameters:()=>[this.props,this.naming,this.components]},enabled:{item:ue,canCreate:()=>!!(this.props.disabled||this.props.readonly),parameters:()=>[this.props]},month:{item:cn,parameters:()=>[this.props,this.naming,this.components]},state:{item:_,parameters:()=>[this.props,this.emits,this.isMounted]},text:se.getConstrItem(this.props),views:{item:ut,canCreate:()=>!this.slots?.toolbarCenter&&this.i(`state`).views.value.length>1,parameters:()=>[this.props,this.naming,this.components]},week:{item:er,parameters:()=>[this.props,this.naming,this.components]},year:{item:ir,parameters:()=>[this.props,this.naming,this.components]}};constructor(e,t,n,r,i,V,o){super(e,t,n,r,i,V,o)}get aria(){return{...m.role(`region`),...m.label(this.i(`text`).calendar),...this.callInstance(`enabled`,e=>e.aria)}}get navigationNextAria(){return m.label(this.i(`text`).next??`Next`)}get navigationPreviousAria(){return m.label(this.i(`text`).previous??`Previous`)}get navigationTodayAria(){return m.label(this.i(`text`).today??`Today`)}get toolbarAria(){return m.role(`toolbar`)}get toolbarSlotData(){let e=this.i(`state`);return{view:e.getView(),viewDate:e.getViewDate(),setView:t=>e.setView(t),previous:()=>e.previous(),next:()=>e.next(),goToday:()=>e.goToday()}}onViewSelect=e=>{this.callInstance(`enabled`,e=>e.isEnabled,!0)&&this.i(`state`).setView(e)};onDayClick=e=>{this.emits?.(`dayClick`,e)};onEventClick=e=>{this.emits?.(`eventClick`,e)};onMoreClick=e=>{this.emits?.(`moreClick`,e)};onSlotClick=e=>{this.emits?.(`slotClick`,e)};onYearMonthClick=e=>{let t=this.i(`state`);t.setViewDate(e.viewDate),t.views.value.includes(`month`)&&t.setView(`month`)}},y=class extends n{item;constructor(e,t,n,r=v){super(e,t,n),this.item=this.createLogic(r)}renderTitle=()=>{let e=this.item.i(`state`).titleParts.value;return p(`div`,{class:this.classes?.value.title},[p(`span`,{class:this.classes?.value.titleMonth},e.primary),e.secondary?p(`span`,{class:this.classes?.value.titleYear},e.secondary):null])};renderViews=()=>{if(this.slots?.toolbarCenter){let e=[];return this.initSlot(`toolbarCenter`,e,this.item.toolbarSlotData),e}return this.item.callInstance(`views`,e=>[p(`div`,{class:this.classes?.value.views},e.render(void 0,{modelValue:this.item.i(`state`).getView(),views:this.props.views,showDay:this.props.showDay,showWeek:this.props.showWeek,showMonth:this.props.showMonth,showYear:this.props.showYear,disabled:this.props.disabled,readonly:this.props.readonly,textDay:this.props.textDay,textWeek:this.props.textWeek,textMonth:this.props.textMonth,textYear:this.props.textYear,"onUpdate:modelValue":e=>this.item.onViewSelect(e)}))],[])};renderNavigation=()=>{let e=this.item.i(`state`),t=this.item.i(`button`),n=this.props.navigationButtonAttrs??{},r=!!this.props.disabled;return p(`div`,{class:this.classes?.value.navigation},[...t.render(void 0,f(n,this.item.navigationPreviousAria,{icon:this.props.iconPrevious,iconDir:!0,disabled:r,onClick:()=>e.previous()}),()=>!0,`navigationPrevious`),...this.props.showToday===!1?[]:t.render(void 0,f(n,this.item.navigationTodayAria,{icon:this.props.iconToday,disabled:r,onClick:()=>e.goToday()}),()=>!0,`navigationToday`),...t.render(void 0,f(n,this.item.navigationNextAria,{icon:this.props.iconNext,iconDir:!0,disabled:r,onClick:()=>e.next()}),()=>!0,`navigationNext`)])};renderToolbar=()=>{let e=this.item.toolbarSlotData,t=[this.renderTitle()],n=[this.renderNavigation()];return this.initSlot(`toolbarStart`,t,e),this.initSlot(`toolbarEnd`,n,e),p(`div`,{class:this.classes?.value.toolbar,...this.item.toolbarAria},[p(`div`,{class:this.classes?.value.toolbarStart},t),p(`div`,{class:this.classes?.value.toolbarCenter},this.renderViews()),p(`div`,{class:this.classes?.value.toolbarEnd},n)])};renderActiveView=()=>{let e=this.item.i(`state`),t=e.getView(),n=e.getViewDate();if(t===`year`)return this.item.i(`year`).render(void 0,{viewDate:n,events:this.props.events,locale:this.props.locale,firstDayOfWeek:this.props.firstDayOfWeek,today:this.props.today,showToday:this.props.showToday,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,onMonthClick:this.item.onYearMonthClick,onDayClick:this.item.onDayClick});if(t===`week`||t===`day`){let e={...this.slots?.event?{event:this.slots.event}:{},...this.slots?.timeLabel?{timeLabel:this.slots.timeLabel}:{}},r={viewDate:n,events:this.props.events,locale:this.props.locale,firstDayOfWeek:this.props.firstDayOfWeek,today:this.props.today,startHour:this.props.startHour,endHour:this.props.endHour,showToday:this.props.showToday,showNowIndicator:this.props.showNowIndicator,highlightWeekends:this.props.highlightWeekends,bordered:this.props.bordered,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,textAllDay:this.props.textAllDay,onEventClick:this.item.onEventClick,onDayClick:this.item.onDayClick,onSlotClick:this.item.onSlotClick};return t===`day`?this.item.i(`day`).render(e,r):this.item.i(`week`).render(e,r)}let r={...this.slots?.dayHeader?{dayHeader:this.slots.dayHeader}:{},...this.slots?.event?{event:this.slots.event}:{},...this.slots?.dayExtra?{dayExtra:this.slots.dayExtra}:{},...this.slots?.morePopover?{morePopover:this.slots.morePopover}:{}};return this.item.i(`month`).render(r,{viewDate:n,events:this.props.events,locale:this.props.locale,firstDayOfWeek:this.props.firstDayOfWeek,today:this.props.today,showToday:this.props.showToday,showOutsideDays:this.props.showOutsideDays,fixedWeeks:this.props.fixedWeeks,maxVisibleEvents:this.props.maxVisibleEvents,highlightWeekends:this.props.highlightWeekends,bordered:this.props.bordered,disabled:this.props.disabled,readonly:this.props.readonly,isSkeleton:this.props.isSkeleton,textMoreEvents:this.props.textMoreEvents,textNoEvents:this.props.textNoEvents,onEventClick:this.item.onEventClick,onDayClick:this.item.onDayClick,onMoreClick:this.item.onMoreClick})};initExpose(){return{getView:()=>this.item.i(`state`).getView(),setView:e=>this.item.i(`state`).setView(e),getViewDate:()=>this.item.i(`state`).getViewDate(),setViewDate:e=>this.item.i(`state`).setViewDate(e),previous:()=>this.item.i(`state`).previous(),next:()=>this.item.i(`state`).next(),goToday:()=>this.item.i(`state`).goToday()}}initClasses(){return{main:{},toolbar:this.naming.getSubClass(`toolbar`),toolbarStart:this.naming.getSubClass(`toolbarStart`),toolbarCenter:this.naming.getSubClass(`toolbarCenter`),toolbarEnd:this.naming.getSubClass(`toolbarEnd`),title:this.naming.getSubClass(`title`),titleMonth:this.naming.getSubClass(`titleMonth`),titleYear:this.naming.getSubClass(`titleYear`),views:this.naming.getSubClass(`views`),navigation:this.naming.getSubClass(`navigation`),body:this.naming.getSubClass(`body`)}}initRender(){return p(`div`,f(this.item.aria,this.getAttrs(),this.getRootBindings()),[this.renderToolbar(),p(`div`,{class:this.classes?.value.body},this.renderActiveView())])}},c={view:`month`,views:[`day`,`week`,`month`,`year`],showDay:!0,showWeek:!0,showMonth:!0,showYear:!0,showToday:!0,showOutsideDays:!0,fixedWeeks:!1,maxVisibleEvents:3,startHour:0,endHour:24,showNowIndicator:!0,highlightWeekends:!0,bordered:!0}})))()}var S;function C(){return(C=K((()=>{an(),S=sn})))()}var w;function T(){return(T=K((()=>{ln(),w=dn})))()}var E;function D(){return(D=K((()=>{dt(),E=nn})))()}var O;function k(){return(k=K((()=>{tr(),O=ne})))()}var A;function j(){return(j=K((()=>{ar(),A=sr})))()}var M,N;function P(){return(P=K((()=>{x(),M={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},N={...c,iconPrevious:`chevron_left`,iconToday:`today`,iconNext:`chevron_right`,bordered:!0}})))()}var F;function I(){return(I=K((()=>{o(),b(),x(),st(),C(),T(),D(),k(),j(),P(),F=rr({name:`D1CalendarBoard`,inheritAttrs:!1,__name:`D1CalendarBoard`,props:u({readonly:{type:Boolean},disabled:{type:Boolean},dayAttrs:{},monthAttrs:{},viewsAttrs:{},weekAttrs:{},yearAttrs:{},isSkeleton:{type:Boolean},textAllDay:{type:[String,Function]},textCalendar:{type:[String,Function]},textDay:{type:[String,Function]},textMonth:{type:[String,Function]},textMoreEvents:{type:[String,Function]},textNext:{type:[String,Function]},textNoEvents:{type:[String,Function]},textPrevious:{type:[String,Function]},textToday:{type:[String,Function]},textWeek:{type:[String,Function]},textYear:{type:[String,Function]},view:{},views:{},showDay:{type:Boolean},showWeek:{type:Boolean},showMonth:{type:Boolean},showYear:{type:Boolean},viewDate:{},events:{},locale:{},firstDayOfWeek:{},today:{},showToday:{type:Boolean},showOutsideDays:{type:Boolean},fixedWeeks:{type:Boolean},maxVisibleEvents:{},startHour:{},endHour:{},showNowIndicator:{type:Boolean},highlightWeekends:{type:Boolean},iconPrevious:{},iconToday:{},iconNext:{},navigationButtonAttrs:{},bordered:{type:Boolean},palette:{}},N),emits:[`update:view`,`update:viewDate`,`navigate`,`eventClick`,`dayClick`,`slotClick`,`moreClick`],setup(e,{expose:t,emit:n}){let r=e,i=s(()=>({main:{"d1-calendarBoard":!0,"d1-calendarBoard--bordered":r.bordered,"d1-calendarBoard--disabled":r.disabled,"d1-calendarBoard--readonly":r.readonly,[`d1-palette d1-palette--${r.palette}`]:V(M.palette,r.palette)}})),o=s(()=>({})),b=new y(`d1.calendarBoard`,r,{emits:n,classes:i,styles:o,components:{button:ct,calendarBoardDay:S,calendarBoardMonth:w,calendarBoardViews:E,calendarBoardWeek:O,calendarBoardYear:A},compMod:{navigationPrevious:{text:!0,inverse:!0,roundedFull:!0,size:`sm`},navigationToday:{text:!0,inverse:!0,roundedFull:!0,size:`sm`},navigationNext:{text:!0,inverse:!0,roundedFull:!0,size:`sm`}}}),l=b.render();return t(b.expose()),l}})})))()}var L;function R(){return(R=K((()=>{I(),L=F})))()}var z,B,a,H;function U(){return(U=K((()=>{ot(),P(),z=[{name:`bordered`,type:`boolean`},{name:`dayAttrs`,type:`ConstrBind<CalendarBoardDayProps>`},{name:`disabled`,type:`boolean`},{name:`endHour`,type:`number`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`fixedWeeks`,type:`boolean`},{name:`highlightWeekends`,type:`boolean`},{name:`iconNext`,type:`IconValue`},{name:`iconPrevious`,type:`IconValue`},{name:`iconToday`,type:`IconValue`},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`maxVisibleEvents`,type:`number`},{name:`monthAttrs`,type:`ConstrBind<CalendarBoardMonthProps>`},{name:`navigationButtonAttrs`,type:`Partial<ButtonProps>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`showDay`,type:`boolean`},{name:`showMonth`,type:`boolean`},{name:`showNowIndicator`,type:`boolean`},{name:`showOutsideDays`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`showWeek`,type:`boolean`},{name:`showYear`,type:`boolean`},{name:`startHour`,type:`number`},{name:`textAllDay`,type:`TextValue`},{name:`textCalendar`,type:`TextValue`},{name:`textDay`,type:`TextValue`},{name:`textMonth`,type:`TextValue`},{name:`textMoreEvents`,type:`TextValue`},{name:`textNext`,type:`TextValue`},{name:`textNoEvents`,type:`TextValue`},{name:`textPrevious`,type:`TextValue`},{name:`textToday`,type:`TextValue`},{name:`textWeek`,type:`TextValue`},{name:`textYear`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`view`,type:`string`,option:[`day`,`week`,`month`,`year`]},{name:`viewDate`,type:`NumberOrStringOrDate`},{name:`views`,type:`readonly CalendarBoardView[]`},{name:`viewsAttrs`,type:`ConstrBind<CalendarBoardViewsProps>`},{name:`weekAttrs`,type:`ConstrBind<CalendarBoardWeekProps>`},{name:`yearAttrs`,type:`ConstrBind<CalendarBoardYearProps>`}],B=[{name:`dayExtra`,description:`Extra markers in Month day cell header / Дополнительные метки в заголовке ячейки дня`,properties:[{name:`props`,type:`(CalendarBoardMonthDayExtraSlot) | undefined`}]},{name:`dayHeader`,description:`Customizes Month day cell header / Кастомизирует заголовок ячейки дня в виде месяца`,properties:[{name:`props`,type:`(CalendarBoardMonthDayHeaderSlot) | undefined`}]},{name:`event`,description:`Customizes event pill/card rendering across Month, Week, and Day views / Кастомизирует рендеринг события`,properties:[{name:`props`,type:`(CalendarBoardMonthEventSlot | CalendarBoardTimelineEventSlot) | undefined`}]},{name:`morePopover`,description:`Customizes Month overflow popover / Кастомизирует попап «+N ещё»`,properties:[{name:`props`,type:`(CalendarBoardMonthMorePopoverSlot) | undefined`}]},{name:`timeLabel`,description:`Customizes timeline hour labels / Кастомизирует подписи часов в расписании`,properties:[{name:`props`,type:`(CalendarBoardTimelineTimeLabelSlot) | undefined`}]},{name:`toolbarCenter`,description:`Custom center toolbar slot overriding the default CalendarBoardViews switcher / Слот центра тулбара, заменяющий CalendarBoardViews`,properties:[{name:`props`,type:`(CalendarBoardToolbarSlot) | undefined`}]},{name:`toolbarEnd`,description:`Extra content at the end of the toolbar (e.g. search or filter) / Доп. контент в конце тулбара`,properties:[{name:`props`,type:`(CalendarBoardToolbarSlot) | undefined`}]},{name:`toolbarStart`,description:`Extra content at the start of the toolbar (e.g. add button) / Доп. контент в начале тулбара`,properties:[{name:`props`,type:`(CalendarBoardToolbarSlot) | undefined`}]}],a=[{name:`dayClick`,description:`Emitted when a user clicks a day cell or day header / Генерируется при клике по дню`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`eventClick`,description:`Emitted when a user clicks an event / Генерируется при клике по событию`,properties:[{name:`payload`,type:`CalendarBoardEventClickPayload`}]},{name:`moreClick`,description:`Emitted when a user clicks "+N more" in Month view / Генерируется при клике по «+N ещё»`,properties:[{name:`payload`,type:`CalendarBoardMoreClickPayload`}]},{name:`navigate`,description:`Emitted when view or anchor date changes via toolbar or drill-down / Генерируется при навигации`,properties:[{name:`payload`,type:`CalendarBoardNavigatePayload`}]},{name:`slotClick`,description:`Emitted when a user clicks an hour slot in Day/Week view / Генерируется при клике по часовому слоту`,properties:[{name:`payload`,type:`CalendarBoardSlotClickPayload`}]},{name:`update:view`,description:`Two-way binding update for view / Обновление активного режима просмотра`,properties:[{name:`view`,type:`CalendarBoardView`}]},{name:`update:viewDate`,description:`Two-way binding update for viewDate / Обновление активной опорной даты`,properties:[{name:`date`,type:`string`}]}],H={component:`CalendarBoard`,props:z,slots:B,events:a,defaults:N,wikiDesign:it}})))()}var W;function G(){return(G=K((()=>{nt(),at(),U(),W=new tt(H.component,H.props,H.defaults,H.wikiDesign,rt,ae)})))()}var t=e({CalendarBoard:()=>X,CalendarBoardTestNavigationAndExpose:()=>Q,CalendarBoardToolbarSlots:()=>Z,__namedExportsOrder:()=>lr,default:()=>cr}),q,J,Y,cr,X,Z,Q,lr;function $(){return($=K((()=>{ie(),R(),G(),o(),l(),{expect:q,within:J,userEvent:Y}=__STORYBOOK_MODULE_TEST__,cr={title:`Ui/CalendarBoard`,component:L,parameters:{design:`d1`,docs:{description:{component:W.getDescription()}}},argTypes:W.getWiki(),args:W.getValues()},X={render:e=>({components:{D1CalendarBoard:L},setup:()=>({args:e}),template:`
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
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarBoard`),n=e.querySelector(`.d1-calendarBoard__toolbar`),r=e.querySelector(`.d1-calendarBoard__body`);await q(t).toBeInTheDocument(),await q(n).toBeInTheDocument(),await q(r).toBeInTheDocument()}},Z={name:`Слоты тулбара`,render:()=>({components:{D1CalendarBoard:L},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await q(e.querySelector(`.test-custom-center`)).toBeInTheDocument(),await q(e.querySelector(`.test-custom-end`)).toBeInTheDocument()}},Q={name:`Тест: Переключение видов, методы навигации expose и фильтрация видов`,render:()=>({components:{D1CalendarBoard:L},setup(){let e=r();return{boardReference:e,currentView:r(`month`),currentDate:r(`2026-12-27`),sampleEvents:[{id:`n1`,title:`Daily Standup`,start:`2026-12-27T09:00`,end:`2026-12-27T09:30`}],goNext:()=>{e.value?.next()},switchToDay:()=>{e.value?.setView(`day`)}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=J(e),n=e.querySelector(`.wiki-storybook-card`);await Y.click(t.getByRole(`button`,{name:`Next Period`})),await q(n).toHaveTextContent(`Date: 2027-01-01`),await Y.click(t.getByRole(`button`,{name:`Switch Day`})),await q(n).toHaveTextContent(`View: day`)}},lr=[`CalendarBoard`,`CalendarBoardToolbarSlots`,`CalendarBoardTestNavigationAndExpose`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}export{W as a,$ as i,Z as n,G as o,t as r,X as t};