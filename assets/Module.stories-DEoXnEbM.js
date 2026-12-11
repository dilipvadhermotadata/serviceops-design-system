import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{Da as r,Ea as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{r(),o(),r(),l=a(i)})),d,f,p,m,h,g,_,v,y;e((()=>{n(),u(),s(),t(),{expect:d,within:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=(e=0)=>({url:/override\/lang\/data/,delay:e,response:{}}),h={title:`App Components/Layout/Module`,component:l,parameters:{mockApi:[m()],docs:{description:{component:"Root wrapper of every module's `main.vue` (`<FlotoModule><RouterView/></FlotoModule>`).\nBefore rendering its default slot it loads the module's translations for the\ncurrent locale plus tenant label overrides (`GET api/public/override/lang/data/{locale}`),\nshowing the `#loading` slot meanwhile. Results are cached per locale + module,\nso remounts render instantly.\n\nOnly for module roots — pages and components never need it."}}},argTypes:{layout:{control:`text`,description:`Layout name/component the route renders in (read by the router layer).`},default:{control:!1,description:"Module content (usually `<RouterView />`), rendered once translations are loaded.",table:{category:`Slots`}},loading:{control:!1,description:`Shown while translations load (e.g. a skeleton).`,table:{category:`Slots`}}},args:{layout:`layout`},render:e=>({components:{FlotoModule:l},setup:()=>({args:e}),template:`
      <div class="sb-frame" style="width:640px; min-height:160px">
        <FlotoModule v-bind="args">
          <template #loading>
            <div data-testid="loading" class="flex items-center gap-2 text-neutral-light">
              <MIcon name="sync" spin /> Loading Problem Management…
            </div>
          </template>
          <div data-testid="module-content">
            <h4>Problem Management</h4>
            <p class="text-neutral-light">PRB-311 Recurring VPN authentication failures · Root cause analysis in progress</p>
          </div>
        </FlotoModule>
      </div>`})},g={play:async({canvasElement:e})=>{await p(async()=>d(await f(e).findByTestId(`module-content`)).toBeVisible())}},_={parameters:{mockApi:[m(2e3)]}},v=c(h,`FlotoModule`),y=[`Loaded`,`LoadingState`,`AllVariants`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await waitFor(async () => expect(await within(canvasElement).findByTestId('module-content')).toBeVisible())
  },
}`,...g.parameters?.docs?.source},description:{story:`Translations resolved: the module content renders.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: { mockApi: [overrideRoute(2000)] },
}`,..._.parameters?.docs?.source},description:{story:"Slow override endpoint (2 s, mocked): the `#loading` slot shows first.\n(Cached per locale — reload the story to see the loading state again.)",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoModule')`,...v.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...v.parameters?.docs?.description}}}}))();export{v as AllVariants,g as Loaded,_ as LoadingState,y as __namedExportsOrder,h as default};