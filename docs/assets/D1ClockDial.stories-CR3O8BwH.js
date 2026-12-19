import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,A as r,Ct as i,E as a,En as o,Rn as s,Rt as c,Tn as l,at as u,bn as d,en as f,f as p,gn as m,mn as h,s as ee,u as te,vn as ne,vr as re,y as ie,yr as ae,z as oe}from"./iframe-DVSrIVEG.js";import{t as se}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as ce}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as le,t as ue}from"./EnabledInclude-nCwjOf_B-D8jy_00d.js";import{d as de,f as et,n as tt,o as nt,s as rt,t as it}from"./wiki-DjMatuzr.js";import{n as at,t as ot}from"./ModelValueInclude-CgKFxIp5-Dh-52cEN.js";var _,v,y,b,x,st,ct,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),h(),ce(),ue(),ot(),_=360,v=12,y=60,b=3600,x=class{naming;list;value;constructor(e,t,n){this.naming=e,this.list=t,this.value=n}get styleHour(){let e=this.value();if(e.isHourVisible()){let t=_/v*e.hour;return e.isMinuteVisible()&&(t+=_/v/y*e.minute),e.isSecondVisible()&&(t+=_/v/b*e.second),this.getStyle(t)}return{}}get styleMinute(){let e=this.value();if(e.isMinuteVisible()){let t=_/y*e.minute;return e.isSecondVisible()&&(t+=_/b*e.second),this.getStyle(t)}return{}}get styleSecond(){let e=this.value();return e.isSecondVisible()?this.getStyle(_/y*e.second):{}}get styleSelect(){let e=this.value();return e.isArrowSelectVisible()?this.getStyle(this.list().rotate*e.value):{}}getStyle(e){return{[this.naming.getStyle(`arrowRotate`)]:`${e}deg`}}},st=class{props;emit;enabled;list;value;constructor(e,t,n,r,i){this.props=e,this.emit=t,this.enabled=n,this.list=r,this.value=i}decrease(){this.isInteractive()&&this.step(!1)}increase(){this.isInteractive()&&this.step(!0)}toEdge(e){if(!this.isInteractive())return;let t=this.getEnabledMarks();if(t.length===0)return;let n=e?t[t.length-1]:t[0];n&&this.updateValue(n.value)}isInteractive(){return this.enabled().isEnabled&&!this.props.clock}getEnabledMarks(){return this.list().marks.value.filter(e=>!e.disabled)}getNextIndex(e,t,n){return n<=0?0:t?(e+1)%n:(e-1+n)%n}updateValue(e){let t=this.emit();this.value().set(e),t.emit(`input`),t.emit(`change`)}findClosestIndex(e,t){let n=0,r=1/0,i=t.length;for(let a=0;a<i;a++){let i=t[a];if(!i)continue;let o=Math.abs(i.value-e);o<r&&(r=o,n=a)}return n}step(e){let t=this.getEnabledMarks();if(t.length===0||this.stepInitial(e,t))return;let n=this.value().value,r=t.findIndex(e=>e.value===n),i=r===-1?this.findClosestIndex(n,t):r,a=t[this.getNextIndex(i,e,t.length)];a&&this.updateValue(a.value)}stepInitial(e,t){if(this.value().isSelectVisible())return!1;let n=e?t[0]:t[t.length-1];return n&&this.updateValue(n.value),!0}},ct=class{props;list;value;emits;constructor(e,t,n,r){this.props=e,this.list=t,this.value=n,this.emits=r}emit(e=`input`){if(!this.emits)return;let t=this.value().value,n=this.list().find(t),r={clock:this.props.type,item:n,value:t};e===`input`?(this.emits(`input`,r,t),this.emits(`inputLite`,t)):e===`change`&&(this.emits(`change`,r,t),this.emits(`changeLite`,t))}},S=class extends te{props;element;control;emit;enabled;list;model;select;isChanged=!1;isDragging=!1;pendingClient;constructor(e,t,n,r,i,a,o,s){super(),this.props=e,this.element=t,this.control=n,this.emit=r,this.enabled=i,this.list=a,this.model=o,this.select=s}static is(e){return!e?.clock}onUnmounted=()=>{this.cancelMoveFrame(),this.isDragging=!1,this.isChanged=!1,this.stopListeners()};onClick=e=>{if(!this.isInteractive())return;this.element.value?.focus();let t=((i()&&e.target instanceof Element?e.target:null)?.closest(`[data-value]`))?.dataset.value;if(c(t,!0)){let e=Number(t);if(!Number.isNaN(e)){let t=this.list().find(e);if(t&&!t.disabled){let t=this.emit();this.model().set(e),t.emit(`input`),t.emit(`change`)}}}};onKeydown=e=>{if(!e.isComposing&&this.isInteractive())switch(n(e)){case`ArrowRight`:case`ArrowUp`:e.preventDefault(),this.control().increase();break;case`ArrowLeft`:case`ArrowDown`:e.preventDefault(),this.control().decrease();break;case`Home`:e.preventDefault(),this.control().toEdge(!1);break;case`End`:e.preventDefault(),this.control().toEdge(!0)}};onStart=e=>{!this.isInteractive()||`button`in e&&e.button!==0||(this.element.value?.focus(),e.cancelable!==!1&&e.preventDefault(),this.isDragging?(this.cancelMoveFrame(),this.stopListeners()):this.isChanged=!1,this.isDragging=!0,this.updateByCoordinates(f(e)),this.isDragging&&this.startListeners())};isInteractive(){return this.enabled().isEnabled&&!this.props.clock}updateByCoordinates(e){this.select().selectByCoordinates(e.x,e.y)&&(this.isChanged=!0,this.emit().emit(`input`))}cancelMoveFrame(){this.stopAnimationFrame(),this.pendingClient=void 0}flushMove=()=>{let e=this.pendingClient;this.pendingClient=void 0,e&&this.isDragging&&this.updateByCoordinates(e)};flushPendingMove(){this.animationFrameStops?.length&&(this.stopAnimationFrame(),this.flushMove())}onPointerEnd=()=>{this.isDragging&&(this.flushPendingMove(),this.isDragging=!1,this.stopListeners(),this.isChanged&&(this.isChanged=!1,this.emit().emit(`change`)))};onPointerMove=e=>{this.isDragging&&(e.type===`touchmove`&&e.cancelable&&e.preventDefault(),this.scheduleMove(f(e)))};scheduleMove(e){this.pendingClient=e,this.animationFrameStops?.length||(typeof requestAnimationFrame==`function`?this.startAnimationFrame(this.flushMove,!0):this.flushMove())}startListeners(){i()&&(window.addEventListener(`mousemove`,this.onPointerMove),window.addEventListener(`mouseup`,this.onPointerEnd),window.addEventListener(`touchmove`,this.onPointerMove,{passive:!1}),window.addEventListener(`touchend`,this.onPointerEnd),window.addEventListener(`touchcancel`,this.onPointerEnd),window.addEventListener(`pointercancel`,this.onPointerEnd),window.addEventListener(`blur`,this.onPointerEnd))}stopListeners(){i()&&(window.removeEventListener(`mousemove`,this.onPointerMove),window.removeEventListener(`mouseup`,this.onPointerEnd),window.removeEventListener(`touchmove`,this.onPointerMove),window.removeEventListener(`touchend`,this.onPointerEnd),window.removeEventListener(`touchcancel`,this.onPointerEnd),window.removeEventListener(`pointercancel`,this.onPointerEnd),window.removeEventListener(`blur`,this.onPointerEnd))}},C=360,w=12,T=24,E=60,D=10,O=class{props;naming;constructor(e,t){this.props=e,this.naming=t}marks=m(()=>{let e=[],t=this.maxCount,n=this.rotate,r=a(this.props.min??0),i=a(this.props.max??E),o=a(this.props.step??1),s=this.naming.getStyle(`valueRotate`),c=!!this.props.disabled;for(let a=1;a<=t;a++){let l=a===t&&t!==w?0:a,u=`${n*a}deg`,d=l<D?`0${l}`:`${l}`,f=t===T&&(l>w||l===0),p=o<=1||(l-r)%o===0,m=c||l<r||l>i||!p;e.push({name:d,rotate:u,section:f,style:{[s]:u},value:l,disabled:m})}return e});get maxCount(){switch(this.props.type){case`12`:return w;case`24`:return T;default:return E}}get rotate(){switch(this.props.type){case`12`:case`24`:return C/w;default:return C/E}}isSection(e){return!!this.find(e)?.section}find(e){if(!(u(e)||e===-1||Number.isNaN(e)))return this.marks.value.find(t=>t.value===e)}},k=class{props;enabled;list;model;itemElements=new Map;constructor(e,t,n,r){this.props=e,this.enabled=t,this.list=n,this.model=r}static is(e){return!e?.clock}setElement(e,t){t?this.itemElements.set(e,t):this.itemElements.delete(e)}reset(){return this.itemElements.clear(),this}selectByCoordinates(e,t){if(!this.enabled().isEnabled||this.props.clock||this.itemElements.size===0||!Number.isFinite(e)||!Number.isFinite(t))return null;let n=this.list().marks.value,r=n.length,i,a;if(r===0)return null;for(let o=0;o<r;o++){let r=n[o];if(!r||r.disabled)continue;let s=this.itemElements.get(o);if(!s)continue;let c=s.getBoundingClientRect(),l=c.left+c.width/2,u=c.top+c.height/2,d=e-l,f=t-u,p=d*d+f*f;(i===void 0||p<i)&&(i=p,a=r)}if(!a)return null;let o=this.model();return a.value===o.get()?null:(o.set(a.value),a)}},A=1970,j=class{props;model;constructor(e,t){this.props=e,this.model=t}get hour(){return a(this.props.hour)}get minute(){return a(this.props.minute)}get second(){return a(this.props.second)}get text(){let e=new Date(A,0,1,this.hour,this.minute,this.second);return new oe().date(e,this.isSecondVisible()?`time`:`hour-minute`,void 0,this.props.type===`24`)}get value(){return a(this.model().get())}isArrowSelectVisible(){return this.isSelectVisible()&&(this.props.type!==`12`||this.value>0)}isHourVisible(){return!u(this.props.hour)&&!Number.isNaN(this.props.hour)}isMinuteVisible(){return!u(this.props.minute)&&!Number.isNaN(this.props.minute)}isSecondVisible(){return!u(this.props.second)&&!Number.isNaN(this.props.second)}isSelectVisible(){let e=this.model().get();return!this.props.clock&&!u(e)&&!Number.isNaN(e)}isTextVisible(){return!!(this.props.clock&&this.props.showTime)}set(e){this.model().set(e)}},M=class extends ie{constructorItems={arrows:{item:x,parameters:()=>[this.naming,()=>this.i(`list`),()=>this.i(`value`)]},control:{item:st,parameters:()=>[this.props,()=>this.i(`emit`),()=>this.i(`enabled`),()=>this.i(`list`),()=>this.i(`value`)]},emit:{item:ct,parameters:()=>[this.props,()=>this.i(`list`),()=>this.i(`value`),this.emits]},enabled:{item:le,parameters:()=>[this.props]},event:{item:S,canCreate:()=>S.is(this.props),parameters:()=>[this.props,this.element,()=>this.i(`control`),()=>this.i(`emit`),()=>this.i(`enabled`),()=>this.i(`list`),()=>this.i(`model`),()=>this.i(`select`)]},list:{item:O,parameters:()=>[this.props,this.naming]},model:{item:at,parameters:()=>[`value`,this.emits,void 0,m(()=>this.props.modelValue??this.props.value),()=>this.props.readonly]},select:{item:k,canCreate:()=>k.is(this.props),parameters:()=>[this.props,()=>this.i(`enabled`),()=>this.i(`list`),()=>this.i(`model`)]},value:{item:j,parameters:()=>[this.props,()=>this.i(`model`)]}};get aria(){return this.props.clock?{...g.role(`timer`),...g.label(this.i(`value`).text),...this.i(`enabled`).aria}:{...g.role(`slider`),...g.valueMinMax(this.i(`value`).value,this.props.min,this.props.max),...this.i(`enabled`).aria,...g.readonly(!!this.props.readonly)}}get binds(){let e={tabindex:this.tabindex,...this.aria};return S.is(this.props)&&(e.onKeydown=this.onKeydown),e}get classes(){let e=this.i(`value`),t=e.isSelectVisible();return{[this.naming.getStatusClass(`section`)]:t&&this.i(`list`).isSection(e.value),[this.naming.getStatusClass(`selected`)]:t}}get tabindex(){return this.props.clock?void 0:this.i(`enabled`).isEnabled?0:-1}onClick=e=>{this.callInstance(`event`,t=>t.onClick(e))};onKeydown=e=>{this.callInstance(`event`,t=>t.onKeydown(e))};onStart=e=>{this.callInstance(`event`,t=>t.onStart(e))}},N=class extends ee{item;constructor(e,t,n,r=M){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderCensor=()=>this.item.i(`value`).isSelectVisible()?[d(`div`,{class:this.classes?.value.censor,...g.hidden(),onMousedown:this.item.onStart,onTouchstart:this.item.onStart})]:[];renderDial=()=>{let e=this.item.i(`value`),t=this.initSlot(`default`)??(e.isTextVisible()?e.text:void 0);return[d(`div`,this.getKeyClass(`dial`),t)]};renderInfo=()=>{let e=[],t=this.item.i(`value`);return t.isArrowSelectVisible()?e.push(d(`span`,{class:[this.classes?.value.arrow,this.classes?.value.arrowSelect],style:this.item.i(`arrows`).styleSelect})):this.props.clock&&(t.isHourVisible()&&e.push(d(`span`,{class:[this.classes?.value.arrow,this.classes?.value.arrowHour],style:this.item.i(`arrows`).styleHour})),t.isMinuteVisible()&&e.push(d(`span`,{class:[this.classes?.value.arrow,this.classes?.value.arrowMinute],style:this.item.i(`arrows`).styleMinute})),t.isSecondVisible()&&e.push(d(`span`,{class:[this.classes?.value.arrow,this.classes?.value.arrowSecond],style:this.item.i(`arrows`).styleSecond}))),[d(`div`,{...this.getKeyClass(`info`),...g.hidden()},e)]};renderList=()=>{let e=this.item.i(`list`).marks.value,t=this.item.i(`value`),n=t.isSelectVisible(),r=n?t.value:void 0,a=this.classes?.value.value;this.item.hasInstance(`select`)&&this.item.i(`select`).reset();let o=e.map((e,t)=>{let o=n&&e.value===r,s=this.slots?.item?this.initSlot(`item`,void 0,{item:e}):e.name;return d(`span`,{key:`${e.value}-${t}`,class:a?{[a]:!0,[`${a}--selected`]:o,[`${a}--disabled`]:e.disabled}:void 0,"data-value":e.value,style:e.style,onClick:e.disabled||this.props.clock?void 0:this.item.onClick},[d(`span`,{ref:e=>{this.item.callInstance(`select`,n=>n.setElement(t,i()&&e instanceof HTMLElement?e:null))},class:this.classes?.value.name},s)])});return[d(`div`,this.getKeyClass(`list`),o)]};renderPoint=()=>[d(`div`,{...this.getKeyClass(`point`),...g.hidden()})];initExpose(){return{getValue:()=>this.item.i(`model`).get(),setValue:e=>this.item.i(`model`).set(e),selectByCoordinates:(e,t)=>this.item.callInstance(`select`,n=>n.selectByCoordinates(e,t),null)}}initClasses(){return{main:this.item.classes,list:this.naming.getSubClass(`list`),value:this.naming.getSubClass(`value`),name:this.naming.getSubClass(`name`),info:this.naming.getSubClass(`info`),arrow:this.naming.getSubClass(`arrow`),arrowHour:this.naming.getSubClass(`arrowHour`),arrowMinute:this.naming.getSubClass(`arrowMinute`),arrowSecond:this.naming.getSubClass(`arrowSecond`),arrowSelect:this.naming.getSubClass(`arrowSelect`),point:this.naming.getSubClass(`point`),dial:this.naming.getSubClass(`dial`),censor:this.naming.getSubClass(`censor`)}}initStyles(){return{}}initRender(){let e=[...this.renderList(),...this.renderInfo(),...this.renderPoint(),...this.renderDial(),...this.renderCensor()];return d(`div`,o(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}},P={min:0,max:60,step:1,type:`12`}})))()}var I,L;function R(){return(R=e((()=>{F(),I={type:[`12`,`24`,`minute`,`second`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},L={...P,type:`12`}})))()}var lt;function ut(){return(ut=e((()=>{h(),p(),F(),R(),lt=ne({name:`D1ClockDial`,inheritAttrs:!1,__name:`D1ClockDial`,props:l({modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},readonly:{type:Boolean},disabled:{type:Boolean},step:{},min:{},max:{},value:{},hour:{},minute:{},second:{},clock:{type:Boolean},showTime:{type:Boolean},type:{},palette:{}},L),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`],setup(e,{expose:t,emit:n}){let i=n,a=e,o=m(()=>({main:{"d1-clockDial":!0,"d1-clockDial--disabled":a.disabled,"d1-clockDial--readonly":a.readonly,[`d1-clockDial--type--${a.type}`]:r(I.type,a.type),[`d1-palette d1-palette--${a.palette}`]:r(I.palette,a.palette)}})),s=m(()=>({})),c=new N(`d1.clockDial`,a,{emits:i,classes:o,styles:s}),l=c.render();return t(c.expose()),l}})})))()}var z;function dt(){return(dt=e((()=>{ut(),z=lt})))()}var en,tn,nn,B;function rn(){return(rn=e((()=>{it(),R(),en=[{name:`clock`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`hour`,type:`number`},{name:`max`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`minute`,type:`number`},{name:`modelValue`,type:`number`},{name:`onUpdate:modelValue`,type:`((value: number) => void)`},{name:`onUpdate:value`,type:`((value: number) => void)`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`readonly`,type:`boolean`},{name:`second`,type:`number`},{name:`showTime`,type:`boolean`},{name:`step`,type:`NumberOrString`},{name:`type`,type:`string`,option:[`12`,`24`,`minute`,`second`]},{name:`value`,type:`number`}],tn=[{name:`default`,description:`Default center dial slot / Слот по умолчанию для центрального циферблата`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`item`,description:`Custom clock item slot / Слот для пользовательского элемента часов`,properties:[{name:`props`,type:`(ClockDialMarkSlot) | undefined`}]}],nn=[{name:`change`,description:`Change event triggered on interaction end / Событие изменения, вызываемое при завершении взаимодействия`,properties:[{name:`event`,type:`ClockDialEventItem`},{name:`value`,type:`number`}]},{name:`changeLite`,description:`Change event lite version / Упрощенная версия события изменения`,properties:[{name:`value`,type:`number`}]},{name:`input`,description:`Input event triggered on selection change / Событие ввода, вызываемое при изменении выбора`,properties:[{name:`event`,type:`ClockDialEventItem`},{name:`value`,type:`number`}]},{name:`inputLite`,description:`Input event lite version / Упрощенная версия события ввода`,properties:[{name:`value`,type:`number`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],B={component:`ClockDial`,props:en,slots:tn,events:nn,defaults:L,wikiDesign:tt}})))()}var V;function H(){return(H=e((()=>{et(),nt(),rn(),V=new de(B.component,B.props,B.defaults,B.wikiDesign,rt,se)})))()}var an=t({ClockDial:()=>q,ClockDialClock:()=>X,ClockDialTestSlotsAndEvents:()=>Q,ClockDialTestStates:()=>Z,ClockDialType:()=>J,ClockDialVModel:()=>Y,__namedExportsOrder:()=>sn,default:()=>K}),U,W,G,on,K,q,J,Y,X,Z,Q,sn;function $(){return($=e((()=>{re(),dt(),H(),h(),ae(),{expect:U,within:W,userEvent:G,fireEvent:on}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/ClockDial`,component:z,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1ClockDial:z},setup:()=>({args:e}),template:`
      <D1ClockDial v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-clockDial`);await U(t).toBeInTheDocument()}},J={name:`Типы циферблата и ограничения`,render:()=>({components:{D1ClockDial:z},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">12-Hour</div>
            <D1ClockDial type="12" :value="10" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">24-Hour (min: 9, max: 18)</div>
            <D1ClockDial
              type="24"
              :value="16"
              :min="9"
              :max="18"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Minute (step: 5)</div>
            <D1ClockDial
              type="minute"
              :value="45"
              :step="5"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Second</div>
            <D1ClockDial type="second" :value="30" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockDial`);await U(t.length).toBe(4),await U(t[0]).toHaveClass(`d1-clockDial--type--12`),await U(t[1]).toHaveClass(`d1-clockDial--type--24`),await U(t[1]).toHaveClass(`d1-clockDial--section`),await U(t[2]).toHaveClass(`d1-clockDial--type--minute`),await U(t[3]).toHaveClass(`d1-clockDial--type--second`)}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ClockDial:z},setup(){return{hour:s(9)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-vmodel-value">Selected hour: {{ hour }}</span>
            <button class="wiki-storybook-button" @click="hour = 12">Set 12</button>
            <button class="wiki-storybook-button" @click="hour = 6">Set 6</button>
          </div>
          <D1ClockDial
            v-model="hour"
            type="12"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await t(`Verify initial value and update via buttons`,async()=>{await U(n.getByTestId(`clock-dial-vmodel-value`)).toHaveTextContent(`Selected hour: 9`),await G.click(n.getByText(`Set 12`)),await U(n.getByTestId(`clock-dial-vmodel-value`)).toHaveTextContent(`Selected hour: 12`),await G.click(n.getByText(`Set 6`)),await U(n.getByTestId(`clock-dial-vmodel-value`)).toHaveTextContent(`Selected hour: 6`)})}},X={name:`Режим часов со стрелками`,render:()=>({components:{D1ClockDial:z},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">10:15:30</div>
            <D1ClockDial
              clock
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">showTime</div>
            <D1ClockDial
              clock
              show-time
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockDial`);await U(t.length).toBe(2),await U(t[0].querySelector(`.d1-clockDial__arrowHour`)).toBeInTheDocument(),await U(t[0].querySelector(`.d1-clockDial__arrowMinute`)).toBeInTheDocument(),await U(t[0].querySelector(`.d1-clockDial__arrowSecond`)).toBeInTheDocument(),await U(t[1].querySelector(`.d1-clockDial__dial`)).toHaveTextContent(`10:15:30`)}},Z={name:`Тест: Отключённое, только для чтения и ограничения диапазона`,render:()=>({components:{D1ClockDial:z},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockDial type="12" :value="6" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockDial type="12" :value="9" readonly />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">min 3 max 9 step 2</div>
            <D1ClockDial type="12" :value="5" :min="3" :max="9" :step="2" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockDial`);await U(t.length).toBe(3),await U(t[0]).toHaveClass(`d1-clockDial--disabled`),await U(t[0]).toHaveAttribute(`aria-disabled`,`true`),await U(t[1]).toHaveClass(`d1-clockDial--readonly`),await U(t[1]).toHaveAttribute(`aria-readonly`,`true`);let n=t[2].querySelector(`[data-value="1"]`);await U(n).toHaveClass(`d1-clockDial__value--disabled`)}},Q={name:`Тест: Слоты, события и expose API`,render:()=>({components:{D1ClockDial:z},setup(){let e=s(),t=s(``);return{dialRef:e,lastEvent:t,currentValue:s(3),onChange:(e,n)=>{t.value=`change:`+n},setZero:()=>{e.value?.setValue(0)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-test-event">{{ lastEvent }}</span>
            <span data-testid="clock-dial-test-value">{{ currentValue }}</span>
            <button class="wiki-storybook-button" @click="setZero">Set Zero</button>
          </div>
          <D1ClockDial
            ref="dialRef"
            v-model="currentValue"
            type="24"
            @change="onChange"
          >
            <template #default>CENTER</template>
            <template #item="{ item }">{{ item.value }}h</template>
          </D1ClockDial>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=e.querySelector(`.d1-clockDial`);await U(n?.querySelector(`.d1-clockDial__dial`)).toHaveTextContent(`CENTER`),await U(n?.querySelector(`[data-value="3"]`)).toHaveTextContent(`3h`),await G.click(t.getByText(`Set Zero`)),await U(t.getByTestId(`clock-dial-test-value`)).toHaveTextContent(`0`);let r=n?.querySelector(`[data-value="9"]`);r&&await on.click(r),await U(t.getByTestId(`clock-dial-test-event`)).toHaveTextContent(`change:9`)}},sn=[`ClockDial`,`ClockDialType`,`ClockDialVModel`,`ClockDialClock`,`ClockDialTestStates`,`ClockDialTestSlotsAndEvents`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClockDial },
    setup: () => ({ args }),
    template: \`
      <D1ClockDial v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-clockDial')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Типы циферблата и ограничения',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">12-Hour</div>
            <D1ClockDial type="12" :value="10" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">24-Hour (min: 9, max: 18)</div>
            <D1ClockDial
              type="24"
              :value="16"
              :min="9"
              :max="18"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Minute (step: 5)</div>
            <D1ClockDial
              type="minute"
              :value="45"
              :step="5"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Second</div>
            <D1ClockDial type="second" :value="30" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockDial')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-clockDial--type--12')
    await expect(items[1]).toHaveClass('d1-clockDial--type--24')
    await expect(items[1]).toHaveClass('d1-clockDial--section')
    await expect(items[2]).toHaveClass('d1-clockDial--type--minute')
    await expect(items[3]).toHaveClass('d1-clockDial--type--second')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ClockDial },
    setup() {
      const hour = ref(9)
      return { hour }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-vmodel-value">Selected hour: {{ hour }}</span>
            <button class="wiki-storybook-button" @click="hour = 12">Set 12</button>
            <button class="wiki-storybook-button" @click="hour = 6">Set 6</button>
          </div>
          <D1ClockDial
            v-model="hour"
            type="12"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Verify initial value and update via buttons', async () => {
      await expect(canvas.getByTestId('clock-dial-vmodel-value')).toHaveTextContent('Selected hour: 9')
      await userEvent.click(canvas.getByText('Set 12'))
      await expect(canvas.getByTestId('clock-dial-vmodel-value')).toHaveTextContent('Selected hour: 12')
      await userEvent.click(canvas.getByText('Set 6'))
      await expect(canvas.getByTestId('clock-dial-vmodel-value')).toHaveTextContent('Selected hour: 6')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Режим часов со стрелками',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">10:15:30</div>
            <D1ClockDial
              clock
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">showTime</div>
            <D1ClockDial
              clock
              show-time
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockDial')
    await expect(items.length).toBe(2)
    await expect(items[0].querySelector('.d1-clockDial__arrowHour')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-clockDial__arrowMinute')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-clockDial__arrowSecond')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-clockDial__dial')).toHaveTextContent('10:15:30')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, только для чтения и ограничения диапазона',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockDial type="12" :value="6" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockDial type="12" :value="9" readonly />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">min 3 max 9 step 2</div>
            <D1ClockDial type="12" :value="5" :min="3" :max="9" :step="2" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockDial')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-clockDial--disabled')
    await expect(items[0]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[1]).toHaveClass('d1-clockDial--readonly')
    await expect(items[1]).toHaveAttribute('aria-readonly', 'true')
    const disabledMark = items[2].querySelector('[data-value="1"]')
    await expect(disabledMark).toHaveClass('d1-clockDial__value--disabled')
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, события и expose API',
  render: () => ({
    components: { D1ClockDial },
    setup() {
      const dialRef = ref<{ getValue: () => number | undefined, setValue: (value?: number) => void }>()
      const lastEvent = ref('')
      const currentValue = ref(3)
      const onChange = (_event: ClockDialEventItem, value: number) => {
        lastEvent.value = 'change:' + value
      }
      const setZero = () => {
        dialRef.value?.setValue(0)
      }
      return { dialRef, lastEvent, currentValue, onChange, setZero }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-test-event">{{ lastEvent }}</span>
            <span data-testid="clock-dial-test-value">{{ currentValue }}</span>
            <button class="wiki-storybook-button" @click="setZero">Set Zero</button>
          </div>
          <D1ClockDial
            ref="dialRef"
            v-model="currentValue"
            type="24"
            @change="onChange"
          >
            <template #default>CENTER</template>
            <template #item="{ item }">{{ item.value }}h</template>
          </D1ClockDial>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dial = canvasElement.querySelector('.d1-clockDial')
    await expect(dial?.querySelector('.d1-clockDial__dial')).toHaveTextContent('CENTER')
    await expect(dial?.querySelector('[data-value="3"]')).toHaveTextContent('3h')
    await userEvent.click(canvas.getByText('Set Zero'))
    await expect(canvas.getByTestId('clock-dial-test-value')).toHaveTextContent('0')
    const markNine = dial?.querySelector('[data-value="9"]') as HTMLElement | null
    if (markNine) {
      await fireEvent.click(markNine)
    }
    await expect(canvas.getByTestId('clock-dial-test-event')).toHaveTextContent('change:9')
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{an as a,H as c,Y as i,X as n,$ as o,J as r,V as s,q as t};