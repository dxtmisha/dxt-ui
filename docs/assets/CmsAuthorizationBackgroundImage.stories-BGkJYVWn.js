import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{I as e,S,b,bi as a,it as o,yi as s,zt as c}from"./iframe-DcaNqZNv.js";import{n as l,t}from"./cmsComponentList-MvE_g45q.js";import{n as d,t as f}from"./CmsAuthorizationBackgroundImage-BtJfnqDL.js";var p=r({Component:()=>C,TestAsyncResolver:()=>T,TestDay:()=>O,TestEmptyImage:()=>E,TestEvening:()=>k,TestMorning:()=>D,TestNight:()=>A,TestStaticImage:()=>w,__namedExportsOrder:()=>j,default:()=>v}),m,h,g,_,v,y,i,x,u,C,w,T,E,D,O,k,A,j;function M(){return(M=n((()=>{s(),b(),c(),l(),d(),a(),{expect:m,spyOn:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,S.addList(t),_=`data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="16" height="9"%3E%3Crect width="16" height="9" fill="%2364748b"/%3E%3C/svg%3E`,v={title:`@dxtmisha (components)/cms/CmsAuthorizationBackgroundImage - authorization page background`,component:f},y=()=>({components:{CmsAuthorizationBackgroundImage:f},template:`<div class="wiki-storybook-item wiki-storybook-item--rectangle" style="isolation: isolate">
    <CmsAuthorizationBackgroundImage />
  </div>`}),i=n=>n.querySelector(`.cms-authorization-background-image`),x=(n,r=`day`)=>{let S=h(o,`get`).mockImplementation(()=>n),b=h(e,`getTimeOfDay`).mockReturnValue(r);return()=>{S.mockRestore(),b.mockRestore()}},u=n=>({render:y,beforeEach:()=>x(_,n),play:async({canvasElement:r})=>{await g(async()=>{await m(i(r)).toHaveClass(`cms-authorization-background-image--${n}`)})}}),C={render:y,play:async({canvasElement:n})=>{await g(async()=>{await m(i(n)).toHaveAttribute(`aria-hidden`,`true`)})}},w={name:`Test: Static image URL`,render:y,beforeEach:()=>x(_),play:async({canvasElement:n})=>{await g(async()=>{let r=i(n);await m(r).toHaveAttribute(`aria-hidden`,`true`),await m(r?.style.backgroundImage).toContain(`data:image/svg+xml`)})}},T={name:`Test: Asynchronous resolver`,render:y,beforeEach:()=>x(()=>Promise.resolve(_)),play:w.play},E={name:`Test: Nothing is rendered without an image`,render:y,beforeEach:()=>x(``),play:async({canvasElement:n})=>{await m(i(n)).toBeNull()}},D={name:`Test: Morning tint`,...u(`morning`)},O={name:`Test: Day tint`,...u(`day`)},k={name:`Test: Evening tint`,...u(`evening`)},A={name:`Test: Night tint`,...u(`night`)},j=[`Component`,`TestStaticImage`,`TestAsyncResolver`,`TestEmptyImage`,`TestMorning`,`TestDay`,`TestEvening`,`TestNight`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: renderBackground,
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      await expect(findBackground(canvasElement)).toHaveAttribute('aria-hidden', 'true')
    })
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Test: Static image URL',
  render: renderBackground,
  beforeEach: () => mockBackground(testImage),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const background = findBackground(canvasElement)

      await expect(background).toHaveAttribute('aria-hidden', 'true')
      await expect(background?.style.backgroundImage).toContain('data:image/svg+xml')
    })
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Test: Asynchronous resolver',
  render: renderBackground,
  beforeEach: () => mockBackground(() => Promise.resolve(testImage)),
  play: TestStaticImage.play
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Test: Nothing is rendered without an image',
  render: renderBackground,
  beforeEach: () => mockBackground(''),
  play: async ({ canvasElement }) => {
    await expect(findBackground(canvasElement)).toBeNull()
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Test: Morning tint',
  ...createTimeOfDayStory('morning')
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Test: Day tint',
  ...createTimeOfDayStory('day')
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Test: Evening tint',
  ...createTimeOfDayStory('evening')
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Test: Night tint',
  ...createTimeOfDayStory('night')
}`,...A.parameters?.docs?.source}}}})))()}export{C as n,M as r,p as t};