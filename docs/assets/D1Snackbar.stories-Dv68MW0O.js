import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,Bn as r,Ct as i,En as a,Rn as o,Rt as s,Tn as c,Vn as l,Z as ee,bn as u,f as d,ft as te,gn as f,m as ne,mn as p,s as re,tn as ie,vn as m,vr as ae,y as oe,yr as se,yt as ce}from"./iframe-DVSrIVEG.js";import{t as le}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as h,t as ue}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as de,t as et}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{n as tt,t as nt}from"./TeleportInclude-DRzLLbsn-BCeLYWKh.js";import{d as rt,f as it,n as at,o as ot,s as st,t as ct}from"./wiki-DjMatuzr.js";import{n as lt,t as ut}from"./D1SnackbarItem-BXwt4Ftc.js";var g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{p(),ce(),d(),ue(),nt(),de(),g=1e4,_=256,v=512,y=128,b=`display:`,x=`hide:`,S=class extends ne{props;element;naming;event;itemNumber=0;displayTokenCounter=0;isUnmounted=!1;displayTokens=new Map;hideListeners=new Map;constructor(e,t,n,r){super(),this.props=e,this.element=t,this.naming=n,this.event=r}item=r([]);isItem(){return this.item.value.length>0}isPriority(){return this.item.value.some(e=>e.highPriority===!0)}getItemByValue(e){return this.item.value.find(t=>t.value===e)}add(e){let t=this.getItemValue(e),n=this.getItemDelay(e),r={...e,delay:n,value:t};delete r.resumableTimer;let i=this.item.value.findIndex(e=>e.value===t);if(i!==-1){this.resetItemLifecycle(t,this.item.value[i]);let e=[...this.item.value];e[i]=r,this.item.value=e}else this.item.value=[...this.item.value,r];this.toScroll(),this.initDisplay(t,n)}remove(e){let t=this.getHideTimeoutName(e);if(this.getItemByValue(e)&&!this.hasTimeout(t)){this.stopTimeout(this.getDisplayTimeoutName(e)),this.displayTokens.delete(e);let n=this.getElementItem(e);if(n){let r=()=>this.performHide(e);this.hideListeners.set(e,{element:n,listener:r}),n.addEventListener(`transitionend`,r,{once:!0}),n.classList.add(this.naming.getStatusClass(`hide`)),this.startTimeout(()=>this.performHide(e),v,t)}else this.performHide(e)}}clear=()=>{[...this.item.value].forEach(e=>{e.value!==void 0&&this.remove(e.value)})};onMounted=()=>{this.isUnmounted=!1};onUnmounted=()=>{this.isUnmounted=!0,typeof cancelAnimationFrame==`function`?this.stopAnimationFrame():this.animationFrameStops=void 0,this.stopTimeoutAll(),this.hideListeners.forEach(({element:e,listener:t})=>{e.removeEventListener(`transitionend`,t)}),this.hideListeners.clear(),this.displayTokens.clear(),this.item.value.forEach(e=>e.resumableTimer?.clear())};pause=()=>{this.item.value.forEach(e=>e.resumableTimer?.pause())};resume=()=>{this.item.value.forEach(e=>e.resumableTimer?.resume())};getDisplayTimeoutName(e){return`${b}${e}`}getElementItem(e){let t=this.element.value;if(!t)return;let n=t.children,r=n.length;for(let t=0;t<r;t++){let r=n[t];if(r instanceof HTMLElement&&r.getAttribute(`data-snackbar-item`)===e)return r}}getHideTimeoutName(e){return`${x}${e}`}getItemDelay(e){return e.delay??this.props.delay??g}getItemValue(e){return s(e.value,!0)?e.value:`snackbar-item-${++this.itemNumber}`}addShowItem(e,t){let n=this.getItemByValue(e);return n&&t>=0&&!n.resumableTimer&&(n.resumableTimer=new ie(()=>this.remove(e),t+_)),this}resetItemLifecycle(e,t){this.stopTimeout(this.getDisplayTimeoutName(e),this.getHideTimeoutName(e)),this.clearHideListener(e),this.displayTokens.delete(e),t.resumableTimer?.clear();let n=this.getElementItem(e);n&&n.classList.remove(this.naming.getStatusClass(`hide`))}clearHideListener(e){let t=this.hideListeners.get(e);t&&(t.element.removeEventListener(`transitionend`,t.listener),this.hideListeners.delete(e))}initDisplay(e,t,n){if(this.isUnmounted||!i())return;let r=n??++this.displayTokenCounter;n===void 0&&this.displayTokens.set(e,r),this.scheduleAnimationFrame(()=>{let n=this.getItemByValue(e),i=this.getHideTimeoutName(e);if(!n||this.hasTimeout(i)||this.displayTokens.get(e)!==r)return;let a=this.getElementItem(e),o=this.getDisplayTimeoutName(e);a&&ee(a)?(this.stopTimeout(o),this.displayTokens.delete(e),this.event().show(e,n),t>=0&&!this.hasTimeout(i)&&this.getItemByValue(e)===n&&this.addShowItem(e,t)):this.startTimeout(()=>{this.displayTokens.get(e)===r&&this.initDisplay(e,t,r)},y,o)})}performHide(e){this.stopTimeout(this.getDisplayTimeoutName(e),this.getHideTimeoutName(e)),this.clearHideListener(e),this.displayTokens.delete(e);let t=this.getItemByValue(e);t&&(t.resumableTimer?.clear(),this.item.value=this.item.value.filter(t=>t.value!==e),this.event().hide(e,t))}scheduleAnimationFrame(e){if(this.isUnmounted||!i()||typeof requestAnimationFrame!=`function`)return;let t=!1,n={};n.id=requestAnimationFrame(()=>{t=!0,n.id!==void 0&&this.removeAnimationFrame(n.id),this.isUnmounted||e()}),!t&&n.id!==void 0&&this.registerAnimationFrame(n.id)}toScroll(){this.scheduleAnimationFrame(()=>{this.element.value&&(this.element.value.scrollTop=this.element.value.scrollHeight)})}},C=class{emits;constructor(e){this.emits=e}show(e,t){this.emits?.(`show`,e,t)}hide(e,t){this.emits?.(`hide`,e,t)}},w=class extends oe{constructorItems={data:{item:S,parameters:()=>[this.props,this.element,this.naming,()=>this.i(`event`)]},event:{item:C,parameters:()=>[this.emits]},teleport:{item:tt},text:{item:et,parameters:()=>[this.props]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`teleport`)}get aria(){return{...h.role(`region`),...h.label(this.i(`text`).notifications)}}get binds(){let e=this.i(`data`);return{onMouseenter:e.pause,onMouseleave:e.resume,...this.aria}}onClose=e=>this.i(`data`).remove(e)},T={delay:8e3},E=class extends re{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderData=()=>{let e=[];return this.item.i(`data`).item.value.forEach(t=>e.push(u(t.highPriority?`aside`:`div`,{key:t.value,class:{[this.classes?.value.item??`item`]:!0,[this.classes?.value.priority??`priority`]:!!t.highPriority},"data-snackbar-item":t.value},this.renderItem(t)))),e};renderItem=e=>{let t=a(e.data??{},{value:e.value,onClose:this.item.onClose});return e.component?te(e.component)?u(e.component,t):u(l(e.component),t):this.components?.renderOne(`snackbarItem`,t,void 0,e.value)};renderSpace=()=>this.item.i(`data`).isPriority()?[u(`div`,this.getKeyClass(`space`))]:[];initExpose(){return{isItem:()=>this.item.i(`data`).isItem(),add:e=>this.item.i(`data`).add(e),remove:e=>this.item.i(`data`).remove(e),clear:()=>this.item.i(`data`).clear()}}initClasses(){return{main:{},item:this.naming.getSubClass(`item`),space:this.naming.getSubClass(`space`),priority:this.naming.getSubClass(`priority`)}}initStyles(){return{}}initRender(){return this.item.i(`data`).isItem()?this.item.i(`teleport`).render(u(`div`,a(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),[...this.renderData(),...this.renderSpace()])):[]}}})))()}var O;function k(){return(k=e((()=>{lt(),O=ut})))()}var A,j;function M(){return(M=e((()=>{D(),A={limit:[`1`,`2`,`4`,`6`,`8`],vertical:[`top`,`bottom`],horizontal:[`right`,`left`,`block`],origin:[`topToBottom`,`bottomToTop`,`rightToLeft`,`leftToRight`]},j={...T}})))()}var N;function P(){return(P=e((()=>{p(),d(),D(),k(),M(),N=m({name:`D1Snackbar`,inheritAttrs:!1,__name:`D1Snackbar`,props:c({textNotifications:{type:[String,Function]},delay:{},full:{type:Boolean},all:{type:Boolean},limit:{},vertical:{},horizontal:{},origin:{}},j),emits:[`show`,`hide`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=f(()=>({main:{"d1-snackbar":!0,"d1-snackbar--full":a.full,"d1-snackbar--all":a.all,[`d1-snackbar--limit--${a.limit}`]:n(A.limit,a.limit),[`d1-snackbar--vertical--${a.vertical}`]:n(A.vertical,a.vertical),[`d1-snackbar--horizontal--${a.horizontal}`]:n(A.horizontal,a.horizontal),[`d1-snackbar--origin--${a.origin}`]:n(A.origin,a.origin)}})),s=f(()=>({})),c=new E(`d1.snackbar`,a,{emits:i,classes:o,styles:s,components:{snackbarItem:O}}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{ct(),M(),L=[{name:`all`,type:`boolean`},{name:`delay`,type:`number`},{name:`full`,type:`boolean`},{name:`horizontal`,type:`string`,option:[`right`,`left`,`block`]},{name:`limit`,type:`string`,option:[`1`,`2`,`4`,`6`,`8`]},{name:`origin`,type:`string`,option:[`topToBottom`,`bottomToTop`,`rightToLeft`,`leftToRight`]},{name:`textNotifications`,type:`TextValue`},{name:`vertical`,type:`string`,option:[`top`,`bottom`]}],R=[],z=[{name:`hide`,description:`Event triggered when notification is hidden / Событие при скрытии уведомления`,properties:[{name:`value`,type:`string`},{name:`item`,type:`SnackbarValue`}]},{name:`show`,description:`Event triggered when notification is shown / Событие при показе уведомления`,properties:[{name:`value`,type:`string`},{name:`item`,type:`SnackbarValue`}]}],B={component:`Snackbar`,props:L,slots:R,events:z,defaults:j,wikiDesign:at}})))()}var H;function U(){return(U=e((()=>{it(),ot(),V(),H=new rt(B.component,B.props,B.defaults,B.wikiDesign,st,le)})))()}var dt=t({Snackbar:()=>Y,SnackbarEventsAndExpose:()=>X,SnackbarTestCustomComponentAndLifecycle:()=>Q,SnackbarTestPositioningAndAdaptation:()=>Z,__namedExportsOrder:()=>tn,default:()=>en}),W,G,K,q,J,en,Y,X,Z,Q,tn;function $(){return($=e((()=>{ae(),I(),U(),p(),se(),{expect:W,within:G,userEvent:K,waitFor:q,fireEvent:J}=__STORYBOOK_MODULE_TEST__,en={title:`Ui/Snackbar`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},Y={render:e=>({components:{D1Snackbar:F},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          @click="() => $refs.snackbar.add({ data: { label: 'Action completed', icon: 'check_circle' }, delay: 5000 })"
        >
          Success Message
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          @click="() => $refs.snackbar.add({ data: { label: 'Connection timeout', description: 'Retrying in 5s...', icon: 'error' }, highPriority: true, delay: 5000 })"
        >
          System Error
        </button>
        <button
          type="button"
          class="wiki-storybook-button wiki-storybook-button--warning"
          @click="() => $refs.snackbar.clear()"
        >
          Clear Queue
        </button>
      </div>
      <D1Snackbar ref="snackbar" v-bind="args" />
    </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await t(`Add standard notification and verify teleported region`,async()=>{await K.click(n.getByRole(`button`,{name:`Success Message`})),await q(async()=>{let e=document.body.querySelector(`.d1-snackbar`);await W(e).toBeInTheDocument(),await W(e).toHaveAttribute(`role`,`region`),await W(e).toHaveAttribute(`aria-label`),await W(e).toHaveTextContent(`Action completed`)})}),await t(`Add high-priority notification and verify priority container and spacer`,async()=>{await K.click(n.getByRole(`button`,{name:`System Error`})),await q(async()=>{let e=document.body.querySelector(`aside.d1-snackbar__item.d1-snackbar__priority`),t=document.body.querySelector(`.d1-snackbar__space`);await W(e).toBeInTheDocument(),await W(e).toHaveTextContent(`Connection timeout`),await W(t).toBeInTheDocument()})}),await t(`Clear notification queue and verify container unmount`,async()=>{await K.click(n.getByRole(`button`,{name:`Clear Queue`})),await q(async()=>{await W(document.body.querySelector(`.d1-snackbar`)).toBeNull()},{timeout:2500})})}},X={name:`Управление очередью, события и expose API`,render:()=>({components:{D1Snackbar:F},setup(){let e=o(null),t=o(`none`),n=o(!1),r=()=>{n.value=!!e.value?.isItem()};return{snackbarReference:e,lastEvent:t,hasItems:n,addStandard:()=>{e.value?.add({value:`demo-standard`,delay:5e3,data:{label:`Standard notification`,icon:`info`}}),r()},addPriority:()=>{e.value?.add({value:`demo-priority`,highPriority:!0,delay:5e3,data:{label:`High priority alert`,icon:`warning`,error:!0}}),r()},removeStandard:()=>{e.value?.remove(`demo-standard`)},clearAll:()=>{e.value?.clear()},onShow:(e,n)=>{t.value=`show:`+e+`:`+String(n.highPriority===!0),r()},onHide:(e,n)=>{t.value=`hide:`+e+`:`+String(n.highPriority===!0),r()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="addStandard">Add standard</button>
            <button type="button" class="wiki-storybook-button" @click="addPriority">Add high priority</button>
            <button type="button" class="wiki-storybook-button" @click="removeStandard">Remove standard</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" @click="clearAll">Clear all</button>
          </div>
          <div class="wiki-storybook-card">
            <span data-testid="snackbar-has-items">hasItems:{{ hasItems }}</span>
            |
            <span data-testid="snackbar-last-event">{{ lastEvent }}</span>
          </div>
          <D1Snackbar
            ref="snackbarReference"
            @show="onShow"
            @hide="onHide"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await W(n.getByTestId(`snackbar-has-items`)).toHaveTextContent(`hasItems:false`),await t(`Add standard notification and verify queue state`,async()=>{await K.click(n.getByRole(`button`,{name:`Add standard`})),await q(async()=>{await W(n.getByTestId(`snackbar-has-items`)).toHaveTextContent(`hasItems:true`),await W(document.body.querySelector(`[data-snackbar-item="demo-standard"]`)).toBeInTheDocument()})}),await t(`Add high priority notification and verify aside wrapper`,async()=>{await K.click(n.getByRole(`button`,{name:`Add high priority`})),await q(async()=>{await W(document.body.querySelector(`aside[data-snackbar-item="demo-priority"]`)).toBeInTheDocument(),await W(document.body.querySelector(`.d1-snackbar__space`)).toBeInTheDocument()})}),await t(`Remove standard notification by value and observe hide event`,async()=>{await K.click(n.getByRole(`button`,{name:`Remove standard`})),await q(async()=>{await W(document.body.querySelector(`[data-snackbar-item="demo-standard"]`)).toBeNull(),await W(n.getByTestId(`snackbar-last-event`)).toHaveTextContent(`hide:demo-standard:false`)},{timeout:2500})}),await t(`Clear all remaining notifications`,async()=>{await K.click(n.getByRole(`button`,{name:`Clear all`})),await q(async()=>{await W(n.getByTestId(`snackbar-has-items`)).toHaveTextContent(`hasItems:false`),await W(document.body.querySelector(`.d1-snackbar`)).toBeNull()},{timeout:2500})})}},Z={name:`Тест: Позиционирование, origin, limit, full, all и textNotifications`,render:()=>({components:{D1Snackbar:F},setup(){let e=o(null),t=o(`top`),n=o(`left`),r=o(`topToBottom`),i=o(`2`),a=o(!0),s=o(!0);return{snackbarReference:e,vertical:t,horizontal:n,origin:r,limit:i,full:a,all:s,textNotifications:o(`Custom alerts region`),addPersistent:()=>{e.value?.add({value:`position-item`,delay:-1,data:{label:`Positioned notification`}})},applyPresetTwo:()=>{t.value=`bottom`,n.value=`right`,r.value=`bottomToTop`,i.value=`4`,a.value=!1,s.value=!1},applyPresetThree:()=>{n.value=`block`,r.value=`rightToLeft`,i.value=`1`},applyPresetFour:()=>{r.value=`leftToRight`,i.value=`6`},applyPresetFive:()=>{i.value=`8`},clearQueue:()=>{e.value?.clear()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="addPersistent">Show item</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetTwo">Preset 2</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetThree">Preset 3</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetFour">Preset 4</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetFive">Preset 5</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" @click="clearQueue">Clear</button>
          </div>
          <D1Snackbar
            ref="snackbarReference"
            :vertical="vertical"
            :horizontal="horizontal"
            :origin="origin"
            :limit="limit"
            :full="full"
            :all="all"
            :delay="-1"
            :text-notifications="textNotifications"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await t(`Render with initial top/left/topToBottom/limit-2/full/all and custom ARIA label`,async()=>{await K.click(n.getByRole(`button`,{name:`Show item`})),await q(async()=>{let e=document.body.querySelector(`.d1-snackbar`);await W(e).toBeInTheDocument(),await W(e).toHaveAttribute(`role`,`region`),await W(e).toHaveAttribute(`aria-label`,`Custom alerts region`),await W(e).toHaveClass(`d1-snackbar--vertical--top`),await W(e).toHaveClass(`d1-snackbar--horizontal--left`),await W(e).toHaveClass(`d1-snackbar--origin--topToBottom`),await W(e).toHaveClass(`d1-snackbar--limit--2`),await W(e).toHaveClass(`d1-snackbar--full`),await W(e).toHaveClass(`d1-snackbar--all`)})}),await t(`Switch to bottom/right/bottomToTop/limit-4 without full and all`,async()=>{await K.click(n.getByRole(`button`,{name:`Preset 2`})),await q(async()=>{let e=document.body.querySelector(`.d1-snackbar`);await W(e).toHaveClass(`d1-snackbar--vertical--bottom`),await W(e).toHaveClass(`d1-snackbar--horizontal--right`),await W(e).toHaveClass(`d1-snackbar--origin--bottomToTop`),await W(e).toHaveClass(`d1-snackbar--limit--4`),await W(e).not.toHaveClass(`d1-snackbar--full`),await W(e).not.toHaveClass(`d1-snackbar--all`)})}),await t(`Switch to block/rightToLeft/limit-1`,async()=>{await K.click(n.getByRole(`button`,{name:`Preset 3`})),await q(async()=>{let e=document.body.querySelector(`.d1-snackbar`);await W(e).toHaveClass(`d1-snackbar--horizontal--block`),await W(e).toHaveClass(`d1-snackbar--origin--rightToLeft`),await W(e).toHaveClass(`d1-snackbar--limit--1`)})}),await t(`Switch to leftToRight/limit-6 and limit-8`,async()=>{await K.click(n.getByRole(`button`,{name:`Preset 4`})),await q(async()=>{let e=document.body.querySelector(`.d1-snackbar`);await W(e).toHaveClass(`d1-snackbar--origin--leftToRight`),await W(e).toHaveClass(`d1-snackbar--limit--6`)}),await K.click(n.getByRole(`button`,{name:`Preset 5`})),await q(async()=>{let e=document.body.querySelector(`.d1-snackbar`);await W(e).toHaveClass(`d1-snackbar--limit--8`)})}),await t(`Clear positioned notification`,async()=>{await K.click(n.getByRole(`button`,{name:`Clear`})),await q(async()=>{await W(document.body.querySelector(`.d1-snackbar`)).toBeNull()},{timeout:2500})})}},Q={name:`Тест: Кастомный компонент, автогенерация value, пауза при наведении и автозакрытие`,render:()=>({components:{D1Snackbar:F},setup(){let e=o(null),t=o(`none`),n=o(`none`),r=m({props:{value:{type:String,default:``},label:{type:String,default:``}},emits:[`close`],setup(e,{emit:t}){return()=>u(`div`,{"data-testid":`custom-snackbar-card`},[u(`span`,e.label),u(`button`,{type:`button`,"data-testid":`custom-snackbar-close`,onClick:()=>t(`close`,e.value)},`Dismiss custom`)])}});return{snackbarReference:e,shownValue:t,hiddenValue:n,addCustomComponent:()=>{e.value?.add({component:r,delay:5e3,data:{label:`Custom card body`}})},addAutoClose:()=>{e.value?.add({value:`auto-close-item`,delay:80,data:{label:`Auto closing notice`}})},removeAutoClose:()=>{e.value?.remove(`auto-close-item`)},onShow:e=>{t.value=e},onHide:e=>{n.value=e}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="addCustomComponent">Add custom component</button>
            <button type="button" class="wiki-storybook-button" @click="addAutoClose">Add auto-close</button>
            <button type="button" class="wiki-storybook-button" @click="removeAutoClose">Remove auto-close</button>
          </div>
          <div class="wiki-storybook-card">
            <span data-testid="snackbar-shown-value">shown:{{ shownValue }}</span>
            |
            <span data-testid="snackbar-hidden-value">hidden:{{ hiddenValue }}</span>
          </div>
          <D1Snackbar
            ref="snackbarReference"
            :delay="3000"
            @show="onShow"
            @hide="onHide"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await t(`Add custom component with auto-generated value, hover pause/resume, and close via emit`,async()=>{await K.click(n.getByRole(`button`,{name:`Add custom component`})),await q(async()=>{let e=document.body.querySelector(`[data-testid="custom-snackbar-card"]`);await W(e).toBeInTheDocument(),await W(e).toHaveTextContent(`Custom card body`),await W(document.body.querySelector(`[data-snackbar-item="snackbar-item-1"]`)).toBeInTheDocument()});let e=document.body.querySelector(`.d1-snackbar`);e&&(await J.mouseEnter(e),await J.mouseLeave(e));let t=document.body.querySelector(`[data-testid="custom-snackbar-close"]`);await W(t).toBeInTheDocument(),t&&await K.click(t),await q(async()=>{await W(document.body.querySelector(`[data-testid="custom-snackbar-card"]`)).toBeNull(),await W(n.getByTestId(`snackbar-hidden-value`)).toHaveTextContent(`hidden:snackbar-item-1`)},{timeout:2500})}),await t(`Add short-delay notification and verify removal lifecycle`,async()=>{await K.click(n.getByRole(`button`,{name:`Add auto-close`})),await q(async()=>{await W(document.body.querySelector(`[data-snackbar-item="auto-close-item"]`)).toBeInTheDocument()}),await K.click(n.getByRole(`button`,{name:`Remove auto-close`})),await q(async()=>{await W(n.getByTestId(`snackbar-hidden-value`)).toHaveTextContent(`hidden:auto-close-item`),await W(document.body.querySelector(`.d1-snackbar`)).toBeNull()},{timeout:2500})})}},tn=[`Snackbar`,`SnackbarEventsAndExpose`,`SnackbarTestPositioningAndAdaptation`,`SnackbarTestCustomComponentAndLifecycle`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Snackbar },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          @click="() => $refs.snackbar.add({ data: { label: 'Action completed', icon: 'check_circle' }, delay: 5000 })"
        >
          Success Message
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          @click="() => $refs.snackbar.add({ data: { label: 'Connection timeout', description: 'Retrying in 5s...', icon: 'error' }, highPriority: true, delay: 5000 })"
        >
          System Error
        </button>
        <button
          type="button"
          class="wiki-storybook-button wiki-storybook-button--warning"
          @click="() => $refs.snackbar.clear()"
        >
          Clear Queue
        </button>
      </div>
      <D1Snackbar ref="snackbar" v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Add standard notification and verify teleported region', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Success Message' }))
      await waitFor(async () => {
        const container = document.body.querySelector('.d1-snackbar')
        await expect(container).toBeInTheDocument()
        await expect(container).toHaveAttribute('role', 'region')
        await expect(container).toHaveAttribute('aria-label')
        await expect(container).toHaveTextContent('Action completed')
      })
    })

    await step('Add high-priority notification and verify priority container and spacer', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'System Error' }))
      await waitFor(async () => {
        const priorityItem = document.body.querySelector('aside.d1-snackbar__item.d1-snackbar__priority')
        const spacer = document.body.querySelector('.d1-snackbar__space')
        await expect(priorityItem).toBeInTheDocument()
        await expect(priorityItem).toHaveTextContent('Connection timeout')
        await expect(spacer).toBeInTheDocument()
      })
    })

    await step('Clear notification queue and verify container unmount', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Clear Queue' }))
      await waitFor(async () => {
        await expect(document.body.querySelector('.d1-snackbar')).toBeNull()
      }, { timeout: 2500 })
    })
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Управление очередью, события и expose API',
  render: () => ({
    components: { D1Snackbar },
    setup() {
      const snackbarReference = ref<SnackbarExpose | null>(null)
      const lastEvent = ref('none')
      const hasItems = ref(false)

      const syncHasItems = () => {
        hasItems.value = Boolean(snackbarReference.value?.isItem())
      }
      const addStandard = () => {
        snackbarReference.value?.add({
          value: 'demo-standard',
          delay: 5000,
          data: {
            label: 'Standard notification',
            icon: 'info'
          }
        })
        syncHasItems()
      }
      const addPriority = () => {
        snackbarReference.value?.add({
          value: 'demo-priority',
          highPriority: true,
          delay: 5000,
          data: {
            label: 'High priority alert',
            icon: 'warning',
            error: true
          }
        })
        syncHasItems()
      }
      const removeStandard = () => {
        snackbarReference.value?.remove('demo-standard')
      }
      const clearAll = () => {
        snackbarReference.value?.clear()
      }
      const onShow = (value: string, item: SnackbarValue) => {
        lastEvent.value = 'show:' + value + ':' + String(item.highPriority === true)
        syncHasItems()
      }
      const onHide = (value: string, item: SnackbarValue) => {
        lastEvent.value = 'hide:' + value + ':' + String(item.highPriority === true)
        syncHasItems()
      }

      return {
        snackbarReference,
        lastEvent,
        hasItems,
        addStandard,
        addPriority,
        removeStandard,
        clearAll,
        onShow,
        onHide
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="addStandard">Add standard</button>
            <button type="button" class="wiki-storybook-button" @click="addPriority">Add high priority</button>
            <button type="button" class="wiki-storybook-button" @click="removeStandard">Remove standard</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" @click="clearAll">Clear all</button>
          </div>
          <div class="wiki-storybook-card">
            <span data-testid="snackbar-has-items">hasItems:{{ hasItems }}</span>
            |
            <span data-testid="snackbar-last-event">{{ lastEvent }}</span>
          </div>
          <D1Snackbar
            ref="snackbarReference"
            @show="onShow"
            @hide="onHide"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('snackbar-has-items')).toHaveTextContent('hasItems:false')

    await step('Add standard notification and verify queue state', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Add standard' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('snackbar-has-items')).toHaveTextContent('hasItems:true')
        await expect(document.body.querySelector('[data-snackbar-item="demo-standard"]')).toBeInTheDocument()
      })
    })

    await step('Add high priority notification and verify aside wrapper', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Add high priority' }))
      await waitFor(async () => {
        await expect(document.body.querySelector('aside[data-snackbar-item="demo-priority"]')).toBeInTheDocument()
        await expect(document.body.querySelector('.d1-snackbar__space')).toBeInTheDocument()
      })
    })

    await step('Remove standard notification by value and observe hide event', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Remove standard' }))
      await waitFor(async () => {
        await expect(document.body.querySelector('[data-snackbar-item="demo-standard"]')).toBeNull()
        await expect(canvas.getByTestId('snackbar-last-event')).toHaveTextContent('hide:demo-standard:false')
      }, { timeout: 2500 })
    })

    await step('Clear all remaining notifications', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Clear all' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('snackbar-has-items')).toHaveTextContent('hasItems:false')
        await expect(document.body.querySelector('.d1-snackbar')).toBeNull()
      }, { timeout: 2500 })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Позиционирование, origin, limit, full, all и textNotifications',
  render: () => ({
    components: { D1Snackbar },
    setup() {
      const snackbarReference = ref<SnackbarExpose | null>(null)
      const vertical = ref<'top' | 'bottom'>('top')
      const horizontal = ref<'right' | 'left' | 'block'>('left')
      const origin = ref<'topToBottom' | 'bottomToTop' | 'rightToLeft' | 'leftToRight'>('topToBottom')
      const limit = ref<'1' | '2' | '4' | '6' | '8'>('2')
      const full = ref(true)
      const all = ref(true)
      const textNotifications = ref('Custom alerts region')

      const addPersistent = () => {
        snackbarReference.value?.add({
          value: 'position-item',
          delay: -1,
          data: {
            label: 'Positioned notification'
          }
        })
      }
      const applyPresetTwo = () => {
        vertical.value = 'bottom'
        horizontal.value = 'right'
        origin.value = 'bottomToTop'
        limit.value = '4'
        full.value = false
        all.value = false
      }
      const applyPresetThree = () => {
        horizontal.value = 'block'
        origin.value = 'rightToLeft'
        limit.value = '1'
      }
      const applyPresetFour = () => {
        origin.value = 'leftToRight'
        limit.value = '6'
      }
      const applyPresetFive = () => {
        limit.value = '8'
      }
      const clearQueue = () => {
        snackbarReference.value?.clear()
      }

      return {
        snackbarReference,
        vertical,
        horizontal,
        origin,
        limit,
        full,
        all,
        textNotifications,
        addPersistent,
        applyPresetTwo,
        applyPresetThree,
        applyPresetFour,
        applyPresetFive,
        clearQueue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="addPersistent">Show item</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetTwo">Preset 2</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetThree">Preset 3</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetFour">Preset 4</button>
            <button type="button" class="wiki-storybook-button" @click="applyPresetFive">Preset 5</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" @click="clearQueue">Clear</button>
          </div>
          <D1Snackbar
            ref="snackbarReference"
            :vertical="vertical"
            :horizontal="horizontal"
            :origin="origin"
            :limit="limit"
            :full="full"
            :all="all"
            :delay="-1"
            :text-notifications="textNotifications"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Render with initial top/left/topToBottom/limit-2/full/all and custom ARIA label', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Show item' }))
      await waitFor(async () => {
        const container = document.body.querySelector('.d1-snackbar')
        await expect(container).toBeInTheDocument()
        await expect(container).toHaveAttribute('role', 'region')
        await expect(container).toHaveAttribute('aria-label', 'Custom alerts region')
        await expect(container).toHaveClass('d1-snackbar--vertical--top')
        await expect(container).toHaveClass('d1-snackbar--horizontal--left')
        await expect(container).toHaveClass('d1-snackbar--origin--topToBottom')
        await expect(container).toHaveClass('d1-snackbar--limit--2')
        await expect(container).toHaveClass('d1-snackbar--full')
        await expect(container).toHaveClass('d1-snackbar--all')
      })
    })

    await step('Switch to bottom/right/bottomToTop/limit-4 without full and all', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Preset 2' }))
      await waitFor(async () => {
        const container = document.body.querySelector('.d1-snackbar')
        await expect(container).toHaveClass('d1-snackbar--vertical--bottom')
        await expect(container).toHaveClass('d1-snackbar--horizontal--right')
        await expect(container).toHaveClass('d1-snackbar--origin--bottomToTop')
        await expect(container).toHaveClass('d1-snackbar--limit--4')
        await expect(container).not.toHaveClass('d1-snackbar--full')
        await expect(container).not.toHaveClass('d1-snackbar--all')
      })
    })

    await step('Switch to block/rightToLeft/limit-1', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Preset 3' }))
      await waitFor(async () => {
        const container = document.body.querySelector('.d1-snackbar')
        await expect(container).toHaveClass('d1-snackbar--horizontal--block')
        await expect(container).toHaveClass('d1-snackbar--origin--rightToLeft')
        await expect(container).toHaveClass('d1-snackbar--limit--1')
      })
    })

    await step('Switch to leftToRight/limit-6 and limit-8', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Preset 4' }))
      await waitFor(async () => {
        const container = document.body.querySelector('.d1-snackbar')
        await expect(container).toHaveClass('d1-snackbar--origin--leftToRight')
        await expect(container).toHaveClass('d1-snackbar--limit--6')
      })

      await userEvent.click(canvas.getByRole('button', { name: 'Preset 5' }))
      await waitFor(async () => {
        const container = document.body.querySelector('.d1-snackbar')
        await expect(container).toHaveClass('d1-snackbar--limit--8')
      })
    })

    await step('Clear positioned notification', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
      await waitFor(async () => {
        await expect(document.body.querySelector('.d1-snackbar')).toBeNull()
      }, { timeout: 2500 })
    })
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Кастомный компонент, автогенерация value, пауза при наведении и автозакрытие',
  render: () => ({
    components: { D1Snackbar },
    setup() {
      const snackbarReference = ref<SnackbarExpose | null>(null)
      const shownValue = ref('none')
      const hiddenValue = ref('none')

      const CustomSnackbarCard = defineComponent({
        props: {
          value: {
            type: String,
            default: ''
          },
          label: {
            type: String,
            default: ''
          }
        },
        emits: ['close'],
        setup(componentProperties, { emit }) {
          return () => h(
            'div',
            { 'data-testid': 'custom-snackbar-card' },
            [
              h('span', componentProperties.label),
              h(
                'button',
                {
                  'type': 'button',
                  'data-testid': 'custom-snackbar-close',
                  'onClick': () => emit('close', componentProperties.value)
                },
                'Dismiss custom'
              )
            ]
          )
        }
      })

      const addCustomComponent = () => {
        snackbarReference.value?.add({
          component: CustomSnackbarCard,
          delay: 5000,
          data: {
            label: 'Custom card body'
          }
        })
      }
      const addAutoClose = () => {
        snackbarReference.value?.add({
          value: 'auto-close-item',
          delay: 80,
          data: {
            label: 'Auto closing notice'
          }
        })
      }
      const removeAutoClose = () => {
        snackbarReference.value?.remove('auto-close-item')
      }
      const onShow = (value: string) => {
        shownValue.value = value
      }
      const onHide = (value: string) => {
        hiddenValue.value = value
      }

      return {
        snackbarReference,
        shownValue,
        hiddenValue,
        addCustomComponent,
        addAutoClose,
        removeAutoClose,
        onShow,
        onHide
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="addCustomComponent">Add custom component</button>
            <button type="button" class="wiki-storybook-button" @click="addAutoClose">Add auto-close</button>
            <button type="button" class="wiki-storybook-button" @click="removeAutoClose">Remove auto-close</button>
          </div>
          <div class="wiki-storybook-card">
            <span data-testid="snackbar-shown-value">shown:{{ shownValue }}</span>
            |
            <span data-testid="snackbar-hidden-value">hidden:{{ hiddenValue }}</span>
          </div>
          <D1Snackbar
            ref="snackbarReference"
            :delay="3000"
            @show="onShow"
            @hide="onHide"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Add custom component with auto-generated value, hover pause/resume, and close via emit', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Add custom component' }))
      await waitFor(async () => {
        const customCard = document.body.querySelector('[data-testid="custom-snackbar-card"]')
        await expect(customCard).toBeInTheDocument()
        await expect(customCard).toHaveTextContent('Custom card body')
        await expect(document.body.querySelector('[data-snackbar-item="snackbar-item-1"]')).toBeInTheDocument()
      })

      const container = document.body.querySelector('.d1-snackbar')
      if (container) {
        await fireEvent.mouseEnter(container)
        await fireEvent.mouseLeave(container)
      }

      const closeButton = document.body.querySelector<HTMLButtonElement>('[data-testid="custom-snackbar-close"]')
      await expect(closeButton).toBeInTheDocument()
      if (closeButton) {
        await userEvent.click(closeButton)
      }

      await waitFor(async () => {
        await expect(document.body.querySelector('[data-testid="custom-snackbar-card"]')).toBeNull()
        await expect(canvas.getByTestId('snackbar-hidden-value')).toHaveTextContent('hidden:snackbar-item-1')
      }, { timeout: 2500 })
    })

    await step('Add short-delay notification and verify removal lifecycle', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Add auto-close' }))
      await waitFor(async () => {
        await expect(document.body.querySelector('[data-snackbar-item="auto-close-item"]')).toBeInTheDocument()
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Remove auto-close' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('snackbar-hidden-value')).toHaveTextContent('hidden:auto-close-item')
        await expect(document.body.querySelector('.d1-snackbar')).toBeNull()
      }, { timeout: 2500 })
    })
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{H as a,$ as i,Y as n,U as o,X as r,dt as t};