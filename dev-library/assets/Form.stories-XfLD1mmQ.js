import{Z as ie,$ as ue,R as ce,r as w}from"./iframe-B4WXaHM8.js";import"./preload-helper-C1FmrZbK.js";const{fn:g,expect:t,userEvent:v,waitFor:S,within:a}=__STORYBOOK_MODULE_TEST__,be={title:"Data Entry/Form",component:ue,subcomponents:{MFormItem:ie},tags:["autodocs"],parameters:{docs:{description:{component:'The layout wrapper for a set of fields. **MForm** lays out its fields (vertical or horizontal), renders a footer with a Submit button and an optional Reset button, and turns the browser submit into a `submit` event. **MFormItem** wraps one field with its label, required mark and error message.\n\nIt does not hold field values and it does not validate. Values live in your own state (for example `v-model` on each input) and you decide in the `submit` handler whether they are valid. It is not a dialog; to put a form in a popup use **Modal** or **Drawer**.\n\n**Behaviour**\n- Pressing the Submit button, or Enter inside a text input, fires `submit` with the native event. The page does not reload.\n- The Reset button (shown only when `allowReset` is on) fires `reset`. It does not clear anything; clear your own state in the handler.\n- `loading` shows a spinner on the Submit button.\n- `layout` is `vertical` (label above field, default) or `horizontal` (label left, field right). It is read once when the form is created, so remount the form to change it.\n- MFormItem `error` shows a message under the field. Pair it with `validateStatus` (`error`, `warning`, `success`, `validating`) to colour the field; `hasFeedback` adds the status icon.\n- MFormItem `required` (default `true`) only draws the red asterisk. It does not block submit.\n- Slots: default holds the items; `submit` replaces the whole footer; `reset` replaces only the Reset button; MFormItem `label` replaces the label text.\n\n**Rules**\n- Wrap every field in an MFormItem so the label and error line up.\n- Set `:required="false"` on optional fields, because MFormItem marks fields required by default.\n- Set `resetText` whenever `allowReset` is on; it has no default and the button would be blank.\n- Validate in your `submit` handler and feed failures back through `error` and `validateStatus`.\n- Use one Submit action per form. Put extra actions in the `submit` slot.'}}},argTypes:{layout:{description:"Field arrangement: `vertical` (label above, default) or `horizontal` (label left). Read once at creation.",control:"inline-radio",options:["vertical","horizontal"]},prefixCls:{description:"CSS class prefix for the form element. Default `ant-form`; leave it alone."},hideRequiredMark:{description:"Hide the red asterisk on all required items. Default `false`."},submitText:{description:"Label of the Submit button. Default `Submit`."},allowReset:{description:"Show a Reset button next to Submit. Default `false`."},loading:{description:"Show a spinner on the Submit button. Default `false`."},resetText:{description:"Label of the Reset button. No default, so set it with `allowReset`."},onSubmit:{description:"Event. Fires when the form is submitted, with the native submit event."},onReset:{description:"Event. Fires when Reset is clicked. Clear your own state here."}},args:{layout:"vertical",submitText:"Submit",allowReset:!0,resetText:"Reset",loading:!1,onSubmit:g(),onReset:g()},render:e=>({setup:()=>{const r=ce({subject:"",priority:void 0,description:""});return{args:e,model:r,onReset:()=>{Object.assign(r,{subject:"",priority:void 0,description:""}),e.onReset()}}},template:`
      <div style="max-width: 560px">
        <m-form :key="args.layout" v-bind="args" @reset="onReset">
          <m-form-item label="Subject">
            <m-input v-model="model.subject" placeholder="Short summary" />
          </m-form-item>
          <m-form-item label="Priority">
            <m-select
              v-model:value="model.priority"
              :options="[{ key: 'low', text: 'Low' }, { key: 'high', text: 'High' }]"
              style="width: 100%"
            />
          </m-form-item>
          <m-form-item label="Description" :required="false">
            <m-input v-model="model.description" type="textarea" :rows="3" />
          </m-form-item>
        </m-form>
      </div>`})},m={},s={name:"All variants",parameters:{controls:{disable:!0}},render:()=>({template:`
      <div>
        <sb-variants title="layout">
          <sb-cell v-for="l in ['vertical', 'horizontal']" :key="l" :label="l" width="440px">
            <m-form :layout="l" allow-reset>
              <m-form-item label="Subject"><m-input placeholder="Short summary" /></m-form-item>
            </m-form>
          </sb-cell>
        </sb-variants>
        <sb-variants title="MFormItem state">
          <sb-cell label="required (default)" width="280px">
            <m-form><m-form-item label="Subject"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label=":required=false" width="280px">
            <m-form><m-form-item label="Subject" :required="false"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="error" width="280px">
            <m-form><m-form-item label="Email" validate-status="error" error="Enter a valid email"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="warning + has-feedback" width="280px">
            <m-form><m-form-item label="Email" validate-status="warning" has-feedback><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="success + has-feedback" width="280px">
            <m-form><m-form-item label="Email" validate-status="success" has-feedback><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="hide-required-mark" width="280px">
            <m-form hide-required-mark><m-form-item label="Subject"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="#label ×3" width="280px">
            <m-form><m-form-item :required="false"><template #label><span class="inline-flex items-center gap-1.5">Subject <m-icon name="info-circle" size="sm" /></span></template><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label=":label-col + :wrapper-col ×1: no effect, the form's layout sets both" width="280px">
            <m-form><m-form-item label="Subject" :label-col="{ span: 4 }" :wrapper-col="{ span: 8 }"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
        </sb-variants>
        <sb-variants title="Footer">
          <sb-cell label="submit only" width="280px"><m-form><m-form-item label="Subject"><m-input /></m-form-item></m-form></sb-cell>
          <sb-cell label="allow-reset" width="280px"><m-form allow-reset><m-form-item label="Subject"><m-input /></m-form-item></m-form></sb-cell>
          <sb-cell label="loading" width="280px"><m-form loading><m-form-item label="Subject"><m-input /></m-form-item></m-form></sb-cell>
        </sb-variants>
      </div>`})},n={args:{layout:"horizontal"}},o={args:{loading:!0}},l={render:()=>({template:`
      <div style="max-width: 560px">
        <m-form>
          <m-form-item label="Email" validate-status="error" error="Enter a valid email address" has-feedback>
            <m-input default-value="not-an-email" />
          </m-form-item>
        </m-form>
      </div>`})},y=(e="")=>()=>({setup:()=>{const r=w(0),x=w(0),le=w("");return{submits:r,resets:x,subject:le}},template:`
    <div style="max-width: 480px">
      <m-form ${e} @submit="submits++" @reset="resets++; subject = ''">
        <m-form-item label="Subject"><m-input v-model="subject" placeholder="Short summary" /></m-form-item>
      </m-form>
      <p data-testid="out">submits: {{ submits }}; resets: {{ resets }}; subject: {{ subject }}</p>
    </div>`}),i={name:"Submit button fires submit",parameters:{controls:{disable:!0}},render:y(),play:async({canvasElement:e})=>{const r=a(e);await v.click(e.querySelector("button[type=submit]")),await S(()=>t(r.getByTestId("out")).toHaveTextContent("submits: 1")),t(r.getByTestId("out")).toHaveTextContent("resets: 0")}},u={name:"Enter in a text input submits",parameters:{controls:{disable:!0}},render:y(),play:async({canvasElement:e})=>{const r=a(e);await v.type(e.querySelector("input"),"Printer down{enter}"),await S(()=>t(r.getByTestId("out")).toHaveTextContent("submits: 1; resets: 0; subject: Printer down"))}},c={name:"Reset fires reset (handler clears state)",parameters:{controls:{disable:!0}},render:y('allow-reset reset-text="Reset"'),play:async({canvasElement:e})=>{const r=a(e);await v.type(e.querySelector("input"),"abc"),await v.click(r.getByText("Reset")),await S(()=>t(r.getByTestId("out")).toHaveTextContent("submits: 0; resets: 1")),t(e.querySelector("input").value).toBe("")}},d={name:"Reset button is hidden unless allowReset",parameters:{controls:{disable:!0}},render:y('reset-text="Reset"'),play:async({canvasElement:e})=>{t(a(e).queryByText("Reset")).toBeNull(),t(e.querySelectorAll("button").length).toBe(1)}},p={name:"layout sets the form class and label width",parameters:{controls:{disable:!0}},render:()=>({template:`
      <div>
        <m-form id="v" layout="vertical"><m-form-item label="A"><m-input /></m-form-item></m-form>
        <m-form id="h" layout="horizontal"><m-form-item label="B"><m-input /></m-form-item></m-form>
      </div>`}),play:async({canvasElement:e})=>{t(e.querySelector("#v")).toHaveClass("ant-form-vertical"),t(e.querySelector("#h")).toHaveClass("ant-form-horizontal"),t(e.querySelector("#v .ant-col-24")).toBeTruthy(),t(e.querySelector("#h .ant-col-6")).toBeTruthy()}},b={name:"Item shows error text and required mark",parameters:{controls:{disable:!0}},render:()=>({template:`
      <m-form>
        <m-form-item id="req" label="Email" validate-status="error" error="Enter a valid email"><m-input /></m-form-item>
        <m-form-item id="opt" label="Note" :required="false"><m-input /></m-form-item>
      </m-form>`}),play:async({canvasElement:e})=>{t(a(e).getByText("Enter a valid email")).toBeTruthy(),t(e.querySelector(".ant-form-item-has-error")).toBeTruthy(),t(e.querySelectorAll(".ant-form-item-required").length).toBe(1)}},f={name:"hideRequiredMark hides the asterisk",parameters:{controls:{disable:!0}},render:()=>({template:'<m-form hide-required-mark><m-form-item label="Subject"><m-input /></m-form-item></m-form>'}),play:async({canvasElement:e})=>{t(e.querySelector("form")).toHaveClass("ant-form-hide-required-mark")}},h={name:"loading shows a spinner on Submit",parameters:{controls:{disable:!0}},render:()=>({template:'<m-form loading><m-form-item label="Subject"><m-input /></m-form-item></m-form>'}),play:async({canvasElement:e})=>{t(e.querySelector("button[type=submit]")).toHaveClass("ant-btn-loading")}},fe=["Vertical","AllVariants","Horizontal","Loading","ValidationError","SubmitFiresEvent","EnterInInputSubmits","ResetFiresEventOnly","NoResetByDefault","LayoutChangesClass","ItemErrorAndRequired","HideRequiredMarkClass","LoadingShowsSpinner"];var q,E,R;m.parameters={...m.parameters,docs:{...(q=m.parameters)==null?void 0:q.docs,source:{originalSource:"{}",...(R=(E=m.parameters)==null?void 0:E.docs)==null?void 0:R.source}}};var k,T,B;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'All variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    template: \`
      <div>
        <sb-variants title="layout">
          <sb-cell v-for="l in ['vertical', 'horizontal']" :key="l" :label="l" width="440px">
            <m-form :layout="l" allow-reset>
              <m-form-item label="Subject"><m-input placeholder="Short summary" /></m-form-item>
            </m-form>
          </sb-cell>
        </sb-variants>
        <sb-variants title="MFormItem state">
          <sb-cell label="required (default)" width="280px">
            <m-form><m-form-item label="Subject"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label=":required=false" width="280px">
            <m-form><m-form-item label="Subject" :required="false"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="error" width="280px">
            <m-form><m-form-item label="Email" validate-status="error" error="Enter a valid email"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="warning + has-feedback" width="280px">
            <m-form><m-form-item label="Email" validate-status="warning" has-feedback><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="success + has-feedback" width="280px">
            <m-form><m-form-item label="Email" validate-status="success" has-feedback><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="hide-required-mark" width="280px">
            <m-form hide-required-mark><m-form-item label="Subject"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label="#label ×3" width="280px">
            <m-form><m-form-item :required="false"><template #label><span class="inline-flex items-center gap-1.5">Subject <m-icon name="info-circle" size="sm" /></span></template><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
          <sb-cell label=":label-col + :wrapper-col ×1: no effect, the form's layout sets both" width="280px">
            <m-form><m-form-item label="Subject" :label-col="{ span: 4 }" :wrapper-col="{ span: 8 }"><m-input /></m-form-item><template #submit><span /></template></m-form>
          </sb-cell>
        </sb-variants>
        <sb-variants title="Footer">
          <sb-cell label="submit only" width="280px"><m-form><m-form-item label="Subject"><m-input /></m-form-item></m-form></sb-cell>
          <sb-cell label="allow-reset" width="280px"><m-form allow-reset><m-form-item label="Subject"><m-input /></m-form-item></m-form></sb-cell>
          <sb-cell label="loading" width="280px"><m-form loading><m-form-item label="Subject"><m-input /></m-form-item></m-form></sb-cell>
        </sb-variants>
      </div>\`
  })
}`,...(B=(T=s.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var j,I,F;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal'
  }
}`,...(F=(I=n.parameters)==null?void 0:I.docs)==null?void 0:F.source}}};var C,H,M;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(M=(H=o.parameters)==null?void 0:H.docs)==null?void 0:M.source}}};var z,D,_;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div style="max-width: 560px">
        <m-form>
          <m-form-item label="Email" validate-status="error" error="Enter a valid email address" has-feedback>
            <m-input default-value="not-an-email" />
          </m-form-item>
        </m-form>
      </div>\`
  })
}`,...(_=(D=l.parameters)==null?void 0:D.docs)==null?void 0:_.source}}};var A,L,O;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Submit button fires submit',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: behaviourRender(),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvasElement.querySelector('button[type=submit]'));
    await waitFor(() => expect(canvas.getByTestId('out')).toHaveTextContent('submits: 1'));
    expect(canvas.getByTestId('out')).toHaveTextContent('resets: 0');
  }
}`,...(O=(L=i.parameters)==null?void 0:L.docs)==null?void 0:O.source}}};var P,V,N;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Enter in a text input submits',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: behaviourRender(),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvasElement.querySelector('input'), 'Printer down{enter}');
    await waitFor(() => expect(canvas.getByTestId('out')).toHaveTextContent('submits: 1; resets: 0; subject: Printer down'));
  }
}`,...(N=(V=u.parameters)==null?void 0:V.docs)==null?void 0:N.source}}};var $,U,K;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Reset fires reset (handler clears state)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: behaviourRender('allow-reset reset-text="Reset"'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvasElement.querySelector('input'), 'abc');
    await userEvent.click(canvas.getByText('Reset'));
    await waitFor(() => expect(canvas.getByTestId('out')).toHaveTextContent('submits: 0; resets: 1'));
    expect(canvasElement.querySelector('input').value).toBe('');
  }
}`,...(K=(U=c.parameters)==null?void 0:U.docs)==null?void 0:K.source}}};var W,Y,Z;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Reset button is hidden unless allowReset',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: behaviourRender('reset-text="Reset"'),
  play: async ({
    canvasElement
  }) => {
    expect(within(canvasElement).queryByText('Reset')).toBeNull();
    expect(canvasElement.querySelectorAll('button').length).toBe(1);
  }
}`,...(Z=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var G,J,Q;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'layout sets the form class and label width',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    template: \`
      <div>
        <m-form id="v" layout="vertical"><m-form-item label="A"><m-input /></m-form-item></m-form>
        <m-form id="h" layout="horizontal"><m-form-item label="B"><m-input /></m-form-item></m-form>
      </div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    expect(canvasElement.querySelector('#v')).toHaveClass('ant-form-vertical');
    expect(canvasElement.querySelector('#h')).toHaveClass('ant-form-horizontal');
    expect(canvasElement.querySelector('#v .ant-col-24')).toBeTruthy();
    expect(canvasElement.querySelector('#h .ant-col-6')).toBeTruthy();
  }
}`,...(Q=(J=p.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,ee,te;b.parameters={...b.parameters,docs:{...(X=b.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Item shows error text and required mark',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    template: \`
      <m-form>
        <m-form-item id="req" label="Email" validate-status="error" error="Enter a valid email"><m-input /></m-form-item>
        <m-form-item id="opt" label="Note" :required="false"><m-input /></m-form-item>
      </m-form>\`
  }),
  play: async ({
    canvasElement
  }) => {
    expect(within(canvasElement).getByText('Enter a valid email')).toBeTruthy();
    expect(canvasElement.querySelector('.ant-form-item-has-error')).toBeTruthy();
    expect(canvasElement.querySelectorAll('.ant-form-item-required').length).toBe(1);
  }
}`,...(te=(ee=b.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var re,ae,me;f.parameters={...f.parameters,docs:{...(re=f.parameters)==null?void 0:re.docs,source:{originalSource:`{
  name: 'hideRequiredMark hides the asterisk',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    template: '<m-form hide-required-mark><m-form-item label="Subject"><m-input /></m-form-item></m-form>'
  }),
  play: async ({
    canvasElement
  }) => {
    expect(canvasElement.querySelector('form')).toHaveClass('ant-form-hide-required-mark');
  }
}`,...(me=(ae=f.parameters)==null?void 0:ae.docs)==null?void 0:me.source}}};var se,ne,oe;h.parameters={...h.parameters,docs:{...(se=h.parameters)==null?void 0:se.docs,source:{originalSource:`{
  name: 'loading shows a spinner on Submit',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    template: '<m-form loading><m-form-item label="Subject"><m-input /></m-form-item></m-form>'
  }),
  play: async ({
    canvasElement
  }) => {
    expect(canvasElement.querySelector('button[type=submit]')).toHaveClass('ant-btn-loading');
  }
}`,...(oe=(ne=h.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};export{s as AllVariants,u as EnterInInputSubmits,f as HideRequiredMarkClass,n as Horizontal,b as ItemErrorAndRequired,p as LayoutChangesClass,o as Loading,h as LoadingShowsSpinner,d as NoResetByDefault,c as ResetFiresEventOnly,i as SubmitFiresEvent,l as ValidationError,m as Vertical,fe as __namedExportsOrder,be as default};
