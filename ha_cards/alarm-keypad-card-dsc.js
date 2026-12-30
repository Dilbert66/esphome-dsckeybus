console.info("%c  Alarm-keypad-card-dsc \n%c Version 0.1.20 ", "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray");

// Lit 3.3.1 (https://lit.dev), built in so that the card also works without internet.
// From https://github.com/lit/dist/blob/3.3.1/core/lit-core.min.js
const { LitElement, html, css, nothing } = (() => {
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,s=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),e=new WeakMap;class h{constructor(t,s,e){if(this._$cssResult$=!0,e!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.i;const i=this.t;if(s&&void 0===t){const s=void 0!==i&&1===i.length;s&&(t=e.get(i)),void 0===t&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),s&&e.set(i,t))}return t}toString(){return this.cssText}}const o=t=>new h("string"==typeof t?t:t+"",void 0,i),r=(t,...s)=>{const e=1===t.length?t[0]:s.reduce(((s,i,e)=>s+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[e+1]),t[0]);return new h(e,t,i)},n=(i,e)=>{if(s)i.adoptedStyleSheets=e.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const s of e){const e=document.createElement("style"),h=t.litNonce;void 0!==h&&e.setAttribute("nonce",h),e.textContent=s.cssText,i.appendChild(e)}},c=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let s="";for(const i of t.cssRules)s+=i.cssText;return o(s)})(t):t
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,{is:a,defineProperty:l,getOwnPropertyDescriptor:u,getOwnPropertyNames:d,getOwnPropertySymbols:f,getPrototypeOf:p}=Object,v=globalThis,m=v.trustedTypes,y=m?m.emptyScript:"",g=v.reactiveElementPolyfillSupport,_=(t,s)=>t,b={toAttribute(t,s){switch(s){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},S=(t,s)=>!a(t,s),w={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:S};Symbol.metadata??=Symbol("metadata"),v.litPropertyMetadata??=new WeakMap;class $ extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,s=w){if(s.state&&(s.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),e=this.getPropertyDescriptor(t,i,s);void 0!==e&&l(this.prototype,t,e)}}static getPropertyDescriptor(t,s,i){const{get:e,set:h}=u(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t}};return{get:e,set(s){const o=e?.call(this);h?.call(this,s),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static o(){if(this.hasOwnProperty(_("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(_("properties"))){const t=this.properties,s=[...d(t),...f(t)];for(const i of s)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i)}this.u=new Map;for(const[t,s]of this.elementProperties){const i=this.p(t,s);void 0!==i&&this.u.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)s.unshift(c(t))}else void 0!==t&&s.push(c(t));return s}static p(t,s){const i=s.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this.P??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this.v=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return n(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this.P?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,s,i){this._$AK(t,i)}C(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor.p(t,i);if(void 0!==e&&!0===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(s,i.type);this.m=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this.m=null}}_$AK(t,s){const i=this.constructor,e=i.u.get(t);if(void 0!==e&&this.m!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this.m=e;const o=h.fromAttribute(s,t.type);this[e]=o??this.T?.get(e)??o,this.m=null}}requestUpdate(t,s,i){if(void 0!==t){const e=this.constructor,h=this[t];if(i??=e.getPropertyOptions(t),!((i.hasChanged??S)(h,s)||i.useDefault&&i.reflect&&h===this.T?.get(t)&&!this.hasAttribute(e.p(t,i))))return;this.M(t,s,i)}!1===this.isUpdatePending&&(this.S=this.k())}M(t,s,{useDefault:i,reflect:e,wrapped:h},o){i&&!(this.T??=new Map).has(t)&&(this.T.set(t,o??s??this[t]),!0!==h||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),!0===e&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(const[t,s]of this.v)this[t]=s;this.v=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];!0!==t||this._$AL.has(s)||void 0===e||this.M(s,void 0,i,e)}}let t=!1;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this.P?.forEach((t=>t.hostUpdate?.())),this.update(s)):this.U()}catch(s){throw t=!1,this.U(),s}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this.P?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach((t=>this.C(t,this[t]))),this.U()}updated(t){}firstUpdated(t){}}$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[_("elementProperties")]=new Map,$[_("finalized")]=new Map,g?.({ReactiveElement:$}),(v.reactiveElementVersions??=[]).push("2.1.1");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const P=globalThis,C=P.trustedTypes,T=C?C.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+x,A=`<${k}>`,E=document,U=()=>E.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,O=Array.isArray,R=t=>O(t)||"function"==typeof t?.[Symbol.iterator],z="[ \t\n\f\r]",V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,D=/-->/g,L=/>/g,j=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,H=/"/g,B=/^(?:script|style|textarea|title)$/i,W=t=>(s,...i)=>({_$litType$:t,strings:s,values:i}),q=W(1),J=W(2),Z=W(3),F=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),K=new WeakMap,Q=E.createTreeWalker(E,129);function X(t,s){if(!O(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==T?T.createHTML(s):s}const Y=(t,s)=>{const i=t.length-1,e=[];let h,o=2===s?"<svg>":3===s?"<math>":"",r=V;for(let s=0;s<i;s++){const i=t[s];let n,c,a=-1,l=0;for(;l<i.length&&(r.lastIndex=l,c=r.exec(i),null!==c);)l=r.lastIndex,r===V?"!--"===c[1]?r=D:void 0!==c[1]?r=L:void 0!==c[2]?(B.test(c[2])&&(h=RegExp("</"+c[2],"g")),r=j):void 0!==c[3]&&(r=j):r===j?">"===c[0]?(r=h??V,a=-1):void 0===c[1]?a=-2:(a=r.lastIndex-c[2].length,n=c[1],r=void 0===c[3]?j:'"'===c[3]?H:I):r===H||r===I?r=j:r===D||r===L?r=V:(r=j,h=void 0);const u=r===j&&t[s+1].startsWith("/>")?" ":"";o+=r===V?i+A:a>=0?(e.push(n),i.slice(0,a)+M+i.slice(a)+x+u):i+x+(-2===a?s:u)}return[X(t,o+(t[i]||"<?>")+(2===s?"</svg>":3===s?"</math>":"")),e]};class tt{constructor({strings:t,_$litType$:s},i){let e;this.parts=[];let h=0,o=0;const r=t.length-1,n=this.parts,[c,a]=Y(t,s);if(this.el=tt.createElement(c,i),Q.currentNode=this.el.content,2===s||3===s){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(e=Q.nextNode())&&n.length<r;){if(1===e.nodeType){if(e.hasAttributes())for(const t of e.getAttributeNames())if(t.endsWith(M)){const s=a[o++],i=e.getAttribute(t).split(x),r=/([.?@])?(.*)/.exec(s);n.push({type:1,index:h,name:r[2],strings:i,ctor:"."===r[1]?ot:"?"===r[1]?rt:"@"===r[1]?nt:ht}),e.removeAttribute(t)}else t.startsWith(x)&&(n.push({type:6,index:h}),e.removeAttribute(t));if(B.test(e.tagName)){const t=e.textContent.split(x),s=t.length-1;if(s>0){e.textContent=C?C.emptyScript:"";for(let i=0;i<s;i++)e.append(t[i],U()),Q.nextNode(),n.push({type:2,index:++h});e.append(t[s],U())}}}else if(8===e.nodeType)if(e.data===k)n.push({type:2,index:h});else{let t=-1;for(;-1!==(t=e.data.indexOf(x,t+1));)n.push({type:7,index:h}),t+=x.length-1}h++}}static createElement(t,s){const i=E.createElement("template");return i.innerHTML=t,i}}function st(t,s,i=t,e){if(s===F)return s;let h=void 0!==e?i.N?.[e]:i.O;const o=N(s)?void 0:s._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(!1),void 0===o?h=void 0:(h=new o(t),h._$AT(t,i,e)),void 0!==e?(i.N??=[])[e]=h:i.O=h),void 0!==h&&(s=st(t,h._$AS(t,s.values),h,e)),s}class it{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){const{el:{content:s},parts:i}=this._$AD,e=(t?.creationScope??E).importNode(s,!0);Q.currentNode=e;let h=Q.nextNode(),o=0,r=0,n=i[0];for(;void 0!==n;){if(o===n.index){let s;2===n.type?s=new et(h,h.nextSibling,this,t):1===n.type?s=new n.ctor(h,n.name,n.strings,this,t):6===n.type&&(s=new ct(h,this,t)),this._$AV.push(s),n=i[++r]}o!==n?.index&&(h=Q.nextNode(),o++)}return Q.currentNode=E,e}V(t){let s=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,s),s+=i.strings.length-2):i._$AI(t[s])),s++}}class et{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,s,i,e){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=i,this.options=e,this.D=e?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return void 0!==s&&11===t?.nodeType&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=st(this,t,s),N(t)?t===G||null==t||""===t?(this._$AH!==G&&this._$AR(),this._$AH=G):t!==this._$AH&&t!==F&&this.L(t):void 0!==t._$litType$?this.j(t):void 0!==t.nodeType?this.I(t):R(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==G&&N(this._$AH)?this._$AA.nextSibling.data=t:this.I(E.createTextNode(t)),this._$AH=t}j(t){const{values:s,_$litType$:i}=t,e="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=tt.createElement(X(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===e)this._$AH.V(s);else{const t=new it(e,this),i=t.R(this.options);t.V(s),this.I(i),this._$AH=t}}_$AC(t){let s=K.get(t.strings);return void 0===s&&K.set(t.strings,s=new tt(t)),s}H(t){O(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,e=0;for(const h of t)e===s.length?s.push(i=new et(this.B(U()),this.B(U()),this,this.options)):i=s[e],i._$AI(h),e++;e<s.length&&(this._$AR(i&&i._$AB.nextSibling,e),s.length=e)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){const s=t.nextSibling;t.remove(),t=s}}setConnected(t){void 0===this._$AM&&(this.D=t,this._$AP?.(t))}}class ht{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,i,e,h){this.type=1,this._$AH=G,this._$AN=void 0,this.element=t,this.name=s,this._$AM=e,this.options=h,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(t,s=this,i,e){const h=this.strings;let o=!1;if(void 0===h)t=st(this,t,s,0),o=!N(t)||t!==this._$AH&&t!==F,o&&(this._$AH=t);else{const e=t;let r,n;for(t=h[0],r=0;r<h.length-1;r++)n=st(this,e[i+r],s,r),n===F&&(n=this._$AH[r]),o||=!N(n)||n!==this._$AH[r],n===G?t=G:t!==G&&(t+=(n??"")+h[r+1]),this._$AH[r]=n}o&&!e&&this.W(t)}W(t){t===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ot extends ht{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===G?void 0:t}}class rt extends ht{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==G)}}class nt extends ht{constructor(t,s,i,e,h){super(t,s,i,e,h),this.type=5}_$AI(t,s=this){if((t=st(this,t,s,0)??G)===F)return;const i=this._$AH,e=t===G&&i!==G||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,h=t!==G&&(i===G||e);e&&this.element.removeEventListener(this.name,this,i),h&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ct{constructor(t,s,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){st(this,t)}}const at={q:M,J:x,Z:k,F:1,G:Y,K:it,X:R,Y:st,tt:et,st:ht,it:rt,et:nt,ht:ot,ot:ct},lt=P.litHtmlPolyfillSupport;lt?.(tt,et),(P.litHtmlVersions??=[]).push("3.3.1");const ut=(t,s,i)=>{const e=i?.renderBefore??s;let h=e._$litPart$;if(void 0===h){const t=i?.renderBefore??null;e._$litPart$=h=new et(s.insertBefore(U(),t),t,void 0,i??{})}return h._$AI(t),h},dt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ft extends ${constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=ut(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return F}}ft._$litElement$=!0,ft["finalized"]=!0,dt.litElementHydrateSupport?.({LitElement:ft});const pt=dt.litElementPolyfillSupport;pt?.({LitElement:ft});const vt={_$AK:(t,s,i)=>{t._$AK(s,i)},_$AL:t=>t._$AL};(dt.litElementVersions??=[]).push("4.2.1");
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mt=!1;
return { LitElement: ft, html: q, css: r, nothing: G };
})();
// End of Lit

// Beeps made by the browser, so that no sound files are needed
const setBeeps = (() => {
const PERIOD_MS = 1540;
const BEEP_SPACING = 0.19; // seconds
const BEEP_LENGTH = 0.12;
const FREQUENCY = 1015;
const MAX_BEEPS = 8; // as many as fit in a period

let context;
let output;
let timer;
let playing = 0;
let busyUntil = 0; // when the beeps that are playing end, in seconds of the audio clock
let once = { at: -PERIOD_MS, count: 0, keypads: new WeakSet() }; // the last beeps that were not repeated

// The number of beeps of each keypad. They share one sound, as the panel often beeps on all partitions at once.
const requests = new Map();

function loudest() {
  let result = { count: 0, volume: 0, done: false };
  for (const request of requests.values()) if (!request.done && request.count > result.count) result = request;
  return result;
}

function play() {
  const { count, volume } = loudest();
  playing = count;
  if (!count) {
    clearInterval(timer);
    timer = undefined;
    return;
  }
  // The browser blocks sound until the page is used: try again on the next turn
  if (context.state !== "running") {
    context.resume().catch(() => {});
    return;
  }
  output.gain.value = Math.min(Math.max(volume, 0), 100) / 100;
  const start = Math.max(context.currentTime + 0.02, busyUntil); // after the beeps that are still playing
  busyUntil = start + (Math.min(count, MAX_BEEPS) + 1) * BEEP_SPACING;
  for (let i = 0; i < Math.min(count, MAX_BEEPS); i++) {
    const at = start + i * BEEP_SPACING;
    const tone = context.createOscillator();
    const envelope = context.createGain(); // fades in and out, to avoid clicks
    tone.frequency.value = FREQUENCY;
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(1, at + 0.005);
    envelope.gain.setValueAtTime(1, at + BEEP_LENGTH - 0.02);
    envelope.gain.linearRampToValueAtTime(0, at + BEEP_LENGTH);
    tone.connect(envelope).connect(output);
    tone.start(at);
    tone.stop(at + BEEP_LENGTH);
  }
  // 1 and 2 beeps go on until the panel stops them, more are played once
  if (count > 2) {
    once = { at: performance.now(), count, keypads: new WeakSet() };
    for (const [keypad, request] of requests) {
      if (request.count !== count) continue;
      request.done = true;
      once.keypads.add(keypad);
    }
  }
}

// Plays the beeps of a keypad. `volume` is 0 to 100. A count of 0 stops them.
function setBeeps(keypad, count, volume) {
  const request = requests.get(keypad);
  if (!(count > 0)) requests.delete(keypad);
  else if (request?.count === count) request.volume = volume;
  else {
    // Another keypad may just have played the same beeps. New beeps of this keypad are always played.
    const done = count === once.count && !once.keypads.has(keypad) && performance.now() - once.at < PERIOD_MS;
    if (done) once.keypads.add(keypad);
    requests.set(keypad, { count, volume, done });
  }

  const next = loudest().count;
  if (next && !context) {
    context = new AudioContext();
    output = context.createGain();
    output.connect(context.destination);
    // Phones only allow sound to start in a tap
    for (const type of ["pointerup", "keydown"])
      document.addEventListener(type, () => context.state !== "running" && context.resume().catch(() => {}), true);
  }
  // Fewer beeps wait for their turn, so that they don't mix with the ones that are playing
  if (timer !== undefined && next && next <= playing) return;
  clearInterval(timer);
  timer = next ? window.setInterval(play, PERIOD_MS) : undefined;
  play();
}
return setBeeps;
})();

const HOLD_MS = 2000;

// Runs an action once a key has been held down for 2 seconds, so that a stray tap can't set off an alarm.
// Call it on the pointerdown and keydown events of the key. Letting go, sliding off the key, a second finger,
// another key or leaving the page cancels it. The key has the class "holding" in the meantime.
// `showHint` gets the texts that tell what to do and when it is done.
function holdKey(event, label, showHint, action) {
  const key = event.currentTarget;
  if ("key" in event) {
    if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
  }
  showHint(`Hold ${label} for 2 seconds`);
  if (!("key" in event) && (!event.isPrimary || event.button !== 0)) return;

  const listeners = new AbortController();
  const stop = () => {
    clearTimeout(timer);
    listeners.abort();
    key.classList.remove("holding");
  };
  const finish = () => {
    stop();
    if (!key.isConnected) return;
    action();
    showHint(`${label} pressed`);
  };
  // The short extra wait lets a release that a busy page has not handled yet go first
  let timer = window.setTimeout(() => (timer = window.setTimeout(finish, 30)), HOLD_MS);
  key.classList.add("holding");

  const options = { capture: true, signal: listeners.signal };
  for (const type of ["pointerup", "pointercancel", "pointerdown", "keyup", "blur"])
    window.addEventListener(type, stop, options);
  window.addEventListener("keydown", (e) => e.repeat || stop(), options);
  document.addEventListener("visibilitychange", stop, options);
  window.addEventListener("pointermove", (e) => {
    const target = key.getRootNode().elementFromPoint(e.clientX, e.clientY);
    if (!key.contains(target)) stop();
  }, options);
}

// Finding the action and the sensors of a keypad from the name of its ESPHome device (the same code is in both cards)
const KEYPRESS = "_alarm_keypress_partition";
// The names of the sensors in our example yaml files, with the short names of the older ones
const SENSOR_NAMES = {
    line1: "line1|ln1", line2: "line2|ln2", beeps: "beeps|bp", ready: "ready|rdy", armed: "armed|arm", away: "away|arma",
    stay: "stay|arms", trouble: "trouble|trbl", bypass: "bypass|byp", chime: "chime|chm", ac: "ac",
};

const isBlank = (value) => value == null || value === "";
// Home Assistant makes "vista_keypad" of the friendly name "vista keypad", but "vistakeypad" of the device name
const simpleName = (name) => String(name).toLowerCase().replace(/[^a-z0-9]/g, "");
const isMqtt = (config) => String(config.service_type).toLowerCase() === "mqtt";
const keypadDevices = (hass) => Object.keys(hass?.services?.esphome || {})
    .filter((name) => name.endsWith(KEYPRESS)).map((name) => name.slice(0, -KEYPRESS.length));

// Tells if a sensor has the name of the device, and what follows that name
function deviceMatcher(hass, device) {
    const idStart = (name) => new RegExp("^[a-z_]+\\." + [...name].join("_?") + "_(.+)$");
    const start = idStart(device);
    // The sensors of "dscalarm_2" are not those of "dscalarm"
    const others = keypadDevices(hass).map(simpleName).filter((name) => name !== device && name.startsWith(device)).map(idStart);
    return (id) => !others.some((other) => other.test(id)) && id.match(start)?.[1];
}

// Returns the settings that belong to the device. "sensors" has the kind of sensor of each option.
function findSettings(hass, config, sensors) {
    const device = simpleName(config.device);
    const devices = keypadDevices(hass);
    const match = deviceMatcher(hass, device);
    const partition = isBlank(config.partition) ? "1" : String(config.partition);
    const ids = Object.keys(hass.states).filter(match);

    const find = (kind) => {
        const domain = /^(line|beeps)/.test(kind) ? "sensor" : "binary_sensor";
        const words = new RegExp("(^|_)(" + SENSOR_NAMES[kind] + ")(_|$)");
        const found = [];
        for (const id of ids) {
            const name = match(id);
            if (!id.startsWith(domain + ".") || !words.test(name)) continue;
            const marker = name.match(/partition_(\d+)/) || name.match(/_(\d)$/);
            // The trouble and AC sensors can be for the whole panel
            if (marker ? marker[1] !== partition : partition !== "1" && kind !== "trouble" && kind !== "ac") continue;
            found.push({ id, score: (name.search(words) === 0 ? 0 : 2000) + (marker ? 0 : 1000) + name.length });
        }
        found.sort((a, b) => a.score - b.score);
        // A name that does not exist shows as "Not connected" or as a question mark
        return found[0]?.id ?? `${domain}.${device}_${kind}_partition_${partition}`;
    };

    const result = { service_type: "esphome", partition: partition };
    if (!isMqtt(config)) result.service = (devices.find((name) => simpleName(name) === device) ?? device) + KEYPRESS;
    for (const option in sensors) result[option] = find(sensors[option]);
    return result;
}

function fillBlanks(config, settings) {
    const result = { ...config };
    for (const name in settings) if (isBlank(config[name])) result[name] = settings[name];
    return result;
}

// Adds the default options that are missing, except those that "skip" matches
function addDefaults(config, defaults, skip) {
    const result = { ...config };
    for (const name in defaults) if (config[name] == null && !skip.some((names) => names.test(name))) result[name] = defaults[name];
    return result;
}

function checkConfig(config) {
    // Only the topic of mqtt can't be found from the device
    const needed = isBlank(config.device) ? ["disp_line1", "disp_line2", "service_type", "service"] :
        isMqtt(config) ? ["service"] : [];
    for (const name of needed)
        if (isBlank(config[name])) throw new Error(`You need to define ${name}` + (needed.length > 1 ? ", or a device" : ""));
}

// A list of the keypads, that also accepts another name
function deviceField(hass) {
    const options = keypadDevices(hass);
    return { name: "device", selector: options.length ? { select: { options, custom_value: true, mode: "dropdown" } } : { text: {} } };
}

// Home Assistant only loads its form when an editor needs it, so open the one of a standard card
async function loadForm() {
    if (customElements.get("ha-form")) return true;
    try {
        const helpers = await window.loadCardHelpers();
        const card = await helpers.createCardElement({ type: "button" });
        await card.constructor.getConfigElement();
    } catch (error) {
        console.warn("The editor can't show what was found from the device", error);
    }
    return Boolean(customElements.get("ha-form"));
}

// The visual editor. It shows what was found from the device, but only saves what is different from that.
class KeypadEditor extends HTMLElement {
    setConfig(config) {
        this._config = this.card.withDefaults(config);
        this._show();
    }

    set hass(hass) {
        this._hass = hass;
        this._show();
    }

    _find(config) {
        return isBlank(config.device) ? {} : findSettings(this._hass, config, this.card.deviceSensors(config));
    }

    _show() {
        if (!this._config || !this._hass) return;
        if (!this._form) {
            this._form = document.createElement("ha-form");
            const { schema, ...texts } = this.card.getConfigForm(this._hass);
            this._fields = schema;
            Object.assign(this._form, texts);
            this._form.addEventListener("value-changed", (e) => this._changed(e));
            this.append(this._form);
        }
        this._form.hass = this._hass;
        const found = this._find(this._config);
        const data = fillBlanks(this._config, found);
        // Leave the field empty that is being typed in, and the ones of sensors that were not found
        if (this._typing) delete data[this._typing];
        for (const name in data)
            if (isBlank(this._config[name]) && /^(binary_)?sensor\./.test(data[name]) && !this._hass.states[data[name]]) delete data[name];
        this._limitLists(found);
        const text = JSON.stringify(data);
        if (text === this._shown) return;
        this._shown = text;
        this._form.data = data;
    }

    // Only lists the sensors of the device: those with its name, and renamed ones that Home Assistant knows are part of it
    _limitLists(found) {
        const { states, entities } = this._hass;
        const match = isBlank(this._config.device) ? () => false : deviceMatcher(this._hass, simpleName(this._config.device));
        const parts = new Set(Object.values(found).map((id) => entities?.[id]?.device_id).filter(Boolean));
        const ids = Object.keys(states).filter((id) => /^(binary_)?sensor\./.test(id) && (match(id) || parts.has(entities?.[id]?.device_id)));
        const limit = (item) => {
            if (item.schema) return { ...item, schema: item.schema.map(limit) };
            const entity = item.selector?.entity;
            if (!entity) return item;
            // Keep the whole list if the device has no sensor of this type
            const list = ids.filter((id) => [entity.filter.domain].flat().includes(id.split(".")[0]));
            if (!list.length) return item;
            const own = this._config[item.name];
            if (!isBlank(own) && !list.includes(own)) list.push(own);
            return { ...item, selector: { entity: { ...entity, include_entities: list } } };
        };
        const schema = this._fields.map(limit);
        const text = JSON.stringify(schema);
        if (text === this._schema) return;
        this._schema = text;
        this._form.schema = schema;
    }

    _changed(e) {
        e.stopPropagation();
        // The code fields of Home Assistant also send the value that they were given
        if (JSON.stringify(e.detail.value) === this._shown) return;
        let config = { ...e.detail.value };
        const removeFound = (found) => {
            for (const name in found)
                if (isBlank(config[name]) || name !== "partition" && config[name] === found[name]) delete config[name];
        };
        removeFound(this._find(this._config));
        config = this.card.withDefaults(config);
        removeFound(this._find(config));
        const before = JSON.parse(this._shown);
        this._typing = ["partition", "service", "service_type"].find((name) => isBlank(config[name]) && name in before && isBlank(e.detail.value[name]));
        this._config = config;
        this._shown = "";
        this._show();
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
    }
}

const KEY_NAMES = { f: "Fire", a: "Alert", p: "Panic", s: "Stay", w: "Away", c: "Chime", r: "Reset", x: "Exit" };

class AlarmKeypadCard extends LitElement {

  _line1=""
  _line2=""
  _beeps=0
  
  _styleNames=[];
  _rendered=false;
  _soundCount=0;
  _hint="";

  render() {
    this._rendered=true;
    return html`
      <ha-card  header="${this._title}" color-scheme="${this._scheme}" style="--scale: ${this._scale};" >
<div class="flex-container">
  <div class="container"  >
          
      <div id="lcd_container">
        <div class="virtual_lcd">
          <div class="lcd_lines">
            <div id="first_line">${this._line1}</div>
            <div id="second_line">${this._line2}</div>
          </div>
          ${this._beeps ? html`<div id="beep_line" title="${this._beeps} beep(s)"><ha-icon icon="mdi:bell-ring"></ha-icon>${this._beeps}</div>` : ''}
          <div id="hint" role="status">${this._hint}</div>
        </div>
        <div class="status_icons">
          ${this._statusIcon("ready", "icon-check", "Ready", "var(--sensorok)")}
          ${this._statusIcon("armed", "icon-armed", "Armed", "var(--sensorarmed)")}
          ${this._config.sensor_chime ? this._statusIcon("chime", "icon-bell", "Chime", "var(--sensorok)") : ''}
          ${this._statusIcon("trouble", "icon-trouble", "System Trouble", "var(--sensortrouble)")}
          ${this._statusIcon("ac", "icon-ac", "AC Power", "var(--sensorok)")}
        </div>
      </div> <!-- lcd -->


      <div id="buttons_area">

        <div id="left_buttons">
 
          <div class="keypad_button_row">
            <button type="button" id="btn_<" class="btn btn-outline-dark keypad_button keypad_button_small" state="<"  @click="${this.setState}" title="<" >&lt;</button>
            <button type="button" id="btn_>" class="btn btn-outline-dark keypad_button keypad_button_small" state=">"  @click="${this.setState}" title=">" >&gt;</button>
          </div>
          <div class="keypad_button_row">
            <button type="button" id="btn_f" class="btn btn-outline-dark keypad_button keypad_button_slim keypad_button_fire hold" state="f"  @pointerdown="${this.holdState}" @keydown="${this.holdState}" @contextmenu="${this.noMenu}" title="Fire: hold for 2 seconds">
          <i class="keypad-icon icon-flame" ></i>
          </button>
          </div>
          <div class="keypad_button_row">
            <button type="button" id="btn_a" class="btn btn-outline-dark keypad_button keypad_button_slim keypad_button_alert hold" state="a"  @pointerdown="${this.holdState}" @keydown="${this.holdState}" @contextmenu="${this.noMenu}" title="Alert: hold for 2 seconds">
            <i class="keypad-icon icon-alert" ></i>
          </button>
          </div>
          <div class="keypad_button_row">
            <button type="button" id="btn_p" class="btn btn-outline-dark keypad_button keypad_button_slim keypad_button_panic hold" state="p"  @pointerdown="${this.holdState}" @keydown="${this.holdState}" @contextmenu="${this.noMenu}" title="Panic: hold for 2 seconds">
            <i class="keypad-icon icon-thief" ></i>
          </button>
           </div>
       </div> <!-- left buttons -->

        <div id="keypad_container">
          <div class="keypad_button_row">
            <button type="button" id="btn_1" class="btn btn-outline-dark keypad_button keypad_button_pad" state="1"  @click="${this.setState}" title="1">1<div class="keypad_cmd_text">${this._text_1}</div></button>
            <button type="button" id="btn_2" class="btn btn-outline-dark keypad_button keypad_button_pad" state="2"  @click="${this.setState}" title="2">2<div class="keypad_cmd_text">${this._text_2}</div></button>
            <button type="button" id="btn_3" class="btn btn-outline-dark keypad_button keypad_button_pad" state="3"  @click="${this.setState}" title="3">3<div class="keypad_cmd_text">${this._text_3}</div></button>
          </div>
          <div class="keypad_button_row">
            <button type="button" id="btn_4" class="btn btn-outline-dark keypad_button keypad_button_pad" state="4"  @click="${this.setState}" title="4">4<div class="keypad_cmd_text">${this._text_4}</div></button>
            <button type="button" id="btn_5" class="btn btn-outline-dark keypad_button keypad_button_pad" state="5"  @click="${this.setState}" title="5">5<div class="keypad_cmd_text">${this._text_5}</div></button>
            <button type="button" id="btn_6" class="btn btn-outline-dark keypad_button keypad_button_pad" state="6"  @click="${this.setState}" title="6">6<div class="keypad_cmd_text">${this._text_6}</div></button>
          </div>
          <div class="keypad_button_row">
            <button type="button" id="btn_7" class="btn btn-outline-dark keypad_button keypad_button_pad" state="7"  @click="${this.setState}" title="7">7<div class="keypad_cmd_text">${this._text_7}</div></button>
            <button type="button" id="btn_8" class="btn btn-outline-dark keypad_button keypad_button_pad" state="8"  @click="${this.setState}" title="8">8<div class="keypad_cmd_text">${this._text_8}</div></button>
            <button type="button" id="btn_9" class="btn btn-outline-dark keypad_button keypad_button_pad" state="9"  @click="${this.setState}" title="9">9<div class="keypad_cmd_text">${this._text_9}</div></button>
          </div>
          <div class="keypad_button_row">
            <button type="button" id="btn_*" class="btn btn-outline-dark keypad_button keypad_button_pad" state="*"  @click="${this.setState}" title="*"><i class="keypad-icon icon-star"></i><div class="keypad_cmd_text">${this._text_star}</div></button>
            <button type="button" id="btn_0" class="btn btn-outline-dark keypad_button keypad_button_pad" state="0"  @click="${this.setState}" title="0">0<div class="keypad_cmd_text">${this._text_0}</div></button>
            <button type="button" id="btn_#" class="btn btn-outline-dark keypad_button keypad_button_pad"  state="#"  @click="${this.setState}" title="#">#<div class="keypad_cmd_text">${this._text_pound}</div></button>
          </div>
        </div> <!-- keypad -->


        <div id="right_buttons">
          ${this._commandButton("s", "stay_away", this._text_stay)}
          ${this._commandButton("w", "stay_empty", this._text_away)}
          ${this._commandButton("c", "bell")}
          ${this._commandButton("r", "refresh")}
          ${this._commandButton("x", "exit")}
        </div> <!-- right -->

     </div> <!-- buttons -->
    </div> <!-- container -->
</div> <!-- flex_container -->
    </ha-card>
    ${this._soundPath ? html`
      <audio id="exitsound1" loop src="${this._soundPath}/1_beep.mp3"></audio>
      <audio id="exitsound2" loop src="${this._soundPath}/2_beeps.mp3"></audio>
      <audio id="chime" src="${this._soundPath}/3_beeps.mp3"></audio>` : ''}
    `;

  }

  _commandButton(key, icon, text) {
    const name = KEY_NAMES[key];
    const id = name.toLowerCase();
    const hold = (this._config["hold_" + id] ?? true) && this["_cmd_" + id] !== "";
    return html`
          <div class="keypad_button_row">
            <button type="button" id="btn_${key}" class="btn btn-outline-dark keypad_button keypad_button_control${hold ? " hold" : ""}" state="${key}"
              title="${name}${hold ? ": hold for 2 seconds" : ""}" @click="${hold ? null : this.setState}"
              @pointerdown="${hold ? this.holdState : null}" @keydown="${hold ? this.holdState : null}" @contextmenu="${hold ? this.noMenu : null}">
              <i class="keypad-icon icon-${icon}"></i>${text !== undefined ? html`<div class="keypad_cmd_text">${text}</div>` : ''}
            </button>
          </div>`;
  }

  // Shows a question mark while there is no data, so that an offline panel does not look disarmed
  _statusIcon(name, icon, title, color) {
    const sensor = this["_sensor_" + name];
    const noData = this._config["sensor_" + name] && this._hasNoData(sensor);
    const on = !noData && sensor && (sensor.state.toLowerCase() == "on" || sensor.state == "1");
    return html`<i class="keypad-icon ${noData ? "no-data" : icon}" id="${name}_icon" title="${title}${noData ? ": no data" : ""}"
            style="color: ${on ? color : "var(--sensoroff)"};"></i>`;
  }

  _hasNoData(sensor) {
    return !sensor || sensor.state == "unavailable" || sensor.state == "unknown";
  }

 
  static get properties() {

    return {
        _config: Object,
        _title: String,
        _scheme: String,
        _kpdline1: {
          type: Object,
        },
        _kpdline2: {
          type: Object,
        },
        _kpdbeep: {
          type: Object,            
        },
        _kpdsetting: {
          type: Object,            
        },
        _sensor_ready: {
          type: Object,            
        },
        _sensor_armed: {
          type: Object,            
        },
        _sensor_chime: {
          type: Object,            
        },
        _sensor_trouble: {
          type: Object,            
        },
        _sensor_ac: {
          type: Object,            
        },

    };
  }


  setConfig(config) {
      checkConfig(config);
//      if (!config.sensor_ready) throw new Error('You need to define sensor_ready');
//      if (!config.sensor_armed) throw new Error('You need to define sensor_armed');
//      if (!config.sensor_trouble) throw new Error('You need to define sensor_trouble');
//      if (!config.sensor_ac) throw new Error('You need to define sensor_ac');

      this._config=this._userConfig=AlarmKeypadCard.withDefaults(config);
      this._title=config.title;
      this._kpdservicetype= config.service_type;
      this._kpdservice= config.service;
      this._scale=config.scale!=null?config.scale:"1";   
      this._cmd_stay=config.cmd_stay!=null?config.cmd_stay:"S";
      this._cmd_away=config.cmd_away!=null?config.cmd_away:"W"; 
      this._cmd_chime=config.cmd_chime!=null?config.cmd_chime:"C";
      this._cmd_reset=config.cmd_reset!=null?config.cmd_reset:"R";  
      this._cmd_exit=config.cmd_exit!=null?config.cmd_exit:"X"; 
      this._cmd_fire=config.cmd_fire!=null?config.cmd_fire:"F"; 
      this._cmd_alert=config.cmd_alert!=null?config.cmd_alert:"A"; 
      this._cmd_panic=config.cmd_panic!=null?config.cmd_panic:"P";      
      this._key_left=(config.key_left != null)?config.key_left:"<";
      this._key_right=(config.key_right != null)?config.key_right:">";
      this._partition=(config.partition != null)?config.partition:""; 
      this._key_0=(config.key_0 != null)?config.key_0:"0";
      this._key_1=(config.key_1 != null)?config.key_1:"1";
      this._key_2=(config.key_2 != null)?config.key_2:"2";
      this._key_3=(config.key_3 != null)?config.key_3:"3";
      this._key_4=(config.key_4 != null)?config.key_4:"4";
      this._key_5=(config.key_5 != null)?config.key_5:"5";
      this._key_6=(config.key_6 != null)?config.key_6:"6";
      this._key_7=(config.key_7 != null)?config.key_7:"7";
      this._key_8=(config.key_8 != null)?config.key_8:"8";
      this._key_9=(config.key_9 != null)?config.key_9:"9"; 
      this._key_star=(config.key_star != null)?config.key_star:"*";
      this._key_pound=(config.key_pound != null)?config.key_pound:"#";
      this._text_0=(config.text_0 != null)?config.text_0:"\u00a0";
      this._text_1=(config.text_1 != null)?config.text_1:"BYPASS";
      this._text_2=(config.text_2 != null)?config.text_2:"SERV";
      this._text_3=(config.text_3 != null)?config.text_3:"ALARMS";
      this._text_4=(config.text_4 != null)?config.text_4:"CHIME";
      this._text_5=(config.text_5 != null)?config.text_5:"CODES";
      this._text_6=(config.text_6 != null)?config.text_6:"FUNC";
      this._text_7=(config.text_7 != null)?config.text_7:"OUTP";
      this._text_8=(config.text_8 != null)?config.text_8:"PROG";
      this._text_9=(config.text_9 != null)?config.text_9:"NIGHT";         
      this._text_star=(config.text_star != null)?config.text_star:"SELECT";
      this._text_pound=(config.text_pound != null)?config.text_pound:"ENTER";
      this._text_stay=(config.text_stay != null)?config.text_stay:"STAY";
      this._text_away=(config.text_away != null)?config.text_away:"AWAY";
      this._vibrate=(config.vibration_duration != null)?config.vibration_duration:5;
      this._sound=(config.sound != null)?config.sound:true;
      this._soundVolume=(config.sound_volume != null)?Number(config.sound_volume):100;
      this._soundPath=config.sound_path;

      for (const name of this._styleNames) this.style.removeProperty(name);
      this._styleNames = Object.keys(config.style || {}).filter((name) => config.style[name] != null);
      for (const name of this._styleNames) this.style.setProperty(name, String(config.style[name]).replace(/;/g, ''));
      if (this._hass) {
        this.hass = this._hass;
      }
   }


  displayChanged() {
    this._line1 = this._hasNoData(this._kpdline1) ? "Not connected" : this._translate(this._kpdline1.state);
    this._line2 = this._hasNoData(this._kpdline2) ? "" : this._translate(this._kpdline2.state);
  }



  // Runs on every Home Assistant update, so sounds only change when the number of beeps does.
  beepChanged() {
    // "unavailable", "unknown" and a missing sensor count as no beeps
    const beeps = this._kpdbeep != undefined ? Number(this._kpdbeep.state) : 0;
    this._beeps = beeps > 0 ? beeps : 0;
    const count = this._sound && beeps > 0 ? beeps : 0;

    if (!this._rendered || count === this._soundCount) return;
    this.stopSounds();
    this._soundCount = count;
    if (count == 0) return;

    if (!this._soundPath) return setBeeps(this, count, this._soundVolume >= 0 ? this._soundVolume : 100);

    const id = count == 1 ? "exitsound1" : count == 2 ? "exitsound2" : "chime";
    const sound = this.shadowRoot.getElementById(id);
    if (!sound) {
        this._soundCount = 0; // sound_path was just set: try again on the next update
        return;
    }
    sound.volume = this._soundVolume >= 0 && this._soundVolume <= 100 ? this._soundVolume / 100 : 1;
    const promise = sound.play();
    if (promise !== undefined) {
        promise.catch(error => {
            // The browser blocks sound until the page is used: try again on the next update
            if (error.name != "NotAllowedError" || this._soundCount !== count) return;
            this._soundCount = 0;
            if (!this._soundWarned) console.warn('Sound auto play not enabled, check browser settings');
            this._soundWarned = true;
        });
    }
  }

  stopSounds() {
    setBeeps(this, 0, 0);
    for (const id of ["exitsound1", "exitsound2", "chime"]) {
        const sound = this.shadowRoot.getElementById(id);
        if (!sound) continue;
        sound.pause();
        sound.currentTime = 0;
    }
    this._soundCount = 0;
  }

  firstUpdated() {
    this.beepChanged();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._rendered) this.stopSounds();
  }

  // Looks for the action and the sensors again when the devices of Home Assistant changed
  _useDevice(hass) {
    const c = this._userConfig;
    if (isBlank(c.device)) return;
    const seen = [c, hass.services, hass.entities, Object.keys(hass.states).length];
    if (seen.every((value, i) => value === this._seen?.[i])) return;
    this._seen = seen;
    this._config = fillBlanks(c, findSettings(hass, c, AlarmKeypadCard.deviceSensors()));
    this._kpdservicetype = this._config.service_type;
    this._kpdservice = this._config.service;
    this._partition = this._config.partition;
    this.requestUpdate();
  }

  static deviceSensors() {
    const sensors = { disp_line1: "line1", disp_line2: "line2", beep: "beeps" };
    for (const kind of ["ready", "armed", "trouble", "ac"]) sensors["sensor_" + kind] = kind;
    return sensors;
  }

  set hass(hass) {
    this._hass = hass;
    this._useDevice(hass);
    this._scheme=hass.themes?.darkMode?"dark":"light";
    this._kpdline1 = this._hass.states[this._config.disp_line1];
    this._kpdline2 = this._hass.states[this._config.disp_line2];
    this._kpdbeep = this._hass.states[this._config.beep];
    this._sensor_ready=this._hass.states[this._config.sensor_ready]; 
    this._sensor_armed = this._hass.states[this._config.sensor_armed];    
    this._sensor_chime = this._hass.states[this._config.sensor_chime]; 
    this._sensor_trouble = this._hass.states[this._config.sensor_trouble]; 
    this._sensor_ac = this._hass.states[this._config.sensor_ac]; 
    this.displayChanged();
    this.beepChanged() ;


}

  _translate(text) {
    return text.replace(/è/g, '░').replace(/é/g, '▓');
  }

  stopPropagation(e) {
      e.stopPropagation();
  }


  // The emergency keys must always be held, so that a stray tap does nothing
  holdState(e) {
    const button = e.currentTarget;
    const name = KEY_NAMES[button.getAttribute("state")];
    holdKey(e, name, (text) => this._showHint(text), () => this.setState({ currentTarget: button }));
  }

  _showHint(text) {
    this._hint = text;
    this.requestUpdate();
    clearTimeout(this._hintTimer);
    if (text) this._hintTimer = setTimeout(() => this._showHint(""), 4000);
  }

  // A long press must not open the menu of the browser
  noMenu(e) {
    e.preventDefault();
  }

_isObject(obj) {
  return obj === Object(obj);
}

  setState(e) {
  
     var key=e.currentTarget.getAttribute('state');
      if (key==null|| key == "") return;
     switch (key) {
         case 's': key=this._cmd_stay; break;
         case 'w': key=this._cmd_away; break;
         case 'r': key=this._cmd_reset; break;
         case 'x': key=this._cmd_exit; break;  
         case 'c': key=this._cmd_chime; break;  
         case 'a': key=this._cmd_alert; break;  
         case 'f': key=this._cmd_fire; break; 
         case 'p': key=this._cmd_panic; break; 

        case '0': key = this._key_0; break;
        case '1': key = this._key_1; break;
        case '2': key = this._key_2; break;
        case '3': key = this._key_3; break;
        case '4': key = this._key_4; break;
        case '5': key = this._key_5; break;
        case '6': key = this._key_6; break;
        case '7': key = this._key_7; break;
        case '8': key = this._key_8; break;
        case '9': key = this._key_9; break;
        case '*': key = this._key_star; break;
        case '#': key = this._key_pound; break;
        case '>': key=this._key_right;break;
        case '<': key=this._key_left;break;
        default: return;
         
     }
     if (key == "") return;
     this.vibrate();
     if (!this._isObject(key)) {
        key={'keys':key};
        // A number, because the firmware ignores a partition in quotes when it is sent with MQTT
        if (this._partition !== "")
            key.partition=isNaN(this._partition)?this._partition:Number(this._partition);
     }
     if (this._kpdservicetype.toLowerCase()=="mqtt")
        this._hass.callService("mqtt","publish",{'topic':this._kpdservice,'payload':JSON.stringify(key)});
     else
        this._hass.callService(this._kpdservicetype,this._kpdservice,key);
  }

  vibrate() {
     if (!this._vibrate) return;
     if ('vibrate' in navigator) navigator.vibrate(this._vibrate);
     // iPhones and iPads can't do that, but the Home Assistant app listens to this event
     else window.dispatchEvent(new CustomEvent("haptic", { detail: "light" }));
  }

  // In units of 50 pixels
  getCardSize() {
      return this._title ? 9 : 8;
  }

  // Without an element, Home Assistant makes a simple editor from getConfigForm
  static async getConfigElement() {
    return await loadForm() ? document.createElement("alarm-keypad-card-dsc-editor") : undefined;
  }

  // The fields of the visual editor
  static getConfigForm(hass = document.querySelector("home-assistant")?.hass) {
    const entity = (name, domain) => ({ name, selector: { entity: { filter: { domain } } } });
    const text = (name) => ({ name, selector: { text: {} } });
    const number = (name, min, max, step, unit) =>
      ({ name, selector: { number: { min, max, step, mode: "box", unit_of_measurement: unit } } });
    const section = (title, schema) => ({ type: "expandable", name: "", flatten: true, title, schema });
    const keys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "star", "pound", "stay", "away"];
    const holdKeys = ["stay", "away", "chime", "reset", "exit"];
    const status = ["binary_sensor", "sensor"];
    const labels = {
      device: "Device", disp_line1: "Display line 1", disp_line2: "Display line 2", beep: "Beeps",
      service_type: "Action domain (esphome or mqtt)", service: "Action name, or topic for mqtt",
      sensor_ready: "Ready sensor", sensor_armed: "Armed sensor", sensor_chime: "Chime sensor",
      sensor_trouble: "Trouble sensor", sensor_ac: "AC power sensor",
      sound: "Play beeps", sound_volume: "Beep volume", sound_path: "Folder of your own beep files",
      vibration_duration: "Vibration when a key is pressed", style: "Colors",
    };
    const helpers = {
      device: "Gives the sensors and the action below, unless you choose others",
      sensor_chime: "The chime icon is hidden without it", sound: "On unless you turn it off",
      sound_path: "Only needed to use your own 1_beep.mp3, 2_beeps.mp3 and 3_beeps.mp3", vibration_duration: "0 turns it off",
    };
    return {
      schema: [
        text("title"),
        deviceField(hass),
        text("partition"),
        section("Display, beeps and action", [
          entity("disp_line1", "sensor"),
          entity("disp_line2", "sensor"),
          entity("beep", "sensor"),
          text("service_type"),
          text("service"),
        ]),
        section("Status icons", ["ready", "armed", "chime", "trouble", "ac"].map((name) => entity("sensor_" + name, status))),
        section("Sound and vibration", [
          { name: "sound", selector: { boolean: {} } }, number("sound_volume", 0, 100, 5, "%"), text("sound_path"),
          number("vibration_duration", 0, 500, 5, "ms"),
        ]),
        section("Keys that must be held for 2 seconds", holdKeys.map((name) => ({ name: "hold_" + name, selector: { boolean: {} } }))),
        section("Text under the keys", keys.map((name) => text("text_" + name))),
        section("Size and colors", [number("scale", 0.3, 3, 0.05), { name: "style", selector: { object: {} } }]),
      ],
      computeLabel: (item) => labels[item.name] || item.title ||
        (item.name.startsWith("text_") ? "Key " + item.name.slice(5) : item.name.startsWith("hold_") ? "Hold " + item.name.slice(5) : item.name.charAt(0).toUpperCase() + item.name.slice(1)),
      computeHelper: (item) => helpers[item.name] ?? (item.name.startsWith("hold_") ? "On unless you turn it off" : undefined),
    };
  }



  // Shows the defaults in the editor of a card with only a device
  static withDefaults(config) {
    return isBlank(config.device) ? config : addDefaults(config, this.getStubConfig(), [/^(title|device|partition|style)$/]);
  }

static getStubConfig(hass) {
    const devices = keypadDevices(hass);
    const device = devices.find((name) => name.includes("dsc")) || devices[0] || "dscalarm";

    return {

title: "DSC Alarm",
device: device,
partition: "1",
text_1: "BYPASS",
text_2: "SERV",
text_3: "ALARMS",
text_4: "CHIME",
text_5: "CODES",
text_6: "FUNC",
text_7: "OUTP",
text_8: "PROG",
text_9: "NIGHT",
text_star: "SELECT",
text_pound: "ENTER",
text_stay: "STAY",
text_away: "AWAY",
hold_stay: true,
hold_away: true,
hold_chime: true,
hold_reset: true,
hold_exit: true,
sound: true,
sound_volume: 100,
vibration_duration: 5,
style: {
    "--buttonbgcolordark": "#252525",
    "--buttontextcolordark": "#03a9f4",
    "--lcdbgcolordark": "#859c99",
    "--lcdtextcolordark": "#000",
    "--sensoroffcolordark": "#8a8a8a",
    "--bordercolordark": "#333",
    "--buttonhovercolordark": "#444",
    "--buttonactivecolordark": "#555",
    "--buttonfocuscolordark": "#454545",
    "--buttonbgcolorlight": "#d9dcdf",
    "--buttontextcolorlight": "#000",
    "--lcdbgcolorlight": "#859c99",
    "--lcdtextcolorlight": "#000",
    "--sensoroffcolorlight": "#767676",
    "--bordercolorlight": "#bbb",
    "--buttonhovercolorlight": "#c0c0c0",
    "--buttonactivecolorlight": "#d0d0d0",
    "--buttonfocuscolorlight": "#c5c5c5"
    }

    };
  }


static styles = [css`
/* The style names shared with alarm-keypad-card are tried first, then the older names of this card */
ha-card[color-scheme="light"] {
--maingrpbgcolor: var(--maingrpbgcolorlight,var(--card-background-color));
--containerbordercolor: var(--containerborderlight,var(--card-background-color));
--buttonbgcolor: var(--buttonbgcolorlight,#d9dcdf);
--buttontextcolor: var(--buttontextcolorlight, var(--primary-text-color));
--lcdbgcolor: var(--lcdbgcolorlight,#859c99);
--lcdtextcolor: var(--lcdtextcolorlight,#222); 
--sensoroff: var(--sensoroffcolorlight,var(--sensorofflight,#767676));
--sensorok: var(--sensorokcolorlight,#2e7d32);
--sensortrouble: var(--sensortroublecolorlight,#c77700);
--sensorarmed: var(--sensorarmedcolorlight,#d32f2f);
--bordercolor: var(--bordercolorlight,#bbb);
--hovercolor: var(--buttonhovercolorlight,var(--hovercolorlight,#c0c0c0));
--activecolor: var(--buttonactivecolorlight,var(--activecolorlight,#d0d0d0));
--focuscolor: var(--buttonfocuscolorlight,var(--focuscolorlight,#c5c5c5));

}
/*
           --lcdbg: var(--lcdbgcolordark,var(--input-fill-color));
           --lcdtext: var(--lcdtextcolordark,var(--primary-text-color));
           --buttonbg: var(--buttonbgcolordark,var(--input-fill-color));
           --buttontext: var(--buttontextcolordark,var(--primary-color));
           --sensorlabel: var(--sensorlabelcolordark,var(--accent-color));
           --sensoroff: var(--sensoroffcolordark,var(--disabled-text-color));
           --buttonhover: var(--buttonhovercolordark,var(--outline-hover-color));
           --buttonactive: var(--buttonactivecolordark,var(--secondary-text-color));
           --buttonfocus: var(--buttonfocuscolordark,var(--outline-color));
           --bordercolor: var(--bordercolordark,var(--disabled-color));
*/
ha-card[color-scheme="dark"] {
--maingrpbgcolor: var(--maingrpbgcolordark,var(--card-background-color));
--containerbordercolor: var(--containerborderdark,var(--card-background-color));
--buttonbgcolor: var(--buttonbgcolordark,#252525);
--buttontextcolor: var(--buttontextcolordark,#03a9f4);
--lcdbgcolor: var(--lcdbgcolordark,#859c99);
--lcdtextcolor: var(--lcdtextcolordark,#222);
--sensoroff: var(--sensoroffcolordark,var(--sensoroffdark,#8a8a8a));
--sensorok: var(--sensorokcolordark,#4cd964);
--sensortrouble: var(--sensortroublecolordark,#ffa726);
--sensorarmed: var(--sensorarmedcolordark,#ff5252);
--bordercolor: var(--bordercolordark,#333);
--hovercolor: var(--buttonhovercolordark,var(--hovercolordark,#444));
--activecolor: var(--buttonactivecolordark,var(--activecolordark,#555));
--focuscolor: var(--buttonfocuscolordark,var(--focuscolordark,#454545));


}

        :host {
           width: 100%;
           --mdc-icon-size: 16px;
       }

    ha-card {
          width: 100%;
          position: relative;
          font-size: var(--base-unit);
          padding-bottom: 16px;

}
      h2 {
        padding-left: 16px;
        text-align: left;
        font-family: "Arial";
    }

   


i.keypad-icon {
  /* use !important to prevent issues with browser extensions that change fonts */
  font-family: 'keypad_icons' !important;
  speak: none;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;

  /* Better Font Rendering =========== */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

i.keypad-icon.no-data {
  font-family: "Arial" !important;
  font-weight: bold;
  text-align: center;
}
.no-data:before {
  content: "?";
}
.icon-star:before {
  content: "\\e905";
 }
.icon-ac:before {
  content: "\\e90d";
}
.icon-trouble:before {
  content: "\\e90e";
}
.icon-armed:before {
  content: "\\e90f";
}
.icon-check:before {
  content: "\\e910";
}
.icon-thief:before {
  content: "\\e90b";
}
.icon-alert:before {
  content: "\\e90c";
}
.icon-sleep:before {
  content: "\\e90a";
}
.icon-bypass:before {
  content: "\\e909";
}
.icon-programming:before {
  content: "\\e908";
}
.icon-flame:before {
  content: "\\e907";
}
.icon-info:before {
  content: "\\e906";
}
.icon-stay_away:before {
  content: "\\e904";
}
.icon-stay_empty:before {
  content: "\\e903";
}
.icon-bell:before {
  content: "\\e900";
}
.icon-refresh:before {
  content: "\\e902";
}
.icon-exit:before {
  content: "\\e901";
}
    .flex-container {
            display: flex;
            justify-content: center;
            padding: 8px 8px 0;
            zoom: var(--scale);
      }

      .container {
        box-sizing: border-box;
        border: 1px solid var(--containerbordercolor);
        border-radius: 1em;
        padding: 4px;
        background-color: var(--maingrpbgcolor);
        width: 100%;
        max-width: 350px;
        container-type: inline-size;
      }

      div#lcd_container {
        margin-bottom: 12px;
        display: flex;
        gap: 8px;
      }

      div.virtual_lcd {
        flex: 1;
        min-width: 0;
        container-type: inline-size;
        position: relative;
        display: flex;
        align-items: center;
        background-color: var(--lcdbgcolor);
        color: var(--lcdtextcolor);
        border: 1px solid var(--bordercolor);
        border-radius: 8px;
        padding: 10px 0;
      }

        /* 16 character display: both lines share one left edge, sized to fit the lcd width */
        .lcd_lines {
          font-family: ui-monospace, "Roboto Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace;
          font-size: 1.1rem;
          font-size: clamp(0.7rem, 9.4cqi, 1.25rem);
          line-height: 1.5;
          width: max-content;
          min-width: 16ch;
          max-width: 100%;
          margin: 0 auto;
          overflow-x: auto;
          text-align: left;
        }
        .lcd_lines div {
          white-space: pre;
          height: 1.5em;
        }
        #beep_line {
          position: absolute;
          right: 8px;
          bottom: -9px;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 0 6px;
          height: 18px;
          border-radius: 9px;
          font-size: 0.7rem;
          font-weight: bold;
          background-color: #ffa726;
          color: #000;
          --mdc-icon-size: 12px;
        }

      div.status_icons {
        flex: none;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        gap: 4px;
      }

      /* three groups of keys that shrink with the card */
      div#buttons_area {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 3.2fr) minmax(0, 1fr);
        gap: 10px;
      }

      div#left_buttons,
      div#right_buttons,
      div#keypad_container {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      div.keypad_button_row {
        flex: 1;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 6px;
      }

      button.keypad_button {
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
        min-height: 44px;
        padding: 2px 0;
        overflow: hidden;
        border-radius: 1rem;
        background-color: var(--buttonbgcolor);
        border: 1px solid var(--bordercolor);
        color: var(--buttontextcolor);
        font-family: inherit;
        font-weight: bold;
        line-height: 1;
      }

      button.keypad_button_pad {
        font-size: 1.2rem;
      }

      button.keypad_button_small {
        font-size: 0.9rem;
        border-radius: 0.7rem;
      }

      /* only the icon has a color. The icon font has no bold, so an outline makes it thicker */
      .keypad_button_fire .keypad-icon,
      .keypad_button_panic .keypad-icon,
      .keypad_button_alert .keypad-icon {
        color: var(--sensorarmed);
        font-size: 1.2rem;
        -webkit-text-stroke: 0.8px currentColor;
      }

      .keypad_button_alert .keypad-icon {
        color: var(--sensortrouble);
      }

      /* fills up while the key is held */
      .hold {
        position: relative;
        isolation: isolate;
        touch-action: none;
        -webkit-touch-callout: none;
      }
      .hold::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0;
        background-color: var(--sensorarmed);
        opacity: 0.3;
        transform: scaleX(0);
        transform-origin: left;
      }
      /* the pressed color would hide the text */
      button.hold.holding {
        background-color: var(--buttonbgcolor);
      }
      .hold.holding::before {
        transform: none;
        transition: transform 2s linear;
      }
      #hint {
        position: absolute;
        left: 8px;
        bottom: -9px;
        padding: 0 8px;
        border-radius: 9px;
        font-size: 0.75rem;
        font-weight: bold;
        line-height: 18px;
        white-space: nowrap;
        background-color: #b71c1c;
        color: #fff;
      }
      #hint:empty {
        display: none;
      }
      .hold.keypad_button_alert::before {
        background-color: var(--sensortrouble);
      }

      .keypad_cmd_text {
        font-size: 10px;
        font-size: clamp(7px, 3.4cqi, 10px); /* smaller on narrow cards */
        font-weight: normal;
        margin-top: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      i.keypad-icon.icon-star {
        font-size: 0.9rem;
      }

      .btn{
        &:hover {
            background-color: var(--hovercolor);
          }
        &:focus {
            background-color: var(--focuscolor);
          }
        &:active {
            background-color: var(--activecolor);
          }
        }

/*boot strap css */
.btn {
  display: inline-block;
  font-weight: 400;
  text-align: center;
  white-space: nowrap;
  vertical-align: middle;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  padding: 0.375rem 0.75rem;
  font-size: 1rem;
  line-height: 1.5;
  border-radius: 0.25rem;
  transition: lscolor 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.btn:hover, .btn:focus {
  text-decoration: none;
}

.btn:focus, .btn.focus {
/*  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
*/
}

.btn.disabled, .btn:disabled {
  opacity: 0.65;
}

.btn:not(:disabled):not(.disabled) {
  cursor: pointer;
}

a.btn.disabled,
fieldset:disabled a.btn {
  pointer-events: none;
}


.btn-outline-dark:focus, .btn-outline-dark.focus {
 /* box-shadow: 0 0 0 0.2rem rgba(52, 58, 64, 0.5);*/
}


.btn-outline-dark.disabled, .btn-outline-dark:disabled {

  background-color: transparent;
}



.btn-outline-dark:not(:disabled):not(.disabled):active:focus, .btn-outline-dark:not(:disabled):not(.disabled).active:focus,
.show > .btn-outline-dark.dropdown-toggle:focus {
  box-shadow: 0 0 0 0.2rem rgba(52, 58, 64, 0.5);
}

`];

icons = css`
@font-face {
  /* Font data below from example project at: https://github.com/taligentx/dscKeybusInterface/tree/master/examples/esp32/VirtualKeypad-Web/data/fonts/ */
  font-family: 'keypad_icons';
    src: url(data:font/woff;charset=utf-8;base64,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Ih8IBAkEBQQECQQEBQQIBQMFBAQEBQQECAQJBAgECAgEAwQEBAQEAwQICAQDBAMIBAMDBA4DBAMEAwQDAwcDCQMDAwMJAwMDAwIDAwMSAgMCAwIFAgICAgICAwYBAgICAgEEAgECAwIBAgEBAQIBAQIBAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgEBAgEHAgIBAgIBAgICAgIBAgIGAwEDAgIDAgICAwIDAgMCCAMDAgMDAwMOAwMDAwQGAwMDBwQDAwMHBAQKAwQDDAcEAwQEBAMEBAQEBAQEAwQEBQQICAQIBAgEBQQECAUEBAQEBQQEBAUEBBEFBAQJCAUFBAQEEgkHBwYHBwYGBwYGBgUGBgULBAUEBAMDAwIDAgEBAQEBAQECAgIGAwQEBQUFBQYFBgUMBgcGBwcHBggHCAcHBwcGBwYGDAUGBQYFBQUFBAMEAwIDAgECAQECAQICAgMDAwQEBAUFCgYFBgYGBgYGBwcGBwi5AU8CBQgICAgICAH+bQURCAkICAYBAQECCAgICQkGA78BAgEBAQEBAQEBAQEBAQQBAQEBAgECAQECAgEEAQICAgMCAgIKAgIFAgICAwIDAgMPAwMDAgMDCQIDBgMEAgcDBAMDAwQDAwQDBAMDBwQEAwQDBAQDBAQEAxcEBAQEBAMEBAQEBQQEBAQEBAgFBAMFBAQFBAQEBQMFBAQFBAQFBAQECQUEBAQFBAUEBAQFDQQFBAQECQQFBAUEBAQFBAQFBAQFCAQFAwUEBAQEBQQEBQQIBAQECAQEBQMIBAQEBAQDBAQEBAQEAwcEBAQDBAcEAwMDBQMDBAYEAwMDBAMDAwMEAgQFBAYCAwYCAwMCAwMCAwMEAwIDAgIDBAICAgMCAgEEAgICAwIDAgIDAgEBAQMCAQIBAQEBAQEBAQIBAQEDAQEBAQEBAQEBAQEBAQECAQEBAQEBAgEBAwEEAQMCAwQCAgECAgICAgIEBQICAgMEAwICAwsCAwMCAwMDAgYECAQCAwMKAwMEAwMEAwMZBAMEAwQHBAQDBAQEBAsEBAQEBAMJBAMFCAQEBQMEBAQFBAUEAwUEBAUEBAQFBAQEBAUEBAQFBAUEBAUEBQQECQMEBQQJBAUEBAQFBAUEBAUEBQQEBAQFBAQEBQQEBAQFBAQFBAQEBBUEAwUEAwUEAwUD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) format('woff');
  font-weight: normal;
  font-style: normal;
}`;



  applyStylesToRoot() {
      const sheet = this.icons.styleSheet;
      if (!document.adoptedStyleSheets.includes(sheet)) {
        document.adoptedStyleSheets.push(sheet);
      }
  }

  createRenderRoot() {
    this.applyStylesToRoot();
    return super.createRenderRoot();
  }

} //class

if (!customElements.get('alarm-keypad-card-dsc')) customElements.define('alarm-keypad-card-dsc', AlarmKeypadCard);
if (!customElements.get('alarm-keypad-card-dsc-editor')) customElements.define('alarm-keypad-card-dsc-editor', class extends KeypadEditor { card = AlarmKeypadCard; });
window.customCards = window.customCards || [];
window.customCards.push({
    type: "alarm-keypad-card-dsc",
    name: "DSC Alarm Keypad Card",
    description: "Emulate a dsc alarm keypad",
    preview: true,
});
