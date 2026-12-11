import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{ao as r,io as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{r(),o(),r(),l=a(i)})),d,f,p,m,h,g,_,v,y,b,x;e((()=>{n(),u(),s(),t(),{fn:d,expect:f,userEvent:p,within:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g={title:`App Components/Layout/Expandable View`,component:l,argTypes:{defaultExpanded:{control:`boolean`,description:`Initial (and externally reset) state`},onChange:{action:`change`,description:`Emits the new expanded state (also once on mount)`,table:{category:`Events`}},trigger:{control:!1,description:"Header; receives `{ toggle, expand, collapse, expanded }`",table:{category:`Slots`}},default:{control:!1,description:`Body shown when expanded`,table:{category:`Slots`}}},args:{defaultExpanded:!1,onChange:d()},render:e=>({components:{FlotoExpandableView:l},setup:()=>({args:e}),template:`
      <div class="sb-frame" style="width:520px">
        <FlotoExpandableView v-bind="args">
          <template #trigger="{ toggle, expanded }">
            <FlotoAnchorLink class="flex items-center gap-2 font-medium" @click="toggle">
              <MIcon :name="expanded ? 'chevron-down' : 'chevron-right'" />
              Resolution details
            </FlotoAnchorLink>
          </template>
          <div class="pt-3 text-neutral-regular">
            Re-imaged the VPN profile on FIN-LT-0231 and updated AnyConnect to 5.1.2. Tunnel has stayed up for 4 hours; requester confirmed.
          </div>
        </FlotoExpandableView>
      </div>`}),parameters:{docs:{description:{component:"Show/hide a block under a trigger with a height animation (`FlotoExpand`).\nThe trigger slot receives `{ toggle, expand, collapse, expanded }`, so the\ncaller draws its own header. For several sibling sections with one open at a\ntime use `MCollapse`."}}}},_={},v={args:{defaultExpanded:!0}},y={name:`Toggle interaction`,play:async({canvasElement:e,args:t})=>{let n=m(e);f(n.queryByText(/Re-imaged the VPN profile/)).toBeNull(),await p.click(n.getByRole(`button`,{name:/Resolution details/})),await h(()=>f(n.getByText(/Re-imaged the VPN profile/)).toBeVisible()),await f(t.onChange).toHaveBeenLastCalledWith(!0),await p.click(n.getByRole(`button`,{name:/Resolution details/})),await h(()=>f(n.queryByText(/Re-imaged the VPN profile/)).toBeNull()),await f(t.onChange).toHaveBeenLastCalledWith(!1)}},b=c(g,`FlotoExpandableView`),x=[`Playground`,`Expanded`,`ToggleInteraction`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { defaultExpanded: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Toggle interaction',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    expect(canvas.queryByText(/Re-imaged the VPN profile/)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: /Resolution details/ }))
    await waitFor(() => expect(canvas.getByText(/Re-imaged the VPN profile/)).toBeVisible())
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await userEvent.click(canvas.getByRole('button', { name: /Resolution details/ }))
    await waitFor(() => expect(canvas.queryByText(/Re-imaged the VPN profile/)).toBeNull())
    await expect(args.onChange).toHaveBeenLastCalledWith(false)
  },
}`,...y.parameters?.docs?.source},description:{story:"Click the header to open, again to close; `change` reports each state.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoExpandableView')`,...b.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...b.parameters?.docs?.description}}}}))();export{b as AllVariants,v as Expanded,_ as Playground,y as ToggleInteraction,x as __namedExportsOrder,g as default};