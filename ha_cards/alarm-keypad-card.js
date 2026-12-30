console.info("%c  ALARM-KEYPAD-CARD %c v0.5.9 ", "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray");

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

const FUNCTION_KEYS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const HOLD_KEYS = ["A", "B", "C", "D"]; // must be held unless the configuration says otherwise
const DIGIT_KEYS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "#"];

// "*" and "#" are called "star" and "pound" in the configuration
const configName = (key) => ({ "*": "star", "#": "pound" })[key] || key;

const isOn = (sensor) => sensor.state.toLowerCase() == "on" || sensor.state == "1";
const hasNoData = (sensor) => !sensor || sensor.state == "unavailable" || sensor.state == "unknown";

// Shades of the usual status colors that are easy to see in both light and dark mode
const STATUS_COLORS = { green: "var(--sensorok)", red: "var(--sensorarmed)", orange: "var(--sensortrouble)" };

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

class AlarmKeypadCard extends LitElement {

    _rendered = false;
    _soundCount = 0;
    _beeps = 0;
    _watched = [];
    _styleNames = [];
    _hint = "";

    render() {
        if (!this._config) return nothing;
        this._rendered = true;
        const c = this._config;
        const functionColumn = this._column(["A", "B", "C", "D"], "H");
        return html`
            <ha-card header="${c.title}" color-scheme="${this._scheme}">
              <div id="zoom" class="flex-container" style="${c.scale != null ? "zoom: " + c.scale + ";" : ""}" @click="${this.stopPropagation}">
                ${c.title ? "" : html`<div class="separator"></div>`}
                <div class="keypad">
                  ${c.view_display ?? true ? html`
                    <div class="keypad_display">
                      <div class="lcd_lines">
                        <div id="display_line1">${this._line(c.disp_line1, "Not connected")}</div>
                        <div id="display_line2">${this._line(c.disp_line2, "")}</div>
                      </div>
                      ${this._beeps ? html`<div id="beep_line" title="${this._beeps} beep(s)"><ha-icon icon="mdi:bell-ring"></ha-icon>${this._beeps}</div>` : ''}
                      <div id="hint" role="status">${this._hint}</div>
                    </div>` : ""}
                  ${c.view_status ?? true ? this._statusRow(["A", "B", "C", "D"]) : ""}
                  ${c.view_status_2 ?? false ? this._statusRow(["E", "F", "G", "H"]) : ""}
                  ${c.view_pad ?? true ? html`
                    <div class="pad">
                      ${c.button_left ? functionColumn : ""}
                      ${this._column(["1", "4", "7", "*"], "E")}
                      ${this._column(["2", "5", "8", "0"], "F")}
                      ${this._column(["3", "6", "9", "#"], "G")}
                      ${c.button_left ? "" : functionColumn}
                    </div>` : ""}
                </div>
              </div>
            </ha-card>
            ${c.sound_path ? html`
              <audio id="exitsound1" loop src="${c.sound_path}/1_beep.mp3"></audio>
              <audio id="exitsound2" loop src="${c.sound_path}/2_beeps.mp3"></audio>
              <audio id="chime" src="${c.sound_path}/3_beeps.mp3"></audio>` : ""}
        `;
    }

    _statusRow(names) {
        return html`<div class="pad icon_row">${names.map((name) => this._status(name))}</div>`;
    }

    // The icon is a question mark while there is no data, so that an offline panel does not look disarmed
    _status(name) {
        const c = this._config;
        const id = c["sensor_" + name];
        const sensor = this._hass?.states[id];
        let icon = "";
        let color = "";
        let title = "";
        if (id && hasNoData(sensor)) {
            icon = "mdi:help-circle-outline";
            title = "No data";
        } else if (id && isOn(sensor)) {
            icon = c["status_" + name + "_on_icon"] ?? "mdi:check-circle-outline";
            color = c["status_" + name + "_color"] ?? "green";
            color = STATUS_COLORS[color] ?? color;
        } else if (id) {
            icon = c["status_" + name + "_off_icon"] ?? "mdi:circle-outline";
        }
        return html`
            <div class="mdc-button mdc-icon" style="color:${color};" title="${title}">
              <div class="icon-label">${c["status_" + name] ?? ""}</div>
              <ha-icon id="icon-${name.toLowerCase()}" icon="${icon}"></ha-icon>
            </div>`;
    }

    _column(keys, bottomKey) {
        const all = this._config.view_bottom ? [...keys, bottomKey] : keys;
        return html`<div>${all.map((key) => this._button(key))}</div>`;
    }

    _button(key) {
        const isFunction = FUNCTION_KEYS.includes(key);
        const label = isFunction ? this._config["button_" + key] ?? key : key;
        const hold = this._mustHold(key);
        return html`
            <button type="button" class="mdc-button mdc-button--outlined${isFunction ? "" : " digit"}${this._isDisabled(key) ? " disabled" : ""}${hold ? " hold" : ""}"
              state="${key}" title="${label}${hold ? ": hold for 2 seconds" : ""}" @click="${hold ? nothing : this.setState}"
              @pointerdown="${hold ? this.holdState : nothing}" @keydown="${hold ? this.holdState : nothing}" @contextmenu="${hold ? this.noMenu : nothing}"
              >${label}${isFunction ? "" : html`<div class="keypad_cmd_text">${this._config["text_" + configName(key)] ?? ""}</div>`}</button>`;
    }

    _isDisabled(key) {
        return FUNCTION_KEYS.includes(key) &&
            Boolean(this._config["button_disabled_" + key] || this._config["cmd_" + key] == "disabled");
    }

    // Only buttons that send something can be held
    _mustHold(key) {
        const c = this._config;
        const hold = c["hold_" + key] ?? (HOLD_KEYS.includes(key) && !c["confirm_" + key]);
        return Boolean(FUNCTION_KEYS.includes(key) && hold && c["cmd_" + key]) && !this._isDisabled(key);
    }

    _line(id, offlineText) {
        const sensor = this._hass?.states[id];
        if (hasNoData(sensor)) return offlineText;
        return sensor.state.replace(/[èé]/g, "e");
    }

    setConfig(config) {
        checkConfig(config);
        this._config = this._userConfig = AlarmKeypadCard.withDefaults(config);

        for (const name of this._styleNames) this.style.removeProperty(name);
        this._styleNames = Object.keys(config.style || {}).filter((name) => config.style[name] != null);
        for (const name of this._styleNames) this.style.setProperty(name, String(config.style[name]).replace(/;/g, ""));

        if (this._hass) this.hass = this._hass;
        this.requestUpdate();
    }

    // Looks for the action and the sensors again when the devices of Home Assistant changed
    _useDevice(hass) {
        const c = this._userConfig;
        if (isBlank(c.device)) return;
        const seen = [c, hass.services, hass.entities, Object.keys(hass.states).length];
        if (seen.every((value, i) => value === this._seen?.[i])) return;
        this._seen = seen;
        this._config = fillBlanks(c, findSettings(hass, c, AlarmKeypadCard.deviceSensors(c)));
        this.requestUpdate();
    }

    static deviceSensors(config) {
        const sensors = { disp_line1: "line1", disp_line2: "line2", beep: "beeps" };
        // The label of a status icon tells which sensor it needs
        for (const name of FUNCTION_KEYS) {
            const kind = String(config["status_" + name] ?? "").trim().toLowerCase();
            if (Object.hasOwn(SENSOR_NAMES, kind)) sensors["sensor_" + name] = kind;
        }
        return sensors;
    }

    // Runs on every Home Assistant update, so only render when something on the card changed
    set hass(hass) {
        this._hass = hass;
        this._useDevice(hass);
        const c = this._config;
        const ids = [c.disp_line1, c.disp_line2, c.beep, ...FUNCTION_KEYS.map((name) => c["sensor_" + name])];
        const scheme = hass.themes?.darkMode ? "dark" : "light";
        const watched = [scheme, ...ids.map((id) => hass.states[id])];
        if (watched.some((value, i) => value !== this._watched[i])) {
            this._watched = watched;
            this._scheme = scheme;
            this.requestUpdate();
        }
        this.beepChanged();
    }

    // Runs on every Home Assistant update, so sounds only change when the number of beeps does.
    beepChanged() {
        // "unavailable", "unknown" and a missing sensor count as no beeps
        const beeps = Number(this._hass?.states[this._config.beep]?.state);
        this._beeps = beeps > 0 ? beeps : 0;

        const count = this._config.sound ?? true ? this._beeps : 0;
        if (!this._rendered || count === this._soundCount) return;
        this.stopSounds();
        this._soundCount = count;
        if (count == 0) return;

        const volume = Number(this._config.sound_volume ?? 100);
        if (!this._config.sound_path) return setBeeps(this, count, volume >= 0 ? volume : 100);

        const sound = this.shadowRoot.getElementById(count == 1 ? "exitsound1" : count == 2 ? "exitsound2" : "chime");
        if (!sound) {
            this._soundCount = 0; // sound_path was just set: try again on the next update
            return;
        }
        sound.volume = volume >= 0 && volume <= 100 ? volume / 100 : 1;
        sound.play()?.catch((error) => {
            // The browser blocks sound until the page is used: try again on the next update
            if (error.name != "NotAllowedError" || this._soundCount !== count) return;
            this._soundCount = 0;
            if (!this._soundWarned) console.warn('Sound auto play not enabled, check browser settings');
            this._soundWarned = true;
        });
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
        if (this._rendered) this.beepChanged();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        if (this._rendered) this.stopSounds();
    }

    stopPropagation(e) {
        e.stopPropagation();
    }

    confirmState(name) {
        return confirm("Are you sure you want to trigger the " + name + " command");
    }

    vibrate() {
        const duration = this._config.vibration_duration ?? 5;
        if (!duration) return;
        if ('vibrate' in navigator) navigator.vibrate(duration);
        // iPhones and iPads can't do that, but the Home Assistant app listens to this event
        else window.dispatchEvent(new CustomEvent("haptic", { detail: "light" }));
    }

    // Holding a button takes the place of the confirmation
    holdState(e) {
        const button = e.currentTarget;
        const key = button.getAttribute('state');
        holdKey(e, this._config["button_" + key] || key, (text) => this._showHint(text), () => this.setState({ currentTarget: button }));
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

    setState(e) {
        const key = e.currentTarget.getAttribute('state');
        // The disabled style only blocks the mouse, not the keyboard
        if (this._isDisabled(key)) return;
        const c = this._config;
        const isFunction = FUNCTION_KEYS.includes(key);
        const command = isFunction ? c["cmd_" + key] : c["key_" + configName(key)];
        if (command == null || command == "") return;
        if (isFunction && c["confirm_" + key] && !this._mustHold(key) && !this.confirmState(c["button_" + key] ?? key)) return;
        this.vibrate();
        this._hass.callService(c.service_type, c.service, this._addPartition(command));
    }

    // A partition in the action data of a button is used before the one of the card
    _addPartition(command) {
        const partition = this._config.partition;
        if (isBlank(partition) || command.keys == null || !isBlank(command.partition)) return command;
        return { ...command, partition: isNaN(partition) ? partition : Number(partition) };
    }

    // In units of 50 pixels
    getCardSize() {
        const c = this._config;
        let height = 16;
        if (c.title) height += 76;
        if (c.view_display ?? true) height += 100;
        if (c.view_status ?? true) height += 48;
        if (c.view_status_2) height += 48;
        if (c.view_pad ?? true) height += c.view_bottom ? 260 : 208;
        return Math.ceil(height / 50);
    }

    // Without an element, Home Assistant makes a simple editor from getConfigForm
    static async getConfigElement() {
        return await loadForm() ? document.createElement("alarm-keypad-card-editor") : undefined;
    }

    // The fields of the visual editor. Buttons and keys can be any kind of service data, so those are edited as YAML.
    static getConfigForm(hass = document.querySelector("home-assistant")?.hass) {
        const entity = (name, domain) => ({ name, selector: { entity: { filter: { domain } } } });
        const text = (name) => ({ name, selector: { text: {} } });
        const toggle = (name) => ({ name, selector: { boolean: {} } });
        const number = (name, min, max, step, unit) =>
            ({ name, selector: { number: { min, max, step, mode: "box", unit_of_measurement: unit } } });
        const section = (title, schema) => ({ type: "expandable", name: "", flatten: true, title, schema });
        const labels = {
            device: "Device", partition: "Partition", disp_line1: "Display line 1", disp_line2: "Display line 2", beep: "Beeps",
            service_type: "Action domain (esphome or mqtt)", service: "Action name",
            view_display: "Show the display", view_status: "Show status icons A to D", view_status_2: "Show status icons E to H",
            view_pad: "Show the keypad", view_bottom: "Show the bottom row", button_left: "Function buttons on the left",
            sound: "Play beeps", sound_volume: "Beep volume", sound_path: "Folder of your own beep files",
            vibration_duration: "Vibration when a key is pressed", style: "Colors",
        };
        const helpers = {
            device: "Gives the sensors and the action below, unless you choose others",
            partition: "For the sensors that are found, and for keys without a partition in their action data",
            view_display: "On unless you turn it off", view_status: "On unless you turn it off",
            view_pad: "On unless you turn it off", sound: "On unless you turn it off",
            sound_path: "Only needed to use your own 1_beep.mp3, 2_beeps.mp3 and 3_beeps.mp3", vibration_duration: "0 turns it off",
        };
        for (const name of HOLD_KEYS) helpers["hold_" + name] = "On unless you turn it off or ask for confirmation";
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
                section("Layout", [
                    ...["view_display", "view_status", "view_status_2", "view_pad", "view_bottom", "button_left"].map(toggle),
                    number("scale", 0.3, 3, 0.05),
                ]),
                section("Sound and vibration", [
                    toggle("sound"), number("sound_volume", 0, 100, 5, "%"), text("sound_path"),
                    number("vibration_duration", 0, 500, 5, "ms"),
                ]),
                ...FUNCTION_KEYS.map((name) => section("Status icon " + name, [
                    text("status_" + name),
                    entity("sensor_" + name, ["binary_sensor", "sensor"]),
                    { name: "status_" + name + "_on_icon", selector: { icon: {} } },
                    { name: "status_" + name + "_off_icon", selector: { icon: {} } },
                    text("status_" + name + "_color"),
                ])),
                ...FUNCTION_KEYS.map((name) => section("Button " + name, [
                    text("button_" + name),
                    { name: "cmd_" + name, selector: { object: {} } },
                    toggle("confirm_" + name),
                    toggle("hold_" + name),
                    toggle("button_disabled_" + name),
                ])),
                section("Keys", DIGIT_KEYS.flatMap((key) => [
                    text("text_" + configName(key)),
                    { name: "key_" + configName(key), selector: { object: {} } },
                ])),
                section("Colors", [{ name: "style", selector: { object: {} } }]),
            ],
            computeLabel: (item) => {
                if (labels[item.name]) return labels[item.name];
                if (item.title) return item.title;
                let match;
                if ((match = item.name.match(/^status_(.)$/))) return "Label of icon " + match[1];
                if ((match = item.name.match(/^sensor_(.)$/))) return "Sensor of icon " + match[1];
                if ((match = item.name.match(/^status_(.)_(on|off)_icon$/))) return "Icon when " + match[2];
                if (/^status_._color$/.test(item.name)) return "Color when on";
                if ((match = item.name.match(/^button_(.)$/))) return "Label of button " + match[1];
                if ((match = item.name.match(/^cmd_(.)$/))) return "Action data of button " + match[1];
                if (/^confirm_/.test(item.name)) return "Ask for confirmation";
                if (/^hold_/.test(item.name)) return "Must be held for 2 seconds";
                if (/^button_disabled_/.test(item.name)) return "Disabled";
                if ((match = item.name.match(/^text_(.+)$/))) return "Text under key " + match[1];
                if ((match = item.name.match(/^key_(.+)$/))) return "Action data of key " + match[1];
                return item.name.charAt(0).toUpperCase() + item.name.slice(1);
            },
            computeHelper: (item) => helpers[item.name],
        };
    }

    // The configuration of a new card
    static getStubConfig(hass) {
        const devices = keypadDevices(hass);
        const device = devices.find((name) => name.includes("vista")) || devices[0] || "vistaalarm";
        const colors = {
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
            "--buttonfocuscolorlight": "#c5c5c5",
        };
        return { title: "Alarm Keypad", device: device, partition: "1", ...this.defaults(device), style: colors };
    }

    // With only a device, the card looks like a new one. A group of options that is partly there is left as it is.
    static withDefaults(config) {
        if (isBlank(config.device)) return config;
        const has = (names) => Object.keys(config).some((name) => names.test(name) && config[name] != null);
        const skip = [];
        if (has(/^(status|sensor)_[A-H]$/)) skip.push(/^(status_|view_status_2$)/);
        if (has(/^(button|cmd)_[A-H]$/)) skip.push(/^(button_[A-H]$|cmd_|button_disabled_|confirm_|hold_|view_bottom$)/);
        if (has(/^text_/)) skip.push(/^text_/);
        // The action data of mqtt has a topic, so there is no default for it
        if (isMqtt(config)) skip.push(/^(cmd_|key_)/);
        // Holding would take the place of the confirmation
        for (const name of FUNCTION_KEYS) if (config["confirm_" + name]) skip.push(new RegExp("^hold_" + name + "$"));
        return addDefaults(config, this.defaults(config.device), skip);
    }

    // The labels, buttons and keys of a DSC keypad if the name of the device says so, and else of a Vista one
    static defaults(device) {
        const isDsc = simpleName(device).includes("dsc");
        const config = {};
        const ready = { on_icon: "mdi:check-circle", off_icon: "mdi:circle-off-outline", color: "green" };
        const armed = { on_icon: "mdi:shield-lock", off_icon: "mdi:shield-off-outline", color: "red" };
        const trouble = { on_icon: "mdi:alert", off_icon: "mdi:triangle-outline", color: "orange" };
        const power = { on_icon: "mdi:power-plug", off_icon: "mdi:power-plug-off-outline", color: "green" };
        const status = isDsc ? {
            A: ["READY", ready],
            B: ["ARMED", armed],
            C: ["TROUBLE", trouble],
            D: ["AC", power],
        } : {
            A: ["AWAY", armed],
            B: ["STAY", armed],
            C: ["READY", ready],
            D: ["BYPASS", {}],
            E: ["TROUBLE", trouble],
            F: ["CHIME", {}],
        };
        for (const [name, [label, look]] of Object.entries(status)) {
            config["status_" + name] = label;
            for (const part in look) config["status_" + name + "_" + part] = look[part];
        }

        // The firmware adds the access code itself where one is needed
        const buttons = isDsc ?
            { A: ["STAY", "S"], B: ["AWAY", "W"], C: ["NIGHT", "N"], D: ["CHIME", "C"], F: ["<", "<"], G: [">", ">"] } :
            { A: ["STAY", "S"], B: ["AWAY", "W"], C: ["BP LIST", "Y"], D: ["BYPASS", "B"] };
        for (const name of FUNCTION_KEYS) {
            const [label, keys] = buttons[name] || [""];
            config["button_" + name] = label;
            if (keys) config["cmd_" + name] = { keys: keys };
            config["button_disabled_" + name] = !keys;
            config["confirm_" + name] = false;
            config["hold_" + name] = HOLD_KEYS.includes(name);
        }

        const texts = isDsc ?
            ["", "BYPASS", "SERV", "ALARMS", "CHIME", "CODES", "FUNC", "OUTP", "PROG", "NIGHT", "SELECT", "ENTER"] :
            ["", "OFF", "AWAY", "STAY", "MAX", "TEST", "BYPASS", "INSTANT", "CODE", "CHIME", "READY", ""];
        DIGIT_KEYS.forEach((key, i) => {
            config["text_" + configName(key)] = texts[i];
            config["key_" + configName(key)] = { keys: key };
        });

        return {
            ...config,
            view_display: true,
            view_status: true,
            view_status_2: !isDsc,
            view_pad: true,
            view_bottom: isDsc,
            button_left: false,
            scale: 1,
            sound: true,
            sound_volume: 100,
            vibration_duration: 5,
        };
    }

    static get styles() {
        return css`

        :host {
          display: inline-flex;
          outline: none;
          width: 100%;
          --mdc-icon-size: 18px;
        }

ha-card[color-scheme="dark"] {
           --lcdbg: var(--lcdbgcolordark,#859c99);
           --lcdtext: var(--lcdtextcolordark,#222);
           --buttonbg: var(--buttonbgcolordark,var(--input-fill-color));
           --buttontext: var(--buttontextcolordark,var(--primary-color));
           --sensorlabel: var(--sensorlabelcolordark);
           --sensoroff: var(--sensoroffcolordark,var(--sensoroffdark,#8a8a8a));
           --sensorok: var(--sensorokcolordark,#4cd964);
           --sensortrouble: var(--sensortroublecolordark,#ffa726);
           --sensorarmed: var(--sensorarmedcolordark,#ff5252);
           --buttonhover: var(--buttonhovercolordark,var(--hovercolordark,var(--outline-hover-color)));
           --buttonactive: var(--buttonactivecolordark,var(--activecolordark,var(--secondary-text-color)));
           --buttonfocus: var(--buttonfocuscolordark,var(--focuscolordark,var(--outline-color)));
           --bordercolor: var(--bordercolordark,var(--disabled-color));
}

ha-card[color-scheme="light"] {
           --lcdbg: var(--lcdbgcolorlight,#859c99);
           --lcdtext: var(--lcdtextcolorlight,#222);
           --buttonbg: var(--buttonbgcolorlight,var(--input-fill-color));
           --buttontext: var(--buttontextcolorlight,var(--primary-color));
           --sensorlabel: var(--sensorlabelcolorlight);
           --sensoroff: var(--sensoroffcolorlight,var(--sensorofflight,#767676));
           --sensorok: var(--sensorokcolorlight,#2e7d32);
           --sensortrouble: var(--sensortroublecolorlight,#c77700);
           --sensorarmed: var(--sensorarmedcolorlight,#d32f2f);
           --buttonhover: var(--buttonhovercolorlight,var(--hovercolorlight,var(--outline-hover-color)));
           --buttonactive: var(--buttonactivecolorlight,var(--activecolorlight,var(--secondary-text-color)));
           --buttonfocus: var(--buttonfocuscolorlight,var(--focuscolorlight,var(--outline-color)));
           --bordercolor:  var(--bordercolorlight,var(--disabled-color));
}

        ha-card {
          width: 100%;
          position: relative;
          font-size: var(--base-unit);
          padding-bottom: 16px;
        }

        .flex-container {
            display: flex;
            justify-content: center;
            box-sizing: border-box;
            width: 100%;
            padding: 8px 8px 0;
        }

        .keypad {
           width: 100%;
           max-width: 320px;
        }

        .keypad_display {
          container-type: inline-size;
          position: relative;
          background-color: var(--lcdbg);
          color: var(--lcdtext);
          border: 1px solid var(--bordercolor);
          border-radius: 10px;
          margin-bottom: 12px;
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

        /* equal columns that shrink with the card */
        .pad {
          display: grid;
          grid-auto-flow: column;
          grid-auto-columns: minmax(0, 1fr);
          gap: 8px;
        }

        .pad:not(.icon_row) > div {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .icon_row {
          margin-bottom: 12px;
        }

        .mdc-button {
          flex: none;
          display: flex;
          flex-direction: column;
          position: relative;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          width: 100%;
          min-width: 0;
          margin: 0;
          padding: 2px;
          border: none;
          border-radius: 4px;
          outline: none;
          overflow: hidden;
          vertical-align: middle;
          background-color: transparent;
          font-family: Roboto, sans-serif;
          font-size: .875rem;
          font-weight: 500;
          line-height: 1;
          text-transform: uppercase;
          -moz-osx-font-smoothing: grayscale;
          -webkit-font-smoothing: antialiased;
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
          -webkit-user-select: none;
          user-select: none;
        }

        .mdc-button:hover {
          cursor: pointer;
        }

        .mdc-button--outlined {
          min-height: 44px;
          border: 1px solid var(--bordercolor);
          color: var(--buttontext);
          background-color: var(--buttonbg);
          font-size: 0.8rem;
        }

        .mdc-button--outlined.digit {
          font-size: 1.2rem;
        }

        .mdc-button--outlined:hover {
          background-color: var(--buttonhover);
        }

        .mdc-button--outlined:focus {
          background-color: var(--buttonfocus);
        }

        .mdc-button--outlined:active {
          background-color: var(--buttonactive);
        }

        .mdc-button.disabled {
          border: 0px;
          background-color: transparent;
          cursor: default;
          pointer-events: none;
        }

        /* the label has the color of its icon unless sensorlabelcolor is set */
        .mdc-icon {
          gap: 4px;
          color: var(--sensoroff);
        }

        .mdc-icon:hover {
          cursor: default;
        }

        .icon-label {
          color: var(--sensorlabel, inherit);
          font-size: 10px;
          font-weight: normal;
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
          background-color: var(--buttonbg);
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

        .keypad_cmd_text {
          font-size: 10px;
          font-weight: normal;
          margin-top: 2px;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
    `;
    }
}

if (!customElements.get('alarm-keypad-card')) customElements.define('alarm-keypad-card', AlarmKeypadCard);
if (!customElements.get('alarm-keypad-card-editor')) customElements.define('alarm-keypad-card-editor', class extends KeypadEditor { card = AlarmKeypadCard; });

window.customCards = window.customCards || [];
window.customCards.push({
    type: "alarm-keypad-card",
    name: "Alarm Keypad Card",
    description: "Emulate a dsc or vista alarm keypad",
    preview: true,
});
