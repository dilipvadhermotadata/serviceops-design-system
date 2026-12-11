import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{co as a,lo as o,n as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{o(),c(),o(),d=s(a)})),p,m,h,g,_,v,y,b,x,S,C,w;e((()=>{n(),i(),f(),l(),t(),{fn:p,expect:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Layout/Drawer`,component:d,argTypes:{open:{control:`boolean`,description:"Visibility (`v-model:open` or `:open` + `@hide`)"},scrolledContent:{control:`boolean`,description:`Wrap the body in a scroll view`},padded:{control:`boolean`,description:`Body padding; turn off for edge-to-edge content such as tabs`},width:{control:`text`,description:`Forwarded to MDrawer`},title:{control:!1,table:{category:`Slots`}},subtitle:{control:!1,table:{category:`Slots`}},afterTitle:{control:!1,description:`Right side of the title bar`,table:{category:`Slots`}},trigger:{control:!1,description:"Receives `{ open }`",table:{category:`Slots`}},actions:{control:!1,description:"Sticky footer; receives `{ hide }`",table:{category:`Slots`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}}},args:{open:!1,scrolledContent:!0,padded:!0,width:`480px`,onShow:p(),onHide:p()},render:e=>({components:{FlotoDrawer:d},setup:()=>({args:e,history:[[`v5`,`Daniel Brooks`,`Added approval step for P1 changes`,`Today, 10:42`],[`v4`,`Priya Nair`,`Assign to Network Team when category is VPN`,`Yesterday, 16:05`],[`v3`,`Aarav Shah`,`Escalate after 2h without response`,`28 Nov, 09:12`],[`v2`,`Aarav Shah`,`Notify requester on resolve`,`20 Nov, 14:30`],[`v1`,`Admin User`,`Initial version`,`12 Nov, 11:00`]]}),template:`
      <FlotoDrawer v-bind="args">
        <template #trigger="{ open }">
          <MButton @click="open">Version history</MButton>
        </template>
        <template #title>Version History</template>
        <template #subtitle>Workflow · Auto-assign P1 incidents</template>
        <div v-for="[v, who, what, when] in history" :key="v" class="sb-frame mb-3">
          <div class="flex justify-between"><strong>{{ v }}</strong><span class="text-sm text-neutral-regular">{{ when }}</span></div>
          <div>{{ what }}</div>
          <div class="text-sm text-neutral-regular">by {{ who }}</div>
        </div>
        <template #actions="{ hide }">
          <div class="flex justify-end gap-2 w-full">
            <MButton variant="default" @click="hide">Close</MButton>
            <MButton @click="hide">Restore v4</MButton>
          </div>
        </template>
      </FlotoDrawer>`}),parameters:{docs:{description:{component:"Side panel for secondary detail or a short task without leaving the page\n(version history, tool selection, user details). Content scrolls inside the\ndrawer; the `#actions` slot becomes a sticky footer. For a create/edit form\nuse `FlotoDrawerForm`, which adds submit/cancel handling.\n\nExtra attributes (`width`, `placement`, `wrap-style` …) pass through to `MDrawer`."}}}},y={},b={args:{open:!0}},x={name:`With afterTitle`,render:()=>({components:{FlotoDrawer:d},setup:()=>({open:r(!0)}),template:`
      <FlotoDrawer v-model:open="open" width="420px">
        <template #title>Aarav Shah</template>
        <template #subtitle>Technician · Service Desk</template>
        <template #afterTitle><MTag :closable="false">Available</MTag></template>
        <div class="sb-col">
          <div><div class="sb-label">Email</div>aarav.shah@example.com</div>
          <div><div class="sb-label">Location</div>Ahmedabad HQ</div>
          <div><div class="sb-label">Open tickets</div>14</div>
        </div>
      </FlotoDrawer>`})},S={name:`Open and close`,play:async({canvasElement:e,args:t})=>{let n=g(e);await h.click(n.getByRole(`button`,{name:`Version history`}));let r=g(document.body);await _(()=>m(r.getByText(`Initial version`)).toBeVisible()),await m(t.onShow).toHaveBeenCalled();let i=r.getAllByRole(`button`,{name:`Close`});await h.click(i.find(e=>e.textContent.trim()===`Close`)||i[i.length-1]),await _(()=>m(t.onHide).toHaveBeenCalled())}},C=u(v,`FlotoDrawer`,{only:[`scrolledContent`,`padded`,`closable`,`maskClosable`,`mask`,`keyboard`],intro:`Each sample shows the drawer trigger; open one to compare. Grey chip = uses in the product code, red = never used.`}),w=[`Playground`,`Open`,`WithAfterTitle`,`OpenAndClose`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { open: true } }`,...b.parameters?.docs?.source},description:{story:"Open on load (controlled by `open`).",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With afterTitle',
  render: () => ({
    components: { FlotoDrawer },
    setup: () => ({ open: ref(true) }),
    template: \`
      <FlotoDrawer v-model:open="open" width="420px">
        <template #title>Aarav Shah</template>
        <template #subtitle>Technician · Service Desk</template>
        <template #afterTitle><MTag :closable="false">Available</MTag></template>
        <div class="sb-col">
          <div><div class="sb-label">Email</div>aarav.shah@example.com</div>
          <div><div class="sb-label">Location</div>Ahmedabad HQ</div>
          <div><div class="sb-label">Open tickets</div>14</div>
        </div>
      </FlotoDrawer>\`,
  }),
}`,...x.parameters?.docs?.source},description:{story:"`#afterTitle` places controls at the right of the title bar.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Open and close',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Version history' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Initial version')).toBeVisible())
    await expect(args.onShow).toHaveBeenCalled()
    // Two buttons are named "Close" (header X and the footer button); the footer
    // one calls the slot's hide(), which emits \`hide\`.
    const close = body.getAllByRole('button', { name: 'Close' })
    await userEvent.click(close.find((b) => b.textContent.trim() === 'Close') || close[close.length - 1])
    await waitFor(() => expect(args.onHide).toHaveBeenCalled())
  },
}`,...S.parameters?.docs?.source},description:{story:`Click the trigger → drawer shows with its content; Close hides it.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDrawer', {
  only: ['scrolledContent', 'padded', 'closable', 'maskClosable', 'mask', 'keyboard'],
  intro: 'Each sample shows the drawer trigger; open one to compare. Grey chip = uses in the product code, red = never used.',
})`,...C.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...C.parameters?.docs?.description}}}}))();export{C as AllVariants,b as Open,S as OpenAndClose,y as Playground,x as WithAfterTitle,w as __namedExportsOrder,v as default};