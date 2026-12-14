import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{i as a,n as o,o as s,t as c}from"./Card-CLEs_-Ym.js";import{n as l,t as u}from"./iframe-CHAur05s.js";import{b as d,g as f}from"./MenuChoices-QxfO9VV4.js";import{i as p,n as m}from"./RulesView-Du8EFGdr.js";import{H as h,U as g}from"./suggested-CyESN3qt.js";import{n as _,t as v}from"./VariantSheet-CyRJCRqr.js";import{n as y,t as b}from"./Avatar-B42TWgv9.js";import{a as x,n as S,r as C,t as w}from"./data-display-DyI5DX1W.js";import{n as T,t as E}from"./Tag-DQCa0MwL.js";var D,O,k,A=e((()=>{c(),u(),c(),D=l(s),O=l(a),k=l(o)})),j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;e((()=>{n(),m(),d(),i(),_(),g(),A(),T(),y(),x(),t(),{expect:j,userEvent:M,within:N,waitFor:P}=__STORYBOOK_MODULE_TEST__,F={title:`Components/Card`,component:D,subcomponents:{MCardGrid:O,MCardMeta:k},argTypes:{bordered:{control:`boolean`,table:{defaultValue:{summary:`true`}}},hoverable:{control:`boolean`,description:`Lift on hover`},loading:{control:`boolean`,description:`Show a skeleton instead of the body`},shadow:{control:`boolean`,description:"Adds the `card-shadow` class"},type:{control:`inline-radio`,options:[void 0,`inner`],description:"`inner` for a nested card"},headStyle:{control:`object`},bodyStyle:{control:`object`},header:{control:`text`,description:`Card title`,table:{category:`Slots`}},extra:{control:`text`,description:`Top-right area of the header`,table:{category:`Slots`}},actions:{control:!1,description:`Action bar at the bottom (one element per action)`,table:{category:`Slots`}},cover:{control:!1,description:`Media above the header`,table:{category:`Slots`}},default:{control:`text`,description:`Card body`,table:{category:`Slots`}}},args:{bordered:!0,hoverable:!1,loading:!1,shadow:!1,header:`Open incidents`,extra:`View all`,default:`18 incidents are open, 4 of them breaching SLA in the next hour.`},render:e=>({components:{MCard:D},setup:()=>({args:e}),template:`
      <div style="width:360px">
        <MCard :key="JSON.stringify(args)" v-bind="args">
          <template #header>{{ args.header }}</template>
          <template #extra><a href="javascript:;">{{ args.extra }}</a></template>
          {{ args.default }}
        </MCard>
      </div>`}),parameters:{docs:{description:{component:"Cards group related content (a ticket summary, a KPI, an asset) in a bordered\ncontainer with an optional header, extra area, cover and action bar.\nUse `MCardGrid` for tile layouts inside one card and `MCardMeta` for an\navatar + title + description block. For collapsible sections use `MCollapse`.\n\nNote: `MCard` reads its props once at mount — changing `loading`/`bordered`\nlater does not update it, so re-key the card when they must change."}}}},I={},L={render:()=>({components:{MCard:D},template:`
      <div class="sb-row" style="align-items:stretch;background:#f2f5f8;padding:16px">
        <MCard style="width:260px"><template #header>Bordered</template>Default card with a 1px border.</MCard>
        <MCard :bordered="false" style="width:260px"><template #header>Borderless</template>Use on a tinted background.</MCard>
        <MCard shadow style="width:260px"><template #header>Shadow</template>Elevated with <code>card-shadow</code>.</MCard>
      </div>`})},R={render:()=>({components:{MCard:D},template:`
      <div class="sb-row">
        <MCard hoverable style="width:260px">
          <template #header>Knowledge article</template>
          How to configure VPN on Windows 11 — hover to see the lift.
        </MCard>
      </div>`})},z={render:()=>({components:{MCard:D},template:`
      <div style="width:360px">
        <MCard loading><template #header>Ticket summary</template>Loaded content</MCard>
      </div>`})},B={render:()=>({components:{MCard:D,MCardMeta:k},setup:()=>({a:w[0]}),template:`
      <div style="width:300px">
        <MCard hoverable>
          <template #cover>
            <div style="height:120px;background:linear-gradient(135deg,#2b7de9,#14a37f);display:flex;align-items:center;justify-content:center;color:#fff">
              <MIcon name="book-open" size="2x" />
            </div>
          </template>
          <MCardMeta :avatar="a.avatar">
            <template #header>Reset your domain password</template>
            Self-service guide · updated 3 days ago by {{ a.name }}
          </MCardMeta>
          <template #actions>
            <MIcon name="thumbs-up" aria-label="Helpful" />
            <MIcon name="pencil" aria-label="Edit" />
            <MIcon name="ellipsis" aria-label="More" />
          </template>
        </MCard>
      </div>`})},V={render:()=>({components:{MCard:D},template:`
      <div style="width:480px">
        <MCard>
          <template #header>Change CHG-1047</template>
          <MCard type="inner" style="margin-bottom:12px"><template #header>Implementation plan</template>Upgrade standby switch first, fail over, then upgrade primary.</MCard>
          <MCard type="inner"><template #header>Rollback plan</template>Restore previous firmware image from TFTP and reboot.</MCard>
        </MCard>
      </div>`})},H={render:()=>({components:{MCard:D,MCardGrid:O},setup:()=>({tiles:[{label:`Open`,value:18,color:`#2b7de9`},{label:`Overdue`,value:4,color:`#d64550`},{label:`Pending`,value:7,color:`#e8833a`},{label:`Resolved today`,value:23,color:`#14a37f`}]}),template:`
      <div style="width:560px">
        <MCard>
          <template #header>My request summary</template>
          <MCardGrid v-for="t in tiles" :key="t.label" style="width:25%;text-align:center">
            <div :style="{ fontSize: '24px', fontWeight: 600, color: t.color }">{{ t.value }}</div>
            <div class="text-neutral">{{ t.label }}</div>
          </MCardGrid>
        </MCard>
      </div>`})},U={render:()=>({components:{MCard:D,MTag:E,MAvatar:b},setup:()=>({tickets:C.slice(0,3),agents:[f[0],f[7],f[1]],STATUS_TAG:S}),template:`
      <div class="sb-row" style="align-items:stretch">
        <MCard v-for="(t, i) in tickets" :key="t.id" hoverable style="width:280px" :body-style="{ padding: '12px 16px' }">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <a href="javascript:;" style="font-weight:600">{{ t.displayName }}</a>
            <MTag :closable="false" :variant="STATUS_TAG[t.status]" rounded>{{ t.status }}</MTag>
          </div>
          <div style="font-weight:500;margin-bottom:10px;min-height:40px">{{ t.subject }}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px" class="text-neutral">
            <span><MIcon name="flag" size="sm" /> {{ t.priority }} · {{ t.createdAt }}</span>
            <MAvatar :size="24" shape="square" :src="agents[i].src" :alt="agents[i].name" :title="'Assigned to ' + agents[i].name">{{ agents[i].src ? '' : agents[i].name[0] }}</MAvatar>
          </div>
        </MCard>
      </div>`})},W={render:()=>({components:{MCard:D},setup(){return{loading:r(!0)}},template:`
      <div style="width:360px">
        <button type="button" class="ant-btn ant-btn-default" style="margin-bottom:12px" @click="loading = !loading">Toggle loading</button>
        <MCard :key="String(loading)" :loading="loading">
          <template #header>INC-1042</template>
          VPN disconnects every 10 minutes on Windows 11
        </MCard>
      </div>`}),play:async({canvasElement:e})=>{let t=N(e);await j(e.querySelector(`.ant-card-loading-content, .ant-skeleton`)).toBeTruthy(),await M.click(t.getByRole(`button`,{name:/toggle loading/i})),await P(async()=>j(await t.findByText(/VPN disconnects/)).toBeVisible())}},G=p(`Card`),K=v({component:D,name:`MCard`,slot:`Card body content`,wrap:h(220),sections:[{prop:`bordered`,default:`true`,values:[!0,!1]},{prop:`shadow`,default:`false`,values:[!1,!0]},{prop:`type`,default:`default`,values:[`default`,`inner`]},{prop:`hoverable`,default:`false`,values:[!1,!0]},{title:`States`,items:[{label:`loading`,props:{loading:!0}}]}]}),q=[`Playground`,`BorderedAndBorderless`,`Hoverable`,`Loading`,`WithActionsAndCover`,`Inner`,`Grid`,`TicketCard`,`LoadThenShow`,`Rules`,`AllVariants`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard },
    template: \`
      <div class="sb-row" style="align-items:stretch;background:#f2f5f8;padding:16px">
        <MCard style="width:260px"><template #header>Bordered</template>Default card with a 1px border.</MCard>
        <MCard :bordered="false" style="width:260px"><template #header>Borderless</template>Use on a tinted background.</MCard>
        <MCard shadow style="width:260px"><template #header>Shadow</template>Elevated with <code>card-shadow</code>.</MCard>
      </div>\`,
  }),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard },
    template: \`
      <div class="sb-row">
        <MCard hoverable style="width:260px">
          <template #header>Knowledge article</template>
          How to configure VPN on Windows 11 — hover to see the lift.
        </MCard>
      </div>\`,
  }),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard },
    template: \`
      <div style="width:360px">
        <MCard loading><template #header>Ticket summary</template>Loaded content</MCard>
      </div>\`,
  }),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard, MCardMeta },
    setup: () => ({ a: AGENTS[0] }),
    template: \`
      <div style="width:300px">
        <MCard hoverable>
          <template #cover>
            <div style="height:120px;background:linear-gradient(135deg,#2b7de9,#14a37f);display:flex;align-items:center;justify-content:center;color:#fff">
              <MIcon name="book-open" size="2x" />
            </div>
          </template>
          <MCardMeta :avatar="a.avatar">
            <template #header>Reset your domain password</template>
            Self-service guide · updated 3 days ago by {{ a.name }}
          </MCardMeta>
          <template #actions>
            <MIcon name="thumbs-up" aria-label="Helpful" />
            <MIcon name="pencil" aria-label="Edit" />
            <MIcon name="ellipsis" aria-label="More" />
          </template>
        </MCard>
      </div>\`,
  }),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard },
    template: \`
      <div style="width:480px">
        <MCard>
          <template #header>Change CHG-1047</template>
          <MCard type="inner" style="margin-bottom:12px"><template #header>Implementation plan</template>Upgrade standby switch first, fail over, then upgrade primary.</MCard>
          <MCard type="inner"><template #header>Rollback plan</template>Restore previous firmware image from TFTP and reboot.</MCard>
        </MCard>
      </div>\`,
  }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard, MCardGrid },
    setup: () => ({
      tiles: [
        { label: 'Open', value: 18, color: '#2b7de9' },
        { label: 'Overdue', value: 4, color: '#d64550' },
        { label: 'Pending', value: 7, color: '#e8833a' },
        { label: 'Resolved today', value: 23, color: '#14a37f' },
      ],
    }),
    template: \`
      <div style="width:560px">
        <MCard>
          <template #header>My request summary</template>
          <MCardGrid v-for="t in tiles" :key="t.label" style="width:25%;text-align:center">
            <div :style="{ fontSize: '24px', fontWeight: 600, color: t.color }">{{ t.value }}</div>
            <div class="text-neutral">{{ t.label }}</div>
          </MCardGrid>
        </MCard>
      </div>\`,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard, MTag, MAvatar },
    // Assignees as the product names them: two with a photo, one without (shows the letter).
    setup: () => ({ tickets: TICKETS.slice(0, 3), agents: [PEOPLE[0], PEOPLE[7], PEOPLE[1]], STATUS_TAG }),
    template: \`
      <div class="sb-row" style="align-items:stretch">
        <MCard v-for="(t, i) in tickets" :key="t.id" hoverable style="width:280px" :body-style="{ padding: '12px 16px' }">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <a href="javascript:;" style="font-weight:600">{{ t.displayName }}</a>
            <MTag :closable="false" :variant="STATUS_TAG[t.status]" rounded>{{ t.status }}</MTag>
          </div>
          <div style="font-weight:500;margin-bottom:10px;min-height:40px">{{ t.subject }}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px" class="text-neutral">
            <span><MIcon name="flag" size="sm" /> {{ t.priority }} · {{ t.createdAt }}</span>
            <MAvatar :size="24" shape="square" :src="agents[i].src" :alt="agents[i].name" :title="'Assigned to ' + agents[i].name">{{ agents[i].src ? '' : agents[i].name[0] }}</MAvatar>
          </div>
        </MCard>
      </div>\`,
  }),
}`,...U.parameters?.docs?.source},description:{story:`Product pattern: a compact ticket card as used in kanban / list views.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCard },
    setup() {
      const loading = ref(true)
      return { loading }
    },
    template: \`
      <div style="width:360px">
        <button type="button" class="ant-btn ant-btn-default" style="margin-bottom:12px" @click="loading = !loading">Toggle loading</button>
        <MCard :key="String(loading)" :loading="loading">
          <template #header>INC-1042</template>
          VPN disconnects every 10 minutes on Windows 11
        </MCard>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('.ant-card-loading-content, .ant-skeleton')).toBeTruthy()
    await userEvent.click(canvas.getByRole('button', { name: /toggle loading/i }))
    await waitFor(async () => expect(await canvas.findByText(/VPN disconnects/)).toBeVisible())
  },
}`,...W.parameters?.docs?.source},description:{story:`Interaction: re-keying the card switches it from loading skeleton to content.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`rulesStory('Card')`,...G.parameters?.docs?.source},description:{story:`Bordered, shadow, type and states, with product usage.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`allVariants({
  component: MCard,
  name: 'MCard',
  slot: 'Card body content',
  wrap: box(220),
  sections: [
    { prop: 'bordered', default: 'true', values: [true, false] },
    { prop: 'shadow', default: 'false', values: [false, true] },
    { prop: 'type', default: 'default', values: ['default', 'inner'] },
    { prop: 'hoverable', default: 'false', values: [false, true] },
    { title: 'States', items: [{ label: 'loading', props: { loading: true } }] },
  ],
})`,...K.parameters?.docs?.source}}}}))();export{K as AllVariants,L as BorderedAndBorderless,H as Grid,R as Hoverable,V as Inner,W as LoadThenShow,z as Loading,I as Playground,G as Rules,U as TicketCard,B as WithActionsAndCover,q as __namedExportsOrder,F as default};