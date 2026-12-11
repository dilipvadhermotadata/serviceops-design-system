import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,G as i,Y as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{Xc as s,Zc as c}from"./modulesStore-C-GhMfZ8.js";import{Ji as l,Yi as u,n as d,t as f}from"./iframe-Be0r8N0f.js";import{Ht as p,Rt as m,Vt as h,kt as g}from"./suggested-BHE8RDF5.js";import{r as _,t as v}from"./AutoVariants-CdN6_Ohk.js";import{r as y,t as b}from"./keys-DVuBR6aH.js";var x,S=e((()=>{u(),f(),u(),x=d(l)})),C,w,T,E,D,O,k,A,j,M;e((()=>{n(),o(),c(),b(),S(),m(),_(),t(),{expect:C,userEvent:w,within:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D={title:`App Components/Utilities/Shortcut Handler`,component:x,decorators:[p({shortcutEnabled:!0,myAllowedModules:[`request`,`problem`,`change`,`asset`]}),h(g)],argTypes:{isPortal:{control:`boolean`,description:`Support-portal shortcut set (requester routes).`},default:{control:!1,description:`The app layout.`,table:{category:`Slots`}}},args:{isPortal:!1},render:e=>({components:{FlotoShortcutHandler:x},setup(){let t=r([]),n=[`show_shortcut_help`,`search`,`next-page`,`previous-page`,`refresh`,`move_up`,`move_down`].map(e=>[e,()=>t.value.unshift(e)]);return a(()=>n.forEach(([e,t])=>s.on(e,t))),i(()=>n.forEach(([e,t])=>s.off(e,t))),{args:e,log:t,showHelp:()=>s.emit(`show_shortcut_popover`,{position:{x:40,y:120}})}},template:`
      <FlotoShortcutHandler v-bind="args">
        <div class="sb-frame" style="width:560px; min-height:200px">
          <p class="mb-2">Press <kbd>Alt</kbd>+<kbd>F1</kbd> (shortcut help) or other app shortcuts while this frame has focus.</p>
          <MButton data-shortcut-trigger variant="neutral-lightest" :shadow="false" data-testid="help" @click="showHelp">
            <MIcon name="keyboard" class="mr-1" /> Show keyboard shortcuts
          </MButton>
          <div class="mt-3 text-sm" data-testid="log">
            <div class="sb-label">Emitted commands</div>
            <div v-if="!log.length" class="text-neutral-light">— none yet —</div>
            <code v-for="(c, i) in log" :key="i" class="block">{{ c }}</code>
          </div>
        </div>
      </FlotoShortcutHandler>`}),parameters:{docs:{description:{component:"App-level keyboard shortcut host (mounted once in the main and support-portal\nlayouts). It binds every shortcut in `SHORTCUT_MAP` the user may use —\nfiltered by license, allowed modules and the **Keyboard shortcuts**\npreference — via Mousetrap, and turns each key press into an emitter command\n(`create_request`, `show_shortcut_help`, `next-page` …) that pages listen for.\nRoute shortcuts (`c r` → create request) navigate directly. It also renders\nthe single shortcuts-help popover (`emitter.emit('show_shortcut_popover')`).\n\nPurely technical: it has no UI of its own. This demo logs the commands it emits."}}}},O={play:async({canvasElement:e})=>{let t=T(e);await t.findByTestId(`log`),await y(document.body,`F1`,{altKey:!0}),await E(()=>C(t.getByTestId(`log`)).toHaveTextContent(`show_shortcut_help`),{timeout:2e3})}},k={play:async({canvasElement:e})=>{await w.click(await T(e).findByTestId(`help`)),await E(()=>C(T(document.body).getByText(/^keyboard shortcuts$/i)).toBeVisible())}},A={args:{isPortal:!0}},j=v(D,`FlotoShortcutHandler`),M=[`KeyPressEmitsCommand`,`ShortcutsPopover`,`SupportPortal`,`AllVariants`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByTestId('log')
    // Mousetrap reads keyCode, which userEvent does not set; press it like a browser.
    await pressKey(document.body, 'F1', { altKey: true })
    await waitFor(() => expect(canvas.getByTestId('log')).toHaveTextContent('show_shortcut_help'), { timeout: 2000 })
  },
}`,...O.parameters?.docs?.source},description:{story:`A bound key press becomes an emitter command.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByTestId('help'))
    await waitFor(() => expect(within(document.body).getByText(/^keyboard shortcuts$/i)).toBeVisible())
  },
}`,...k.parameters?.docs?.source},description:{story:`The help popover lists the shortcuts this user actually has.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { isPortal: true } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoShortcutHandler')`,...j.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...j.parameters?.docs?.description}}}}))();export{j as AllVariants,O as KeyPressEmitsCommand,k as ShortcutsPopover,A as SupportPortal,M as __namedExportsOrder,D as default};