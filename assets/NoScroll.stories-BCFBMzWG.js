import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{ba as r,n as i,t as a,xa as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{o(),a(),o(),l=i(r)})),d,f,p,m,h,g,_;e((()=>{n(),u(),s(),t(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`App Components/Layout/No Scroll`,component:l,argTypes:{noHeight:{control:`boolean`,description:"`h-0` on the fill box so it takes the flex height instead of content height."},hideVerticalOverflow:{control:`boolean`,description:`Clip vertical overflow of the body.`},flattenNested:{control:`boolean`,description:`Descendant fixed views render as one flat box.`},gutter:{control:`number`,description:`Declared for API parity (unused in layout).`},default:{control:!1,description:`Page content.`,table:{category:`Slots`}}},args:{noHeight:!0,hideVerticalOverflow:!0,flattenNested:!1,gutter:46},render:e=>({components:{FlotoFixedView:l},setup:()=>({args:e,rows:Array.from({length:30},(e,t)=>`INC-${1100+t} · Laptop battery swelling — needs replacement`)}),template:`
      <div class="sb-frame" style="width:640px; height:340px; padding:0; display:flex; flex-direction:column" data-testid="host">
        <FlotoFixedView v-bind="args">
          <div class="flex flex-col h-full min-h-0">
            <div class="p-3 border-b border-[var(--border-color)] font-semibold flex-shrink-0" data-testid="pinned">
              Incidents · pinned header (does not scroll)
            </div>
            <FlotoScrollView class="flex-1 min-h-0" :show-duration="0">
              <div v-for="r in rows" :key="r" class="px-3 py-2 text-sm border-b border-[var(--border-color)]">{{ r }}</div>
            </FlotoScrollView>
          </div>
        </FlotoFixedView>
      </div>`}),parameters:{docs:{description:{component:"Fixed-height page frame (`_base-no-scroll.vue`, registered as\n**`FlotoFixedView`**). It fills its parent and clips overflow, so the page\nitself never scrolls — only regions inside it (wrapped in `FlotoScrollView`)\ndo. That is how list/detail pages keep their header and toolbar pinned while\nthe table scrolls. Nested fixed views can collapse to a single box with\n`flattenNested` (Safari layout cost).\n\nUse as the root of full-height pages; for normal flowing content use nothing."}}}},p={play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="host"]`);await d(t.scrollHeight).toBeLessThanOrEqual(t.clientHeight+1);let n=e.querySelector(`.ps`);n.scrollTop=300,await d(e.querySelector(`[data-testid="pinned"]`).getBoundingClientRect().top).toBeLessThan(t.getBoundingClientRect().top+5)}},m={args:{noHeight:!1}},h={args:{flattenNested:!0},render:e=>({components:{FlotoFixedView:l},setup:()=>({args:e}),template:`
      <div class="sb-frame" style="width:640px; height:200px; padding:0; display:flex; flex-direction:column">
        <FlotoFixedView v-bind="args">
          <FlotoFixedView>
            <div class="p-3 text-sm" data-testid="inner">Inner view rendered as <code>.floto-fixed-view--flat</code></div>
          </FlotoFixedView>
        </FlotoFixedView>
      </div>`}),play:async({canvasElement:e})=>{await d(e.querySelector(`.floto-fixed-view--flat`)).not.toBeNull()}},g=c(f,`FlotoFixedView`),_=[`PinnedHeaderScrollingBody`,`ContentHeight`,`FlattenNested`,`AllVariants`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const host = canvasElement.querySelector('[data-testid="host"]')
    await expect(host.scrollHeight).toBeLessThanOrEqual(host.clientHeight + 1)
    const scroller = canvasElement.querySelector('.ps')
    scroller.scrollTop = 300
    await expect(canvasElement.querySelector('[data-testid="pinned"]').getBoundingClientRect().top).toBeLessThan(
      host.getBoundingClientRect().top + 5
    )
  },
}`,...p.parameters?.docs?.source},description:{story:`The page frame stays 340 px; only the list region scrolls.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { noHeight: false } }`,...m.parameters?.docs?.source},description:{story:"Without `noHeight` the fill box sizes to content (and the body clips it).",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { flattenNested: true },
  render: (args) => ({
    components: { FlotoFixedView },
    setup: () => ({ args }),
    template: \`
      <div class="sb-frame" style="width:640px; height:200px; padding:0; display:flex; flex-direction:column">
        <FlotoFixedView v-bind="args">
          <FlotoFixedView>
            <div class="p-3 text-sm" data-testid="inner">Inner view rendered as <code>.floto-fixed-view--flat</code></div>
          </FlotoFixedView>
        </FlotoFixedView>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.floto-fixed-view--flat')).not.toBeNull()
  },
}`,...h.parameters?.docs?.source},description:{story:"Nested fixed views collapse to one flat box under `flattenNested`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoFixedView')`,...g.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...g.parameters?.docs?.description}}}}))();export{g as AllVariants,m as ContentHeight,h as FlattenNested,p as PinnedHeaderScrollingBody,_ as __namedExportsOrder,f as default};