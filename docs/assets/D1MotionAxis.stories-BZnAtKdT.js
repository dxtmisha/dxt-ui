import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1MotionAxis-fnAaxzMJ.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`animationHeight`,type:`boolean`},{name:`axis`,type:`string`,option:[`x`,`y`,`z`]},{name:`direction`,type:`string`,option:[`next`,`back`,`auto`]},{name:`inDom`,type:`boolean`},{name:`inDomSlide`,type:`string[]`},{name:`modelSelected`,type:`MotionAxisSelectedValue`},{name:`onUpdate:modelSelected`,type:`((value: MotionAxisSelectedValue) => void)`},{name:`onUpdate:selected`,type:`((value: MotionAxisSelectedValue) => void)`},{name:`selected`,type:`MotionAxisSelectedValue`}],v=[],y=[{name:`end`,description:`Event triggered at the end of animation / Событие завершения анимации`,properties:[{name:`selected`,type:`MotionAxisSelectedValue`}]},{name:`motionAxis`,description:`Event for axis motion / Событие движения оси`,properties:[{name:`options`,type:`MotionAxisEmitOptions`}]},{name:`start`,description:`Event triggered at the start of animation / Событие начала анимации`,properties:[{name:`selected`,type:`MotionAxisSelectedValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`MotionAxisSelectedValue`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`MotionAxisSelectedValue`}]}],b={component:`MotionAxis`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({MotionAxis:()=>k,MotionAxisBasic:()=>A,MotionAxisEvents:()=>N,MotionAxisExpose:()=>P,MotionAxisScroll:()=>j,MotionAxisSlots:()=>F,MotionAxisTestAxesAndDirections:()=>I,MotionAxisTestDomAndAnimationHeight:()=>L,MotionAxisTestModelAndEdgeCases:()=>R,MotionAxisVModel:()=>M,__namedExportsOrder:()=>z,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MotionAxis`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1MotionAxis:g},setup:()=>({args:e}),template:`
      <D1MotionAxis v-bind="args">
      <template #slide1>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae elit libero, a pharetra augue.</p>
        </div>
      </template>
      <template #slide2>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Cras mattis consectetur purus sit amet fermentum.</p>
        </div>
      </template>
      <template #slide3>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Cras justo odio, dapibus ac facilisis in, egestas eget quam. Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis euismod semper. Donec id elit non mi porta gravida at eget metus. Aenean lacinia bibendum nulla sed consectetur.</p>
          <p>Donec ullamcorper nulla non metus auctor fringilla. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
        </div>
      </template>
    </D1MotionAxis>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionAxis`);await T(t).toBeInTheDocument(),await T(t).toHaveClass(`d1-motionAxis--axis--x`),await T(t).toHaveClass(`d1-motionAxis--direction--auto`);let n=t?.querySelector(`.d1-motionAxis__slide--active`);await T(n).toBeInTheDocument()}},A={name:`Базовое использование`,render:()=>({components:{D1MotionAxis:g},setup(){return{selected:n(`slide1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-basic-slide1" @click="selected = 'slide1'">1</button>
            <button class="wiki-storybook-button test-basic-slide2" @click="selected = 'slide2'">2</button>
            <button class="wiki-storybook-button test-basic-slide3" @click="selected = 'slide3'">3</button>
          </div>

          <D1MotionAxis :selected="selected" animation-height>
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <p>Short content.</p>
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <p>Medium length content. This slide has a bit more text to demonstrate the transition.</p>
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <p>Long content. This slide contains significantly more text to demonstrate the smooth height animation capabilities of the MotionAxis component. It should expand the container height when active.</p>
                <p>Additional paragraph for extra height.</p>
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),r=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let n=e.querySelector(`.d1-motionAxis`),r=e.querySelector(`.test-basic-slide1`),i=e.querySelector(`.test-basic-slide2`),a=e.querySelector(`.test-basic-slide3`);await T(n).toBeInTheDocument(),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`),await t(`Switch forward to slide 2`,async()=>{await E.click(i),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(n?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Switch forward to slide 3`,async()=>{await E.click(a),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(n?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Switch backward to slide 1`,async()=>{await E.click(r),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--direction--back`),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)})})}finally{n&&r&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",r)}}},j={name:`Управление скроллом`,render:()=>({components:{D1MotionAxis:g},setup(){return{selected:n(`short`)}},template:`
        
        <div class="wiki-storybook-flex-column d1-motionAxis__scroll">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-scroll-short" @click="selected = 'short'">short</button>
            <button class="wiki-storybook-button test-scroll-long" @click="selected = 'long'">long</button>
          </div>

          <D1MotionAxis :selected="selected">
            <template #short>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Short content
              </div>
            </template>
            <template #long>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Long content that causes scrolling.<br>
                Scroll down to see more.<br>
                ...<br>...<br>...<br>...<br>...<br>...<br>...<br>...<br>...<br>...<br>
                End of content.
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),r=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let n=e.querySelector(`.d1-motionAxis__scroll`),r=e.querySelector(`.d1-motionAxis`),i=e.querySelector(`.test-scroll-short`),a=e.querySelector(`.test-scroll-long`);await T(n).toBeInTheDocument(),await T(r?.querySelector(`[data-key="short"]`)).toHaveClass(`d1-motionAxis__slide--active`),await t(`Switch to long slide and verify scroll state settles`,async()=>{await E.click(a),await D(async()=>{await T(r?.querySelector(`[data-key="long"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(n).not.toHaveClass(`d1-motionAxis__scroll--hidden`)},{timeout:2500})}),await t(`Switch back to short slide`,async()=>{await E.click(i),await D(async()=>{await T(r?.querySelector(`[data-key="short"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(n).not.toHaveClass(`d1-motionAxis__scroll--hidden`)},{timeout:2500})})}finally{n&&r&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",r)}}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1MotionAxis:g},setup(){return{selected:n(`slide1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span class="test-vmodel-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button test-vmodel-slide1" @click="selected = 'slide1'">Select Slide 1</button>
            <button class="wiki-storybook-button test-vmodel-slide2" @click="selected = 'slide2'">Select Slide 2</button>
            <button class="wiki-storybook-button test-vmodel-slide3" @click="selected = 'slide3'">Select Slide 3</button>
          </div>

          <D1MotionAxis v-model:selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),n=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);t&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let t=e.querySelector(`.test-vmodel-value`),n=e.querySelector(`.d1-motionAxis`),r=e.querySelector(`.test-vmodel-slide1`),i=e.querySelector(`.test-vmodel-slide2`),a=e.querySelector(`.test-vmodel-slide3`);await T(t).toHaveTextContent(`Current value: slide1`),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`),await E.click(i),await D(async()=>{await T(t).toHaveTextContent(`Current value: slide2`),await T(n?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(a),await D(async()=>{await T(t).toHaveTextContent(`Current value: slide3`),await T(n?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(r),await D(async()=>{await T(t).toHaveTextContent(`Current value: slide1`),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}finally{t&&n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",n)}}},N={name:`События перехода`,render:()=>({components:{D1MotionAxis:g},setup(){let e=n(`slide1`),t=n([]);return{selected:e,eventHistory:t,onStart:e=>{t.value.push(`start:`+String(e))},onEnd:e=>{t.value.push(`end:`+String(e))},onMotionAxis:e=>{t.value.push(`motionAxis:`+e.type+`:`+String(e.active))},onUpdateSelected:e=>{t.value.push(`update:selected:`+String(e))},onUpdateModelSelected:e=>{t.value.push(`update:modelSelected:`+String(e))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button test-events-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-events-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-events-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-events-log">
            {{ eventHistory.join(' | ') || 'No events yet' }}
          </div>

          <D1MotionAxis
            :selected="selected"
            @start="onStart"
            @end="onEnd"
            @motion-axis="onMotionAxis"
            @update:selected="onUpdateSelected"
            @update:model-selected="onUpdateModelSelected"
          >
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Event Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Event Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Event Slide 3
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),n=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);t&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let t=e.querySelector(`.test-events-slide2`),n=e.querySelector(`.test-events-log`);await E.click(t),await D(async()=>{await T(n).toHaveTextContent(`update:selected:slide2`),await T(n).toHaveTextContent(`update:modelSelected:slide2`),await T(n).toHaveTextContent(`start:slide2`),await T(n).toHaveTextContent(`motionAxis:start:slide2`)}),await D(async()=>{await T(n).toHaveTextContent(`end:slide2`),await T(n).toHaveTextContent(`motionAxis:end:slide2`)},{timeout:2500})}finally{t&&n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",n)}}},P={name:`Программное управление (expose)`,render:()=>({components:{D1MotionAxis:g},setup(){let e=n(),t=n(`slide1`);return{motionAxisReference:e,currentSlide:t,onUpdateSelected:e=>{t.value=e}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-next" @click="motionAxisReference?.next()">next</button>
            <button class="wiki-storybook-button test-expose-back" @click="motionAxisReference?.back()">back</button>
            <button class="wiki-storybook-button test-expose-to" @click="motionAxisReference?.to('slide3')">to('slide3')</button>
            <button class="wiki-storybook-button test-expose-top" @click="motionAxisReference?.top('slide1')">top('slide1')</button>
            <button class="wiki-storybook-button test-expose-bottom" @click="motionAxisReference?.bottom('slide3')">bottom('slide3')</button>
            <button class="wiki-storybook-button test-expose-left" @click="motionAxisReference?.left('slide2')">left('slide2')</button>
            <button class="wiki-storybook-button test-expose-right" @click="motionAxisReference?.right('slide3')">right('slide3')</button>
            <button class="wiki-storybook-button test-expose-up" @click="motionAxisReference?.up('slide2')">up('slide2')</button>
            <button class="wiki-storybook-button test-expose-down" @click="motionAxisReference?.down('slide1')">down('slide1')</button>
          </div>
          <div class="test-expose-current">Active: {{ currentSlide }}</div>

          <D1MotionAxis
            ref="motionAxisReference"
            selected="slide1"
            @update:selected="onUpdateSelected"
          >
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Expose Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Expose Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Expose Slide 3
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),r=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let n=e.querySelector(`.d1-motionAxis`),r=e.querySelector(`.test-expose-current`);await t(`Navigate using next() and back()`,async()=>{await E.click(e.querySelector(`.test-expose-next`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(r).toHaveTextContent(`Active: slide2`),await T(n?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(e.querySelector(`.test-expose-back`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--direction--back`),await T(r).toHaveTextContent(`Active: slide1`),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Navigate using to(), top(), and bottom() (Y-axis)`,async()=>{await E.click(e.querySelector(`.test-expose-to`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(n?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(e.querySelector(`.test-expose-top`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--axis--y`),await T(n).toHaveClass(`d1-motionAxis--direction--back`),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(e.querySelector(`.test-expose-bottom`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--axis--y`),await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(n?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Navigate using left() and right() (X-axis)`,async()=>{await E.click(e.querySelector(`.test-expose-left`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--axis--x`),await T(n).toHaveClass(`d1-motionAxis--direction--back`),await T(n?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(e.querySelector(`.test-expose-right`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--axis--x`),await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(n?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Navigate using up() and down() (Z-axis)`,async()=>{await E.click(e.querySelector(`.test-expose-up`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--axis--z`),await T(n).toHaveClass(`d1-motionAxis--direction--next`),await T(n?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(e.querySelector(`.test-expose-down`)),await D(async()=>{await T(n).toHaveClass(`d1-motionAxis--axis--z`),await T(n).toHaveClass(`d1-motionAxis--direction--back`),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)})})}finally{n&&r&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",r)}}},F={name:`Динамические слоты слайдов`,render:()=>({components:{D1MotionAxis:g},setup(){return{selected:n(`overview`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-slot-overview" @click="selected = 'overview'">Overview</button>
            <button class="wiki-storybook-button test-slot-details" @click="selected = 'details'">Details</button>
            <button class="wiki-storybook-button test-slot-summary" @click="selected = 'summary'">Summary</button>
          </div>

          <D1MotionAxis :selected="selected">
            <template #overview>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-overview">
                Overview slot content
              </div>
            </template>
            <template #details>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-details">
                Details slot content
              </div>
            </template>
            <template #summary>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-summary">
                Summary slot content
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),n=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);t&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let t=e.querySelector(`.d1-motionAxis`);await T(e.querySelector(`.test-slot-content-overview`)).toBeInTheDocument(),await T(e.querySelector(`.test-slot-content-details`)).toBeNull(),await T(e.querySelector(`.test-slot-content-summary`)).toBeNull(),await E.click(e.querySelector(`.test-slot-details`)),await D(async()=>{await T(t?.querySelector(`[data-key="details"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(e.querySelector(`.test-slot-content-details`)).toHaveTextContent(`Details slot content`)}),await E.click(e.querySelector(`.test-slot-summary`)),await D(async()=>{await T(t?.querySelector(`[data-key="summary"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(e.querySelector(`.test-slot-content-summary`)).toHaveTextContent(`Summary slot content`)})}finally{t&&n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",n)}}},I={name:`Тест: Оси (x, y, z) и направления (auto, next, back)`,render:()=>({components:{D1MotionAxis:g},setup(){return{autoSelected:n(`slide1`),fixedNextSelected:n(`slide3`),fixedBackSelected:n(`slide1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default (axis: x, direction: auto)</div>
              <D1MotionAxis class="test-axis-default" selected="slide1">
                <template #slide1><div class="wiki-storybook-item--padding">Default X Slide</div></template>
                <template #slide2><div class="wiki-storybook-item--padding">Default X Slide 2</div></template>
              </D1MotionAxis>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">axis="y" + direction="next"</div>
              <D1MotionAxis class="test-axis-y-next" axis="y" direction="next" selected="slide1">
                <template #slide1><div class="wiki-storybook-item--padding">Y Next Slide</div></template>
              </D1MotionAxis>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">axis="z" + direction="back"</div>
              <D1MotionAxis class="test-axis-z-back" axis="z" direction="back" selected="slide1">
                <template #slide1><div class="wiki-storybook-item--padding">Z Back Slide</div></template>
              </D1MotionAxis>
            </div>
          </div>

          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-dir-auto-to-3" @click="autoSelected = 'slide3'">Auto to 3</button>
            <button class="wiki-storybook-button test-dir-auto-to-1" @click="autoSelected = 'slide1'">Auto to 1</button>
            <button class="wiki-storybook-button test-dir-next-to-1" @click="fixedNextSelected = 'slide1'">Fixed Next to 1</button>
            <button class="wiki-storybook-button test-dir-back-to-3" @click="fixedBackSelected = 'slide3'">Fixed Back to 3</button>
          </div>

          <D1MotionAxis class="test-interactive-auto" axis="x" direction="auto" :selected="autoSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Auto 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Auto 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Auto 3</div></template>
          </D1MotionAxis>

          <D1MotionAxis class="test-interactive-next" axis="y" direction="next" :selected="fixedNextSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Fixed Next 1</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Fixed Next 3</div></template>
          </D1MotionAxis>

          <D1MotionAxis class="test-interactive-back" axis="z" direction="back" :selected="fixedBackSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Fixed Back 1</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Fixed Back 3</div></template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),r=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let n=e.querySelector(`.test-axis-default`),r=e.querySelector(`.test-axis-y-next`),i=e.querySelector(`.test-axis-z-back`),a=e.querySelector(`.test-interactive-auto`),o=e.querySelector(`.test-interactive-next`),s=e.querySelector(`.test-interactive-back`);await T(n).toHaveClass(`d1-motionAxis--axis--x`),await T(n).toHaveClass(`d1-motionAxis--direction--auto`),await T(r).toHaveClass(`d1-motionAxis--axis--y`),await T(r).toHaveClass(`d1-motionAxis--direction--next`),await T(i).toHaveClass(`d1-motionAxis--axis--z`),await T(i).toHaveClass(`d1-motionAxis--direction--back`),await t(`Auto direction computes next when moving forward and back when moving backward`,async()=>{await E.click(e.querySelector(`.test-dir-auto-to-3`)),await D(async()=>{await T(a).toHaveClass(`d1-motionAxis--direction--next`),await T(a?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)}),await E.click(e.querySelector(`.test-dir-auto-to-1`)),await D(async()=>{await T(a).toHaveClass(`d1-motionAxis--direction--back`),await T(a?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Explicit direction="next" preserves next even when switching to an earlier slide`,async()=>{await E.click(e.querySelector(`.test-dir-next-to-1`)),await D(async()=>{await T(o).toHaveClass(`d1-motionAxis--axis--y`),await T(o).toHaveClass(`d1-motionAxis--direction--next`),await T(o?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Explicit direction="back" preserves back even when switching to a later slide`,async()=>{await E.click(e.querySelector(`.test-dir-back-to-3`)),await D(async()=>{await T(s).toHaveClass(`d1-motionAxis--axis--z`),await T(s).toHaveClass(`d1-motionAxis--direction--back`),await T(s?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`)})})}finally{n&&r&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",r)}}},L={name:`Тест: inDom, inDomSlide и animationHeight`,render:()=>({components:{D1MotionAxis:g},setup(){return{selectiveSelected:n(`slide1`),heightSelected:n(`short`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionAxis class="test-indom-false" selected="slide1" :in-dom="false">
            <template #slide1><div class="wiki-storybook-item--padding">Lazy 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Lazy 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Lazy 3</div></template>
          </D1MotionAxis>

          <D1MotionAxis class="test-indom-true" selected="slide1" :in-dom="true" :animation-height="true">
            <template #slide1><div class="wiki-storybook-item--padding">InDom 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">InDom 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">InDom 3</div></template>
          </D1MotionAxis>

          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-selective-to-2" @click="selectiveSelected = 'slide2'">Selective to Slide 2</button>
            <button class="wiki-storybook-button test-height-to-tall" @click="heightSelected = 'tall'">Height to Tall</button>
          </div>

          <D1MotionAxis
            class="test-indom-slide"
            :selected="selectiveSelected"
            :in-dom-slide="['slide3']"
          >
            <template #slide1><div class="wiki-storybook-item--padding">Selective 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Selective 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Selective 3 (kept)</div></template>
          </D1MotionAxis>

          <D1MotionAxis
            class="test-animation-height"
            :selected="heightSelected"
            :animation-height="true"
          >
            <template #short>
              <div class="wiki-storybook-item--padding">Short slide</div>
            </template>
            <template #tall>
              <div class="wiki-storybook-item--padding">
                <p>Tall slide paragraph 1</p>
                <p>Tall slide paragraph 2</p>
                <p>Tall slide paragraph 3</p>
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),r=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let n=e.querySelector(`.test-indom-false`),r=e.querySelector(`.test-indom-true`),i=e.querySelector(`.test-indom-slide`),a=e.querySelector(`.test-animation-height`);await T(n?.querySelectorAll(`.d1-motionAxis__slide`).length).toBe(1),await T(n?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(r?.querySelectorAll(`.d1-motionAxis__slide`).length).toBe(3),await T(r?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(r?.querySelector(`[data-key="slide2"]`)).not.toHaveClass(`d1-motionAxis__slide--active`),await T(i?.querySelector(`[data-key="slide1"]`)).toBeInTheDocument(),await T(i?.querySelector(`[data-key="slide2"]`)).toBeNull(),await T(i?.querySelector(`[data-key="slide3"]`)).toBeInTheDocument(),await t(`Switch selective DOM component to slide2 and verify slide1 unmounts while slide3 stays`,async()=>{await E.click(e.querySelector(`.test-selective-to-2`)),await D(async()=>{await T(i?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(i?.querySelector(`[data-key="slide1"]`)).toBeNull(),await T(i?.querySelector(`[data-key="slide3"]`)).toBeInTheDocument()},{timeout:2500})}),await t(`Switch animationHeight component to tall slide and wait for transition completion`,async()=>{await E.click(e.querySelector(`.test-height-to-tall`)),await D(async()=>{await T(a?.querySelector(`[data-key="tall"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(a).not.toHaveClass(`d1-motionAxis--start`),await T(a).not.toHaveClass(`d1-motionAxis--move`)},{timeout:2500})})}finally{n&&r&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",r)}}},R={name:`Тест: modelSelected, старт с undefined, зацикливание и неизвестный слайд`,render:()=>({components:{D1MotionAxis:g},setup(){return{initialUndefinedSelected:n(void 0),controlledSelected:n(`slide1`),controlledModelSelected:n(`slide1`),controlledAxisReference:n()}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-init-slide2" @click="initialUndefinedSelected = 'slide2'">Set initial slide2</button>
            <button class="wiki-storybook-button test-wrap-back" @click="controlledAxisReference?.back()">Wrap Back</button>
            <button class="wiki-storybook-button test-wrap-next" @click="controlledAxisReference?.next()">Wrap Next</button>
            <button class="wiki-storybook-button test-unknown-slide" @click="controlledAxisReference?.to('unknown')">To Unknown</button>
          </div>
          <div class="test-model-sync-state">
            selected={{ controlledSelected }}|modelSelected={{ controlledModelSelected }}
          </div>

          <D1MotionAxis class="test-undefined-start" :selected="initialUndefinedSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Flash 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Flash 2</div></template>
          </D1MotionAxis>

          <D1MotionAxis
            ref="controlledAxisReference"
            class="test-model-controlled"
            v-model:selected="controlledSelected"
            v-model:model-selected="controlledModelSelected"
          >
            <template #slide1><div class="wiki-storybook-item--padding">Wrap 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Wrap 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Wrap 3</div></template>
          </D1MotionAxis>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=typeof navigator<`u`&&navigator.userAgent.includes(`jsdom`),r=Object.getOwnPropertyDescriptor(HTMLElement.prototype,`offsetHeight`);n&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",{configurable:!0,get(){return 120}});try{let n=e.querySelector(`.test-undefined-start`),r=e.querySelector(`.test-model-controlled`),i=e.querySelector(`.test-model-sync-state`);await T(n?.querySelector(`.d1-motionAxis__slide--active`)).toBeNull(),await t(`Transition from undefined selected activates target slide via setFlash`,async()=>{await E.click(e.querySelector(`.test-init-slide2`)),await D(async()=>{await T(n?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionAxis__slide--active`)})}),await t(`Verify wrap-around navigation with back() and next() and modelSelected sync`,async()=>{await E.click(e.querySelector(`.test-wrap-back`)),await D(async()=>{await T(r?.querySelector(`[data-key="slide3"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(i).toHaveTextContent(`selected=slide3|modelSelected=slide3`)}),await E.click(e.querySelector(`.test-wrap-next`)),await D(async()=>{await T(r?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(i).toHaveTextContent(`selected=slide1|modelSelected=slide1`)})}),await t(`Verify navigating to an unknown slide key leaves active slide unchanged`,async()=>{await E.click(e.querySelector(`.test-unknown-slide`)),await T(r?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionAxis__slide--active`),await T(i).toHaveTextContent(`selected=slide1|modelSelected=slide1`)})}finally{n&&r&&Object.defineProperty(HTMLElement.prototype,"offsetHeight",r)}}},z=[`MotionAxis`,`MotionAxisBasic`,`MotionAxisScroll`,`MotionAxisVModel`,`MotionAxisEvents`,`MotionAxisExpose`,`MotionAxisSlots`,`MotionAxisTestAxesAndDirections`,`MotionAxisTestDomAndAnimationHeight`,`MotionAxisTestModelAndEdgeCases`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MotionAxis },
    setup: () => ({ args }),
    template: \`
      <D1MotionAxis v-bind="args">
      <template #slide1>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae elit libero, a pharetra augue.</p>
        </div>
      </template>
      <template #slide2>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Cras mattis consectetur purus sit amet fermentum.</p>
        </div>
      </template>
      <template #slide3>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Cras justo odio, dapibus ac facilisis in, egestas eget quam. Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis euismod semper. Donec id elit non mi porta gravida at eget metus. Aenean lacinia bibendum nulla sed consectetur.</p>
          <p>Donec ullamcorper nulla non metus auctor fringilla. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.</p>
        </div>
      </template>
    </D1MotionAxis>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-motionAxis--axis--x')
    await expect(component).toHaveClass('d1-motionAxis--direction--auto')
    const activeSlide = component?.querySelector<HTMLElement>('.d1-motionAxis__slide--active')
    await expect(activeSlide).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const selected: Ref<MotionAxisSelectedValue> = ref('slide1')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-basic-slide1" @click="selected = 'slide1'">1</button>
            <button class="wiki-storybook-button test-basic-slide2" @click="selected = 'slide2'">2</button>
            <button class="wiki-storybook-button test-basic-slide3" @click="selected = 'slide3'">3</button>
          </div>

          <D1MotionAxis :selected="selected" animation-height>
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <p>Short content.</p>
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <p>Medium length content. This slide has a bit more text to demonstrate the transition.</p>
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <p>Long content. This slide contains significantly more text to demonstrate the smooth height animation capabilities of the MotionAxis component. It should expand the container height when active.</p>
                <p>Additional paragraph for extra height.</p>
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const component = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')
      const firstSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-basic-slide1')
      const secondSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-basic-slide2')
      const thirdSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-basic-slide3')

      await expect(component).toBeInTheDocument()
      await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')

      await step('Switch forward to slide 2', async () => {
        await userEvent.click(secondSlideButton!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Switch forward to slide 3', async () => {
        await userEvent.click(thirdSlideButton!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(component?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Switch backward to slide 1', async () => {
        await userEvent.click(firstSlideButton!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--direction--back')
          await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Управление скроллом',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const selected: Ref<MotionAxisSelectedValue> = ref('short')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column d1-motionAxis__scroll">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-scroll-short" @click="selected = 'short'">short</button>
            <button class="wiki-storybook-button test-scroll-long" @click="selected = 'long'">long</button>
          </div>

          <D1MotionAxis :selected="selected">
            <template #short>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Short content
              </div>
            </template>
            <template #long>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Long content that causes scrolling.<br>
                Scroll down to see more.<br>
                ...<br>...<br>...<br>...<br>...<br>...<br>...<br>...<br>...<br>...<br>
                End of content.
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const scrollContainer = canvasElement.querySelector<HTMLElement>('.d1-motionAxis__scroll')
      const component = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')
      const shortButton = canvasElement.querySelector<HTMLButtonElement>('.test-scroll-short')
      const longButton = canvasElement.querySelector<HTMLButtonElement>('.test-scroll-long')

      await expect(scrollContainer).toBeInTheDocument()
      await expect(component?.querySelector('[data-key="short"]')).toHaveClass('d1-motionAxis__slide--active')

      await step('Switch to long slide and verify scroll state settles', async () => {
        await userEvent.click(longButton!)
        await waitFor(async () => {
          await expect(component?.querySelector('[data-key="long"]')).toHaveClass('d1-motionAxis__slide--active')
          await expect(scrollContainer).not.toHaveClass('d1-motionAxis__scroll--hidden')
        }, { timeout: 2500 })
      })

      await step('Switch back to short slide', async () => {
        await userEvent.click(shortButton!)
        await waitFor(async () => {
          await expect(component?.querySelector('[data-key="short"]')).toHaveClass('d1-motionAxis__slide--active')
          await expect(scrollContainer).not.toHaveClass('d1-motionAxis__scroll--hidden')
        }, { timeout: 2500 })
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const selected: Ref<MotionAxisSelectedValue> = ref('slide1')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span class="test-vmodel-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button test-vmodel-slide1" @click="selected = 'slide1'">Select Slide 1</button>
            <button class="wiki-storybook-button test-vmodel-slide2" @click="selected = 'slide2'">Select Slide 2</button>
            <button class="wiki-storybook-button test-vmodel-slide3" @click="selected = 'slide3'">Select Slide 3</button>
          </div>

          <D1MotionAxis v-model:selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const valueDisplay = canvasElement.querySelector<HTMLElement>('.test-vmodel-value')
      const component = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')
      const firstSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-vmodel-slide1')
      const secondSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-vmodel-slide2')
      const thirdSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-vmodel-slide3')

      await expect(valueDisplay).toHaveTextContent('Current value: slide1')
      await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')

      await userEvent.click(secondSlideButton!)
      await waitFor(async () => {
        await expect(valueDisplay).toHaveTextContent('Current value: slide2')
        await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
      })

      await userEvent.click(thirdSlideButton!)
      await waitFor(async () => {
        await expect(valueDisplay).toHaveTextContent('Current value: slide3')
        await expect(component?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
      })

      await userEvent.click(firstSlideButton!)
      await waitFor(async () => {
        await expect(valueDisplay).toHaveTextContent('Current value: slide1')
        await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'События перехода',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const selected: Ref<MotionAxisSelectedValue> = ref('slide1')
      const eventHistory: Ref<string[]> = ref([])

      const onStart = (value: MotionAxisSelectedValue): void => {
        eventHistory.value.push('start:' + String(value))
      }

      const onEnd = (value: MotionAxisSelectedValue): void => {
        eventHistory.value.push('end:' + String(value))
      }

      const onMotionAxis = (options: MotionAxisEmitOptions): void => {
        eventHistory.value.push('motionAxis:' + options.type + ':' + String(options.active))
      }

      const onUpdateSelected = (value: MotionAxisSelectedValue): void => {
        eventHistory.value.push('update:selected:' + String(value))
      }

      const onUpdateModelSelected = (value: MotionAxisSelectedValue): void => {
        eventHistory.value.push('update:modelSelected:' + String(value))
      }

      return {
        selected,
        eventHistory,
        onStart,
        onEnd,
        onMotionAxis,
        onUpdateSelected,
        onUpdateModelSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button test-events-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-events-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-events-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-events-log">
            {{ eventHistory.join(' | ') || 'No events yet' }}
          </div>

          <D1MotionAxis
            :selected="selected"
            @start="onStart"
            @end="onEnd"
            @motion-axis="onMotionAxis"
            @update:selected="onUpdateSelected"
            @update:model-selected="onUpdateModelSelected"
          >
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Event Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Event Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Event Slide 3
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const secondSlideButton = canvasElement.querySelector<HTMLButtonElement>('.test-events-slide2')
      const eventLog = canvasElement.querySelector<HTMLElement>('.test-events-log')

      await userEvent.click(secondSlideButton!)
      await waitFor(async () => {
        await expect(eventLog).toHaveTextContent('update:selected:slide2')
        await expect(eventLog).toHaveTextContent('update:modelSelected:slide2')
        await expect(eventLog).toHaveTextContent('start:slide2')
        await expect(eventLog).toHaveTextContent('motionAxis:start:slide2')
      })

      await waitFor(async () => {
        await expect(eventLog).toHaveTextContent('end:slide2')
        await expect(eventLog).toHaveTextContent('motionAxis:end:slide2')
      }, { timeout: 2500 })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление (expose)',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const motionAxisReference: Ref<MotionAxisExposeType | undefined> = ref()
      const currentSlide: Ref<MotionAxisSelectedValue> = ref('slide1')

      const onUpdateSelected = (value: MotionAxisSelectedValue): void => {
        currentSlide.value = value
      }

      return {
        motionAxisReference,
        currentSlide,
        onUpdateSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-next" @click="motionAxisReference?.next()">next</button>
            <button class="wiki-storybook-button test-expose-back" @click="motionAxisReference?.back()">back</button>
            <button class="wiki-storybook-button test-expose-to" @click="motionAxisReference?.to('slide3')">to('slide3')</button>
            <button class="wiki-storybook-button test-expose-top" @click="motionAxisReference?.top('slide1')">top('slide1')</button>
            <button class="wiki-storybook-button test-expose-bottom" @click="motionAxisReference?.bottom('slide3')">bottom('slide3')</button>
            <button class="wiki-storybook-button test-expose-left" @click="motionAxisReference?.left('slide2')">left('slide2')</button>
            <button class="wiki-storybook-button test-expose-right" @click="motionAxisReference?.right('slide3')">right('slide3')</button>
            <button class="wiki-storybook-button test-expose-up" @click="motionAxisReference?.up('slide2')">up('slide2')</button>
            <button class="wiki-storybook-button test-expose-down" @click="motionAxisReference?.down('slide1')">down('slide1')</button>
          </div>
          <div class="test-expose-current">Active: {{ currentSlide }}</div>

          <D1MotionAxis
            ref="motionAxisReference"
            selected="slide1"
            @update:selected="onUpdateSelected"
          >
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Expose Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Expose Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Expose Slide 3
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const component = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')
      const currentLabel = canvasElement.querySelector<HTMLElement>('.test-expose-current')

      await step('Navigate using next() and back()', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-next')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(currentLabel).toHaveTextContent('Active: slide2')
          await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-back')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--direction--back')
          await expect(currentLabel).toHaveTextContent('Active: slide1')
          await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Navigate using to(), top(), and bottom() (Y-axis)', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-to')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(component?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-top')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--axis--y')
          await expect(component).toHaveClass('d1-motionAxis--direction--back')
          await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-bottom')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--axis--y')
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(component?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Navigate using left() and right() (X-axis)', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-left')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--axis--x')
          await expect(component).toHaveClass('d1-motionAxis--direction--back')
          await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-right')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--axis--x')
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(component?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Navigate using up() and down() (Z-axis)', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-up')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--axis--z')
          await expect(component).toHaveClass('d1-motionAxis--direction--next')
          await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-down')!)
        await waitFor(async () => {
          await expect(component).toHaveClass('d1-motionAxis--axis--z')
          await expect(component).toHaveClass('d1-motionAxis--direction--back')
          await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Динамические слоты слайдов',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const selected: Ref<MotionAxisSelectedValue> = ref('overview')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-slot-overview" @click="selected = 'overview'">Overview</button>
            <button class="wiki-storybook-button test-slot-details" @click="selected = 'details'">Details</button>
            <button class="wiki-storybook-button test-slot-summary" @click="selected = 'summary'">Summary</button>
          </div>

          <D1MotionAxis :selected="selected">
            <template #overview>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-overview">
                Overview slot content
              </div>
            </template>
            <template #details>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-details">
                Details slot content
              </div>
            </template>
            <template #summary>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-summary">
                Summary slot content
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const component = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')

      await expect(canvasElement.querySelector('.test-slot-content-overview')).toBeInTheDocument()
      await expect(canvasElement.querySelector('.test-slot-content-details')).toBeNull()
      await expect(canvasElement.querySelector('.test-slot-content-summary')).toBeNull()

      await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-slot-details')!)
      await waitFor(async () => {
        await expect(component?.querySelector('[data-key="details"]')).toHaveClass('d1-motionAxis__slide--active')
        await expect(canvasElement.querySelector('.test-slot-content-details')).toHaveTextContent('Details slot content')
      })

      await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-slot-summary')!)
      await waitFor(async () => {
        await expect(component?.querySelector('[data-key="summary"]')).toHaveClass('d1-motionAxis__slide--active')
        await expect(canvasElement.querySelector('.test-slot-content-summary')).toHaveTextContent('Summary slot content')
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Оси (x, y, z) и направления (auto, next, back)',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const autoSelected: Ref<MotionAxisSelectedValue> = ref('slide1')
      const fixedNextSelected: Ref<MotionAxisSelectedValue> = ref('slide3')
      const fixedBackSelected: Ref<MotionAxisSelectedValue> = ref('slide1')

      return {
        autoSelected,
        fixedNextSelected,
        fixedBackSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default (axis: x, direction: auto)</div>
              <D1MotionAxis class="test-axis-default" selected="slide1">
                <template #slide1><div class="wiki-storybook-item--padding">Default X Slide</div></template>
                <template #slide2><div class="wiki-storybook-item--padding">Default X Slide 2</div></template>
              </D1MotionAxis>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">axis="y" + direction="next"</div>
              <D1MotionAxis class="test-axis-y-next" axis="y" direction="next" selected="slide1">
                <template #slide1><div class="wiki-storybook-item--padding">Y Next Slide</div></template>
              </D1MotionAxis>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">axis="z" + direction="back"</div>
              <D1MotionAxis class="test-axis-z-back" axis="z" direction="back" selected="slide1">
                <template #slide1><div class="wiki-storybook-item--padding">Z Back Slide</div></template>
              </D1MotionAxis>
            </div>
          </div>

          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-dir-auto-to-3" @click="autoSelected = 'slide3'">Auto to 3</button>
            <button class="wiki-storybook-button test-dir-auto-to-1" @click="autoSelected = 'slide1'">Auto to 1</button>
            <button class="wiki-storybook-button test-dir-next-to-1" @click="fixedNextSelected = 'slide1'">Fixed Next to 1</button>
            <button class="wiki-storybook-button test-dir-back-to-3" @click="fixedBackSelected = 'slide3'">Fixed Back to 3</button>
          </div>

          <D1MotionAxis class="test-interactive-auto" axis="x" direction="auto" :selected="autoSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Auto 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Auto 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Auto 3</div></template>
          </D1MotionAxis>

          <D1MotionAxis class="test-interactive-next" axis="y" direction="next" :selected="fixedNextSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Fixed Next 1</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Fixed Next 3</div></template>
          </D1MotionAxis>

          <D1MotionAxis class="test-interactive-back" axis="z" direction="back" :selected="fixedBackSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Fixed Back 1</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Fixed Back 3</div></template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const defaultAxis = canvasElement.querySelector<HTMLElement>('.test-axis-default')
      const verticalNextAxis = canvasElement.querySelector<HTMLElement>('.test-axis-y-next')
      const depthBackAxis = canvasElement.querySelector<HTMLElement>('.test-axis-z-back')
      const interactiveAuto = canvasElement.querySelector<HTMLElement>('.test-interactive-auto')
      const interactiveNext = canvasElement.querySelector<HTMLElement>('.test-interactive-next')
      const interactiveBack = canvasElement.querySelector<HTMLElement>('.test-interactive-back')

      await expect(defaultAxis).toHaveClass('d1-motionAxis--axis--x')
      await expect(defaultAxis).toHaveClass('d1-motionAxis--direction--auto')
      await expect(verticalNextAxis).toHaveClass('d1-motionAxis--axis--y')
      await expect(verticalNextAxis).toHaveClass('d1-motionAxis--direction--next')
      await expect(depthBackAxis).toHaveClass('d1-motionAxis--axis--z')
      await expect(depthBackAxis).toHaveClass('d1-motionAxis--direction--back')

      await step('Auto direction computes next when moving forward and back when moving backward', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dir-auto-to-3')!)
        await waitFor(async () => {
          await expect(interactiveAuto).toHaveClass('d1-motionAxis--direction--next')
          await expect(interactiveAuto?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dir-auto-to-1')!)
        await waitFor(async () => {
          await expect(interactiveAuto).toHaveClass('d1-motionAxis--direction--back')
          await expect(interactiveAuto?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Explicit direction="next" preserves next even when switching to an earlier slide', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dir-next-to-1')!)
        await waitFor(async () => {
          await expect(interactiveNext).toHaveClass('d1-motionAxis--axis--y')
          await expect(interactiveNext).toHaveClass('d1-motionAxis--direction--next')
          await expect(interactiveNext?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Explicit direction="back" preserves back even when switching to a later slide', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dir-back-to-3')!)
        await waitFor(async () => {
          await expect(interactiveBack).toHaveClass('d1-motionAxis--axis--z')
          await expect(interactiveBack).toHaveClass('d1-motionAxis--direction--back')
          await expect(interactiveBack?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: inDom, inDomSlide и animationHeight',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const selectiveSelected: Ref<MotionAxisSelectedValue> = ref('slide1')
      const heightSelected: Ref<MotionAxisSelectedValue> = ref('short')

      return {
        selectiveSelected,
        heightSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MotionAxis class="test-indom-false" selected="slide1" :in-dom="false">
            <template #slide1><div class="wiki-storybook-item--padding">Lazy 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Lazy 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Lazy 3</div></template>
          </D1MotionAxis>

          <D1MotionAxis class="test-indom-true" selected="slide1" :in-dom="true" :animation-height="true">
            <template #slide1><div class="wiki-storybook-item--padding">InDom 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">InDom 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">InDom 3</div></template>
          </D1MotionAxis>

          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-selective-to-2" @click="selectiveSelected = 'slide2'">Selective to Slide 2</button>
            <button class="wiki-storybook-button test-height-to-tall" @click="heightSelected = 'tall'">Height to Tall</button>
          </div>

          <D1MotionAxis
            class="test-indom-slide"
            :selected="selectiveSelected"
            :in-dom-slide="['slide3']"
          >
            <template #slide1><div class="wiki-storybook-item--padding">Selective 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Selective 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Selective 3 (kept)</div></template>
          </D1MotionAxis>

          <D1MotionAxis
            class="test-animation-height"
            :selected="heightSelected"
            :animation-height="true"
          >
            <template #short>
              <div class="wiki-storybook-item--padding">Short slide</div>
            </template>
            <template #tall>
              <div class="wiki-storybook-item--padding">
                <p>Tall slide paragraph 1</p>
                <p>Tall slide paragraph 2</p>
                <p>Tall slide paragraph 3</p>
              </div>
            </template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const lazyComponent = canvasElement.querySelector<HTMLElement>('.test-indom-false')
      const fullDomComponent = canvasElement.querySelector<HTMLElement>('.test-indom-true')
      const selectiveDomComponent = canvasElement.querySelector<HTMLElement>('.test-indom-slide')
      const animationHeightComponent = canvasElement.querySelector<HTMLElement>('.test-animation-height')

      await expect(lazyComponent?.querySelectorAll('.d1-motionAxis__slide').length).toBe(1)
      await expect(lazyComponent?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')

      await expect(fullDomComponent?.querySelectorAll('.d1-motionAxis__slide').length).toBe(3)
      await expect(fullDomComponent?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
      await expect(fullDomComponent?.querySelector('[data-key="slide2"]')).not.toHaveClass('d1-motionAxis__slide--active')

      await expect(selectiveDomComponent?.querySelector('[data-key="slide1"]')).toBeInTheDocument()
      await expect(selectiveDomComponent?.querySelector('[data-key="slide2"]')).toBeNull()
      await expect(selectiveDomComponent?.querySelector('[data-key="slide3"]')).toBeInTheDocument()

      await step('Switch selective DOM component to slide2 and verify slide1 unmounts while slide3 stays', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-selective-to-2')!)
        await waitFor(async () => {
          await expect(selectiveDomComponent?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
          await expect(selectiveDomComponent?.querySelector('[data-key="slide1"]')).toBeNull()
          await expect(selectiveDomComponent?.querySelector('[data-key="slide3"]')).toBeInTheDocument()
        }, { timeout: 2500 })
      })

      await step('Switch animationHeight component to tall slide and wait for transition completion', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-height-to-tall')!)
        await waitFor(async () => {
          await expect(animationHeightComponent?.querySelector('[data-key="tall"]')).toHaveClass('d1-motionAxis__slide--active')
          await expect(animationHeightComponent).not.toHaveClass('d1-motionAxis--start')
          await expect(animationHeightComponent).not.toHaveClass('d1-motionAxis--move')
        }, { timeout: 2500 })
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: modelSelected, старт с undefined, зацикливание и неизвестный слайд',
  render: () => ({
    components: { D1MotionAxis },
    setup() {
      const initialUndefinedSelected: Ref<MotionAxisSelectedValue> = ref(undefined)
      const controlledSelected: Ref<MotionAxisSelectedValue> = ref('slide1')
      const controlledModelSelected: Ref<MotionAxisSelectedValue> = ref('slide1')
      const controlledAxisReference: Ref<MotionAxisExposeType | undefined> = ref()

      return {
        initialUndefinedSelected,
        controlledSelected,
        controlledModelSelected,
        controlledAxisReference
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-init-slide2" @click="initialUndefinedSelected = 'slide2'">Set initial slide2</button>
            <button class="wiki-storybook-button test-wrap-back" @click="controlledAxisReference?.back()">Wrap Back</button>
            <button class="wiki-storybook-button test-wrap-next" @click="controlledAxisReference?.next()">Wrap Next</button>
            <button class="wiki-storybook-button test-unknown-slide" @click="controlledAxisReference?.to('unknown')">To Unknown</button>
          </div>
          <div class="test-model-sync-state">
            selected={{ controlledSelected }}|modelSelected={{ controlledModelSelected }}
          </div>

          <D1MotionAxis class="test-undefined-start" :selected="initialUndefinedSelected">
            <template #slide1><div class="wiki-storybook-item--padding">Flash 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Flash 2</div></template>
          </D1MotionAxis>

          <D1MotionAxis
            ref="controlledAxisReference"
            class="test-model-controlled"
            v-model:selected="controlledSelected"
            v-model:model-selected="controlledModelSelected"
          >
            <template #slide1><div class="wiki-storybook-item--padding">Wrap 1</div></template>
            <template #slide2><div class="wiki-storybook-item--padding">Wrap 2</div></template>
            <template #slide3><div class="wiki-storybook-item--padding">Wrap 3</div></template>
          </D1MotionAxis>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')
    const originalOffsetHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    if (isJsdom) {
      Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
        configurable: true,
        get() {
          return 120
        }
      })
    }
    try {
      const undefinedStartComponent = canvasElement.querySelector<HTMLElement>('.test-undefined-start')
      const modelControlledComponent = canvasElement.querySelector<HTMLElement>('.test-model-controlled')
      const modelSyncState = canvasElement.querySelector<HTMLElement>('.test-model-sync-state')

      await expect(undefinedStartComponent?.querySelector('.d1-motionAxis__slide--active')).toBeNull()

      await step('Transition from undefined selected activates target slide via setFlash', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-init-slide2')!)
        await waitFor(async () => {
          await expect(undefinedStartComponent?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionAxis__slide--active')
        })
      })

      await step('Verify wrap-around navigation with back() and next() and modelSelected sync', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-wrap-back')!)
        await waitFor(async () => {
          await expect(modelControlledComponent?.querySelector('[data-key="slide3"]')).toHaveClass('d1-motionAxis__slide--active')
          await expect(modelSyncState).toHaveTextContent('selected=slide3|modelSelected=slide3')
        })

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-wrap-next')!)
        await waitFor(async () => {
          await expect(modelControlledComponent?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
          await expect(modelSyncState).toHaveTextContent('selected=slide1|modelSelected=slide1')
        })
      })

      await step('Verify navigating to an unknown slide key leaves active slide unchanged', async () => {
        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-unknown-slide')!)
        await expect(modelControlledComponent?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionAxis__slide--active')
        await expect(modelSyncState).toHaveTextContent('selected=slide1|modelSelected=slide1')
      })
    } finally {
      if (isJsdom && originalOffsetHeight) {
        Object.defineProperty(HTMLElement.prototype, 'offsetHeight', originalOffsetHeight)
      }
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}export{P as a,M as c,C as d,N as i,B as l,k as n,j as o,A as r,F as s,w as t,S as u};