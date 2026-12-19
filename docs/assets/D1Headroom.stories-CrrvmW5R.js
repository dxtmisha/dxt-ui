import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as n,En as r,K as i,Rn as a,Tn as o,Xt as s,bn as c,f as l,ft as u,gn as d,jn as f,mn as p,rn as m,s as ee,u as te,vn as ne,vr as re,y as ie,yr as ae,yt as oe}from"./iframe-DVSrIVEG.js";import{t as se}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as ce,f as h,n as le,o as ue,s as g,t as de}from"./wiki-DjMatuzr.js";var _,v,y,b;function x(){return(x=e((()=>{p(),l(),oe(),_=64,v=class{props;element;constructor(e,t){this.props=e,this.element=t}value=a(0);disappearsValue=a(0);isSticky=d(()=>this.value.value>0);transformValue=d(()=>this.isSticky.value?Math.min(this.value.value,this.transformThreshold):0);transformPercent=d(()=>this.transformThreshold>0?this.transformValue.value/this.transformThreshold:0);valuePrevious=a(0);valueDifference=d(()=>this.valuePrevious.value-this.value.value);get eventItem(){return{value:this.value.value,disappearsValue:this.disappearsValue.value,isSticky:this.isSticky.value,transformThreshold:this.transformThreshold,transformValue:this.transformValue.value,transformPercent:this.transformPercent.value,valueDifference:this.valueDifference.value}}get transformThreshold(){let e=this.props.transformThreshold??0;return Number.isFinite(e)&&e>0?e:0}update(){return this.updateValue().updateDisappears()}updateDisappears(){return this.element.get()&&this.props.disappears?this.disappearsValue.value=this.getDisappearsOffset():this.disappearsValue.value=0,this}updateValue(){return this.valuePrevious.value=this.value.value,this.value.value=this.element.getScroll(),this}reset(){return this.value.value=0,this.valuePrevious.value=0,this.disappearsValue.value=0,this}getDisappearsOffset(){let e=this.element.get(),t=this.transformThreshold;if(!e||!this.isSticky.value||t>0&&t!==this.transformValue.value)return 0;let{height:n,top:r}=this.element.getPosition(),i=(n+_)*-1,a=r+this.valueDifference.value;return a>=0?0:Math.max(a,this.value.value*-1,i)}},y=class{props;element;naming;constructor(e,t,n){this.props=e,this.element=t,this.naming=n}get eventElement(){let e=this.props.scrollElement;if(e&&(!u(e)||e.trim()!==``)){let t=i(e);if(t)return t}if(n())return window}get(){return this.element.value}getPosition(){let e=this.get();if(e){let t=e.getBoundingClientRect();return{height:t.height,top:t.top-this.getScrollElementTop()}}return{height:0,top:0}}getScroll(){let e=this.eventElement;return e?`scrollY`in e?e.scrollY??0:e.scrollTop??0:0}getScrollElementTop(){let e=this.eventElement;return e&&n()&&e!==window&&`getBoundingClientRect`in e?e.getBoundingClientRect().top:0}updateData(e){let t=this.get();return t&&(m(t,`headroom`,this.getSticky(e.isSticky)),m(t,`headroomDirection`,this.getDirection(e.valueDifference)),m(t,`headroomTransform`,e.transformThreshold>0?e.transformThreshold:void 0)),this}updateDisappears(e){let t=this.get();if(t){let n=this.naming.getStyle(`top`);this.props.disappears?this.setStyleProperty(t,n,`${e}px`):t.style.getPropertyValue(n)!==``&&t.style.removeProperty(n)}return this}updateTransform(e){let t=this.get();return t&&(this.setStyleProperty(t,this.naming.getStyle(`threshold`),`${e.transformThreshold}px`),this.setStyleProperty(t,this.naming.getStyle(`value`),`${e.transformValue}px`),this.setStyleProperty(t,this.naming.getStyle(`percent`),`${e.transformPercent}`),this.setStyleProperty(t,this.naming.getStyle(`difference`),`${e.valueDifference}px`)),this}getDirection(e){return e<0?`down`:e>0?`up`:`none`}getSticky(e){return e?`sticky`:`none`}setStyleProperty(e,t,n){e.style.getPropertyValue(t)!==n&&e.style.setProperty(t,n)}},b=class e extends te{props;element;naming;emits;static is(e){let t=e?.transformThreshold??0;return!!(e?.disappears||Number.isFinite(t)&&t>0)}headroomElement;calculation;eventScroll;constructor(e,t,n,r){super(),this.props=e,this.element=t,this.naming=n,this.emits=r,this.headroomElement=new y(e,t,n),this.calculation=new v(e,this.headroomElement)}get expose(){return{isSticky:()=>this.calculation.isSticky.value,getValues:()=>this.calculation.eventItem,update:this.update}}getCalculation(){return this.calculation}getElement(){return this.headroomElement}update=()=>{this.calculation.update(),this.updateElement()};onMounted=()=>{this.stopWatch(),this.registerWatch(f(this.calculation.isSticky,()=>this.emits?.(`headroomSticky`,this.calculation.eventItem)),f([()=>this.props.disappears,()=>this.props.transformThreshold,()=>this.props.scrollElement],()=>this.toggle(),{immediate:!0}))};onUnmounted=()=>{this.stopWatch(),this.stop()};updateElement(){let e=this.calculation.eventItem;return this.headroomElement.updateData(e).updateTransform(e).updateDisappears(e.disappearsValue),this}onScroll=()=>(this.update(),this.emits?.(`headroomScroll`,this.calculation.eventItem),this);start(){let e=this.headroomElement.eventElement;return this.eventScroll?.isActive()&&this.eventScroll.getElement()===e||(this.stop(),e&&(this.eventScroll=new s(e,`scroll`,this.onScroll,{passive:!0}).start())),this}stop(){return this.eventScroll?.stop(),this.eventScroll=void 0,this}toggle(){return e.is(this.props)?(this.calculation.updateValue(),this.update(),this.start()):(this.stop(),this.calculation.reset(),this.updateElement()),this}}})))()}var S,C,w;function T(){return(T=e((()=>{p(),l(),x(),S=class extends ie{constructorItems={headroom:{item:b,conditions:()=>b.is(this.props),parameters:()=>[this.props,this.element,this.naming,this.emits]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o)}get expose(){return{isSticky:()=>this.i(`headroom`).expose.isSticky(),getValues:()=>this.i(`headroom`).expose.getValues(),update:()=>this.i(`headroom`).expose.update()}}get tag(){return this.props.tag||`div`}},C={tag:`div`,transformThreshold:0},w=class extends ee{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return this.item.expose}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return c(this.item.tag,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.initSlot(`default`))}}})))()}var E;function D(){return(D=e((()=>{T(),E={...C}})))()}var O;function k(){return(k=e((()=>{p(),T(),D(),O=ne({name:`D1Headroom`,inheritAttrs:!1,__name:`D1Headroom`,props:o({scrollElement:{},disappears:{type:Boolean},transformThreshold:{},tag:{}},E),emits:[`headroomScroll`,`headroomSticky`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=d(()=>({main:{"d1-headroom":!0,"d1-headroom--disappears":i.disappears}})),o=d(()=>({})),s=new w(`d1.headroom`,i,{emits:r,classes:a,styles:o}),c=s.render();return t(s.expose()),c}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{de(),D(),M=[{name:`disappears`,type:`boolean`},{name:`scrollElement`,type:`string | ElementOrWindow`},{name:`tag`,type:`string`},{name:`transformThreshold`,type:`number`}],N=[{name:`default`,description:`Default slot for headroom content / Основной слот для содержимого headroom`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],P=[{name:`headroomScroll`,description:`Triggered when scroll container scrolls / Срабатывает при прокрутке контейнера`,properties:[{name:`event`,type:`HeadroomEventItem`}]},{name:`headroomSticky`,description:`Triggered when sticky state changes / Срабатывает при изменении состояния прилипания`,properties:[{name:`event`,type:`HeadroomEventItem`}]}],F={component:`Headroom`,props:M,slots:N,events:P,defaults:E,wikiDesign:le}})))()}var L;function R(){return(R=e((()=>{h(),ue(),I(),L=new ce(F.component,F.props,F.defaults,F.wikiDesign,g,se)})))()}var et=t({Headroom:()=>W,HeadroomBasic:()=>G,HeadroomEvents:()=>K,HeadroomExpose:()=>q,HeadroomTestDisappears:()=>X,HeadroomTestScrollElement:()=>Y,HeadroomTestTagsAndAttributes:()=>J,HeadroomTestTransformThreshold:()=>Z,__namedExportsOrder:()=>Q,default:()=>U}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{re(),j(),R(),p(),ae(),{expect:z,within:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Headroom`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},W={args:{disappears:!0,transformThreshold:128},render:e=>({components:{D1Headroom:A},setup:()=>({args:e}),template:`
      <div
        id="wiki-descriptions-headroom"
        class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto"
      >
        <D1Headroom
          scrollElement="#wiki-descriptions-headroom"
          class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
          style="height: 48px;"
          v-bind="args"
        >
          Headroom Sticky Header Content
        </D1Headroom>
        <h3>Modern Web Interfaces and User Experience Design</h3>
        <p>In today's digital landscape, creating high-quality user interfaces has become a critical aspect of web application development. User interface components must not only be functional but also provide intuitive interaction patterns that enhance the overall user experience. The evolution of web technologies has enabled developers to create more sophisticated and engaging interfaces.</p>

        <p>Scrollbars and sticky headers play a particularly important role in content navigation and information architecture. They allow users to easily navigate through large volumes of information while maintaining context and orientation within the document structure. Modern scrollbars and headers should be adaptive, responsive, and visually appealing while providing consistent behavior across different platforms and devices.</p>

        <h4>Principles of Effective Design Implementation</h4>
        <p>Effective headroom design takes into account multiple factors ranging from performance optimization to accessibility compliance. It's essential to ensure smooth animations, proper handling of scroll events, and sticky positioning. Cross-browser compatibility remains a top priority, especially when dealing with custom scroll implementations.</p>

        <p>Users expect sticky headers to work predictably and uniformly throughout all parts of an application. This requires thorough testing and optimization for various usage scenarios, including mobile devices, desktop computers, and touch-enabled interfaces. The component must handle edge cases gracefully and provide appropriate feedback for user interactions.</p>

        <h4>Technical Architecture and Scroll Management</h4>
        <p>When developing sticky headers and scroll-responsive components, performance optimization becomes crucial. Scroll event handlers should be lightweight and avoid triggering heavy layout recalculations or layout thrashing. Utilizing CSS custom properties and transform matrices allows hardware-accelerated animations that keep scrolling smooth at high frame rates.</p>

        <p>Dynamic header transformation provides contextual visual cues to users as they explore dense documentation or long articles. As the user scrolls down, the header can shrink or hide to maximize screen real estate, and upon scrolling back up, it smoothly reappears to provide immediate access to primary navigation links and actions.</p>

        <h4>Accessibility and Responsive Adaptation</h4>
        <p>Accessibility considerations should be built into sticky layout components from the beginning. Screen readers and keyboard navigation must operate seamlessly regardless of visual transform states or dynamic positioning shifts. Ensuring proper focus management and semantic landmark roles allows all users to navigate application pages with confidence.</p>

        <p>Responsive design strategies require sticky elements to adapt gracefully across desktop monitors, tablets, and mobile smartphones. Touch interaction patterns, dynamic viewport boundaries, and safe area insets must be accounted for to deliver a unified and polished application experience.</p>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-headroom`),n=e.querySelector(`#wiki-descriptions-headroom`);await z(t).toBeInTheDocument(),await z(n).toBeInTheDocument(),await z(t).toHaveTextContent(`Headroom Sticky Header Content`)}},G={name:`Базовое липкое поведение и режим disappears`,render:()=>({components:{D1Headroom:A},template:`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-basic-sticky"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 240px;"
          >
            <D1Headroom
              data-testid="headroom-basic-sticky"
              scroll-element="#wiki-headroom-basic-sticky"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              Sticky Header (transformThreshold: 100)
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Scroll down inside this container to observe sticky state tracking and CSS transform progress.</p>
            </div>
          </div>

          <div
            id="wiki-headroom-basic-disappears"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 240px;"
          >
            <D1Headroom
              data-testid="headroom-basic-disappears"
              scroll-element="#wiki-headroom-basic-disappears"
              disappears
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              Auto-hiding Header (disappears)
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Scroll down to hide the header smoothly and scroll up to bring it back into view.</p>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`#wiki-headroom-basic-sticky`),r=e.querySelector(`[data-testid="headroom-basic-sticky"]`),i=e.querySelector(`#wiki-headroom-basic-disappears`),a=e.querySelector(`[data-testid="headroom-basic-disappears"]`);await z(r).toHaveClass(`d1-headroom`),await z(a).toHaveClass(`d1-headroom--disappears`),await t(`Scroll sticky container down to 120px`,async()=>{n.scrollTop=120,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r).toHaveAttribute(`data-headroom`,`sticky`),await z(r).toHaveAttribute(`data-headroom-direction`,`down`),await z(r).toHaveAttribute(`data-headroom-transform`,`100`)})}),await t(`Scroll disappears container down to 160px`,async()=>{i.scrollTop=160,i.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(a).toHaveAttribute(`data-headroom`,`sticky`),await z(a).toHaveAttribute(`data-headroom-direction`,`down`),await z(a?.style.getPropertyValue(`--d1-headroom-sys-top`)).toMatch(/^-/)})})}},K={name:`События прокрутки и прилипания`,render:()=>({components:{D1Headroom:A},setup(){let e=a(0),t=a(0),n=a(null);return{scrollEventCount:e,stickyEventCount:t,latestEventData:n,onHeadroomScroll:t=>{e.value+=1,n.value=t},onHeadroomSticky:e=>{t.value+=1,n.value=e}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center" data-testid="headroom-events-summary">
            <span>scrollCount:{{ scrollEventCount }}</span>
            <span>stickyCount:{{ stickyEventCount }}</span>
            <span>isSticky:{{ latestEventData?.isSticky ?? false }}</span>
            <span>value:{{ latestEventData?.value ?? 0 }}</span>
            <span>percent:{{ latestEventData?.transformPercent ?? 0 }}</span>
          </div>

          <div
            id="wiki-headroom-events-scroller"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              scroll-element="#wiki-headroom-events-scroller"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
              @headroom-scroll="onHeadroomScroll"
              @headroom-sticky="onHeadroomSticky"
            >
              Events Target Header
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Scroll inside this container to trigger headroomScroll and headroomSticky events.</p>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`#wiki-headroom-events-scroller`),r=e.querySelector(`[data-testid="headroom-events-summary"]`);await z(r).toHaveTextContent(`scrollCount:0`),await z(r).toHaveTextContent(`stickyCount:0`),await t(`Scroll down to trigger headroomScroll and headroomSticky`,async()=>{n.scrollTop=100,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r).toHaveTextContent(`scrollCount:1`),await z(r).toHaveTextContent(`stickyCount:1`),await z(r).toHaveTextContent(`isSticky:true`),await z(r).toHaveTextContent(`value:100`),await z(r).toHaveTextContent(`percent:1`)})}),await t(`Scroll back to top to trigger headroomSticky exit`,async()=>{n.scrollTop=0,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r).toHaveTextContent(`scrollCount:2`),await z(r).toHaveTextContent(`stickyCount:2`),await z(r).toHaveTextContent(`isSticky:false`),await z(r).toHaveTextContent(`value:0`)})})}},q={name:`Программный API (Expose)`,render:()=>({components:{D1Headroom:A},setup(){let e=a(null),t=a(!1),n=a(null),r=a(``);return{headroomReference:e,stickyStatus:t,exposedValues:n,exposedTagName:r,syncExpose:()=>{e.value?.update(),t.value=!!e.value?.isSticky(),n.value=e.value?.getValues()??null,r.value=e.value?.elementHtml?.tagName.toLowerCase()??``}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="syncExpose">
              Update and Read Expose
            </button>
            <div data-testid="headroom-expose-output" class="wiki-storybook-flex">
              <span>tag:{{ exposedTagName }}</span>
              <span>isSticky:{{ stickyStatus }}</span>
              <span>value:{{ exposedValues?.value ?? 0 }}</span>
              <span>percent:{{ exposedValues?.transformPercent ?? 0 }}</span>
            </div>
          </div>

          <div
            id="wiki-headroom-expose-scroller"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              ref="headroomReference"
              scroll-element="#wiki-headroom-expose-scroller"
              disappears
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              Expose Target Header
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Use the button above to call update() and inspect isSticky, getValues(), and elementHtml.</p>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=e.querySelector(`#wiki-headroom-expose-scroller`),i=n.getByTestId(`headroom-expose-output`),a=n.getByRole(`button`,{name:`Update and Read Expose`});await t(`Set scrollTop and call expose.update() via button`,async()=>{r.scrollTop=50,await V.click(a),await H(async()=>{await z(i).toHaveTextContent(`tag:div`),await z(i).toHaveTextContent(`isSticky:true`),await z(i).toHaveTextContent(`value:50`),await z(i).toHaveTextContent(`percent:0.5`)})})}},J={name:`Тест: Варианты тега, слот по умолчанию и проброс атрибутов`,render:()=>({components:{D1Headroom:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Headroom data-testid="headroom-tag-default">
            Default Div Tag Content
          </D1Headroom>

          <D1Headroom
            data-testid="headroom-tag-header"
            tag="header"
            role="banner"
            aria-label="Primary Site Header"
            class="wiki-custom-headroom"
          >
            Header Tag Content
          </D1Headroom>

          <D1Headroom
            data-testid="headroom-tag-nav"
            tag="nav"
            aria-label="Main Navigation"
          >
            Nav Tag Content
          </D1Headroom>

          <D1Headroom
            data-testid="headroom-tag-section"
            tag="section"
          >
            Section Tag Content
          </D1Headroom>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="headroom-tag-default"]`),n=e.querySelector(`[data-testid="headroom-tag-header"]`),r=e.querySelector(`[data-testid="headroom-tag-nav"]`),i=e.querySelector(`[data-testid="headroom-tag-section"]`);await z(t?.tagName).toBe(`DIV`),await z(t).toHaveClass(`d1-headroom`),await z(t).toHaveTextContent(`Default Div Tag Content`),await z(n?.tagName).toBe(`HEADER`),await z(n).toHaveClass(`d1-headroom`),await z(n).toHaveClass(`wiki-custom-headroom`),await z(n).toHaveAttribute(`role`,`banner`),await z(n).toHaveAttribute(`aria-label`,`Primary Site Header`),await z(n).toHaveTextContent(`Header Tag Content`),await z(r?.tagName).toBe(`NAV`),await z(r).toHaveAttribute(`aria-label`,`Main Navigation`),await z(r).toHaveTextContent(`Nav Tag Content`),await z(i?.tagName).toBe(`SECTION`),await z(i).toHaveTextContent(`Section Tag Content`)}},Y={name:`Тест: scrollElement как CSS-селектор и ссылка HTMLElement`,render:()=>({components:{D1Headroom:A},setup(){return{elementContainer:a(void 0)}},template:`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-test-selector"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-selector-target"
              scroll-element="#wiki-headroom-test-selector"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              Selector Scroll Target
            </D1Headroom>
            <div style="height: 700px;">Selector content</div>
          </div>

          <div
            ref="elementContainer"
            data-testid="headroom-ref-container"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-ref-target"
              :scroll-element="elementContainer"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              Element Ref Scroll Target
            </D1Headroom>
            <div style="height: 700px;">Element ref content</div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`#wiki-headroom-test-selector`),r=e.querySelector(`[data-testid="headroom-selector-target"]`),i=e.querySelector(`[data-testid="headroom-ref-container"]`),a=e.querySelector(`[data-testid="headroom-ref-target"]`);await H(async()=>{await z(r).toHaveAttribute(`data-headroom`,`none`),await z(a).toHaveAttribute(`data-headroom`,`none`),await z(a).toHaveAttribute(`data-headroom-transform`,`100`)}),await t(`Scroll selector-bound container`,async()=>{n.scrollTop=80,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r).toHaveAttribute(`data-headroom`,`sticky`),await z(r).toHaveAttribute(`data-headroom-direction`,`down`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-value`)).toBe(`80px`)})}),await t(`Scroll HTMLElement-ref-bound container`,async()=>{i.scrollTop=60,i.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(a).toHaveAttribute(`data-headroom`,`sticky`),await z(a).toHaveAttribute(`data-headroom-direction`,`down`),await z(a?.style.getPropertyValue(`--d1-headroom-sys-value`)).toBe(`60px`)})})}},X={name:`Тест: disappears (true и false) и смена направления прокрутки`,render:()=>({components:{D1Headroom:A},template:`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-test-disappears-on"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-disappears-on"
              scroll-element="#wiki-headroom-test-disappears-on"
              disappears
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              disappears: true
            </D1Headroom>
            <div style="height: 800px;">Disappears enabled content</div>
          </div>

          <div
            id="wiki-headroom-test-disappears-off"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-disappears-off"
              scroll-element="#wiki-headroom-test-disappears-off"
              :disappears="false"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--red"
              style="height: 48px;"
            >
              disappears: false
            </D1Headroom>
            <div style="height: 800px;">Disappears disabled content</div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`#wiki-headroom-test-disappears-on`),r=e.querySelector(`[data-testid="headroom-disappears-on"]`),i=e.querySelector(`#wiki-headroom-test-disappears-off`),a=e.querySelector(`[data-testid="headroom-disappears-off"]`);await z(r).toHaveClass(`d1-headroom--disappears`),await z(a).not.toHaveClass(`d1-headroom--disappears`),await t(`Scroll down in disappears=true mode sets negative sys-top and direction=down`,async()=>{n.scrollTop=200,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r).toHaveAttribute(`data-headroom`,`sticky`),await z(r).toHaveAttribute(`data-headroom-direction`,`down`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-top`)).toMatch(/^-/)})}),await t(`Scroll up in disappears=true mode restores sys-top to 0px and sets direction=up`,async()=>{n.scrollTop=20,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r).toHaveAttribute(`data-headroom`,`sticky`),await z(r).toHaveAttribute(`data-headroom-direction`,`up`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-top`)).toBe(`0px`)})}),await t(`Scroll down in disappears=false mode does not set sys-top`,async()=>{i.scrollTop=140,i.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(a).toHaveAttribute(`data-headroom`,`sticky`),await z(a).toHaveAttribute(`data-headroom-direction`,`down`),await z(a?.style.getPropertyValue(`--d1-headroom-sys-top`)).toBe(``)})})}},Z={name:`Тест: transformThreshold (120 и 0) и пользовательские CSS-переменные`,render:()=>({components:{D1Headroom:A},template:`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-test-threshold-active"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-threshold-active"
              scroll-element="#wiki-headroom-test-threshold-active"
              :transform-threshold="120"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              transformThreshold: 120
            </D1Headroom>
            <div style="height: 800px;">Threshold 120 content</div>
          </div>

          <div
            id="wiki-headroom-test-threshold-zero"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-threshold-zero"
              scroll-element="#wiki-headroom-test-threshold-zero"
              disappears
              :transform-threshold="0"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              transformThreshold: 0
            </D1Headroom>
            <div style="height: 800px;">Threshold 0 content</div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`#wiki-headroom-test-threshold-active`),r=e.querySelector(`[data-testid="headroom-threshold-active"]`),i=e.querySelector(`#wiki-headroom-test-threshold-zero`),a=e.querySelector(`[data-testid="headroom-threshold-zero"]`);await H(async()=>{await z(r).toHaveAttribute(`data-headroom-transform`,`120`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-threshold`)).toBe(`120px`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-value`)).toBe(`0px`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-percent`)).toBe(`0`),await z(a).not.toHaveAttribute(`data-headroom-transform`),await z(a?.style.getPropertyValue(`--d1-headroom-sys-threshold`)).toBe(`0px`)}),await t(`Scroll to half of threshold (60 / 120)`,async()=>{n.scrollTop=60,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r?.style.getPropertyValue(`--d1-headroom-sys-value`)).toBe(`60px`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-percent`)).toBe(`0.5`)})}),await t(`Scroll beyond threshold (180 >= 120) caps value at 120px and percent at 1`,async()=>{n.scrollTop=180,n.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(r?.style.getPropertyValue(`--d1-headroom-sys-value`)).toBe(`120px`),await z(r?.style.getPropertyValue(`--d1-headroom-sys-percent`)).toBe(`1`)})}),await t(`Scroll container with transformThreshold=0 keeps percent at 0 and omits data-headroom-transform`,async()=>{i.scrollTop=100,i.dispatchEvent(new Event(`scroll`)),await H(async()=>{await z(a).toHaveAttribute(`data-headroom`,`sticky`),await z(a).not.toHaveAttribute(`data-headroom-transform`),await z(a?.style.getPropertyValue(`--d1-headroom-sys-value`)).toBe(`0px`),await z(a?.style.getPropertyValue(`--d1-headroom-sys-percent`)).toBe(`0`)})})}},Q=[`Headroom`,`HeadroomBasic`,`HeadroomEvents`,`HeadroomExpose`,`HeadroomTestTagsAndAttributes`,`HeadroomTestScrollElement`,`HeadroomTestDisappears`,`HeadroomTestTransformThreshold`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    disappears: true,
    transformThreshold: 128
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Headroom },
    setup: () => ({ args }),
    template: \`
      <div
        id="wiki-descriptions-headroom"
        class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto"
      >
        <D1Headroom
          scrollElement="#wiki-descriptions-headroom"
          class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
          style="height: 48px;"
          v-bind="args"
        >
          Headroom Sticky Header Content
        </D1Headroom>
        <h3>Modern Web Interfaces and User Experience Design</h3>
        <p>In today's digital landscape, creating high-quality user interfaces has become a critical aspect of web application development. User interface components must not only be functional but also provide intuitive interaction patterns that enhance the overall user experience. The evolution of web technologies has enabled developers to create more sophisticated and engaging interfaces.</p>

        <p>Scrollbars and sticky headers play a particularly important role in content navigation and information architecture. They allow users to easily navigate through large volumes of information while maintaining context and orientation within the document structure. Modern scrollbars and headers should be adaptive, responsive, and visually appealing while providing consistent behavior across different platforms and devices.</p>

        <h4>Principles of Effective Design Implementation</h4>
        <p>Effective headroom design takes into account multiple factors ranging from performance optimization to accessibility compliance. It's essential to ensure smooth animations, proper handling of scroll events, and sticky positioning. Cross-browser compatibility remains a top priority, especially when dealing with custom scroll implementations.</p>

        <p>Users expect sticky headers to work predictably and uniformly throughout all parts of an application. This requires thorough testing and optimization for various usage scenarios, including mobile devices, desktop computers, and touch-enabled interfaces. The component must handle edge cases gracefully and provide appropriate feedback for user interactions.</p>

        <h4>Technical Architecture and Scroll Management</h4>
        <p>When developing sticky headers and scroll-responsive components, performance optimization becomes crucial. Scroll event handlers should be lightweight and avoid triggering heavy layout recalculations or layout thrashing. Utilizing CSS custom properties and transform matrices allows hardware-accelerated animations that keep scrolling smooth at high frame rates.</p>

        <p>Dynamic header transformation provides contextual visual cues to users as they explore dense documentation or long articles. As the user scrolls down, the header can shrink or hide to maximize screen real estate, and upon scrolling back up, it smoothly reappears to provide immediate access to primary navigation links and actions.</p>

        <h4>Accessibility and Responsive Adaptation</h4>
        <p>Accessibility considerations should be built into sticky layout components from the beginning. Screen readers and keyboard navigation must operate seamlessly regardless of visual transform states or dynamic positioning shifts. Ensuring proper focus management and semantic landmark roles allows all users to navigate application pages with confidence.</p>

        <p>Responsive design strategies require sticky elements to adapt gracefully across desktop monitors, tablets, and mobile smartphones. Touch interaction patterns, dynamic viewport boundaries, and safe area insets must be accounted for to deliver a unified and polished application experience.</p>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const headroomElement = canvasElement.querySelector<HTMLElement>('.d1-headroom')
    const scrollContainer = canvasElement.querySelector<HTMLElement>('#wiki-descriptions-headroom')

    await expect(headroomElement).toBeInTheDocument()
    await expect(scrollContainer).toBeInTheDocument()
    await expect(headroomElement).toHaveTextContent('Headroom Sticky Header Content')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Базовое липкое поведение и режим disappears',
  render: () => ({
    components: { D1Headroom },
    template: \`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-basic-sticky"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 240px;"
          >
            <D1Headroom
              data-testid="headroom-basic-sticky"
              scroll-element="#wiki-headroom-basic-sticky"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              Sticky Header (transformThreshold: 100)
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Scroll down inside this container to observe sticky state tracking and CSS transform progress.</p>
            </div>
          </div>

          <div
            id="wiki-headroom-basic-disappears"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 240px;"
          >
            <D1Headroom
              data-testid="headroom-basic-disappears"
              scroll-element="#wiki-headroom-basic-disappears"
              disappears
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              Auto-hiding Header (disappears)
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Scroll down to hide the header smoothly and scroll up to bring it back into view.</p>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const stickyContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-basic-sticky')
    const stickyHeader = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-basic-sticky"]')
    const disappearsContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-basic-disappears')
    const disappearsHeader = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-basic-disappears"]')

    await expect(stickyHeader).toHaveClass('d1-headroom')
    await expect(disappearsHeader).toHaveClass('d1-headroom--disappears')

    await step('Scroll sticky container down to 120px', async () => {
      stickyContainer!.scrollTop = 120
      stickyContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(stickyHeader).toHaveAttribute('data-headroom', 'sticky')
        await expect(stickyHeader).toHaveAttribute('data-headroom-direction', 'down')
        await expect(stickyHeader).toHaveAttribute('data-headroom-transform', '100')
      })
    })

    await step('Scroll disappears container down to 160px', async () => {
      disappearsContainer!.scrollTop = 160
      disappearsContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(disappearsHeader).toHaveAttribute('data-headroom', 'sticky')
        await expect(disappearsHeader).toHaveAttribute('data-headroom-direction', 'down')
        await expect(disappearsHeader?.style.getPropertyValue('--d1-headroom-sys-top')).toMatch(/^-/)
      })
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'События прокрутки и прилипания',
  render: () => ({
    components: { D1Headroom },
    setup() {
      const scrollEventCount = ref<number>(0)
      const stickyEventCount = ref<number>(0)
      const latestEventData = ref<HeadroomEventItem | null>(null)

      const onHeadroomScroll = (event: HeadroomEventItem): void => {
        scrollEventCount.value += 1
        latestEventData.value = event
      }

      const onHeadroomSticky = (event: HeadroomEventItem): void => {
        stickyEventCount.value += 1
        latestEventData.value = event
      }

      return {
        scrollEventCount,
        stickyEventCount,
        latestEventData,
        onHeadroomScroll,
        onHeadroomSticky
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center" data-testid="headroom-events-summary">
            <span>scrollCount:{{ scrollEventCount }}</span>
            <span>stickyCount:{{ stickyEventCount }}</span>
            <span>isSticky:{{ latestEventData?.isSticky ?? false }}</span>
            <span>value:{{ latestEventData?.value ?? 0 }}</span>
            <span>percent:{{ latestEventData?.transformPercent ?? 0 }}</span>
          </div>

          <div
            id="wiki-headroom-events-scroller"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              scroll-element="#wiki-headroom-events-scroller"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
              @headroom-scroll="onHeadroomScroll"
              @headroom-sticky="onHeadroomSticky"
            >
              Events Target Header
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Scroll inside this container to trigger headroomScroll and headroomSticky events.</p>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const scroller = canvasElement.querySelector<HTMLElement>('#wiki-headroom-events-scroller')
    const summary = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-events-summary"]')

    await expect(summary).toHaveTextContent('scrollCount:0')
    await expect(summary).toHaveTextContent('stickyCount:0')

    await step('Scroll down to trigger headroomScroll and headroomSticky', async () => {
      scroller!.scrollTop = 100
      scroller!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(summary).toHaveTextContent('scrollCount:1')
        await expect(summary).toHaveTextContent('stickyCount:1')
        await expect(summary).toHaveTextContent('isSticky:true')
        await expect(summary).toHaveTextContent('value:100')
        await expect(summary).toHaveTextContent('percent:1')
      })
    })

    await step('Scroll back to top to trigger headroomSticky exit', async () => {
      scroller!.scrollTop = 0
      scroller!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(summary).toHaveTextContent('scrollCount:2')
        await expect(summary).toHaveTextContent('stickyCount:2')
        await expect(summary).toHaveTextContent('isSticky:false')
        await expect(summary).toHaveTextContent('value:0')
      })
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (Expose)',
  render: () => ({
    components: { D1Headroom },
    setup() {
      const headroomReference = ref<(HeadroomExposeType & { elementHtml?: HTMLElement }) | null>(null)
      const stickyStatus = ref<boolean>(false)
      const exposedValues = ref<HeadroomEventItem | null>(null)
      const exposedTagName = ref<string>('')

      const syncExpose = (): void => {
        headroomReference.value?.update()
        stickyStatus.value = Boolean(headroomReference.value?.isSticky())
        exposedValues.value = headroomReference.value?.getValues() ?? null
        exposedTagName.value = headroomReference.value?.elementHtml?.tagName.toLowerCase() ?? ''
      }

      return {
        headroomReference,
        stickyStatus,
        exposedValues,
        exposedTagName,
        syncExpose
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="syncExpose">
              Update and Read Expose
            </button>
            <div data-testid="headroom-expose-output" class="wiki-storybook-flex">
              <span>tag:{{ exposedTagName }}</span>
              <span>isSticky:{{ stickyStatus }}</span>
              <span>value:{{ exposedValues?.value ?? 0 }}</span>
              <span>percent:{{ exposedValues?.transformPercent ?? 0 }}</span>
            </div>
          </div>

          <div
            id="wiki-headroom-expose-scroller"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              ref="headroomReference"
              scroll-element="#wiki-headroom-expose-scroller"
              disappears
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              Expose Target Header
            </D1Headroom>
            <div class="wiki-storybook-item--padding" style="height: 700px;">
              <p>Use the button above to call update() and inspect isSticky, getValues(), and elementHtml.</p>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const scroller = canvasElement.querySelector<HTMLElement>('#wiki-headroom-expose-scroller')
    const output = canvas.getByTestId('headroom-expose-output')
    const syncButton = canvas.getByRole('button', { name: 'Update and Read Expose' })

    await step('Set scrollTop and call expose.update() via button', async () => {
      scroller!.scrollTop = 50
      await userEvent.click(syncButton)

      await waitFor(async () => {
        await expect(output).toHaveTextContent('tag:div')
        await expect(output).toHaveTextContent('isSticky:true')
        await expect(output).toHaveTextContent('value:50')
        await expect(output).toHaveTextContent('percent:0.5')
      })
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Варианты тега, слот по умолчанию и проброс атрибутов',
  render: () => ({
    components: { D1Headroom },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Headroom data-testid="headroom-tag-default">
            Default Div Tag Content
          </D1Headroom>

          <D1Headroom
            data-testid="headroom-tag-header"
            tag="header"
            role="banner"
            aria-label="Primary Site Header"
            class="wiki-custom-headroom"
          >
            Header Tag Content
          </D1Headroom>

          <D1Headroom
            data-testid="headroom-tag-nav"
            tag="nav"
            aria-label="Main Navigation"
          >
            Nav Tag Content
          </D1Headroom>

          <D1Headroom
            data-testid="headroom-tag-section"
            tag="section"
          >
            Section Tag Content
          </D1Headroom>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultElement = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-tag-default"]')
    const headerElement = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-tag-header"]')
    const navElement = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-tag-nav"]')
    const sectionElement = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-tag-section"]')

    await expect(defaultElement?.tagName).toBe('DIV')
    await expect(defaultElement).toHaveClass('d1-headroom')
    await expect(defaultElement).toHaveTextContent('Default Div Tag Content')

    await expect(headerElement?.tagName).toBe('HEADER')
    await expect(headerElement).toHaveClass('d1-headroom')
    await expect(headerElement).toHaveClass('wiki-custom-headroom')
    await expect(headerElement).toHaveAttribute('role', 'banner')
    await expect(headerElement).toHaveAttribute('aria-label', 'Primary Site Header')
    await expect(headerElement).toHaveTextContent('Header Tag Content')

    await expect(navElement?.tagName).toBe('NAV')
    await expect(navElement).toHaveAttribute('aria-label', 'Main Navigation')
    await expect(navElement).toHaveTextContent('Nav Tag Content')

    await expect(sectionElement?.tagName).toBe('SECTION')
    await expect(sectionElement).toHaveTextContent('Section Tag Content')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: scrollElement как CSS-селектор и ссылка HTMLElement',
  render: () => ({
    components: { D1Headroom },
    setup() {
      const elementContainer = ref<HTMLElement | undefined>(undefined)

      return {
        elementContainer
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-test-selector"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-selector-target"
              scroll-element="#wiki-headroom-test-selector"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              Selector Scroll Target
            </D1Headroom>
            <div style="height: 700px;">Selector content</div>
          </div>

          <div
            ref="elementContainer"
            data-testid="headroom-ref-container"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-ref-target"
              :scroll-element="elementContainer"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              Element Ref Scroll Target
            </D1Headroom>
            <div style="height: 700px;">Element ref content</div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const selectorContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-test-selector')
    const selectorTarget = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-selector-target"]')
    const referenceContainer = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-ref-container"]')
    const referenceTarget = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-ref-target"]')

    await waitFor(async () => {
      await expect(selectorTarget).toHaveAttribute('data-headroom', 'none')
      await expect(referenceTarget).toHaveAttribute('data-headroom', 'none')
      await expect(referenceTarget).toHaveAttribute('data-headroom-transform', '100')
    })

    await step('Scroll selector-bound container', async () => {
      selectorContainer!.scrollTop = 80
      selectorContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(selectorTarget).toHaveAttribute('data-headroom', 'sticky')
        await expect(selectorTarget).toHaveAttribute('data-headroom-direction', 'down')
        await expect(selectorTarget?.style.getPropertyValue('--d1-headroom-sys-value')).toBe('80px')
      })
    })

    await step('Scroll HTMLElement-ref-bound container', async () => {
      referenceContainer!.scrollTop = 60
      referenceContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(referenceTarget).toHaveAttribute('data-headroom', 'sticky')
        await expect(referenceTarget).toHaveAttribute('data-headroom-direction', 'down')
        await expect(referenceTarget?.style.getPropertyValue('--d1-headroom-sys-value')).toBe('60px')
      })
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: disappears (true и false) и смена направления прокрутки',
  render: () => ({
    components: { D1Headroom },
    template: \`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-test-disappears-on"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-disappears-on"
              scroll-element="#wiki-headroom-test-disappears-on"
              disappears
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              disappears: true
            </D1Headroom>
            <div style="height: 800px;">Disappears enabled content</div>
          </div>

          <div
            id="wiki-headroom-test-disappears-off"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-disappears-off"
              scroll-element="#wiki-headroom-test-disappears-off"
              :disappears="false"
              :transform-threshold="100"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--red"
              style="height: 48px;"
            >
              disappears: false
            </D1Headroom>
            <div style="height: 800px;">Disappears disabled content</div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const onContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-test-disappears-on')
    const onTarget = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-disappears-on"]')
    const offContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-test-disappears-off')
    const offTarget = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-disappears-off"]')

    await expect(onTarget).toHaveClass('d1-headroom--disappears')
    await expect(offTarget).not.toHaveClass('d1-headroom--disappears')

    await step('Scroll down in disappears=true mode sets negative sys-top and direction=down', async () => {
      onContainer!.scrollTop = 200
      onContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(onTarget).toHaveAttribute('data-headroom', 'sticky')
        await expect(onTarget).toHaveAttribute('data-headroom-direction', 'down')
        await expect(onTarget?.style.getPropertyValue('--d1-headroom-sys-top')).toMatch(/^-/)
      })
    })

    await step('Scroll up in disappears=true mode restores sys-top to 0px and sets direction=up', async () => {
      onContainer!.scrollTop = 20
      onContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(onTarget).toHaveAttribute('data-headroom', 'sticky')
        await expect(onTarget).toHaveAttribute('data-headroom-direction', 'up')
        await expect(onTarget?.style.getPropertyValue('--d1-headroom-sys-top')).toBe('0px')
      })
    })

    await step('Scroll down in disappears=false mode does not set sys-top', async () => {
      offContainer!.scrollTop = 140
      offContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(offTarget).toHaveAttribute('data-headroom', 'sticky')
        await expect(offTarget).toHaveAttribute('data-headroom-direction', 'down')
        await expect(offTarget?.style.getPropertyValue('--d1-headroom-sys-top')).toBe('')
      })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: transformThreshold (120 и 0) и пользовательские CSS-переменные',
  render: () => ({
    components: { D1Headroom },
    template: \`
        
        <div class="wiki-storybook-group">
          <div
            id="wiki-headroom-test-threshold-active"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-threshold-active"
              scroll-element="#wiki-headroom-test-threshold-active"
              :transform-threshold="120"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--green"
              style="height: 48px;"
            >
              transformThreshold: 120
            </D1Headroom>
            <div style="height: 800px;">Threshold 120 content</div>
          </div>

          <div
            id="wiki-headroom-test-threshold-zero"
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowAuto"
            style="height: 220px;"
          >
            <D1Headroom
              data-testid="headroom-threshold-zero"
              scroll-element="#wiki-headroom-test-threshold-zero"
              disappears
              :transform-threshold="0"
              class="wiki-storybook-item--center wiki-storybook-item--padding wiki-storybook-dummy wiki-storybook-dummy--color--blue"
              style="height: 48px;"
            >
              transformThreshold: 0
            </D1Headroom>
            <div style="height: 800px;">Threshold 0 content</div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const activeContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-test-threshold-active')
    const activeTarget = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-threshold-active"]')
    const zeroContainer = canvasElement.querySelector<HTMLElement>('#wiki-headroom-test-threshold-zero')
    const zeroTarget = canvasElement.querySelector<HTMLElement>('[data-testid="headroom-threshold-zero"]')

    await waitFor(async () => {
      await expect(activeTarget).toHaveAttribute('data-headroom-transform', '120')
      await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-threshold')).toBe('120px')
      await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-value')).toBe('0px')
      await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-percent')).toBe('0')

      await expect(zeroTarget).not.toHaveAttribute('data-headroom-transform')
      await expect(zeroTarget?.style.getPropertyValue('--d1-headroom-sys-threshold')).toBe('0px')
    })

    await step('Scroll to half of threshold (60 / 120)', async () => {
      activeContainer!.scrollTop = 60
      activeContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-value')).toBe('60px')
        await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-percent')).toBe('0.5')
      })
    })

    await step('Scroll beyond threshold (180 >= 120) caps value at 120px and percent at 1', async () => {
      activeContainer!.scrollTop = 180
      activeContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-value')).toBe('120px')
        await expect(activeTarget?.style.getPropertyValue('--d1-headroom-sys-percent')).toBe('1')
      })
    })

    await step('Scroll container with transformThreshold=0 keeps percent at 0 and omits data-headroom-transform', async () => {
      zeroContainer!.scrollTop = 100
      zeroContainer!.dispatchEvent(new Event('scroll'))

      await waitFor(async () => {
        await expect(zeroTarget).toHaveAttribute('data-headroom', 'sticky')
        await expect(zeroTarget).not.toHaveAttribute('data-headroom-transform')
        await expect(zeroTarget?.style.getPropertyValue('--d1-headroom-sys-value')).toBe('0px')
        await expect(zeroTarget?.style.getPropertyValue('--d1-headroom-sys-percent')).toBe('0')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,R as c,K as i,W as n,$ as o,G as r,L as s,et as t};