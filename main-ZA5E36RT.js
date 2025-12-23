import{a as eh,b as fv}from"./chunk-MZV6NHB3.js";import{a as te,b as Ye,c as oa}from"./chunk-IMPBB4AK.js";var th=null;var hv=1;var Fs=Symbol("SIGNAL");function Ze(n){let e=th;return th=n,e}function Hc(){return th}var ih={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function pv(n){if(!(Gc(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===hv)){if(!n.producerMustRecompute(n)&&!sh(n)){nh(n);return}n.producerRecomputeValue(n),nh(n)}}function nh(n){n.dirty=!1,n.lastCleanEpoch=hv}function rh(n){return n&&mv(n),Ze(n)}function mv(n){n.producersTail=void 0,n.recomputing=!0}function gv(n,e){Ze(e),n&&yv(n)}function yv(n){n.recomputing=!1;let e=n.producersTail,t=e!==void 0?e.nextProducer:n.producers;if(t!==void 0){if(Gc(n))do t=oh(t);while(t!==void 0);e!==void 0?e.nextProducer=void 0:n.producers=void 0}}function sh(n){for(let e=n.producers;e!==void 0;e=e.nextProducer){let t=e.producer,i=e.lastReadVersion;if(i!==t.version||(pv(t),i!==t.version))return!0}return!1}function zc(n){if(Gc(n)){let e=n.producers;for(;e!==void 0;)e=oh(e)}n.producers=void 0,n.producersTail=void 0,n.consumers=void 0,n.consumersTail=void 0}function oh(n){let e=n.producer,t=n.nextProducer,i=n.nextConsumer,r=n.prevConsumer;if(n.nextConsumer=void 0,n.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:e.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(e.consumers=i,!Gc(e)){let s=e.producers;for(;s!==void 0;)s=oh(s)}return t}function Gc(n){return n.consumerIsAlwaysLive||n.consumers!==void 0}function lS(){throw new Error}var uS=lS;function ah(n){uS=n}function Ve(n){return typeof n=="function"}function ks(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var Wc=ks(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function jr(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var Kt=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(Ve(i))try{i()}catch(s){e=s instanceof Wc?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{vv(s)}catch(o){e=e??[],o instanceof Wc?e=[...e,...o.errors]:e.push(o)}}if(e)throw new Wc(e)}}add(e){var t;if(e&&e!==this)if(this.closed)vv(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&jr(t,e)}remove(e){let{_finalizers:t}=this;t&&jr(t,e),e instanceof n&&e._removeParent(this)}};Kt.EMPTY=(()=>{let n=new Kt;return n.closed=!0,n})();var ch=Kt.EMPTY;function jc(n){return n instanceof Kt||n&&"closed"in n&&Ve(n.remove)&&Ve(n.add)&&Ve(n.unsubscribe)}function vv(n){Ve(n)?n():n.unsubscribe()}var oi={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Us={setTimeout(n,e,...t){let{delegate:i}=Us;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=Us;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function $c(n){Us.setTimeout(()=>{let{onUnhandledError:e}=oi;if(e)e(n);else throw n})}function lh(){}var _v=uh("C",void 0,void 0);function xv(n){return uh("E",void 0,n)}function bv(n){return uh("N",n,void 0)}function uh(n,e,t){return{kind:n,value:e,error:t}}var $r=null;function Bs(n){if(oi.useDeprecatedSynchronousErrorHandling){let e=!$r;if(e&&($r={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=$r;if($r=null,t)throw i}}else n()}function Ev(n){oi.useDeprecatedSynchronousErrorHandling&&$r&&($r.errorThrown=!0,$r.error=n)}var qr=class extends Kt{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,jc(e)&&e.add(this)):this.destination=hS}static create(e,t,i){return new ai(e,t,i)}next(e){this.isStopped?fh(bv(e),this):this._next(e)}error(e){this.isStopped?fh(xv(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?fh(_v,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},dS=Function.prototype.bind;function dh(n,e){return dS.call(n,e)}var hh=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){qc(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){qc(i)}else qc(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){qc(t)}}},ai=class extends qr{constructor(e,t,i){super();let r;if(Ve(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&oi.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&dh(e.next,s),error:e.error&&dh(e.error,s),complete:e.complete&&dh(e.complete,s)}):r=e}this.destination=new hh(r)}};function qc(n){oi.useDeprecatedSynchronousErrorHandling?Ev(n):$c(n)}function fS(n){throw n}function fh(n,e){let{onStoppedNotification:t}=oi;t&&Us.setTimeout(()=>t(n,e))}var hS={closed:!0,next:lh,error:fS,complete:lh};var Vs=typeof Symbol=="function"&&Symbol.observable||"@@observable";function rr(n){return n}function Mv(...n){return ph(n)}function ph(n){return n.length===0?rr:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var Qe=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=mS(t)?t:new ai(t,i,r);return Bs(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=Sv(i),new i((r,s)=>{let o=new ai({next:a=>{try{t(a)}catch(c){s(c),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[Vs](){return this}pipe(...t){return ph(t)(this)}toPromise(t){return t=Sv(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function Sv(n){var e;return(e=n??oi.Promise)!==null&&e!==void 0?e:Promise}function pS(n){return n&&Ve(n.next)&&Ve(n.error)&&Ve(n.complete)}function mS(n){return n&&n instanceof qr||pS(n)&&jc(n)}function gS(n){return Ve(n?.lift)}function Bt(n){return e=>{if(gS(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function dn(n,e,t,i,r){return new mh(n,e,t,i,r)}var mh=class extends qr{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(c){e.error(c)}}:super._next,this._error=r?function(a){try{r(a)}catch(c){e.error(c)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var wv=ks(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var In=(()=>{class n extends Qe{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new Xc(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new wv}next(t){Bs(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){Bs(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){Bs(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?ch:(this.currentObservers=null,s.push(t),new Kt(()=>{this.currentObservers=null,jr(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new Qe;return t.source=this,t}}return n.create=(e,t)=>new Xc(e,t),n})(),Xc=class extends In{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:ch}};var aa=class extends In{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};var ca={now(){return(ca.delegate||Date).now()},delegate:void 0};var Yc=class extends In{constructor(e=1/0,t=1/0,i=ca){super(),this._bufferSize=e,this._windowTime=t,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=t===1/0,this._bufferSize=Math.max(1,e),this._windowTime=Math.max(1,t)}next(e){let{isStopped:t,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:s,_windowTime:o}=this;t||(i.push(e),!r&&i.push(s.now()+o)),this._trimBuffer(),super.next(e)}_subscribe(e){this._throwIfClosed(),this._trimBuffer();let t=this._innerSubscribe(e),{_infiniteTimeWindow:i,_buffer:r}=this,s=r.slice();for(let o=0;o<s.length&&!e.closed;o+=i?1:2)e.next(s[o]);return this._checkFinalizedStatuses(e),t}_trimBuffer(){let{_bufferSize:e,_timestampProvider:t,_buffer:i,_infiniteTimeWindow:r}=this,s=(r?1:2)*e;if(e<1/0&&s<i.length&&i.splice(0,i.length-s),!r){let o=t.now(),a=0;for(let c=1;c<i.length&&i[c]<=o;c+=2)a=c;a&&i.splice(0,a+1)}}};var Zc=class extends Kt{constructor(e,t){super()}schedule(e,t=0){return this}};var la={setInterval(n,e,...t){let{delegate:i}=la;return i?.setInterval?i.setInterval(n,e,...t):setInterval(n,e,...t)},clearInterval(n){let{delegate:e}=la;return(e?.clearInterval||clearInterval)(n)},delegate:void 0};var Jc=class extends Zc{constructor(e,t){super(e,t),this.scheduler=e,this.work=t,this.pending=!1}schedule(e,t=0){var i;if(this.closed)return this;this.state=e;let r=this.id,s=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(s,r,t)),this.pending=!0,this.delay=t,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(s,this.id,t),this}requestAsyncId(e,t,i=0){return la.setInterval(e.flush.bind(e,this),i)}recycleAsyncId(e,t,i=0){if(i!=null&&this.delay===i&&this.pending===!1)return t;t!=null&&la.clearInterval(t)}execute(e,t){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let i=this._execute(e,t);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(e,t){let i=!1,r;try{this.work(e)}catch(s){i=!0,r=s||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:e,scheduler:t}=this,{actions:i}=t;this.work=this.state=this.scheduler=null,this.pending=!1,jr(i,this),e!=null&&(this.id=this.recycleAsyncId(t,e,null)),this.delay=null,super.unsubscribe()}}};var Hs=class n{constructor(e,t=n.now){this.schedulerActionCtor=e,this.now=t}schedule(e,t=0,i){return new this.schedulerActionCtor(this,e).schedule(i,t)}};Hs.now=ca.now;var Kc=class extends Hs{constructor(e,t=Hs.now){super(e,t),this.actions=[],this._active=!1}flush(e){let{actions:t}=this;if(this._active){t.push(e);return}let i;this._active=!0;do if(i=e.execute(e.state,e.delay))break;while(e=t.shift());if(this._active=!1,i){for(;e=t.shift();)e.unsubscribe();throw i}}};var yS=new Kc(Jc),Tv=yS;var Cv=new Qe(n=>n.complete());function Qc(n){return n&&Ve(n.schedule)}function gh(n){return n[n.length-1]}function Dv(n){return Ve(gh(n))?n.pop():void 0}function zs(n){return Qc(gh(n))?n.pop():void 0}function Iv(n,e){return typeof gh(n)=="number"?n.pop():e}function Rv(n,e,t,i){function r(s){return s instanceof t?s:new t(function(o){o(s)})}return new(t||(t=Promise))(function(s,o){function a(u){try{l(i.next(u))}catch(d){o(d)}}function c(u){try{l(i.throw(u))}catch(d){o(d)}}function l(u){u.done?s(u.value):r(u.value).then(a,c)}l((i=i.apply(n,e||[])).next())})}function Av(n){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&n[e],i=0;if(t)return t.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function Xr(n){return this instanceof Xr?(this.v=n,this):new Xr(n)}function Nv(n,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=t.apply(n,e||[]),r,s=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",o),r[Symbol.asyncIterator]=function(){return this},r;function o(h){return function(g){return Promise.resolve(g).then(h,d)}}function a(h,g){i[h]&&(r[h]=function(y){return new Promise(function(m,p){s.push([h,y,m,p])>1||c(h,y)})},g&&(r[h]=g(r[h])))}function c(h,g){try{l(i[h](g))}catch(y){f(s[0][3],y)}}function l(h){h.value instanceof Xr?Promise.resolve(h.value.v).then(u,d):f(s[0][2],h)}function u(h){c("next",h)}function d(h){c("throw",h)}function f(h,g){h(g),s.shift(),s.length&&c(s[0][0],s[0][1])}}function Pv(n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=n[Symbol.asyncIterator],t;return e?e.call(n):(n=typeof Av=="function"?Av(n):n[Symbol.iterator](),t={},i("next"),i("throw"),i("return"),t[Symbol.asyncIterator]=function(){return this},t);function i(s){t[s]=n[s]&&function(o){return new Promise(function(a,c){o=n[s](o),r(a,c,o.done,o.value)})}}function r(s,o,a,c){Promise.resolve(c).then(function(l){s({value:l,done:a})},o)}}var el=n=>n&&typeof n.length=="number"&&typeof n!="function";function tl(n){return Ve(n?.then)}function nl(n){return Ve(n[Vs])}function il(n){return Symbol.asyncIterator&&Ve(n?.[Symbol.asyncIterator])}function rl(n){return new TypeError(`You provided ${n!==null&&typeof n=="object"?"an invalid object":`'${n}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function vS(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var sl=vS();function ol(n){return Ve(n?.[sl])}function al(n){return Nv(this,arguments,function*(){let t=n.getReader();try{for(;;){let{value:i,done:r}=yield Xr(t.read());if(r)return yield Xr(void 0);yield yield Xr(i)}}finally{t.releaseLock()}})}function cl(n){return Ve(n?.getReader)}function zt(n){if(n instanceof Qe)return n;if(n!=null){if(nl(n))return _S(n);if(el(n))return xS(n);if(tl(n))return bS(n);if(il(n))return Ov(n);if(ol(n))return ES(n);if(cl(n))return MS(n)}throw rl(n)}function _S(n){return new Qe(e=>{let t=n[Vs]();if(Ve(t.subscribe))return t.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function xS(n){return new Qe(e=>{for(let t=0;t<n.length&&!e.closed;t++)e.next(n[t]);e.complete()})}function bS(n){return new Qe(e=>{n.then(t=>{e.closed||(e.next(t),e.complete())},t=>e.error(t)).then(null,$c)})}function ES(n){return new Qe(e=>{for(let t of n)if(e.next(t),e.closed)return;e.complete()})}function Ov(n){return new Qe(e=>{SS(n,e).catch(t=>e.error(t))})}function MS(n){return Ov(al(n))}function SS(n,e){var t,i,r,s;return Rv(this,void 0,void 0,function*(){try{for(t=Pv(n);i=yield t.next(),!i.done;){let o=i.value;if(e.next(o),e.closed)return}}catch(o){r={error:o}}finally{try{i&&!i.done&&(s=t.return)&&(yield s.call(t))}finally{if(r)throw r.error}}e.complete()})}function _n(n,e,t,i=0,r=!1){let s=e.schedule(function(){t(),r?n.add(this.schedule(null,i)):this.unsubscribe()},i);if(n.add(s),!r)return s}function ll(n,e=0){return Bt((t,i)=>{t.subscribe(dn(i,r=>_n(i,n,()=>i.next(r),e),()=>_n(i,n,()=>i.complete(),e),r=>_n(i,n,()=>i.error(r),e)))})}function ul(n,e=0){return Bt((t,i)=>{i.add(n.schedule(()=>t.subscribe(i),e))})}function Lv(n,e){return zt(n).pipe(ul(e),ll(e))}function Fv(n,e){return zt(n).pipe(ul(e),ll(e))}function kv(n,e){return new Qe(t=>{let i=0;return e.schedule(function(){i===n.length?t.complete():(t.next(n[i++]),t.closed||this.schedule())})})}function Uv(n,e){return new Qe(t=>{let i;return _n(t,e,()=>{i=n[sl](),_n(t,e,()=>{let r,s;try{({value:r,done:s}=i.next())}catch(o){t.error(o);return}s?t.complete():t.next(r)},0,!0)}),()=>Ve(i?.return)&&i.return()})}function dl(n,e){if(!n)throw new Error("Iterable cannot be null");return new Qe(t=>{_n(t,e,()=>{let i=n[Symbol.asyncIterator]();_n(t,e,()=>{i.next().then(r=>{r.done?t.complete():t.next(r.value)})},0,!0)})})}function Bv(n,e){return dl(al(n),e)}function Vv(n,e){if(n!=null){if(nl(n))return Lv(n,e);if(el(n))return kv(n,e);if(tl(n))return Fv(n,e);if(il(n))return dl(n,e);if(ol(n))return Uv(n,e);if(cl(n))return Bv(n,e)}throw rl(n)}function ci(n,e){return e?Vv(n,e):zt(n)}function sr(...n){let e=zs(n);return ci(n,e)}function fl(n,e){let t=Ve(n)?n:()=>n,i=r=>r.error(t());return new Qe(e?r=>e.schedule(i,0,r):i)}function yh(n){return!!n&&(n instanceof Qe||Ve(n.lift)&&Ve(n.subscribe))}var hl=ks(n=>function(){n(this),this.name="EmptyError",this.message="no elements in sequence"});function ze(n,e){let t=typeof e=="object";return new Promise((i,r)=>{let s=!1,o;n.subscribe({next:a=>{o=a,s=!0},error:r,complete:()=>{s?i(o):t?i(e.defaultValue):r(new hl)}})})}function ua(n,e){let t=typeof e=="object";return new Promise((i,r)=>{let s=new ai({next:o=>{i(o),s.unsubscribe()},error:r,complete:()=>{t?i(e.defaultValue):r(new hl)}});n.subscribe(s)})}function Hv(n){return n instanceof Date&&!isNaN(n)}function Dt(n,e){return Bt((t,i)=>{let r=0;t.subscribe(dn(i,s=>{i.next(n.call(e,s,r++))}))})}var{isArray:wS}=Array;function TS(n,e){return wS(e)?n(...e):n(e)}function zv(n){return Dt(e=>TS(n,e))}function Wv(n,e,t=rr){return i=>{Gv(e,()=>{let{length:r}=n,s=new Array(r),o=r,a=r;for(let c=0;c<r;c++)Gv(e,()=>{let l=ci(n[c],e),u=!1;l.subscribe(dn(i,d=>{s[c]=d,u||(u=!0,a--),a||i.next(t(s.slice()))},()=>{--o||i.complete()}))},i)},i)}}function Gv(n,e,t){n?_n(t,n,e):e()}function jv(n,e,t,i,r,s,o,a){let c=[],l=0,u=0,d=!1,f=()=>{d&&!c.length&&!l&&e.complete()},h=y=>l<i?g(y):c.push(y),g=y=>{s&&e.next(y),l++;let m=!1;zt(t(y,u++)).subscribe(dn(e,p=>{r?.(p),s?h(p):e.next(p)},()=>{m=!0},void 0,()=>{if(m)try{for(l--;c.length&&l<i;){let p=c.shift();o?_n(e,o,()=>g(p)):g(p)}f()}catch(p){e.error(p)}}))};return n.subscribe(dn(e,h,()=>{d=!0,f()})),()=>{a?.()}}function wi(n,e,t=1/0){return Ve(e)?wi((i,r)=>Dt((s,o)=>e(i,s,r,o))(zt(n(i,r))),t):(typeof e=="number"&&(t=e),Bt((i,r)=>jv(i,r,n,t)))}function pl(n=1/0){return wi(rr,n)}function $v(){return pl(1)}function vh(...n){return $v()(ci(n,zs(n)))}function ml(n){return new Qe(e=>{zt(n()).subscribe(e)})}function _h(n=0,e,t=Tv){let i=-1;return e!=null&&(Qc(e)?t=e:i=e),new Qe(r=>{let s=Hv(n)?+n-t.now():n;s<0&&(s=0);let o=0;return t.schedule(function(){r.closed||(r.next(o++),0<=i?this.schedule(void 0,i):r.complete())},s)})}function xh(...n){let e=zs(n),t=Iv(n,1/0),i=n;return i.length?i.length===1?zt(i[0]):pl(t)(ci(i,e)):Cv}var{isArray:CS}=Array;function qv(n){return n.length===1&&CS(n[0])?n[0]:n}function or(n,e){return Bt((t,i)=>{let r=0;t.subscribe(dn(i,s=>n.call(e,s,r++)&&i.next(s)))})}function Gs(n){return Bt((e,t)=>{let i=null,r=!1,s;i=e.subscribe(dn(t,void 0,void 0,o=>{s=zt(n(o,Gs(n)(e))),i?(i.unsubscribe(),i=null,s.subscribe(t)):r=!0})),r&&(i.unsubscribe(),i=null,s.subscribe(t))})}function bh(...n){let e=Dv(n);return e?Mv(bh(...n),zv(e)):Bt((t,i)=>{Wv([t,...qv(n)])(i)})}function Eh(...n){return bh(...n)}function Ws(n){return Bt((e,t)=>{try{e.subscribe(t)}finally{t.add(n)}})}function da(n={}){let{connector:e=()=>new In,resetOnError:t=!0,resetOnComplete:i=!0,resetOnRefCountZero:r=!0}=n;return s=>{let o,a,c,l=0,u=!1,d=!1,f=()=>{a?.unsubscribe(),a=void 0},h=()=>{f(),o=c=void 0,u=d=!1},g=()=>{let y=o;h(),y?.unsubscribe()};return Bt((y,m)=>{l++,!d&&!u&&f();let p=c=c??e();m.add(()=>{l--,l===0&&!d&&!u&&(a=Mh(g,r))}),p.subscribe(m),!o&&l>0&&(o=new ai({next:E=>p.next(E),error:E=>{d=!0,f(),a=Mh(h,t,E),p.error(E)},complete:()=>{u=!0,f(),a=Mh(h,i),p.complete()}}),zt(y).subscribe(o))})(s)}}function Mh(n,e,...t){if(e===!0){n();return}if(e===!1)return;let i=new ai({next:()=>{i.unsubscribe(),n()}});return zt(e(...t)).subscribe(i)}function Sh(n,e,t){let i,r=!1;return n&&typeof n=="object"?{bufferSize:i=1/0,windowTime:e=1/0,refCount:r=!1,scheduler:t}=n:i=n??1/0,da({connector:()=>new Yc(i,e,t),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:r})}function wh(n,e,t){let i=Ve(n)||e||t?{next:n,error:e,complete:t}:n;return i?Bt((r,s)=>{var o;(o=i.subscribe)===null||o===void 0||o.call(i);let a=!0;r.subscribe(dn(s,c=>{var l;(l=i.next)===null||l===void 0||l.call(i,c),s.next(c)},()=>{var c;a=!1,(c=i.complete)===null||c===void 0||c.call(i),s.complete()},c=>{var l;a=!1,(l=i.error)===null||l===void 0||l.call(i,c),s.error(c)},()=>{var c,l;a&&((c=i.unsubscribe)===null||c===void 0||c.call(i)),(l=i.finalize)===null||l===void 0||l.call(i)}))}):rr}var Th;function gl(){return Th}function Ti(n){let e=Th;return Th=n,e}var Xv=Symbol("NotFound");function js(n){return n===Xv||n?.name==="\u0275NotFound"}var zh="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",Je=class extends Error{code;constructor(e,t){super(El(e,t)),this.code=e}};function PS(n){return`NG0${Math.abs(n)}`}function El(n,e){return`${PS(n)}${e?": "+e:""}`}function yt(n){for(let e in n)if(n[e]===yt)return e;throw Error("")}function ar(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(ar).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function Gh(n,e){return n?e?`${n} ${e}`:n:e||""}var OS=yt({__forward_ref__:yt});function Ml(n){return n.__forward_ref__=Ml,n.toString=function(){return ar(this())},n}function Rn(n){return Qv(n)?n():n}function Qv(n){return typeof n=="function"&&n.hasOwnProperty(OS)&&n.__forward_ref__===Ml}function It(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function ga(n){return{providers:n.providers||[],imports:n.imports||[]}}function Sl(n){return LS(n,wl)}function LS(n,e){return n.hasOwnProperty(e)&&n[e]||null}function FS(n){let e=n?.[wl]??null;return e||null}function Dh(n){return n&&n.hasOwnProperty(vl)?n[vl]:null}var wl=yt({\u0275prov:yt}),vl=yt({\u0275inj:yt}),at=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=It({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Wh(n){return n&&!!n.\u0275providers}var jh=yt({\u0275cmp:yt}),$h=yt({\u0275dir:yt}),qh=yt({\u0275pipe:yt});var Ih=yt({\u0275fac:yt}),Qr=yt({__NG_ELEMENT_ID__:yt}),Yv=yt({__NG_ENV_ID__:yt});function es(n){return Yh(n,"@Component"),n[jh]||null}function Xh(n){return Yh(n,"@Directive"),n[$h]||null}function e_(n){return Yh(n,"@Pipe"),n[qh]||null}function Yh(n,e){if(n==null)throw new Je(-919,!1)}function Zh(n){return typeof n=="string"?n:n==null?"":String(n)}function t_(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():Zh(n)}var n_=yt({ngErrorCode:yt}),kS=yt({ngErrorMessage:yt}),US=yt({ngTokenPath:yt});function Jh(n,e){return i_("",-200,e)}function Tl(n,e){throw new Je(-201,!1)}function i_(n,e,t){let i=new Je(e,n);return i[n_]=e,i[kS]=n,t&&(i[US]=t),i}function BS(n){return n[n_]}var Ah;function r_(){return Ah}function An(n){let e=Ah;return Ah=n,e}function Kh(n,e,t){let i=Sl(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&8)return null;if(e!==void 0)return e;Tl(n,"")}var VS={},Yr=VS,HS="__NG_DI_FLAG__",Rh=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=Zr(t)||0;try{return this.injector.get(e,i&8?null:Yr,i)}catch(r){if(js(r))return r;throw r}}};function zS(n,e=0){let t=gl();if(t===void 0)throw new Je(-203,!1);if(t===null)return Kh(n,void 0,e);{let i=GS(e),r=t.retrieve(n,i);if(js(r)){if(i.optional)return null;throw r}return r}}function mt(n,e=0){return(r_()||zS)(Rn(n),e)}function ot(n,e){return mt(n,Zr(e))}function Zr(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function GS(n){return{optional:!!(n&8),host:!!(n&1),self:!!(n&2),skipSelf:!!(n&4)}}function Nh(n){let e=[];for(let t=0;t<n.length;t++){let i=Rn(n[t]);if(Array.isArray(i)){if(i.length===0)throw new Je(900,!1);let r,s=0;for(let o=0;o<i.length;o++){let a=i[o],c=WS(a);typeof c=="number"?c===-1?r=a.token:s|=c:r=a}e.push(mt(r,s))}else e.push(mt(i))}return e}function WS(n){return n[HS]}function qs(n,e){let t=n.hasOwnProperty(Ih);return t?n[Ih]:null}function s_(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function o_(n){return n.flat(Number.POSITIVE_INFINITY)}function Cl(n,e){n.forEach(t=>Array.isArray(t)?Cl(t,e):e(t))}function Qh(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function ya(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function a_(n,e){let t=[];for(let i=0;i<n;i++)t.push(e);return t}function c_(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function l_(n,e,t){let i=Ys(n,e);return i>=0?n[i|1]=t:(i=~i,c_(n,i,e,t)),i}function Dl(n,e){let t=Ys(n,e);if(t>=0)return n[t|1]}function Ys(n,e){return jS(n,e,1)}function jS(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var ts={},Wn=[],Zs=new at(""),ep=new at("",-1),tp=new at(""),ha=class{get(e,t=Yr){if(t===Yr){let r=i_("",-201);throw r.name="\u0275NotFound",r}return t}};function Il(n){return{\u0275providers:n}}function u_(n){return Il([{provide:Zs,multi:!0,useValue:n}])}function d_(...n){return{\u0275providers:np(!0,n),\u0275fromNgModule:!0}}function np(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return Cl(e,o=>{let a=o;_l(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&f_(r,s),t}function f_(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];ip(r,s=>{e(s,i)})}}function _l(n,e,t,i){if(n=Rn(n),!n)return!1;let r=null,s=Dh(n),o=!s&&es(n);if(!s&&!o){let c=n.ngModule;if(s=Dh(c),s)r=c;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let c=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let l of c)_l(l,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let l;try{Cl(s.imports,u=>{_l(u,e,t,i)&&(l||=[],l.push(u))})}finally{}l!==void 0&&f_(l,e)}if(!a){let l=qs(r)||(()=>new r);e({provide:r,useFactory:l,deps:Wn},r),e({provide:tp,useValue:r,multi:!0},r),e({provide:Zs,useValue:()=>mt(r),multi:!0},r)}let c=s.providers;if(c!=null&&!a){let l=n;ip(c,u=>{e(u,l)})}}else return!1;return r!==n&&n.providers!==void 0}function ip(n,e){for(let t of n)Wh(t)&&(t=t.\u0275providers),Array.isArray(t)?ip(t,e):e(t)}var $S=yt({provide:String,useValue:yt});function h_(n){return n!==null&&typeof n=="object"&&$S in n}function qS(n){return!!(n&&n.useExisting)}function XS(n){return!!(n&&n.useFactory)}function xl(n){return typeof n=="function"}var va=new at(""),yl={},Zv={},Ch;function _a(){return Ch===void 0&&(Ch=new ha),Ch}var jn=class{},Jr=class extends jn{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,Oh(e,o=>this.processProvider(o)),this.records.set(ep,$s(void 0,this)),r.has("environment")&&this.records.set(jn,$s(void 0,this));let s=this.records.get(va);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(tp,Wn,{self:!0}))}retrieve(e,t){let i=Zr(t)||0;try{return this.get(e,Yr,i)}catch(r){if(js(r))return r;throw r}}destroy(){fa(this),this._destroyed=!0;let e=Ze(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Ze(e)}}onDestroy(e){return fa(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){fa(this);let t=Ti(this),i=An(void 0),r;try{return e()}finally{Ti(t),An(i)}}get(e,t=Yr,i){if(fa(this),e.hasOwnProperty(Yv))return e[Yv](this);let r=Zr(i),s,o=Ti(this),a=An(void 0);try{if(!(r&4)){let l=this.records.get(e);if(l===void 0){let u=QS(e)&&Sl(e);u&&this.injectableDefInScope(u)?l=$s(Ph(e),yl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,r)}let c=r&2?_a():this.parent;return t=r&8&&t===Yr?null:t,c.get(e,t)}catch(c){let l=BS(c);throw l===-200||l===-201?new Je(l,null):c}finally{An(a),Ti(o)}}resolveInjectorInitializers(){let e=Ze(null),t=Ti(this),i=An(void 0),r;try{let s=this.get(Zs,Wn,{self:!0});for(let o of s)o()}finally{Ti(t),An(i),Ze(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(ar(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=Rn(e);let t=xl(e)?e:Rn(e&&e.provide),i=ZS(e);if(!xl(e)&&e.multi===!0){let r=this.records.get(t);r||(r=$s(void 0,yl,!0),r.factory=()=>Nh(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=Ze(null);try{if(t.value===Zv)throw Jh(ar(e));return t.value===yl&&(t.value=Zv,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&KS(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{Ze(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=Rn(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function Ph(n){let e=Sl(n),t=e!==null?e.factory:qs(n);if(t!==null)return t;if(n instanceof at)throw new Je(204,!1);if(n instanceof Function)return YS(n);throw new Je(204,!1)}function YS(n){if(n.length>0)throw new Je(204,!1);let t=FS(n);return t!==null?()=>t.factory(n):()=>new n}function ZS(n){if(h_(n))return $s(void 0,n.useValue);{let e=p_(n);return $s(e,yl)}}function p_(n,e,t){let i;if(xl(n)){let r=Rn(n);return qs(r)||Ph(r)}else if(h_(n))i=()=>Rn(n.useValue);else if(XS(n))i=()=>n.useFactory(...Nh(n.deps||[]));else if(qS(n))i=(r,s)=>mt(Rn(n.useExisting),s!==void 0&&s&8?8:void 0);else{let r=Rn(n&&(n.useClass||n.provide));if(JS(n))i=()=>new r(...Nh(n.deps));else return qs(r)||Ph(r)}return i}function fa(n){if(n.destroyed)throw new Je(205,!1)}function $s(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function JS(n){return!!n.deps}function KS(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function QS(n){return typeof n=="function"||typeof n=="object"&&n.ngMetadataName==="InjectionToken"}function Oh(n,e){for(let t of n)Array.isArray(t)?Oh(t,e):t&&Wh(t)?Oh(t.\u0275providers,e):e(t)}function Al(n,e){let t;n instanceof Jr?(fa(n),t=n):t=new Rh(n);let i,r=Ti(t),s=An(void 0);try{return e()}finally{Ti(r),An(s)}}function m_(){return r_()!==void 0||gl()!=null}var li=0,Pe=1,Fe=2,qt=3,$n=4,fn=5,Js=6,Ks=7,rn=8,lr=9,Wi=10,Lt=11,Qs=12,rp=13,ns=14,bn=15,ur=16,is=17,Ci=18,xa=19,sp=20,zi=21,Rl=22,ba=23,Nn=24,Nl=25,Ea=26,Xt=27,g_=1;var dr=7,Ma=8,rs=9,hn=10;function ji(n){return Array.isArray(n)&&typeof n[g_]=="object"}function ui(n){return Array.isArray(n)&&n[g_]===!0}function op(n){return(n.flags&4)!==0}function fr(n){return n.componentOffset>-1}function eo(n){return(n.flags&1)===1}function ss(n){return!!n.template}function to(n){return(n[Fe]&512)!==0}function os(n){return(n[Fe]&256)===256}var y_="svg",v_="math";function qn(n){for(;Array.isArray(n);)n=n[li];return n}function ap(n,e){return qn(e[n])}function Di(n,e){return qn(e[n.index])}function Pl(n,e){return n.data[e]}function di(n,e){let t=e[n];return ji(t)?t:t[li]}function __(n){return(n[Fe]&4)===4}function Ol(n){return(n[Fe]&128)===128}function x_(n){return ui(n[qt])}function hr(n,e){return e==null?null:n[e]}function cp(n){n[is]=0}function lp(n){n[Fe]&1024||(n[Fe]|=1024,Ol(n)&&wa(n))}function b_(n,e){for(;n>0;)e=e[ns],n--;return e}function Sa(n){return!!(n[Fe]&9216||n[Nn]?.dirty)}function Ll(n){n[Wi].changeDetectionScheduler?.notify(8),n[Fe]&64&&(n[Fe]|=1024),Sa(n)&&wa(n)}function wa(n){n[Wi].changeDetectionScheduler?.notify(0);let e=cr(n);for(;e!==null&&!(e[Fe]&8192||(e[Fe]|=8192,!Ol(e)));)e=cr(e)}function up(n,e){if(os(n))throw new Je(911,!1);n[zi]===null&&(n[zi]=[]),n[zi].push(e)}function E_(n,e){if(n[zi]===null)return;let t=n[zi].indexOf(e);t!==-1&&n[zi].splice(t,1)}function cr(n){let e=n[qt];return ui(e)?e[qt]:e}function dp(n){return n[Ks]??=[]}function fp(n){return n.cleanup??=[]}function M_(n,e,t,i){let r=dp(e);r.push(t),n.firstCreatePass&&fp(n).push(i,r.length-1)}var Ke={lFrame:O_(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Lh=!1;function S_(){return Ke.lFrame.elementDepthCount}function w_(){Ke.lFrame.elementDepthCount++}function hp(){Ke.lFrame.elementDepthCount--}function Fl(){return Ke.bindingsEnabled}function pp(){return Ke.skipHydrationRootTNode!==null}function mp(n){return Ke.skipHydrationRootTNode===n}function gp(){Ke.skipHydrationRootTNode=null}function vt(){return Ke.lFrame.lView}function Pn(){return Ke.lFrame.tView}function Xn(n){return Ke.lFrame.contextLView=n,n[rn]}function Yn(n){return Ke.lFrame.contextLView=null,n}function On(){let n=yp();for(;n!==null&&n.type===64;)n=n.parent;return n}function yp(){return Ke.lFrame.currentTNode}function T_(){let n=Ke.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function no(n,e){let t=Ke.lFrame;t.currentTNode=n,t.isParent=e}function vp(){return Ke.lFrame.isParent}function _p(){Ke.lFrame.isParent=!1}function xp(){return Lh}function bp(n){let e=Lh;return Lh=n,e}function C_(n){return Ke.lFrame.bindingIndex=n}function Ep(){return Ke.lFrame.bindingIndex++}function D_(n){let e=Ke.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function I_(){return Ke.lFrame.inI18n}function A_(n,e){let t=Ke.lFrame;t.bindingIndex=t.bindingRootIndex=n,kl(e)}function R_(){return Ke.lFrame.currentDirectiveIndex}function kl(n){Ke.lFrame.currentDirectiveIndex=n}function N_(n){let e=Ke.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function Mp(){return Ke.lFrame.currentQueryIndex}function Ul(n){Ke.lFrame.currentQueryIndex=n}function ew(n){let e=n[Pe];return e.type===2?e.declTNode:e.type===1?n[fn]:null}function Sp(n,e,t){if(t&4){let r=e,s=n;for(;r=r.parent,r===null&&!(t&1);)if(r=ew(s),r===null||(s=s[ns],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=Ke.lFrame=P_();return i.currentTNode=e,i.lView=n,!0}function Bl(n){let e=P_(),t=n[Pe];Ke.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function P_(){let n=Ke.lFrame,e=n===null?null:n.child;return e===null?O_(n):e}function O_(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function L_(){let n=Ke.lFrame;return Ke.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var wp=L_;function Vl(){let n=L_();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function F_(n){return(Ke.lFrame.contextLView=b_(n,Ke.lFrame.contextLView))[rn]}function as(){return Ke.lFrame.selectedIndex}function pr(n){Ke.lFrame.selectedIndex=n}function k_(){let n=Ke.lFrame;return Pl(n.tView,n.selectedIndex)}function U_(){return Ke.lFrame.currentNamespace}var B_=!0;function Hl(){return B_}function Ta(n){B_=n}function Fh(n,e=null,t=null,i){let r=V_(n,e,t,i);return r.resolveInjectorInitializers(),r}function V_(n,e=null,t=null,i,r=new Set){let s=[t||Wn,d_(n)];return i=i||(typeof n=="object"?void 0:ar(n)),new Jr(s,e||_a(),i||null,r)}var Kr=class n{static THROW_IF_NOT_FOUND=Yr;static NULL=new ha;static create(e,t){if(Array.isArray(e))return Fh({name:""},t,e,"");{let i=e.name??"";return Fh({name:i},e.parent,e.providers,i)}}static \u0275prov=It({token:n,providedIn:"any",factory:()=>mt(ep)});static __NG_ELEMENT_ID__=-1},Zn=new at(""),Ca=(()=>{class n{static __NG_ELEMENT_ID__=tw;static __NG_ENV_ID__=t=>t}return n})(),kh=class extends Ca{_lView;constructor(e){super(),this._lView=e}get destroyed(){return os(this._lView)}onDestroy(e){let t=this._lView;return up(t,e),()=>E_(t,e)}};function tw(){return new kh(vt())}var H_=!1,io=(()=>{class n{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new aa(!1);get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new Qe(t=>{t.next(!1),t.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=It({token:n,providedIn:"root",factory:()=>new n})}return n})(),Uh=class extends In{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,m_()&&(this.destroyRef=ot(Ca,{optional:!0})??void 0,this.pendingTasks=ot(io,{optional:!0})??void 0)}emit(e){let t=Ze(null);try{super.next(e)}finally{Ze(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let c=e;r=c.next?.bind(c),s=c.error?.bind(c),o=c.complete?.bind(c)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof Kt&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},nn=Uh;function bl(...n){}function Tp(n){let e,t;function i(){n=bl;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function Cp(n){return queueMicrotask(()=>n()),()=>{n=bl}}var Dp="isAngularZone",pa=Dp+"_ID",nw=0,xn=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new nn(!1);onMicrotaskEmpty=new nn(!1);onStable=new nn(!1);onError=new nn(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=H_}=e;if(typeof Zone>"u")throw new Je(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,sw(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Dp)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new Je(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new Je(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,iw,bl,bl);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},iw={};function Ip(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function rw(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){Tp(()=>{n.callbackScheduled=!1,Bh(n),n.isCheckStableRunning=!0,Ip(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Bh(n)}function sw(n){let e=()=>{rw(n)},t=nw++;n._inner=n._inner.fork({name:"angular",properties:{[Dp]:!0,[pa]:t,[pa+t]:!0},onInvokeTask:(i,r,s,o,a,c)=>{if(ow(c))return i.invokeTask(s,o,a,c);try{return Jv(n),i.invokeTask(s,o,a,c)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),Kv(n)}},onInvoke:(i,r,s,o,a,c,l)=>{try{return Jv(n),i.invoke(s,o,a,c,l)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!aw(c)&&e(),Kv(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Bh(n),Ip(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Bh(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function Jv(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function Kv(n){n._nesting--,Ip(n)}var ma=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new nn;onMicrotaskEmpty=new nn;onStable=new nn;onError=new nn;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function ow(n){return z_(n,"__ignore_ng_zone__")}function aw(n){return z_(n,"__scheduler_tick__")}function z_(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Gi=class{_console=console;handleError(e){this._console.error("ERROR",e)}},mr=new at("",{factory:()=>{let n=ot(xn),e=ot(jn),t;return i=>{n.runOutsideAngular(()=>{e.destroyed&&!t?setTimeout(()=>{throw i}):(t??=e.get(Gi),t.handleError(i))})}}}),G_={provide:Zs,useValue:()=>{let n=ot(Gi,{optional:!0})},multi:!0},cw=new at("",{factory:()=>{let n=ot(Zn).defaultView;if(!n)return;let e=ot(mr),t=s=>{e(s.reason),s.preventDefault()},i=s=>{s.error?e(s.error):e(new Error(s.message,{cause:s})),s.preventDefault()},r=()=>{n.addEventListener("unhandledrejection",t),n.addEventListener("error",i)};typeof Zone<"u"?Zone.root.run(r):r(),ot(Ca).onDestroy(()=>{n.removeEventListener("error",i),n.removeEventListener("unhandledrejection",t)})}});function Ap(){return Il([u_(()=>void ot(cw))])}var Xs=class{},Da=new at("",{factory:()=>!0});var Rp=new at("");var Np=(()=>{class n{static \u0275prov=It({token:n,providedIn:"root",factory:()=>new Vh})}return n})(),Vh=class{dirtyEffectCount=0;queues=new Map;add(e){this.enqueue(e),this.schedule(e)}schedule(e){e.dirty&&this.dirtyEffectCount++}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),e.dirty&&this.dirtyEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||i.add(e)}flush(){for(;this.dirtyEffectCount>0;){let e=!1;for(let[t,i]of this.queues)t===null?e||=this.flushQueue(i):e||=t.run(()=>this.flushQueue(i));e||(this.dirtyEffectCount=0)}}flushQueue(e){let t=!1;for(let i of e)i.dirty&&(this.dirtyEffectCount--,t=!0,i.run());return t}},Hh=class{[Fs];constructor(e){this[Fs]=e}destroy(){this[Fs].destroy()}};function iu(n){return{toString:n}.toString()}function Ew(n){return typeof n=="function"}function g0(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}var Xl=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function Mw(n){return n.type.prototype.ngOnChanges&&(n.setInput=ww),Sw}function Sw(){let n=v0(this),e=n?.current;if(e){let t=n.previous;if(t===ts)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function ww(n,e,t,i,r){let s=this.declaredInputs[i],o=v0(n)||Tw(n,{previous:ts,current:null}),a=o.current||(o.current={}),c=o.previous,l=c[s];a[s]=new Xl(l&&l.currentValue,t,c===ts),g0(n,e,r,t)}var y0="__ngSimpleChanges__";function v0(n){return n[y0]||null}function Tw(n,e){return n[y0]=e}var W_=[];var _t=function(n,e=null,t){for(let i=0;i<W_.length;i++){let r=W_[i];r(n,e,t)}},lt=(function(n){return n[n.TemplateCreateStart=0]="TemplateCreateStart",n[n.TemplateCreateEnd=1]="TemplateCreateEnd",n[n.TemplateUpdateStart=2]="TemplateUpdateStart",n[n.TemplateUpdateEnd=3]="TemplateUpdateEnd",n[n.LifecycleHookStart=4]="LifecycleHookStart",n[n.LifecycleHookEnd=5]="LifecycleHookEnd",n[n.OutputStart=6]="OutputStart",n[n.OutputEnd=7]="OutputEnd",n[n.BootstrapApplicationStart=8]="BootstrapApplicationStart",n[n.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",n[n.BootstrapComponentStart=10]="BootstrapComponentStart",n[n.BootstrapComponentEnd=11]="BootstrapComponentEnd",n[n.ChangeDetectionStart=12]="ChangeDetectionStart",n[n.ChangeDetectionEnd=13]="ChangeDetectionEnd",n[n.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",n[n.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",n[n.AfterRenderHooksStart=16]="AfterRenderHooksStart",n[n.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",n[n.ComponentStart=18]="ComponentStart",n[n.ComponentEnd=19]="ComponentEnd",n[n.DeferBlockStateStart=20]="DeferBlockStateStart",n[n.DeferBlockStateEnd=21]="DeferBlockStateEnd",n[n.DynamicComponentStart=22]="DynamicComponentStart",n[n.DynamicComponentEnd=23]="DynamicComponentEnd",n[n.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",n[n.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",n})(lt||{});function Cw(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=Mw(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function _0(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),c&&(n.viewHooks??=[]).push(-t,c),l&&((n.viewHooks??=[]).push(t,l),(n.viewCheckHooks??=[]).push(t,l)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function Gl(n,e,t){x0(n,e,3,t)}function Wl(n,e,t,i){(n[Fe]&3)===t&&x0(n,e,t,i)}function Pp(n,e){let t=n[Fe];(t&3)===e&&(t&=16383,t+=1,n[Fe]=t)}function x0(n,e,t,i){let r=i!==void 0?n[is]&65535:0,s=i??-1,o=e.length-1,a=0;for(let c=r;c<o;c++)if(typeof e[c+1]=="number"){if(a=e[c],i!=null&&a>=i)break}else e[c]<0&&(n[is]+=65536),(a<s||s==-1)&&(Dw(n,t,e,c),n[is]=(n[is]&4294901760)+c+2),c++}function j_(n,e){_t(lt.LifecycleHookStart,n,e);let t=Ze(null);try{e.call(n)}finally{Ze(t),_t(lt.LifecycleHookEnd,n,e)}}function Dw(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Fe]>>14<n[is]>>16&&(n[Fe]&3)===e&&(n[Fe]+=16384,j_(a,s)):j_(a,s)}var so=-1,Ra=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i,r){this.factory=e,this.name=r,this.canSeeViewProviders=t,this.injectImpl=i}};function Iw(n){return(n.flags&8)!==0}function Aw(n){return(n.flags&16)!==0}function Rw(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];Pw(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function Nw(n){return n===3||n===4||n===6}function Pw(n){return n.charCodeAt(0)===64}function ru(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?$_(n,t,r,null,e[++i]):$_(n,t,r,null,null))}}return n}function $_(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function b0(n){return n!==so}function Yl(n){return n&32767}function Ow(n){return n>>16}function Zl(n,e){let t=Ow(n),i=e;for(;t>0;)i=i[ns],t--;return i}var Bp=!0;function q_(n){let e=Bp;return Bp=n,e}var Lw=256,E0=Lw-1,M0=5,Fw=0,Ii={};function kw(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(Qr)&&(i=t[Qr]),i==null&&(i=t[Qr]=Fw++);let r=i&E0,s=1<<r;e.data[n+(r>>M0)]|=s}function S0(n,e){let t=w0(n,e);if(t!==-1)return t;let i=e[Pe];i.firstCreatePass&&(n.injectorIndex=e.length,Op(i.data,n),Op(e,null),Op(i.blueprint,null));let r=am(n,e),s=n.injectorIndex;if(b0(r)){let o=Yl(r),a=Zl(r,e),c=a[Pe].data;for(let l=0;l<8;l++)e[s+l]=a[o+l]|c[o+l]}return e[s+8]=r,s}function Op(n,e){n.push(0,0,0,0,0,0,0,0,e)}function w0(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function am(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=A0(r),i===null)return so;if(t++,r=r[ns],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return so}function Uw(n,e,t){kw(n,e,t)}function T0(n,e,t){if(t&8||n!==void 0)return n;Tl(e,"NodeInjector")}function C0(n,e,t,i){if(t&8&&i===void 0&&(i=null),(t&3)===0){let r=n[lr],s=An(void 0);try{return r?r.get(e,i,t&8):Kh(e,i,t&8)}finally{An(s)}}return T0(i,e,t)}function D0(n,e,t,i=0,r){if(n!==null){if(e[Fe]&2048&&!(i&2)){let o=zw(n,e,t,i,Ii);if(o!==Ii)return o}let s=I0(n,e,t,i,Ii);if(s!==Ii)return s}return C0(e,t,i,r)}function I0(n,e,t,i,r){let s=Vw(t);if(typeof s=="function"){if(!Sp(e,n,i))return i&1?T0(r,t,i):C0(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&8))Tl(t);else return o}finally{wp()}}else if(typeof s=="number"){let o=null,a=w0(n,e),c=so,l=i&1?e[bn][fn]:null;for((a===-1||i&4)&&(c=a===-1?am(n,e):e[a+8],c===so||!Y_(i,!1)?a=-1:(o=e[Pe],a=Yl(c),e=Zl(c,e)));a!==-1;){let u=e[Pe];if(X_(s,a,u.data)){let d=Bw(a,e,t,o,i,l);if(d!==Ii)return d}c=e[a+8],c!==so&&Y_(i,e[Pe].data[a+8]===l)&&X_(s,a,e)?(o=u,a=Yl(c),e=Zl(c,e)):a=-1}}return r}function Bw(n,e,t,i,r,s){let o=e[Pe],a=o.data[n+8],c=i==null?fr(a)&&Bp:i!=o&&(a.type&3)!==0,l=r&1&&s===a,u=jl(a,o,t,c,l);return u!==null?Jl(e,o,u,a,r):Ii}function jl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,c=n.directiveStart,l=n.directiveEnd,u=s>>20,d=i?a:a+u,f=r?a+u:l;for(let h=d;h<f;h++){let g=o[h];if(h<c&&t===g||h>=c&&g.type===t)return h}if(r){let h=o[c];if(h&&ss(h)&&h.type===t)return c}return null}function Jl(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Ra){let a=s;if(a.resolving){let h=t_(o[t]);throw Jh(h)}let c=q_(a.canSeeViewProviders);a.resolving=!0;let l=o[t].type||o[t],u,d=a.injectImpl?An(a.injectImpl):null,f=Sp(n,i,0);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&Cw(t,o[t],e)}finally{d!==null&&An(d),q_(c),a.resolving=!1,wp()}}return s}function Vw(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(Qr)?n[Qr]:void 0;return typeof e=="number"?e>=0?e&E0:Hw:e}function X_(n,e,t){let i=1<<n;return!!(t[e+(n>>M0)]&i)}function Y_(n,e){return!(n&2)&&!(n&1&&e)}var cs=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return D0(this._tNode,this._lView,e,Zr(i),t)}};function Hw(){return new cs(On(),vt())}function zw(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Fe]&2048&&!to(o);){let a=I0(s,o,t,i|2,Ii);if(a!==Ii)return a;let c=s.parent;if(!c){let l=o[sp];if(l){let u=l.get(t,Ii,i);if(u!==Ii)return u}c=A0(o),o=o[ns]}s=c}return r}function A0(n){let e=n[Pe],t=e.type;return t===2?e.declTNode:t===1?n[fn]:null}function Gw(){return lo(On(),vt())}function lo(n,e){return new uo(Di(n,e))}var uo=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=Gw}return n})();function Ww(n){return n instanceof uo?n.nativeElement:n}function jw(){return this._results[Symbol.iterator]()}var Kl=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new In}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=o_(e);(this._changesDetected=!s_(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=jw};function R0(n){return(n.flags&128)===128}var cm=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(cm||{}),N0=new Map,$w=0;function qw(){return $w++}function Xw(n){N0.set(n[xa],n)}function Vp(n){N0.delete(n[xa])}var Z_="__ngContext__";function oo(n,e){ji(e)?(n[Z_]=e[xa],Xw(e)):n[Z_]=e}function P0(n){return L0(n[Qs])}function O0(n){return L0(n[$n])}function L0(n){for(;n!==null&&!ui(n);)n=n[$n];return n}var Yw;function lm(n){Yw=n}var su=new at("",{factory:()=>Zw}),Zw="ng";var ou=new at(""),ka=new at("",{providedIn:"platform",factory:()=>"unknown"});var au=new at("",{factory:()=>ot(Zn).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var F0=!1,k0=new at("",{factory:()=>F0});var Jw=(n,e,t,i)=>{};function Kw(n,e,t,i){Jw(n,e,t,i)}function cu(n){return(n.flags&32)===32}var Qw=()=>null;function U0(n,e,t=!1){return Qw(n,e,t)}function B0(n,e){let t=n.contentQueries;if(t!==null){let i=Ze(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];Ul(s),a.contentQueries(2,e[o],o)}}}finally{Ze(i)}}}function Hp(n,e,t){Ul(0);let i=Ze(null);try{e(n,t)}finally{Ze(i)}}function um(n,e,t){if(op(e)){let i=Ze(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let c=t[o];a.contentQueries(1,c,o)}}}finally{Ze(i)}}}var hi=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n[n.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",n})(hi||{});var zp=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${zh})`}};function V0(n){return n instanceof zp?n.changingThisBreaksApplicationSecurity:n}var eT=/^>|^->|<!--|-->|--!>|<!-$/g,tT=/(<|>)/g,nT="\u200B$1\u200B";function iT(n){return n.replace(eT,e=>e.replace(tT,nT))}function rT(n,e){return n.createText(e)}function sT(n,e,t){n.setValue(e,t)}function oT(n,e){return n.createComment(iT(e))}function H0(n,e,t){return n.createElement(e,t)}function Ql(n,e,t,i,r){n.insertBefore(e,t,i,r)}function z0(n,e,t){n.appendChild(e,t)}function J_(n,e,t,i,r){i!==null?Ql(n,e,t,i,r):z0(n,e,t)}function aT(n,e,t,i){n.removeChild(null,e,t,i)}function cT(n,e,t){n.setAttribute(e,"style",t)}function lT(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function G0(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&Rw(n,e,i),r!==null&&lT(n,e,r),s!==null&&cT(n,e,s)}function dm(n){return n.ownerDocument.defaultView}function uT(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var W0="ng-template";function dT(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&uT(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(fm(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function fm(n){return n.type===4&&n.value!==W0}function fT(n,e,t){let i=n.type===4&&!t?W0:n.value;return e===i}function hT(n,e,t){let i=4,r=n.attrs,s=r!==null?gT(r):0,o=!1;for(let a=0;a<e.length;a++){let c=e[a];if(typeof c=="number"){if(!o&&!fi(i)&&!fi(c))return!1;if(o&&fi(c))continue;o=!1,i=c|i&1;continue}if(!o)if(i&4){if(i=2|i&1,c!==""&&!fT(n,c,t)||c===""&&e.length===1){if(fi(i))return!1;o=!0}}else if(i&8){if(r===null||!dT(n,r,c,t)){if(fi(i))return!1;o=!0}}else{let l=e[++a],u=pT(c,r,fm(n),t);if(u===-1){if(fi(i))return!1;o=!0;continue}if(l!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&l!==d){if(fi(i))return!1;o=!0}}}}return fi(i)||o}function fi(n){return(n&1)===0}function pT(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return yT(e,n)}function j0(n,e,t=!1){for(let i=0;i<e.length;i++)if(hT(n,e[i],t))return!0;return!1}function mT(n){let e=n.attrs;if(e!=null){let t=e.indexOf(5);if((t&1)===0)return e[t+1]}return null}function gT(n){for(let e=0;e<n.length;e++){let t=n[e];if(Nw(t))return e}return n.length}function yT(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function vT(n,e){e:for(let t=0;t<e.length;t++){let i=e[t];if(n.length===i.length){for(let r=0;r<n.length;r++)if(n[r]!==i[r])continue e;return!0}}return!1}function K_(n,e){return n?":not("+e.trim()+")":e}function _T(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!fi(o)&&(e+=K_(s,r),r=""),i=o,s=s||!fi(i);t++}return r!==""&&(e+=K_(s,r)),e}function xT(n){return n.map(_T).join(",")}function bT(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!fi(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var vr={};function hm(n,e,t,i,r,s,o,a,c,l,u){let d=Xt+i,f=d+r,h=ET(d,f),g=typeof l=="function"?l():l;return h[Pe]={type:n,blueprint:h,template:t,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:c,consts:g,incompleteFirstPass:!1,ssrId:u}}function ET(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:vr);return t}function MT(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=hm(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function pm(n,e,t,i,r,s,o,a,c,l,u){let d=e.blueprint.slice();return d[li]=r,d[Fe]=i|4|128|8|64|1024,(l!==null||n&&n[Fe]&2048)&&(d[Fe]|=2048),cp(d),d[qt]=d[ns]=n,d[rn]=t,d[Wi]=o||n&&n[Wi],d[Lt]=a||n&&n[Lt],d[lr]=c||n&&n[lr]||null,d[fn]=s,d[xa]=qw(),d[Js]=u,d[sp]=l,d[bn]=e.type==2?n[bn]:d,d}function ST(n,e,t){let i=Di(e,n),r=MT(t),s=n[Wi].rendererFactory,o=mm(n,pm(n,r,null,$0(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function $0(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function q0(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function mm(n,e){return n[Qs]?n[rp][$n]=e:n[Qs]=e,n[rp]=e,e}function et(n=1){X0(Pn(),vt(),as()+n,!1)}function X0(n,e,t,i){if(!i)if((e[Fe]&3)===3){let s=n.preOrderCheckHooks;s!==null&&Gl(e,s,t)}else{let s=n.preOrderHooks;s!==null&&Wl(e,s,0,t)}pr(t)}var lu=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(lu||{});function Gp(n,e,t,i){let r=Ze(null);try{let[s,o,a]=n.inputs[t],c=null;(o&lu.SignalBased)!==0&&(c=e[s][Fs]),c!==null&&c.transformFn!==void 0?i=c.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,c,i,t,s):g0(e,c,s,i)}finally{Ze(r)}}var Ai=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(Ai||{}),wT;function gm(n,e){return wT(n,e)}var ao=new Set,ym=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(ym||{}),Ua=new at(""),Q_=new Set;function Y0(n){Q_.has(n)||(Q_.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var Z0=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=It({token:n,providedIn:"root",factory:()=>new n})}return n})();var TT=new at("",{factory:()=>({queue:new Set,isScheduled:!1,scheduler:null,injector:ot(jn)})});function J0(n,e,t){let i=n.get(TT);if(Array.isArray(e))for(let r of e)i.queue.add(r),t?.detachedLeaveAnimationFns?.push(r);else i.queue.add(e),t?.detachedLeaveAnimationFns?.push(e);i.scheduler&&i.scheduler(n)}function CT(n,e){for(let[t,i]of e)J0(n,i.animateFns)}function e0(n,e,t,i){let r=n?.[Ea]?.enter;e!==null&&r&&r.has(t.index)&&CT(i,r)}function ro(n,e,t,i,r,s,o,a){if(r!=null){let c,l=!1;ui(r)?c=r:ji(r)&&(l=!0,r=r[li]);let u=qn(r);n===0&&i!==null?(e0(a,i,s,t),o==null?z0(e,i,u):Ql(e,i,u,o||null,!0)):n===1&&i!==null?(e0(a,i,s,t),Ql(e,i,u,o||null,!0)):n===2?t0(a,s,t,d=>{aT(e,u,l,d)}):n===3&&t0(a,s,t,()=>{e.destroyNode(u)}),c!=null&&UT(e,n,t,c,s,i,o)}}function DT(n,e){K0(n,e),e[li]=null,e[fn]=null}function IT(n,e,t,i,r,s){i[li]=r,i[fn]=e,uu(n,i,t,1,r,s)}function K0(n,e){e[Wi].changeDetectionScheduler?.notify(9),uu(n,e,e[Lt],2,null,null)}function AT(n){let e=n[Qs];if(!e)return Lp(n[Pe],n);for(;e;){let t=null;if(ji(e))t=e[Qs];else{let i=e[hn];i&&(t=i)}if(!t){for(;e&&!e[$n]&&e!==n;)ji(e)&&Lp(e[Pe],e),e=e[qt];e===null&&(e=n),ji(e)&&Lp(e[Pe],e),t=e&&e[$n]}e=t}}function vm(n,e){let t=n[rs],i=t.indexOf(e);t.splice(i,1)}function Q0(n,e){if(os(e))return;let t=e[Lt];t.destroyNode&&uu(n,e,t,3,null,null),AT(e)}function Lp(n,e){if(os(e))return;let t=Ze(null);try{e[Fe]&=-129,e[Fe]|=256,e[Nn]&&zc(e[Nn]),PT(n,e),NT(n,e),e[Pe].type===1&&e[Lt].destroy();let i=e[ur];if(i!==null&&ui(e[qt])){i!==e[qt]&&vm(i,e);let r=e[Ci];r!==null&&r.detachView(n)}Vp(e)}finally{Ze(t)}}function t0(n,e,t,i){let r=n?.[Ea];if(r==null||r.leave==null||!r.leave.has(e.index))return i(!1);n&&ao.add(n),J0(t,()=>{if(r.leave&&r.leave.has(e.index)){let o=r.leave.get(e.index),a=[];if(o){for(let c=0;c<o.animateFns.length;c++){let l=o.animateFns[c],{promise:u}=l();a.push(u)}r.detachedLeaveAnimationFns=void 0}r.running=Promise.allSettled(a),RT(n,i)}else n&&ao.delete(n),i(!1)},r)}function RT(n,e){let t=n[Ea]?.running;if(t){t.then(()=>{n[Ea].running=void 0,ao.delete(n),e(!0)});return}e(!1)}function NT(n,e){let t=n.cleanup,i=e[Ks];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[Ks]=null);let r=e[zi];if(r!==null){e[zi]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[ba];if(s!==null){e[ba]=null;for(let o of s)o.destroy()}}function PT(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Ra)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],c=s[o+1];_t(lt.LifecycleHookStart,a,c);try{c.call(a)}finally{_t(lt.LifecycleHookEnd,a,c)}}else{_t(lt.LifecycleHookStart,r,s);try{s.call(r)}finally{_t(lt.LifecycleHookEnd,r,s)}}}}}function ex(n,e,t){return OT(n,e.parent,t)}function OT(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[li];if(fr(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===hi.None||r===hi.Emulated)return null}return Di(i,t)}function tx(n,e,t){return FT(n,e,t)}function LT(n,e,t){return n.type&40?Di(n,t):null}var FT=LT,n0;function _m(n,e,t,i){let r=ex(n,i,e),s=e[Lt],o=i.parent||e[fn],a=tx(o,i,e);if(r!=null)if(Array.isArray(t))for(let c=0;c<t.length;c++)J_(s,r,t[c],a,!1);else J_(s,r,t,a,!1);n0!==void 0&&n0(s,i,e,t,r)}function Ia(n,e){if(e!==null){let t=e.type;if(t&3)return Di(e,n);if(t&4)return Wp(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return Ia(n,i);{let r=n[e.index];return ui(r)?Wp(-1,r):qn(r)}}else{if(t&128)return Ia(n,e.next);if(t&32)return gm(e,n)()||qn(n[e.index]);{let i=nx(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=cr(n[bn]);return Ia(r,i)}else return Ia(n,e.next)}}}return null}function nx(n,e){if(e!==null){let i=n[bn][fn],r=e.projection;return i.projection[r]}return null}function Wp(n,e){let t=hn+n+1;if(t<e.length){let i=e[t],r=i[Pe].firstChild;if(r!==null)return Ia(i,r)}return e[dr]}function xm(n,e,t,i,r,s,o){for(;t!=null;){let a=i[lr];if(t.type===128){t=t.next;continue}let c=i[t.index],l=t.type;if(o&&e===0&&(c&&oo(qn(c),i),t.flags|=2),!cu(t))if(l&8)xm(n,e,t.child,i,r,s,!1),ro(e,n,a,r,c,t,s,i);else if(l&32){let u=gm(t,i),d;for(;d=u();)ro(e,n,a,r,d,t,s,i);ro(e,n,a,r,c,t,s,i)}else l&16?ix(n,e,i,t,r,s):ro(e,n,a,r,c,t,s,i);t=o?t.projectionNext:t.next}}function uu(n,e,t,i,r,s){xm(t,i,n.firstChild,e,r,s,!1)}function kT(n,e,t){let i=e[Lt],r=ex(n,t,e),s=t.parent||e[fn],o=tx(s,t,e);ix(i,0,e,t,r,o)}function ix(n,e,t,i,r,s){let o=t[bn],c=o[fn].projection[i.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let u=c[l];ro(e,n,t[lr],r,u,i,s,t)}else{let l=c,u=o[qt];R0(i)&&(l.flags|=128),xm(n,e,l,u,r,s,!0)}}function UT(n,e,t,i,r,s,o){let a=i[dr],c=qn(i);a!==c&&ro(e,n,t,s,a,r,o);for(let l=hn;l<i.length;l++){let u=i[l];uu(u[Pe],u,n,e,s,a)}}function BT(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:Ai.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=Ai.Important),n.setStyle(t,i,r,s))}}function rx(n,e,t,i,r){let s=as(),o=i&2;try{pr(-1),o&&e.length>Xt&&X0(n,e,Xt,!1);let a=o?lt.TemplateUpdateStart:lt.TemplateCreateStart;_t(a,r,t),t(i,r)}finally{pr(s);let a=o?lt.TemplateUpdateEnd:lt.TemplateCreateEnd;_t(a,r,t)}}function du(n,e,t){qT(n,e,t),(t.flags&64)===64&&XT(n,e,t)}function Ba(n,e,t=Di){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function VT(n,e,t,i){let s=i.get(k0,F0)||t===hi.ShadowDom||t===hi.ExperimentalIsolatedShadowDom,o=n.selectRootElement(e,s);return HT(o),o}function HT(n){zT(n)}var zT=()=>null;function GT(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function WT(n,e,t,i,r,s){let o=e[Pe];if(Sm(n,o,e,t,i)){fr(n)&&$T(e,n.index);return}n.type&3&&(t=GT(t)),jT(n,e,t,i,r,s)}function jT(n,e,t,i,r,s){if(n.type&3){let o=Di(n,e);i=s!=null?s(i,n.value||"",t):i,r.setProperty(o,t,i)}else n.type&12}function $T(n,e){let t=di(e,n);t[Fe]&16||(t[Fe]|=64)}function qT(n,e,t){let i=t.directiveStart,r=t.directiveEnd;fr(t)&&ST(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||S0(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],c=Jl(e,n,o,t);if(oo(c,e),s!==null&&ZT(e,o-i,c,a,t,s),ss(a)){let l=di(t.index,e);l[rn]=Jl(e,n,o,t)}}}function XT(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=R_();try{pr(s);for(let a=i;a<r;a++){let c=n.data[a],l=e[a];kl(a),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&YT(c,l)}}finally{pr(-1),kl(o)}}function YT(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function bm(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];j0(e,s.selectors,!1)&&(i??=[],ss(s)?i.unshift(s):i.push(s))}return i}function ZT(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let c=o[a],l=o[a+1];Gp(i,t,c,l)}}function Em(n,e,t,i,r){let s=Xt+t,o=e[Pe],a=r(o,e,n,i,t);e[s]=a,no(n,!0);let c=n.type===2;return c?(G0(e[Lt],a,n),(S_()===0||eo(n))&&oo(a,e),w_()):oo(a,e),Hl()&&(!c||!cu(n))&&_m(o,e,a,n),n}function Mm(n){let e=n;return vp()?_p():(e=e.parent,no(e,!1)),e}function JT(n,e){let t=n[lr];if(!t)return;let i;try{i=t.get(mr,null)}catch{i=null}i?.(e)}function Sm(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let c=0;c<o.length;c+=2){let l=o[c],u=o[c+1],d=e.data[l];Gp(d,t[l],u,r),a=!0}if(s)for(let c of s){let l=t[c],u=e.data[c];Gp(u,l,i,r),a=!0}return a}function KT(n,e){let t=di(e,n),i=t[Pe];QT(i,t);let r=t[li];r!==null&&t[Js]===null&&(t[Js]=U0(r,t[lr])),_t(lt.ComponentStart);try{wm(i,t,t[rn])}finally{_t(lt.ComponentEnd,t[rn])}}function QT(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function wm(n,e,t){Bl(e);try{let i=n.viewQuery;i!==null&&Hp(1,i,t);let r=n.template;r!==null&&rx(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[Ci]?.finishViewCreation(n),n.staticContentQueries&&B0(n,e),n.staticViewQueries&&Hp(2,n.viewQuery,t);let s=n.components;s!==null&&eC(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Fe]&=-5,Vl()}}function eC(n,e){for(let t=0;t<e.length;t++)KT(n,e[t])}function sx(n,e,t,i){let r=Ze(null);try{let s=e.tView,a=n[Fe]&4096?4096:16,c=pm(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),l=n[e.index];c[ur]=l;let u=n[Ci];return u!==null&&(c[Ci]=u.createEmbeddedView(s)),wm(s,c,t),c}finally{Ze(r)}}function jp(n,e){return!e||e.firstChild===null||R0(n)}function Na(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(qn(s)),ui(s)&&ox(s,i);let o=t.type;if(o&8)Na(n,e,t.child,i);else if(o&32){let a=gm(t,e),c;for(;c=a();)i.push(c)}else if(o&16){let a=nx(e,t);if(Array.isArray(a))i.push(...a);else{let c=cr(e[bn]);Na(c[Pe],c,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function ox(n,e){for(let t=hn;t<n.length;t++){let i=n[t],r=i[Pe].firstChild;r!==null&&Na(i[Pe],i,r,e)}n[dr]!==n[li]&&e.push(n[dr])}function ax(n){if(n[Nl]!==null){for(let e of n[Nl])e.impl.addSequence(e);n[Nl].length=0}}var cx=[];function tC(n){return n[Nn]??nC(n)}function nC(n){let e=cx.pop()??Object.create(rC);return e.lView=n,e}function iC(n){n.lView[Nn]!==n&&(n.lView=null,cx.push(n))}var rC=Ye(te({},ih),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{wa(n.lView)},consumerOnSignalRead(){this.lView[Nn]=this}});function sC(n){let e=n[Nn]??Object.create(oC);return e.lView=n,e}var oC=Ye(te({},ih),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=cr(n.lView);for(;e&&!lx(e[Pe]);)e=cr(e);e&&lp(e)},consumerOnSignalRead(){this.lView[Nn]=this}});function lx(n){return n.type!==2}function ux(n){if(n[ba]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[ba])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Fe]&8192)}}var aC=100;function dx(n,e=0){let i=n[Wi].rendererFactory,r=!1;r||i.begin?.();try{cC(n,e)}finally{r||i.end?.()}}function cC(n,e){let t=xp();try{bp(!0),$p(n,e);let i=0;for(;Sa(n);){if(i===aC)throw new Je(103,!1);i++,$p(n,1)}}finally{bp(t)}}function lC(n,e,t,i){if(os(e))return;let r=e[Fe],s=!1,o=!1;Bl(e);let a=!0,c=null,l=null;s||(lx(n)?(l=tC(e),c=rh(l)):Hc()===null?(a=!1,l=sC(e),c=rh(l)):e[Nn]&&(zc(e[Nn]),e[Nn]=null));try{cp(e),C_(n.bindingStartIndex),t!==null&&rx(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let h=n.preOrderCheckHooks;h!==null&&Gl(e,h,null)}else{let h=n.preOrderHooks;h!==null&&Wl(e,h,0,null),Pp(e,0)}if(o||uC(e),ux(e),fx(e,0),n.contentQueries!==null&&B0(n,e),!s)if(u){let h=n.contentCheckHooks;h!==null&&Gl(e,h)}else{let h=n.contentHooks;h!==null&&Wl(e,h,1),Pp(e,1)}fC(n,e);let d=n.components;d!==null&&px(e,d,0);let f=n.viewQuery;if(f!==null&&Hp(2,f,i),!s)if(u){let h=n.viewCheckHooks;h!==null&&Gl(e,h)}else{let h=n.viewHooks;h!==null&&Wl(e,h,2),Pp(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[Rl]){for(let h of e[Rl])h();e[Rl]=null}s||(ax(e),e[Fe]&=-73)}catch(u){throw s||wa(e),u}finally{l!==null&&(gv(l,c),a&&iC(l)),Vl()}}function fx(n,e){for(let t=P0(n);t!==null;t=O0(t))for(let i=hn;i<t.length;i++){let r=t[i];hx(r,e)}}function uC(n){for(let e=P0(n);e!==null;e=O0(e)){if(!(e[Fe]&2))continue;let t=e[rs];for(let i=0;i<t.length;i++){let r=t[i];lp(r)}}}function dC(n,e,t){_t(lt.ComponentStart);let i=di(e,n);try{hx(i,t)}finally{_t(lt.ComponentEnd,i[rn])}}function hx(n,e){Ol(n)&&$p(n,e)}function $p(n,e){let i=n[Pe],r=n[Fe],s=n[Nn],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&sh(s)),o||=!1,s&&(s.dirty=!1),n[Fe]&=-9217,o)lC(i,n,i.template,n[rn]);else if(r&8192){let a=Ze(null);try{ux(n),fx(n,1);let c=i.components;c!==null&&px(n,c,1),ax(n)}finally{Ze(a)}}}function px(n,e,t){for(let i=0;i<e.length;i++)dC(n,e[i],t)}function fC(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)pr(~r);else{let s=r,o=t[++i],a=t[++i];A_(o,s);let c=e[s];_t(lt.HostBindingsUpdateStart,c);try{a(2,c)}finally{_t(lt.HostBindingsUpdateEnd,c)}}}}finally{pr(-1)}}function Tm(n,e){let t=xp()?64:1088;for(n[Wi].changeDetectionScheduler?.notify(e);n;){n[Fe]|=t;let i=cr(n);if(to(n)&&!i)return n;n=i}return null}function mx(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function gx(n,e,t,i=!0){let r=e[Pe];if(hC(r,e,n,t),i){let o=Wp(t,n),a=e[Lt],c=a.parentNode(n[dr]);c!==null&&IT(r,n[fn],a,e,c,o)}let s=e[Js];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function qp(n,e){if(n.length<=hn)return;let t=hn+e,i=n[t];if(i){let r=i[ur];r!==null&&r!==n&&vm(r,i),e>0&&(n[t-1][$n]=i[$n]);let s=ya(n,hn+e);DT(i[Pe],i);let o=s[Ci];o!==null&&o.detachView(s[Pe]),i[qt]=null,i[$n]=null,i[Fe]&=-129}return i}function hC(n,e,t,i){let r=hn+i,s=t.length;i>0&&(t[r-1][$n]=e),i<s-hn?(e[$n]=t[r],Qh(t,hn+i,e)):(t.push(e),e[$n]=null),e[qt]=t;let o=e[ur];o!==null&&t!==o&&yx(o,e);let a=e[Ci];a!==null&&a.insertView(n),Ll(e),e[Fe]|=128}function yx(n,e){let t=n[rs],i=e[qt];if(ji(i))n[Fe]|=2;else{let r=i[qt][bn];e[bn]!==r&&(n[Fe]|=2)}t===null?n[rs]=[e]:t.push(e)}var gr=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let e=this._lView,t=e[Pe];return Na(t,e,t.firstChild,[])}constructor(e,t){this._lView=e,this._cdRefInjectingView=t}get context(){return this._lView[rn]}set context(e){this._lView[rn]=e}get destroyed(){return os(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[qt];if(ui(e)){let t=e[Ma],i=t?t.indexOf(this):-1;i>-1&&(qp(e,i),ya(t,i))}this._attachedToViewContainer=!1}Q0(this._lView[Pe],this._lView)}onDestroy(e){up(this._lView,e)}markForCheck(){Tm(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Fe]&=-129}reattach(){Ll(this._lView),this._lView[Fe]|=128}detectChanges(){this._lView[Fe]|=1024,dx(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new Je(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=to(this._lView),t=this._lView[ur];t!==null&&!e&&vm(t,this._lView),K0(this._lView[Pe],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new Je(902,!1);this._appRef=e;let t=to(this._lView),i=this._lView[ur];i!==null&&!t&&yx(i,this._lView),Ll(this._lView)}};var yr=(()=>{class n{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=pC;constructor(t,i,r){this._declarationLView=t,this._declarationTContainer=i,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(t,i){return this.createEmbeddedViewImpl(t,i)}createEmbeddedViewImpl(t,i,r){let s=sx(this._declarationLView,this._declarationTContainer,t,{embeddedViewInjector:i,dehydratedView:r});return new gr(s)}}return n})();function pC(){return Cm(On(),vt())}function Cm(n,e){return n.type&4?new yr(e,n,lo(n,e)):null}function fo(n,e,t,i,r){let s=n.data[e];if(s===null)s=mC(n,e,t,i,r),I_()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=T_();s.injectorIndex=o===null?-1:o.injectorIndex}return no(s,!0),s}function mC(n,e,t,i,r){let s=yp(),o=vp(),a=o?s:s&&s.parent,c=n.data[e]=yC(n,a,t,e,i,r);return gC(n,c,s,o),c}function gC(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function yC(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return pp()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,fieldIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var vC=()=>null;function Xp(n,e){return vC(n,e)}var vx=class{},fu=class{},Yp=class{resolveComponentFactory(e){throw new Je(917,!1)}},hu=class{static NULL=new Yp},ls=class{};var _x=(()=>{class n{static \u0275prov=It({token:n,providedIn:"root",factory:()=>null})}return n})();var $l={},Zp=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){let r=this.injector.get(e,$l,i);return r!==$l||t===$l?r:this.parentInjector.get(e,t,i)}};function eu(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=Gh(r,a);else if(s==2){let c=a,l=e[++o];i=Gh(i,c+": "+l+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function En(n,e=0){let t=vt();if(t===null)return mt(n,e);let i=On();return D0(i,t,Rn(n),e)}function xx(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a=o,c=null,l=null;for(let u of o)if(u.resolveHostDirectives!==null){[a,c,l]=u.resolveHostDirectives(o);break}bC(n,e,t,a,s,c,l)}s!==null&&i!==null&&_C(t,i,s)}function _C(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new Je(-301,!1);i.push(e[r],s)}}function xC(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function bC(n,e,t,i,r,s,o){let a=i.length,c=null;for(let f=0;f<a;f++){let h=i[f];c===null&&ss(h)&&(c=h,xC(n,t,f)),Uw(S0(t,e),n,h.type)}CC(t,n.data.length,a),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let f=0;f<a;f++){let h=i[f];h.providersResolver&&h.providersResolver(h)}let l=!1,u=!1,d=q0(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=i[f];if(t.mergedAttrs=ru(t.mergedAttrs,h.hostAttrs),MC(n,t,e,d,h),TC(d,h,r),o!==null&&o.has(h)){let[y,m]=o.get(h);t.directiveToIndex.set(h.type,[d,y+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(h))&&t.directiveToIndex.set(h.type,d);h.contentQueries!==null&&(t.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(t.flags|=64);let g=h.type.prototype;!l&&(g.ngOnChanges||g.ngOnInit||g.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),l=!0),!u&&(g.ngOnChanges||g.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}EC(n,t,s)}function EC(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))i0(0,e,r,i),i0(1,e,r,i),s0(e,i,!1);else{let s=t.get(r);r0(0,e,s,i),r0(1,e,s,i),s0(e,i,!0)}}}function i0(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),bx(e,s)}}function r0(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),bx(e,o)}}function bx(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function s0(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||fm(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let c=i[a];if(c===0){a+=4;continue}else if(c===5){a+=2;continue}else if(typeof c=="number")break;if(!t&&r.hasOwnProperty(c)){let l=r[c];for(let u of l)if(u===e){o??=[],o.push(c,i[a+1]);break}}else if(t&&s.hasOwnProperty(c)){let l=s[c];for(let u=0;u<l.length;u+=2)if(l[u]===e){o??=[],o.push(l[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function MC(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=qs(r.type,!0)),o=new Ra(s,ss(r),En,null);n.blueprint[i]=o,t[i]=o,SC(n,e,i,q0(n,t,r.hostVars,vr),r)}function SC(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;wC(o)!=a&&o.push(a),o.push(t,i,s)}}function wC(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function TC(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;ss(e)&&(t[""]=n)}}function CC(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function Dm(n,e,t,i,r,s,o,a){let c=e[Pe],l=c.consts,u=hr(l,o),d=fo(c,n,t,i,u);return s&&xx(c,e,d,hr(l,a),r),d.mergedAttrs=ru(d.mergedAttrs,d.attrs),d.attrs!==null&&eu(d,d.attrs,!1),d.mergedAttrs!==null&&eu(d,d.mergedAttrs,!0),c.queries!==null&&c.queries.elementStart(c,d),d}function Im(n,e){_0(n,e),op(e)&&n.queries.elementEnd(e)}function DC(n,e,t,i,r,s){let o=e.consts,a=hr(o,r),c=fo(e,n,t,i,a);if(c.mergedAttrs=ru(c.mergedAttrs,c.attrs),s!=null){let l=hr(o,s);c.localNames=[];for(let u=0;u<l.length;u+=2)c.localNames.push(l[u],-1)}return c.attrs!==null&&eu(c,c.attrs,!1),c.mergedAttrs!==null&&eu(c,c.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,c),c}function Am(n){return Mx(n)?Array.isArray(n)||!(n instanceof Map)&&Symbol.iterator in n:!1}function Ex(n,e){if(Array.isArray(n))for(let t=0;t<n.length;t++)e(n[t]);else{let t=n[Symbol.iterator](),i;for(;!(i=t.next()).done;)e(i.value)}}function Mx(n){return n!==null&&(typeof n=="function"||typeof n=="object")}function Rm(n,e,t){if(t===vr)return!1;let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function ql(n,e,t){return function i(r){let s=fr(n)?di(n.index,e):e;Tm(s,5);let o=e[rn],a=o0(e,o,t,r),c=i.__ngNextListenerFn__;for(;c;)a=o0(e,o,c,r)&&a,c=c.__ngNextListenerFn__;return a}}function o0(n,e,t,i){let r=Ze(null);try{return _t(lt.OutputStart,e,t),t(i)!==!1}catch(s){return JT(n,s),!1}finally{_t(lt.OutputEnd,e,t),Ze(r)}}function Sx(n,e,t,i,r,s,o,a){let c=eo(n),l=!1,u=null;if(!i&&c&&(u=AC(e,t,s,n.index)),u!==null){let d=u.__ngLastListenerFn__||u;d.__ngNextListenerFn__=o,u.__ngLastListenerFn__=o,l=!0}else{let d=Di(n,t),f=i?i(d):d;Kw(t,f,s,a);let h=r.listen(f,s,a);if(!IC(s)){let g=i?y=>i(qn(y[n.index])):n.index;wx(g,e,t,s,a,h,!1)}}return l}function IC(n){return n.startsWith("animation")||n.startsWith("transition")}function AC(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[Ks],c=r[s+2];return a&&a.length>c?a[c]:null}typeof o=="string"&&(s+=2)}return null}function wx(n,e,t,i,r,s,o){let a=e.firstCreatePass?fp(e):null,c=dp(t),l=c.length;c.push(r,s),a&&a.push(i,n,l,(l+1)*(o?-1:1))}function a0(n,e,t,i,r,s){let o=e[t],a=e[Pe],l=a.data[t].outputs[i],d=o[l].subscribe(s);wx(n.index,a,e,r,s,d,!0)}var Jp=Symbol("BINDING");var Kp=class extends hu{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=es(e);return new Pa(t,this.ngModule)}};function RC(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&lu.SignalBased)!==0};return r&&(s.transform=r),s})}function NC(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function PC(n,e,t){let i=e instanceof jn?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new Zp(t,i):t}function OC(n){let e=n.get(ls,null);if(e===null)throw new Je(407,!1);let t=n.get(_x,null),i=n.get(Xs,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i,ngReflect:!1}}function LC(n,e){let t=Tx(n);return H0(e,t,t==="svg"?y_:t==="math"?v_:null)}function Tx(n){return(n.selectors[0][0]||"div").toLowerCase()}var Pa=class extends fu{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=RC(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=NC(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=xT(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r,s,o){_t(lt.DynamicComponentStart);let a=Ze(null);try{let c=this.componentDef,l=FC(i,c,o,s),u=PC(c,r||this.ngModule,e),d=OC(u),f=d.rendererFactory.createRenderer(null,c),h=i?VT(f,i,c.encapsulation,u):LC(c,f),g=o?.some(c0)||s?.some(p=>typeof p!="function"&&p.bindings.some(c0)),y=pm(null,l,null,512|$0(c),null,null,d,f,u,null,U0(h,u,!0));y[Xt]=h,Bl(y);let m=null;try{let p=Dm(Xt,y,2,"#host",()=>l.directiveRegistry,!0,0);G0(f,h,p),oo(h,y),du(l,y,p),um(l,p,y),Im(l,p),t!==void 0&&UC(p,this.ngContentSelectors,t),m=di(p.index,y),y[rn]=m[rn],wm(l,y,null)}catch(p){throw m!==null&&Vp(m),Vp(y),p}finally{_t(lt.DynamicComponentEnd),Vl()}return new tu(this.componentType,y,!!g)}finally{Ze(a)}}};function FC(n,e,t,i){let r=n?["ng-version","21.0.6"]:bT(e.selectors[0]),s=null,o=null,a=0;if(t)for(let u of t)a+=u[Jp].requiredVars,u.create&&(u.targetIdx=0,(s??=[]).push(u)),u.update&&(u.targetIdx=0,(o??=[]).push(u));if(i)for(let u=0;u<i.length;u++){let d=i[u];if(typeof d!="function")for(let f of d.bindings){a+=f[Jp].requiredVars;let h=u+1;f.create&&(f.targetIdx=h,(s??=[]).push(f)),f.update&&(f.targetIdx=h,(o??=[]).push(f))}}let c=[e];if(i)for(let u of i){let d=typeof u=="function"?u:u.type,f=Xh(d);c.push(f)}return hm(0,null,kC(s,o),1,a,c,null,null,null,[r],null)}function kC(n,e){return!n&&!e?null:t=>{if(t&1&&n)for(let i of n)i.create();if(t&2&&e)for(let i of e)i.update()}}function c0(n){let e=n[Jp].kind;return e==="input"||e==="twoWay"}var tu=class extends vx{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t,i){super(),this._rootLView=t,this._hasInputBindings=i,this._tNode=Pl(t[Pe],Xt),this.location=lo(this._tNode,t),this.instance=di(this._tNode.index,t)[rn],this.hostView=this.changeDetectorRef=new gr(t,void 0),this.componentType=e}setInput(e,t){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=Sm(i,r[Pe],r,e,t);this.previousInputValues.set(e,t);let o=di(i.index,r);Tm(o,1)}get injector(){return new cs(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function UC(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var ds=(()=>{class n{static __NG_ELEMENT_ID__=BC}return n})();function BC(){let n=On();return Dx(n,vt())}var VC=ds,Cx=class extends VC{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return lo(this._hostTNode,this._hostLView)}get injector(){return new cs(this._hostTNode,this._hostLView)}get parentInjector(){let e=am(this._hostTNode,this._hostLView);if(b0(e)){let t=Zl(e,this._hostLView),i=Yl(e),r=t[Pe].data[i+8];return new cs(r,t)}else return new cs(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=l0(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-hn}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=Xp(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,jp(this._hostTNode,o)),a}createComponent(e,t,i,r,s,o,a){let c=e&&!Ew(e),l;if(c)l=t;else{let m=t||{};l=m.index,i=m.injector,r=m.projectableNodes,s=m.environmentInjector||m.ngModuleRef,o=m.directives,a=m.bindings}let u=c?e:new Pa(es(e)),d=i||this.parentInjector;if(!s&&u.ngModule==null){let p=(c?d:this.parentInjector).get(jn,null);p&&(s=p)}let f=es(u.componentType??{}),h=Xp(this._lContainer,f?.id??null),g=h?.firstChild??null,y=u.create(d,r,g,s,o,a);return this.insertImpl(y.hostView,l,jp(this._hostTNode,h)),y}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(x_(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let c=r[qt],l=new Cx(c,c[fn],c[qt]);l.detach(l.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return gx(o,r,s,i),e.attachToViewContainerRef(),Qh(Fp(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=l0(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=qp(this._lContainer,t);i&&(ya(Fp(this._lContainer),t),Q0(i[Pe],i))}detach(e){let t=this._adjustIndex(e,-1),i=qp(this._lContainer,t);return i&&ya(Fp(this._lContainer),t)!=null?new gr(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function l0(n){return n[Ma]}function Fp(n){return n[Ma]||(n[Ma]=[])}function Dx(n,e){let t,i=e[n.index];return ui(i)?t=i:(t=mx(i,e,null,n),e[n.index]=t,mm(e,t)),zC(t,e,n,i),new Cx(t,n,e)}function HC(n,e){let t=n[Lt],i=t.createComment(""),r=Di(e,n),s=t.parentNode(r);return Ql(t,s,i,t.nextSibling(r),!1),i}var zC=jC,GC=()=>!1;function WC(n,e,t){return GC(n,e,t)}function jC(n,e,t,i){if(n[dr])return;let r;t.type&8?r=qn(i):r=HC(e,t),n[dr]=r}var Qp=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},em=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)Nm(e,t).matches!==null&&this.queries[t].setDirty()}},tm=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=QC(e):this.predicate=e}},nm=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},im=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,$C(t,s)),this.matchTNodeWithReadOption(e,t,jl(t,e,s,!1,!1))}else i===yr?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,jl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===uo||r===ds||r===yr&&t.type&4)this.addMatch(t.index,-2);else{let s=jl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function $C(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function qC(n,e){return n.type&11?lo(n,e):n.type&4?Cm(n,e):null}function XC(n,e,t,i){return t===-1?qC(e,n):t===-2?YC(n,e,i):Jl(n,n[Pe],t,e)}function YC(n,e,t){if(t===uo)return lo(e,n);if(t===yr)return Cm(e,n);if(t===ds)return Dx(e,n)}function Ix(n,e,t,i){let r=e[Ci].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let c=0;o!==null&&c<o.length;c+=2){let l=o[c];if(l<0)a.push(null);else{let u=s[l];a.push(XC(e,u,o[c+1],t.metadata.read))}}r.matches=a}return r.matches}function rm(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=Ix(n,e,r,t);for(let a=0;a<s.length;a+=2){let c=s[a];if(c>0)i.push(o[a/2]);else{let l=s[a+1],u=e[-c];for(let d=hn;d<u.length;d++){let f=u[d];f[ur]===f[qt]&&rm(f[Pe],f,l,i)}if(u[rs]!==null){let d=u[rs];for(let f=0;f<d.length;f++){let h=d[f];rm(h[Pe],h,l,i)}}}}}return i}function ZC(n,e){return n[Ci].queries[e].queryList}function JC(n,e,t){let i=new Kl((t&4)===4);return M_(n,e,i,i.destroy),(e[Ci]??=new em).queries.push(new Qp(i))-1}function KC(n,e,t){let i=Pn();return i.firstCreatePass&&(eD(i,new tm(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),JC(i,vt(),e)}function QC(n){return n.split(",").map(e=>e.trim())}function eD(n,e,t){n.queries===null&&(n.queries=new nm),n.queries.track(new im(e,t))}function Nm(n,e){return n.queries.getByIndex(e)}function tD(n,e){let t=n[Pe],i=Nm(t,e);return i.crossesNgTemplate?rm(t,n,e,[]):Ix(t,n,i,e)}var Oa=class{};var La=class extends Oa{injector;componentFactoryResolver=new Kp(this);instance=null;constructor(e){super();let t=new Jr([...e.providers,{provide:Oa,useValue:this},{provide:hu,useValue:this.componentFactoryResolver}],e.parent||_a(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function Ax(n,e,t=null){return new La({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var nD=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=np(!1,t.type),r=i.length>0?Ax([i],this._injector,""):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=It({token:n,providedIn:"environment",factory:()=>new n(mt(jn))})}return n})();function pi(n){return iu(()=>{let e=Rx(n),t=Ye(te({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===cm.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(nD).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||hi.Emulated,styles:n.styles||Wn,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&Y0("NgStandalone"),Nx(t);let i=n.dependencies;return t.directiveDefs=u0(i,iD),t.pipeDefs=u0(i,e_),t.id=oD(t),t})}function iD(n){return es(n)||Xh(n)}function pu(n){return iu(()=>({type:n.type,bootstrap:n.bootstrap||Wn,declarations:n.declarations||Wn,imports:n.imports||Wn,exports:n.exports||Wn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function rD(n,e){if(n==null)return ts;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,c;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,c=r[3]||null):(s=r,o=r,a=lu.None,c=null),t[s]=[i,a,c],e[s]=o}return t}function sD(n){if(n==null)return ts;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function mu(n){return iu(()=>{let e=Rx(n);return Nx(e),e})}function Rx(n){let e={};return{type:n.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||ts,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||Wn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,inputs:rD(n.inputs,e),outputs:sD(n.outputs),debugInfo:null}}function Nx(n){n.features?.forEach(e=>e(n))}function u0(n,e){return n?()=>{let t=typeof n=="function"?n():n,i=[];for(let r of t){let s=e(r);s!==null&&i.push(s)}return i}:null}function oD(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function Px(n,e,t,i,r,s,o,a){if(t.firstCreatePass){n.mergedAttrs=ru(n.mergedAttrs,n.attrs);let u=n.tView=hm(2,n,r,s,o,t.directiveRegistry,t.pipeRegistry,null,t.schemas,t.consts,null);t.queries!==null&&(t.queries.template(t,n),u.queries=t.queries.embeddedTView(n))}a&&(n.flags|=a),no(n,!1);let c=lD(t,e,n,i);Hl()&&_m(t,e,c,n),oo(c,e);let l=mx(c,e,c,n);e[i+Xt]=l,mm(e,l),WC(l,n,e)}function aD(n,e,t,i,r,s,o,a,c,l,u){let d=t+Xt,f;return e.firstCreatePass?(f=fo(e,d,4,o||null,a||null),Fl()&&xx(e,n,f,hr(e.consts,l),bm),_0(e,f)):f=e.data[d],Px(f,n,e,t,i,r,s,c),eo(f)&&du(e,n,f),l!=null&&Ba(n,f,u),f}function cD(n,e,t,i,r,s,o,a,c,l,u){let d=t+Xt,f;if(e.firstCreatePass){if(f=fo(e,d,4,o||null,a||null),l!=null){let h=hr(e.consts,l);f.localNames=[];for(let g=0;g<h.length;g+=2)f.localNames.push(h[g],-1)}}else f=e.data[d];return Px(f,n,e,t,i,r,s,c),l!=null&&Ba(n,f,u),f}function Mn(n,e,t,i,r,s,o,a){let c=vt(),l=Pn(),u=hr(l.consts,s);return aD(c,l,n,e,t,i,r,u,void 0,o,a),Mn}var lD=uD;function uD(n,e,t,i){return Ta(!0),e[Lt].createComment("")}var Pm=new at("");function gu(n){return!!n&&typeof n.then=="function"}function Om(n){return!!n&&typeof n.subscribe=="function"}var Ox=new at("");var Lm=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=ot(Ox,{optional:!0})??[];injector=ot(Kr);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=Al(this.injector,r);if(gu(s))t.push(s);else if(Om(s)){let o=new Promise((a,c)=>{s.subscribe({complete:a,error:c})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=It({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Lx=new at("");function Fx(){ah(()=>{let n="";throw new Je(600,n)})}function kx(n){return n.isBoundToModule}var dD=10;var yu=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=ot(mr);afterRenderManager=ot(Z0);zonelessEnabled=ot(Da);rootEffectScheduler=ot(Np);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new In;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=ot(io);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(Dt(t=>!t))}constructor(){ot(Ua,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=ot(jn);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=Kr.NULL){return this._injector.get(xn).run(()=>{_t(lt.BootstrapComponentStart);let o=t instanceof fu;if(!this._injector.get(Lm).done){let g="";throw new Je(405,g)}let c;o?c=t:c=this._injector.get(hu).resolveComponentFactory(t),this.componentTypes.push(c.componentType);let l=kx(c)?void 0:this._injector.get(Oa),u=i||c.selector,d=c.create(r,[],u,l),f=d.location.nativeElement,h=d.injector.get(Pm,null);return h?.registerApplication(f),d.onDestroy(()=>{this.detachView(d.hostView),Aa(this.components,d),h?.unregisterApplication(f)}),this._loadComponent(d),_t(lt.BootstrapComponentEnd,d),d})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){_t(lt.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(ym.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw _t(lt.ChangeDetectionEnd),new Je(101,!1);let t=Ze(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Ze(t),this.afterTick.next(),_t(lt.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(ls,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<dD;){_t(lt.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{_t(lt.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let t=!1;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!Sa(r))continue;let s=i&&!this.zonelessEnabled?0:1;dx(r,s),t=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}t||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Sa(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;Aa(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(t),this._injector.get(Lx,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>Aa(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new Je(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=It({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Aa(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var bH=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";function Vt(n,e,t){let i=vt(),r=Ep();if(Rm(i,r,e)){let s=Pn(),o=k_();WT(o,i,n,e,i[Lt],t)}return Vt}function d0(n,e,t,i,r){Sm(e,n,t,r?"class":"style",i)}function pe(n,e,t,i){let r=vt(),s=r[Pe],o=n+Xt,a=s.firstCreatePass?Dm(o,r,2,e,bm,Fl(),t,i):s.data[o];if(Em(a,r,n,e,Ux),eo(a)){let c=r[Pe];du(c,r,a),um(c,a,r)}return i!=null&&Ba(r,a),pe}function ve(){let n=Pn(),e=On(),t=Mm(e);return n.firstCreatePass&&Im(n,t),mp(t)&&gp(),hp(),t.classesWithoutHost!=null&&Iw(t)&&d0(n,t,vt(),t.classesWithoutHost,!0),t.stylesWithoutHost!=null&&Aw(t)&&d0(n,t,vt(),t.stylesWithoutHost,!1),ve}function mi(n,e,t,i){return pe(n,e,t,i),ve(),mi}function gi(n,e,t,i){let r=vt(),s=r[Pe],o=n+Xt,a=s.firstCreatePass?DC(o,s,2,e,t,i):s.data[o];return Em(a,r,n,e,Ux),i!=null&&Ba(r,a),gi}function $i(){let n=On(),e=Mm(n);return mp(e)&&gp(),hp(),$i}var Ux=(n,e,t,i,r)=>(Ta(!0),H0(e[Lt],i,U_()));function vu(n,e,t){let i=vt(),r=i[Pe],s=n+Xt,o=r.firstCreatePass?Dm(s,i,8,"ng-container",bm,Fl(),e,t):r.data[s];if(Em(o,i,n,"ng-container",fD),eo(o)){let a=i[Pe];du(a,i,o),um(a,o,i)}return t!=null&&Ba(i,o),vu}function _u(){let n=Pn(),e=On(),t=Mm(e);return n.firstCreatePass&&Im(n,t),_u}var fD=(n,e,t,i,r)=>(Ta(!0),oT(e[Lt],""));function _r(){return vt()}var Va="en-US";var hD=Va;function Bx(n){typeof n=="string"&&(hD=n.toLowerCase().replace(/_/g,"-"))}function Jn(n,e,t){let i=vt(),r=Pn(),s=On();return pD(r,i,i[Lt],s,n,e,t),Jn}function xr(n,e,t){let i=vt(),r=Pn(),s=On();return(s.type&3||t)&&Sx(s,r,i,t,i[Lt],n,e,ql(s,i,e)),xr}function pD(n,e,t,i,r,s,o){let a=!0,c=null;if((i.type&3||o)&&(c??=ql(i,e,s),Sx(i,n,e,o,t,r,s,c)&&(a=!1)),a){let l=i.outputs?.[r],u=i.hostDirectiveOutputs?.[r];if(u&&u.length)for(let d=0;d<u.length;d+=2){let f=u[d],h=u[d+1];c??=ql(i,e,s),a0(i,e,f,h,r,c)}if(l&&l.length)for(let d of l)c??=ql(i,e,s),a0(i,e,d,r,r,c)}}function sn(n=1){return F_(n)}function mD(n,e){let t=null,i=mT(n);for(let r=0;r<e.length;r++){let s=e[r];if(s==="*"){t=r;continue}if(i===null?j0(n,s,!0):vT(i,s))return r}return t}function Fm(n){let e=vt()[bn][fn];if(!e.projection){let t=n?n.length:1,i=e.projection=a_(t,null),r=i.slice(),s=e.child;for(;s!==null;){if(s.type!==128){let o=n?mD(s,n):0;o!==null&&(r[o]?r[o].projectionNext=s:i[o]=s,r[o]=s)}s=s.next}}}function km(n,e=0,t,i,r,s){let o=vt(),a=Pn(),c=i?n+1:null;c!==null&&cD(o,a,c,i,r,s,null,t);let l=fo(a,Xt+n,16,null,t||null);l.projection===null&&(l.projection=e),_p();let d=!o[Js]||pp();o[bn][fn].projection[l.projection]===null&&c!==null?gD(o,a,c):d&&!cu(l)&&kT(a,o,l)}function gD(n,e,t){let i=Xt+t,r=e.data[i],s=n[i],o=Xp(s,r.tView.ssrId),a=sx(n,r,void 0,{dehydratedView:o});gx(s,a,0,jp(r,o))}function ho(n,e,t){return KC(n,e,t),ho}function po(n){let e=vt(),t=Pn(),i=Mp();Ul(i+1);let r=Nm(t,i);if(n.dirty&&__(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=tD(e,i);n.reset(s,Ww),n.notifyOnChanges()}return!0}return!1}function mo(){return ZC(vt(),Mp())}function zl(n,e){return n<<17|e<<2}function us(n){return n>>17&32767}function yD(n){return(n&2)==2}function vD(n,e){return n&131071|e<<17}function sm(n){return n|2}function co(n){return(n&131068)>>2}function kp(n,e){return n&-131069|e<<2}function _D(n){return(n&1)===1}function om(n){return n|1}function xD(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=us(o),c=co(o);n[i]=t;let l=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Ys(d,u)>0)&&(l=!0)}else u=t;if(r)if(c!==0){let f=us(n[a+1]);n[i+1]=zl(f,a),f!==0&&(n[f+1]=kp(n[f+1],i)),n[a+1]=vD(n[a+1],i)}else n[i+1]=zl(a,0),a!==0&&(n[a+1]=kp(n[a+1],i)),a=i;else n[i+1]=zl(c,0),a===0?a=i:n[c+1]=kp(n[c+1],i),c=i;l&&(n[i+1]=sm(n[i+1])),f0(n,u,i,!0),f0(n,u,i,!1),bD(e,u,n,i,s),o=zl(a,c),s?e.classBindings=o:e.styleBindings=o}function bD(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Ys(s,e)>=0&&(t[i+1]=om(t[i+1]))}function f0(n,e,t,i){let r=n[t+1],s=e===null,o=i?us(r):co(r),a=!1;for(;o!==0&&(a===!1||s);){let c=n[o],l=n[o+1];ED(c,e)&&(a=!0,n[o+1]=i?om(l):sm(l)),o=i?us(l):co(l)}a&&(n[t+1]=i?sm(r):om(r))}function ED(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Ys(n,e)>=0:!1}function br(n,e,t){return Vx(n,e,t,!1),br}function qi(n,e){return Vx(n,e,null,!0),qi}function Vx(n,e,t,i){let r=vt(),s=Pn(),o=D_(2);if(s.firstUpdatePass&&SD(s,n,o,i),e!==vr&&Rm(r,o,e)){let a=s.data[as()];ID(s,a,r,r[Lt],n,r[o+1]=AD(e,t),i,o)}}function MD(n,e){return e>=n.expandoStartIndex}function SD(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[as()],o=MD(n,t);RD(s,i)&&e===null&&!o&&(e=!1),e=wD(r,s,e,i),xD(r,s,e,t,o,i)}}function wD(n,e,t,i){let r=N_(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=Up(null,n,e,t,i),t=Fa(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=Up(r,n,e,t,i),s===null){let c=TD(n,e,i);c!==void 0&&Array.isArray(c)&&(c=Up(null,n,e,c[1],i),c=Fa(c,e.attrs,i),CD(n,e,i,c))}else s=DD(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function TD(n,e,t){let i=t?e.classBindings:e.styleBindings;if(co(i)!==0)return n[us(i)]}function CD(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[us(r)]=i}function DD(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=Fa(i,o,t)}return Fa(i,e.attrs,t)}function Up(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=Fa(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function Fa(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),l_(n,o,t?!0:e[++s]))}return n===void 0?null:n}function ID(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let c=n.data,l=c[a+1],u=_D(l)?h0(c,e,t,r,co(l),o):void 0;if(!nu(u)){nu(s)||yD(l)&&(s=h0(c,null,t,r,a,o));let d=ap(as(),t);BT(i,o,d,r,s)}}function h0(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let c=n[r],l=Array.isArray(c),u=l?c[1]:c,d=u===null,f=t[r+1];f===vr&&(f=d?Wn:void 0);let h=d?Dl(f,i):u===i?f:void 0;if(l&&!nu(h)&&(h=Dl(c,i)),nu(h)&&(a=h,o))return a;let g=n[r+1];r=o?us(g):co(g)}if(e!==null){let c=s?e.residualClasses:e.residualStyles;c!=null&&(a=Dl(c,i))}return a}function nu(n){return n!==void 0}function AD(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=ar(V0(n)))),n}function RD(n,e){return(n.flags&(e?8:16))!==0}function Te(n,e=""){let t=vt(),i=Pn(),r=n+Xt,s=i.firstCreatePass?fo(i,r,1,e,null):i.data[r],o=ND(i,t,s,e,n);t[r]=o,Hl()&&_m(i,t,o,s),no(s,!1)}var ND=(n,e,t,i,r)=>(Ta(!0),rT(e[Lt],i));function PD(n,e,t,i=""){return Rm(n,Ep(),t)?e+Zh(t)+i:vr}function Qt(n){return Um("",n),Qt}function Um(n,e,t){let i=vt(),r=PD(i,n,e,t);return r!==vr&&OD(i,as(),r),Um}function OD(n,e,t){let i=ap(e,n);sT(n[Lt],i,t)}var Hx=(()=>{class n{applicationErrorHandler=ot(mr);appRef=ot(yu);taskService=ot(io);ngZone=ot(xn);zonelessEnabled=ot(Da);tracing=ot(Ua,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new Kt;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(pa):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(ot(Rp,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}notify(t){if(!this.zonelessEnabled&&t===5)return;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;case 9:case 8:case 7:case 10:default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?Cp:Tp;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(pa+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){this.taskService.remove(t),this.applicationErrorHandler(i)}finally{this.cleanup()}this.useMicrotaskScheduler=!0,Cp(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=It({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function zx(){return[{provide:Xs,useExisting:Hx},{provide:xn,useClass:ma},{provide:Da,useValue:!0}]}function LD(){return typeof $localize<"u"&&$localize.locale||Va}var xu=new at("",{factory:()=>ot(xu,{optional:!0,skipSelf:!0})||LD()});var Bm=new at(""),ZD=new at("");function Ha(n){return!n.moduleRef}function JD(n){let e=Ha(n)?n.r3Injector:n.moduleRef.injector,t=e.get(xn);return t.run(()=>{Ha(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(mr),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:i})}),Ha(n)){let s=()=>e.destroy(),o=n.platformInjector.get(Bm);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(Bm);o.add(s),n.moduleRef.onDestroy(()=>{Aa(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return QD(i,t,()=>{let s=e.get(io),o=s.add(),a=e.get(Lm);return a.runInitializers(),a.donePromise.then(()=>{let c=e.get(xu,Va);if(Bx(c||Va),!e.get(ZD,!0))return Ha(n)?e.get(yu):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(Ha(n)){let u=e.get(yu);return n.rootComponent!==void 0&&u.bootstrap(n.rootComponent),u}else return KD?.(n.moduleRef,n.allPlatformModules),n.moduleRef}).finally(()=>void s.remove(o))})})}var KD;function QD(n,e,t){try{let i=t();return gu(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n(i)),i}}var bu=null;function eI(n=[],e){return Kr.create({name:e,providers:[{provide:va,useValue:"platform"},{provide:Bm,useValue:new Set([()=>bu=null])},...n]})}function tI(n=[]){if(bu)return bu;let e=eI(n);return bu=e,Fx(),nI(e),e}function nI(n){let e=n.get(ou,null);Al(n,()=>{e?.forEach(t=>t())})}var Ga=(()=>{class n{static __NG_ELEMENT_ID__=iI}return n})();function iI(n){return rI(On(),vt(),(n&16)===16)}function rI(n,e,t){if(fr(n)&&!t){let i=di(n.index,e);return new gr(i,i)}else if(n.type&175){let i=e[bn];return new gr(i,e)}return null}var Vm=class{constructor(){}supports(e){return Am(e)}create(e){return new Hm(e)}},sI=(n,e)=>e,Hm=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(e){this._trackByFn=e||sI}forEachItem(e){let t;for(t=this._itHead;t!==null;t=t._next)e(t)}forEachOperation(e){let t=this._itHead,i=this._removalsHead,r=0,s=null;for(;t||i;){let o=!i||t&&t.currentIndex<Gx(i,r,s)?t:i,a=Gx(o,r,s),c=o.currentIndex;if(o===i)r--,i=i._nextRemoved;else if(t=t._next,o.previousIndex==null)r++;else{s||(s=[]);let l=a-r,u=c-r;if(l!=u){for(let f=0;f<l;f++){let h=f<s.length?s[f]:s[f]=0,g=h+f;u<=g&&g<l&&(s[f]=h+1)}let d=o.previousIndex;s[d]=u-l}}a!==c&&e(o,a,c)}}forEachPreviousItem(e){let t;for(t=this._previousItHead;t!==null;t=t._nextPrevious)e(t)}forEachAddedItem(e){let t;for(t=this._additionsHead;t!==null;t=t._nextAdded)e(t)}forEachMovedItem(e){let t;for(t=this._movesHead;t!==null;t=t._nextMoved)e(t)}forEachRemovedItem(e){let t;for(t=this._removalsHead;t!==null;t=t._nextRemoved)e(t)}forEachIdentityChange(e){let t;for(t=this._identityChangesHead;t!==null;t=t._nextIdentityChange)e(t)}diff(e){if(e==null&&(e=[]),!Am(e))throw new Je(900,!1);return this.check(e)?this:null}onDestroy(){}check(e){this._reset();let t=this._itHead,i=!1,r,s,o;if(Array.isArray(e)){this.length=e.length;for(let a=0;a<this.length;a++)s=e[a],o=this._trackByFn(a,s),t===null||!Object.is(t.trackById,o)?(t=this._mismatch(t,s,o,a),i=!0):(i&&(t=this._verifyReinsertion(t,s,o,a)),Object.is(t.item,s)||this._addIdentityChange(t,s)),t=t._next}else r=0,Ex(e,a=>{o=this._trackByFn(r,a),t===null||!Object.is(t.trackById,o)?(t=this._mismatch(t,a,o,r),i=!0):(i&&(t=this._verifyReinsertion(t,a,o,r)),Object.is(t.item,a)||this._addIdentityChange(t,a)),t=t._next,r++}),this.length=r;return this._truncate(t),this.collection=e,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let e;for(e=this._previousItHead=this._itHead;e!==null;e=e._next)e._nextPrevious=e._next;for(e=this._additionsHead;e!==null;e=e._nextAdded)e.previousIndex=e.currentIndex;for(this._additionsHead=this._additionsTail=null,e=this._movesHead;e!==null;e=e._nextMoved)e.previousIndex=e.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(e,t,i,r){let s;return e===null?s=this._itTail:(s=e._prev,this._remove(e)),e=this._unlinkedRecords===null?null:this._unlinkedRecords.get(i,null),e!==null?(Object.is(e.item,t)||this._addIdentityChange(e,t),this._reinsertAfter(e,s,r)):(e=this._linkedRecords===null?null:this._linkedRecords.get(i,r),e!==null?(Object.is(e.item,t)||this._addIdentityChange(e,t),this._moveAfter(e,s,r)):e=this._addAfter(new zm(t,i),s,r)),e}_verifyReinsertion(e,t,i,r){let s=this._unlinkedRecords===null?null:this._unlinkedRecords.get(i,null);return s!==null?e=this._reinsertAfter(s,e._prev,r):e.currentIndex!=r&&(e.currentIndex=r,this._addToMoves(e,r)),e}_truncate(e){for(;e!==null;){let t=e._next;this._addToRemovals(this._unlink(e)),e=t}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(e,t,i){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(e);let r=e._prevRemoved,s=e._nextRemoved;return r===null?this._removalsHead=s:r._nextRemoved=s,s===null?this._removalsTail=r:s._prevRemoved=r,this._insertAfter(e,t,i),this._addToMoves(e,i),e}_moveAfter(e,t,i){return this._unlink(e),this._insertAfter(e,t,i),this._addToMoves(e,i),e}_addAfter(e,t,i){return this._insertAfter(e,t,i),this._additionsTail===null?this._additionsTail=this._additionsHead=e:this._additionsTail=this._additionsTail._nextAdded=e,e}_insertAfter(e,t,i){let r=t===null?this._itHead:t._next;return e._next=r,e._prev=t,r===null?this._itTail=e:r._prev=e,t===null?this._itHead=e:t._next=e,this._linkedRecords===null&&(this._linkedRecords=new Eu),this._linkedRecords.put(e),e.currentIndex=i,e}_remove(e){return this._addToRemovals(this._unlink(e))}_unlink(e){this._linkedRecords!==null&&this._linkedRecords.remove(e);let t=e._prev,i=e._next;return t===null?this._itHead=i:t._next=i,i===null?this._itTail=t:i._prev=t,e}_addToMoves(e,t){return e.previousIndex===t||(this._movesTail===null?this._movesTail=this._movesHead=e:this._movesTail=this._movesTail._nextMoved=e),e}_addToRemovals(e){return this._unlinkedRecords===null&&(this._unlinkedRecords=new Eu),this._unlinkedRecords.put(e),e.currentIndex=null,e._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=e,e._prevRemoved=null):(e._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=e),e}_addIdentityChange(e,t){return e.item=t,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=e:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=e,e}},zm=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(e,t){this.item=e,this.trackById=t}},Gm=class{_head=null;_tail=null;add(e){this._head===null?(this._head=this._tail=e,e._nextDup=null,e._prevDup=null):(this._tail._nextDup=e,e._prevDup=this._tail,e._nextDup=null,this._tail=e)}get(e,t){let i;for(i=this._head;i!==null;i=i._nextDup)if((t===null||t<=i.currentIndex)&&Object.is(i.trackById,e))return i;return null}remove(e){let t=e._prevDup,i=e._nextDup;return t===null?this._head=i:t._nextDup=i,i===null?this._tail=t:i._prevDup=t,this._head===null}},Eu=class{map=new Map;put(e){let t=e.trackById,i=this.map.get(t);i||(i=new Gm,this.map.set(t,i)),i.add(e)}get(e,t){let i=e,r=this.map.get(i);return r?r.get(e,t):null}remove(e){let t=e.trackById;return this.map.get(t).remove(e)&&this.map.delete(t),e}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function Gx(n,e,t){let i=n.previousIndex;if(i===null)return i;let r=0;return t&&i<t.length&&(r=t[i]),i+e+r}function Wx(){return new Wm([new Vm])}var Wm=(()=>{class n{factories;static \u0275prov=It({token:n,providedIn:"root",factory:Wx});constructor(t){this.factories=t}static create(t,i){if(i!=null){let r=i.factories.slice();t=t.concat(r)}return new n(t)}static extend(t){return{provide:n,useFactory:()=>{let i=ot(n,{optional:!0,skipSelf:!0});return n.create(t,i||Wx())}}}find(t){let i=this.factories.find(r=>r.supports(t));if(i!=null)return i;throw new Je(901,!1)}}return n})();function jx(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;_t(lt.BootstrapApplicationStart);try{let s=r?.injector??tI(i),o=[zx(),G_,...t||[]],a=new La({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return JD({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{_t(lt.BootstrapApplicationEnd)}}var $x=null;function ja(){return $x}function jm(n){$x??=n}var Wa=class{};var Mu=class{$implicit;ngForOf;index;count;constructor(e,t,i,r){this.$implicit=e,this.ngForOf=t,this.index=i,this.count=r}get first(){return this.index===0}get last(){return this.index===this.count-1}get even(){return this.index%2===0}get odd(){return!this.even}},go=(()=>{class n{_viewContainer;_template;_differs;set ngForOf(t){this._ngForOf=t,this._ngForOfDirty=!0}set ngForTrackBy(t){this._trackByFn=t}get ngForTrackBy(){return this._trackByFn}_ngForOf=null;_ngForOfDirty=!0;_differ=null;_trackByFn;constructor(t,i,r){this._viewContainer=t,this._template=i,this._differs=r}set ngForTemplate(t){t&&(this._template=t)}ngDoCheck(){if(this._ngForOfDirty){this._ngForOfDirty=!1;let t=this._ngForOf;!this._differ&&t&&(this._differ=this._differs.find(t).create(this.ngForTrackBy))}if(this._differ){let t=this._differ.diff(this._ngForOf);t&&this._applyChanges(t)}}_applyChanges(t){let i=this._viewContainer;t.forEachOperation((r,s,o)=>{if(r.previousIndex==null)i.createEmbeddedView(this._template,new Mu(r.item,this._ngForOf,-1,-1),o===null?void 0:o);else if(o==null)i.remove(s===null?void 0:s);else if(s!==null){let a=i.get(s);i.move(a,o),qx(a,r)}});for(let r=0,s=i.length;r<s;r++){let a=i.get(r).context;a.index=r,a.count=s,a.ngForOf=this._ngForOf}t.forEachIdentityChange(r=>{let s=i.get(r.currentIndex);qx(s,r)})}static ngTemplateContextGuard(t,i){return!0}static \u0275fac=function(i){return new(i||n)(En(ds),En(yr),En(Wm))};static \u0275dir=mu({type:n,selectors:[["","ngFor","","ngForOf",""]],inputs:{ngForOf:"ngForOf",ngForTrackBy:"ngForTrackBy",ngForTemplate:"ngForTemplate"}})}return n})();function qx(n,e){n.context.$implicit=e.item}var $m=(()=>{class n{_viewContainer;_context=new Su;_thenTemplateRef=null;_elseTemplateRef=null;_thenViewRef=null;_elseViewRef=null;constructor(t,i){this._viewContainer=t,this._thenTemplateRef=i}set ngIf(t){this._context.$implicit=this._context.ngIf=t,this._updateView()}set ngIfThen(t){Xx(t,!1),this._thenTemplateRef=t,this._thenViewRef=null,this._updateView()}set ngIfElse(t){Xx(t,!1),this._elseTemplateRef=t,this._elseViewRef=null,this._updateView()}_updateView(){this._context.$implicit?this._thenViewRef||(this._viewContainer.clear(),this._elseViewRef=null,this._thenTemplateRef&&(this._thenViewRef=this._viewContainer.createEmbeddedView(this._thenTemplateRef,this._context))):this._elseViewRef||(this._viewContainer.clear(),this._thenViewRef=null,this._elseTemplateRef&&(this._elseViewRef=this._viewContainer.createEmbeddedView(this._elseTemplateRef,this._context)))}static ngIfUseIfTypeGuard;static ngTemplateGuard_ngIf;static ngTemplateContextGuard(t,i){return!0}static \u0275fac=function(i){return new(i||n)(En(ds),En(yr))};static \u0275dir=mu({type:n,selectors:[["","ngIf",""]],inputs:{ngIf:"ngIf",ngIfThen:"ngIfThen",ngIfElse:"ngIfElse"}})}return n})(),Su=class{$implicit=null;ngIf=null};function Xx(n,e){if(n&&!n.createEmbeddedView)throw new Je(2020,!1)}var Ri=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=pu({type:n});static \u0275inj=ga({})}return n})();function qm(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var $a=class{};var Yx="browser";var qa=class{_doc;constructor(e){this._doc=e}manager},wu=(()=>{class n extends qa{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(mt(Zn))};static \u0275prov=It({token:n,factory:n.\u0275fac})}return n})(),Du=new at(""),Jm=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(o=>{o.manager=this});let r=t.filter(o=>!(o instanceof wu));this._plugins=r.slice().reverse();let s=t.find(o=>o instanceof wu);s&&this._plugins.push(s)}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new Je(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(mt(Du),mt(xn))};static \u0275prov=It({token:n,factory:n.\u0275fac})}return n})(),Xm="ng-app-id";function Jx(n){for(let e of n)e.remove()}function Kx(n,e){let t=e.createElement("style");return t.textContent=n,t}function oI(n,e,t,i){let r=n.head?.querySelectorAll(`style[${Xm}="${e}"],link[${Xm}="${e}"]`);if(r)for(let s of r)s.removeAttribute(Xm),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function Zm(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var Km=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,oI(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,Kx);i?.forEach(r=>this.addUsage(r,this.external,Zm))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(Jx(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])Jx(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,Kx(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,Zm(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(mt(Zn),mt(su),mt(au,8),mt(ka))};static \u0275prov=It({token:n,factory:n.\u0275fac})}return n})(),Ym={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Qm=/%COMP%/g;var eb="%COMP%",aI=`_nghost-${eb}`,cI=`_ngcontent-${eb}`,lI=!0,uI=new at("",{factory:()=>lI});function dI(n){return cI.replace(Qm,n)}function fI(n){return aI.replace(Qm,n)}function tb(n,e){return e.map(t=>t.replace(Qm,n))}var eg=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;constructor(t,i,r,s,o,a,c=null,l=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.ngZone=a,this.nonce=c,this.tracingService=l,this.defaultRenderer=new Xa(t,o,a,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(t,i);return r instanceof Cu?r.applyToHost(t):r instanceof Ya&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.tracingService;switch(i.encapsulation){case hi.Emulated:s=new Cu(c,l,i,this.appId,u,o,a,d);break;case hi.ShadowDom:return new Tu(c,t,i,o,a,this.nonce,d,l);case hi.ExperimentalIsolatedShadowDom:return new Tu(c,t,i,o,a,this.nonce,d);default:s=new Ya(c,l,i,u,o,a,d);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(mt(Jm),mt(Km),mt(su),mt(uI),mt(Zn),mt(xn),mt(au),mt(Ua,8))};static \u0275prov=It({token:n,factory:n.\u0275fac})}return n})(),Xa=class{eventManager;doc;ngZone;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r){this.eventManager=e,this.doc=t,this.ngZone=i,this.tracingService=r}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(Ym[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(Qx(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(Qx(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new Je(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=Ym[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=Ym[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(Ai.DashCase|Ai.Important)?e.style.setProperty(t,i,r&Ai.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&Ai.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=ja().getGlobalEventTarget(this.doc,e),!e))throw new Je(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;e(t)===!1&&t.preventDefault()}}};function Qx(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var Tu=class extends Xa{hostEl;sharedStylesHost;shadowRoot;constructor(e,t,i,r,s,o,a,c){super(e,r,s,a),this.hostEl=t,this.sharedStylesHost=c,this.shadowRoot=t.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=i.styles;l=tb(i.id,l);for(let d of l){let f=document.createElement("style");o&&f.setAttribute("nonce",o),f.textContent=d,this.shadowRoot.appendChild(f)}let u=i.getExternalStyles?.();if(u)for(let d of u){let f=Zm(d,r);o&&f.setAttribute("nonce",o),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Ya=class extends Xa{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,c){super(e,s,o,a),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let l=i.styles;this.styles=c?tb(c,l):l,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&ao.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Cu=class extends Ya{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,c){let l=r+"-"+i.id;super(e,t,i,s,o,a,c,l),this.contentAttr=dI(l),this.hostAttr=fI(l)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var Iu=class n extends Wa{supportsDOMEvents=!0;static makeCurrent(){jm(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=hI();return t==null?null:pI(t)}resetBaseElement(){Za=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return qm(document.cookie,e)}},Za=null;function hI(){return Za=Za||document.head.querySelector("base"),Za?Za.getAttribute("href"):null}function pI(n){return new URL(n,document.baseURI).pathname}var mI=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=It({token:n,factory:n.\u0275fac})}return n})(),nb=["alt","control","meta","shift"],gI={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},yI={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},ib=(()=>{class n extends qa{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>ja().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),nb.forEach(l=>{let u=i.indexOf(l);u>-1&&(i.splice(u,1),o+=l+".")}),o+=s,i.length!=0||s.length===0)return null;let c={};return c.domEventName=r,c.fullKey=o,c}static matchEventFullKeyCode(t,i){let r=gI[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),nb.forEach(o=>{if(o!==r){let a=yI[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(mt(Zn))};static \u0275prov=It({token:n,factory:n.\u0275fac})}return n})();function tg(n,e,t){let i=te({rootComponent:n,platformRef:t?.platformRef},vI(e));return jx(i)}function vI(n){return{appProviders:[...MI,...n?.providers??[]],platformProviders:EI}}function _I(){Iu.makeCurrent()}function xI(){return new Gi}function bI(){return lm(document),document}var EI=[{provide:ka,useValue:Yx},{provide:ou,useValue:_I,multi:!0},{provide:Zn,useFactory:bI}];var MI=[{provide:va,useValue:"root"},{provide:Gi,useFactory:xI},{provide:Du,useClass:wu,multi:!0},{provide:Du,useClass:ib,multi:!0},eg,Km,Jm,{provide:ls,useExisting:eg},{provide:$a,useClass:mI},[]];var rb={providers:[Ap()]};var Fr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wb=0,Pg=1,Tb=2;var Ec=1,xd=2,jo=3,tr=0,gn=1,ii=2,Li=0,ys=1,Og=2,Lg=3,Fg=4,Cb=5,Ir=100,Db=101,Ib=102,Ab=103,Rb=104,Nb=200,Pb=201,Ob=202,Lb=203,Zu=204,Ju=205,Fb=206,kb=207,Ub=208,Bb=209,Vb=210,Hb=211,zb=212,Gb=213,Wb=214,bd=0,Ed=1,Md=2,vs=3,Sd=4,wd=5,Td=6,Cd=7,kg=0,jb=1,$b=2,bi=0,Ug=1,Bg=2,Vg=3,Hg=4,zg=5,Gg=6,Wg=7;var Sg=300,Ur=301,Ss=302,Dd=303,Id=304,Mc=306,_s=1e3,Ni=1001,Ku=1002,Jt=1003,qb=1004;var Sc=1005;var en=1006,Ad=1007;var Br=1008;var wn=1009,jg=1010,$g=1011,$o=1012,Rd=1013,Ei=1014,Mi=1015,Fi=1016,Nd=1017,Pd=1018,qo=1020,qg=35902,Xg=35899,Yg=1021,Zg=1022,ri=1023,Pi=1026,Vr=1027,Jg=1028,Od=1029,ws=1030,Ld=1031;var Fd=1033,wc=33776,Tc=33777,Cc=33778,Dc=33779,kd=35840,Ud=35841,Bd=35842,Vd=35843,Hd=36196,zd=37492,Gd=37496,Wd=37488,jd=37489,$d=37490,qd=37491,Xd=37808,Yd=37809,Zd=37810,Jd=37811,Kd=37812,Qd=37813,ef=37814,tf=37815,nf=37816,rf=37817,sf=37818,of=37819,af=37820,cf=37821,lf=36492,uf=36494,df=36495,ff=36283,hf=36284,pf=36285,mf=36286;var ic=2300,Qu=2301,Xu=2302,wg=2400,Tg=2401,Cg=2402;var Xb=3200;var Kg=0,Yb=1,nr="",kn="srgb",xs="srgb-linear",rc="linear",dt="srgb";var gs=7680;var Dg=519,Zb=512,Jb=513,Kb=514,gf=515,Qb=516,eE=517,yf=518,tE=519,Ig=35044;var Qg="300 es",xi=2e3,sc=2001;function ey(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function SI(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nE(){let n=No("canvas");return n.style.display="block",n}var sb={},Po=null;function ty(...n){let e="THREE."+n.shift();Po?Po("log",e,...n):console.log(e,...n)}function Ie(...n){let e="THREE."+n.shift();Po?Po("warn",e,...n):console.warn(e,...n)}function Re(...n){let e="THREE."+n.shift();Po?Po("error",e,...n):console.error(e,...n)}function Oo(...n){let e=n.join(" ");e in sb||(sb[e]=!0,Ie(...n))}function iE(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ob=1234567,tc=Math.PI/180,bs=180/Math.PI;function Xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function ny(n,e){return(n%e+e)%e}function wI(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function TI(n,e,t){return n!==e?(t-n)/(e-n):0}function nc(n,e,t){return(1-t)*n+t*e}function CI(n,e,t,i){return nc(n,e,1-Math.exp(-t*i))}function DI(n,e=1){return e-Math.abs(ny(n,e*2)-e)}function II(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function AI(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function RI(n,e){return n+Math.floor(Math.random()*(e-n+1))}function NI(n,e){return n+Math.random()*(e-n)}function PI(n){return n*(.5-Math.random())}function OI(n){n!==void 0&&(ob=n);let e=ob+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function LI(n){return n*tc}function FI(n){return n*bs}function kI(n){return(n&n-1)===0&&n!==0}function UI(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function BI(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function VI(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*u,a*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ao(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var iy={DEG2RAD:tc,RAD2DEG:bs,generateUUID:Xo,clamp:Xe,euclideanModulo:ny,mapLinear:wI,inverseLerp:TI,lerp:nc,damp:CI,pingpong:DI,smoothstep:II,smootherstep:AI,randInt:RI,randFloat:NI,randFloatSpread:PI,seededRandom:OI,degToRad:LI,radToDeg:FI,isPowerOfTwo:kI,ceilPowerOfTwo:UI,floorPowerOfTwo:BI,setQuaternionFromProperEuler:VI,normalize:pn,denormalize:Ao},Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],g=s[o+2],y=s[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a>=1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=y;return}if(d!==y||c!==f||l!==h||u!==g){let m=c*f+l*h+u*g+d*y;m<0&&(f=-f,h=-h,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let E=Math.acos(m),S=Math.sin(E);p=Math.sin(p*E)/S,a=Math.sin(a*E)/S,c=c*p+f*a,l=l*p+h*a,u=u*p+g*a,d=d*p+y*a}else{c=c*p+f*a,l=l*p+h*a,u=u*p+g*a,d=d*p+y*a;let E=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=E,l*=E,u*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*h-l*f,e[t+1]=c*g+u*f+l*d-a*h,e[t+2]=l*g+u*h+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),f=c(i/2),h=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"YZX":this._x=f*u*d+l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d-f*h*g;break;case"XZY":this._x=f*u*d-l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d+f*h*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ab.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ab.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ng.copy(this).projectOnVector(e),this.sub(ng)}reflect(e){return this.sub(ng.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ng=new L,ab=new Sn,ke=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],y=r[0],m=r[3],p=r[6],E=r[1],S=r[4],M=r[7],T=r[2],C=r[5],D=r[8];return s[0]=o*y+a*E+c*T,s[3]=o*m+a*S+c*C,s[6]=o*p+a*M+c*D,s[1]=l*y+u*E+d*T,s[4]=l*m+u*S+d*C,s[7]=l*p+u*M+d*D,s[2]=f*y+h*E+g*T,s[5]=f*m+h*S+g*C,s[8]=f*p+h*M+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*s,h=l*s-o*c,g=t*d+i*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*l-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=h*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ig.makeScale(e,t)),this}rotate(e){return this.premultiply(ig.makeRotation(-e)),this}translate(e,t){return this.premultiply(ig.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ig=new ke,cb=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lb=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function HI(){let n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=Ro(r.r),r.g=Ro(r.g),r.b=Ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Oo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Oo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:e,whitePoint:i,transfer:rc,toXYZ:cb,fromXYZ:lb,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:cb,fromXYZ:lb,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var tt=HI();function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yo,ed=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yo===void 0&&(yo=No("canvas")),yo.width=e.width,yo.height=e.height;let r=yo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(er(t[i]/255)*255):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zI=0,Lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zI++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(rg(r[o].image)):s.push(rg(r[o]))}else s=rg(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function rg(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var GI=0,sg=new L,ki=(()=>{class n extends Oi{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=Ni,s=Ni,o=en,a=Br,c=ri,l=wn,u=n.DEFAULT_ANISOTROPY,d=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GI++}),this.uuid=Xo(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sg).x}get height(){return this.source.getSize(sg).y}get depth(){return this.source.getSize(sg).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Ie(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){Ie(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Ku:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Ku:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=Sg,n.DEFAULT_ANISOTROPY=1,n})(),At=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(h+1)/2,T=(p+1)/2,C=(u+f)/4,D=(d+y)/4,O=(g+m)/4;return S>M&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=C/i,s=D/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=O/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=D/s,r=O/s),this.set(i,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-y)/E,this.z=(f-u)/E,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},td=class extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new ki(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Lo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends td{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oc=class extends ki{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nd=class extends ki{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(s,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Au.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Au.copy(i.boundingBox)),Au.applyMatrix4(e.matrixWorld),this.union(Au)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),Ru.subVectors(this.max,Ja),vo.subVectors(e.a,Ja),_o.subVectors(e.b,Ja),xo.subVectors(e.c,Ja),Er.subVectors(_o,vo),Mr.subVectors(xo,_o),fs.subVectors(vo,xo);let t=[0,-Er.z,Er.y,0,-Mr.z,Mr.y,0,-fs.z,fs.y,Er.z,0,-Er.x,Mr.z,0,-Mr.x,fs.z,0,-fs.x,-Er.y,Er.x,0,-Mr.y,Mr.x,0,-fs.y,fs.x,0];return!og(t,vo,_o,xo,Ru)||(t=[1,0,0,0,1,0,0,0,1],!og(t,vo,_o,xo,Ru))?!1:(Nu.crossVectors(Er,Mr),t=[Nu.x,Nu.y,Nu.z],og(t,vo,_o,xo,Ru))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new L,new L,new L,new L,new L,new L,new L,new L],yi=new L,Au=new Ar,vo=new L,_o=new L,xo=new L,Er=new L,Mr=new L,fs=new L,Ja=new L,Ru=new L,Nu=new L,hs=new L;function og(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){hs.fromArray(n,s);let a=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var WI=new Ar,Ka=new L,ag=new L,Fo=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):WI.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ag.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(ag)),this.expandByPoint(Ka.copy(e.center).sub(ag))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zi=new L,cg=new L,Pu=new L,Sr=new L,lg=new L,Ou=new L,ug=new L,ko=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cg.copy(e).add(t).multiplyScalar(.5),Pu.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(cg);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Pu),a=Sr.dot(this.direction),c=-Sr.dot(Pu),l=Sr.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*c-a,f=o*a-c,g=s*u,d>=0)if(f>=-g)if(f<=g){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),h=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-s,-c),s),h=f*(f+2*c)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),h=-d*d+f*(f+2*c)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(cg).addScaledVector(Pu,f),h}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){lg.subVectors(t,e),Ou.subVectors(i,e),ug.crossVectors(lg,Ou);let o=this.direction.dot(ug),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sr.subVectors(this.origin,e);let c=a*this.direction.dot(Ou.crossVectors(Sr,Ou));if(c<0)return null;let l=a*this.direction.dot(lg.cross(Sr));if(l<0||c+l>o)return null;let u=-a*Sr.dot(ug);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,f,h,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,f,h,g,y,m)}set(e,t,i,r,s,o,a,c,l,u,d,f,h,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/bo.setFromMatrixColumn(e,0).length(),s=1/bo.setFromMatrixColumn(e,1).length(),o=1/bo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,g=l*u,y=l*d;t[0]=f+y*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,g=l*u,y=l*d;t[0]=f-y*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=c*u,t[4]=g*l-h,t[8]=f*l+y,t[1]=c*d,t[5]=y*l+f,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,h=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-f*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*c,h=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jI,e,$I)}lookAt(e,t,i){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),wr.crossVectors(i,Ln),wr.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),wr.crossVectors(i,Ln)),wr.normalize(),Lu.crossVectors(Ln,wr),r[0]=wr.x,r[4]=Lu.x,r[8]=Ln.x,r[1]=wr.y,r[5]=Lu.y,r[9]=Ln.y,r[2]=wr.z,r[6]=Lu.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],y=i[6],m=i[10],p=i[14],E=i[3],S=i[7],M=i[11],T=i[15],C=r[0],D=r[4],O=r[8],_=r[12],b=r[1],A=r[5],U=r[9],k=r[13],j=r[2],W=r[6],z=r[10],V=r[14],Z=r[3],ue=r[7],se=r[11],fe=r[15];return s[0]=o*C+a*b+c*j+l*Z,s[4]=o*D+a*A+c*W+l*ue,s[8]=o*O+a*U+c*z+l*se,s[12]=o*_+a*k+c*V+l*fe,s[1]=u*C+d*b+f*j+h*Z,s[5]=u*D+d*A+f*W+h*ue,s[9]=u*O+d*U+f*z+h*se,s[13]=u*_+d*k+f*V+h*fe,s[2]=g*C+y*b+m*j+p*Z,s[6]=g*D+y*A+m*W+p*ue,s[10]=g*O+y*U+m*z+p*se,s[14]=g*_+y*k+m*V+p*fe,s[3]=E*C+S*b+M*j+T*Z,s[7]=E*D+S*A+M*W+T*ue,s[11]=E*O+S*U+M*z+T*se,s[15]=E*_+S*k+M*V+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],y=e[7],m=e[11],p=e[15],E=c*h-l*f,S=a*h-l*d,M=a*f-c*d,T=o*h-l*u,C=o*f-c*u,D=o*d-a*u;return t*(y*E-m*S+p*M)-i*(g*E-m*T+p*C)+r*(g*S-y*T+p*D)-s*(g*M-y*C+m*D)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],y=e[13],m=e[14],p=e[15],E=d*m*l-y*f*l+y*c*h-a*m*h-d*c*p+a*f*p,S=g*f*l-u*m*l-g*c*h+o*m*h+u*c*p-o*f*p,M=u*y*l-g*d*l+g*a*h-o*y*h-u*a*p+o*d*p,T=g*d*c-u*y*c-g*a*f+o*y*f+u*a*m-o*d*m,C=t*E+i*S+r*M+s*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=E*D,e[1]=(y*f*s-d*m*s-y*r*h+i*m*h+d*r*p-i*f*p)*D,e[2]=(a*m*s-y*c*s+y*r*l-i*m*l-a*r*p+i*c*p)*D,e[3]=(d*c*s-a*f*s-d*r*l+i*f*l+a*r*h-i*c*h)*D,e[4]=S*D,e[5]=(u*m*s-g*f*s+g*r*h-t*m*h-u*r*p+t*f*p)*D,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*D,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*h+t*c*h)*D,e[8]=M*D,e[9]=(g*d*s-u*y*s-g*i*h+t*y*h+u*i*p-t*d*p)*D,e[10]=(o*y*s-g*a*s+g*i*l-t*y*l-o*i*p+t*a*p)*D,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*h-t*a*h)*D,e[12]=T*D,e[13]=(u*y*r-g*d*r+g*i*f-t*y*f-u*i*m+t*d*m)*D,e[14]=(g*a*r-o*y*r-g*i*c+t*y*c+o*i*m-t*a*m)*D,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*f+t*a*f)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,f=s*l,h=s*u,g=s*d,y=o*u,m=o*d,p=a*d,E=c*l,S=c*u,M=c*d,T=i.x,C=i.y,D=i.z;return r[0]=(1-(y+p))*T,r[1]=(h+M)*T,r[2]=(g-S)*T,r[3]=0,r[4]=(h-M)*C,r[5]=(1-(f+p))*C,r[6]=(m+E)*C,r[7]=0,r[8]=(g+S)*D,r[9]=(m-E)*D,r[10]=(1-(f+y))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;if(e.x=r[12],e.y=r[13],e.z=r[14],this.determinant()===0)return i.set(1,1,1),t.identity(),this;let s=bo.set(r[0],r[1],r[2]).length(),o=bo.set(r[4],r[5],r[6]).length(),a=bo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),vi.copy(this);let l=1/s,u=1/o,d=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=xi,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===xi)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===sc)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xi,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===xi)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===sc)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bo=new L,vi=new Ct,jI=new L(0,0,0),$I=new L(1,1,1),wr=new L,Lu=new L,Ln=new L,ub=new Ct,db=new Sn,Rr=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],l=s[1],u=s[5],d=s[9],f=s[2],h=s[6],g=s[10];switch(i){case"XYZ":this._y=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ub.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ub,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return db.setFromEuler(this),this.setFromQuaternion(db,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),ac=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qI=0,fb=new L,Eo=new Sn,Ji=new Ct,Fu=new L,Qa=new L,XI=new L,YI=new Sn,hb=new L(1,0,0),pb=new L(0,1,0),mb=new L(0,0,1),gb={type:"added"},ZI={type:"removed"},Mo={type:"childadded",child:null},dg={type:"childremoved",child:null},ti=(()=>{class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qI++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,i=new Rr,r=new Sn,s=new L(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ke}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Eo.setFromAxisAngle(t,i),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(t,i){return Eo.setFromAxisAngle(t,i),this.quaternion.premultiply(Eo),this}rotateX(t){return this.rotateOnAxis(hb,t)}rotateY(t){return this.rotateOnAxis(pb,t)}rotateZ(t){return this.rotateOnAxis(mb,t)}translateOnAxis(t,i){return fb.copy(t).applyQuaternion(this.quaternion),this.position.add(fb.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(hb,t)}translateY(t){return this.translateOnAxis(pb,t)}translateZ(t){return this.translateOnAxis(mb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Fu.copy(t):Fu.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Qa,Fu,this.up):Ji.lookAt(Fu,Qa,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(Ji),this.quaternion.premultiply(Eo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gb),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ZI),dg.child=t,this.dispatchEvent(dg),dg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gb),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,XI),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,YI,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>Ye(te({},c),{boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>te({},c)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let f=l[u];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,u=this.material.length;l<u;l++)c.push(o(t.materials,this.material[l]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(o(t.animations,l))}}if(i){let c=a(t.geometries),l=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),g=a(t.animations),y=a(t.nodes);c.length>0&&(r.geometries=c),l.length>0&&(r.materials=l),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),f.length>0&&(r.shapes=f),h.length>0&&(r.skeletons=h),g.length>0&&(r.animations=g),y.length>0&&(r.nodes=y)}return r.object=s,r;function a(c){let l=[];for(let u in c){let d=c[u];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}}return n.DEFAULT_UP=new L(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),_i=new L,Ki=new L,fg=new L,Qi=new L,So=new L,wo=new L,yb=new L,hg=new L,pg=new L,mg=new L,gg=new At,yg=new At,vg=new At,Dr=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_i.subVectors(r,t),Ki.subVectors(i,t),fg.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Ki),c=_i.dot(fg),l=Ki.dot(Ki),u=Ki.dot(fg),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return gg.setScalar(0),yg.setScalar(0),vg.setScalar(0),gg.fromBufferAttribute(e,t),yg.fromBufferAttribute(e,i),vg.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gg,s.x),o.addScaledVector(yg,s.y),o.addScaledVector(vg,s.z),o}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),Ki.subVectors(e,t),_i.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;So.subVectors(r,i),wo.subVectors(s,i),hg.subVectors(e,i);let c=So.dot(hg),l=wo.dot(hg);if(c<=0&&l<=0)return t.copy(i);pg.subVectors(e,r);let u=So.dot(pg),d=wo.dot(pg);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(So,o);mg.subVectors(e,s);let h=So.dot(mg),g=wo.dot(mg);if(g>=0&&h<=g)return t.copy(s);let y=h*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(wo,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return yb.subVectors(s,r),a=(d-u)/(d-u+(h-g)),t.copy(r).addScaledVector(yb,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(So,o).addScaledVector(wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},ku={h:0,s:0,l:0};function _g(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=ny(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_g(o,s,e+1/3),this.g=_g(o,s,e),this.b=_g(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=kn){function i(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let i=rE[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return tt.workingToColorSpace(an.copy(this),e),Math.round(Xe(an.r*255,0,255))*65536+Math.round(Xe(an.g*255,0,255))*256+Math.round(Xe(an.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);let i=an.r,r=an.g,s=an.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=kn){tt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,r=an.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(ku);let i=nc(Tr.h,ku.h,t),r=nc(Tr.s,ku.s,t),s=nc(Tr.l,ku.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new nt;nt.NAMES=rE;var JI=0,Nr=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JI++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=ys,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Ju,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zu&&(i.blendSrc=this.blendSrc),this.blendDst!==Ju&&(i.blendDst=this.blendDst),this.blendEquation!==Ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Es=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=kg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new L,Uu=new Oe,KI=0,Un=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KI++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ig,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uu.fromBufferAttribute(this,t),Uu.applyMatrix3(e),this.setXY(t,Uu.x,Uu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ao(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ao(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ao(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ao(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ao(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ig&&(e.usage=this.usage),e}};var cc=class extends Un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var lc=class extends Un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ft=class extends Un{constructor(e,t,i){super(new Float32Array(e),t,i)}},QI=0,Kn=new Ct,xg=new ti,To=new L,Fn=new Ar,ec=new Ar,Yt=new L,Vn=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QI++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?lc:cc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return xg.lookAt(e),xg.updateMatrix(),this.applyMatrix4(xg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ec.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Fn.min,ec.min),Fn.expandByPoint(Yt),Yt.addVectors(Fn.max,ec.max),Fn.expandByPoint(Yt)):(Fn.expandByPoint(ec.min),Fn.expandByPoint(ec.max))}Fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(To.fromBufferAttribute(e,l),Yt.add(To)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<i.count;O++)a[O]=new L,c[O]=new L;let l=new L,u=new L,d=new L,f=new Oe,h=new Oe,g=new Oe,y=new L,m=new L;function p(O,_,b){l.fromBufferAttribute(i,O),u.fromBufferAttribute(i,_),d.fromBufferAttribute(i,b),f.fromBufferAttribute(s,O),h.fromBufferAttribute(s,_),g.fromBufferAttribute(s,b),u.sub(l),d.sub(l),h.sub(f),g.sub(f);let A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(A),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(A),a[O].add(y),a[_].add(y),a[b].add(y),c[O].add(m),c[_].add(m),c[b].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let O=0,_=E.length;O<_;++O){let b=E[O],A=b.start,U=b.count;for(let k=A,j=A+U;k<j;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new L,M=new L,T=new L,C=new L;function D(O){T.fromBufferAttribute(r,O),C.copy(T);let _=a[O];S.copy(_),S.sub(T.multiplyScalar(T.dot(_))).normalize(),M.crossVectors(C,_);let A=M.dot(c[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,A)}for(let O=0,_=E.length;O<_;++O){let b=E[O],A=b.start,U=b.count;for(let k=A,j=A+U;k<j;k+=3)D(e.getX(k+0)),D(e.getX(k+1)),D(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,d=new L;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),h=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?h=c[y]*a.data.stride+a.offset:h=c[y]*u;for(let p=0;p<u;p++)f[g++]=l[h++]}return new Un(f,u,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vb=new Ct,ps=new ko,Bu=new Fo,_b=new L,Vu=new L,Hu=new L,zu=new L,bg=new L,Gu=new L,xb=new L,Wu=new L,$e=class extends ti{constructor(e=new Vn,t=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Gu.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(bg.fromBufferAttribute(d,e),o?Gu.addScaledVector(bg,u):Gu.addScaledVector(bg.sub(t),u))}t.add(Gu)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bu.copy(i.boundingSphere),Bu.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(Bu.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Bu,_b)===null||ps.origin.distanceToSquared(_b)>(e.far-e.near)**2))&&(vb.copy(s).invert(),ps.copy(e.ray).applyMatrix4(vb),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=E,T=S;M<T;M+=3){let C=a.getX(M),D=a.getX(M+1),O=a.getX(M+2);r=ju(this,p,e,i,l,u,d,C,D,O),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let E=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);r=ju(this,o,e,i,l,u,d,E,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let M=E,T=S;M<T;M+=3){let C=M,D=M+1,O=M+2;r=ju(this,p,e,i,l,u,d,C,D,O),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let E=m,S=m+1,M=m+2;r=ju(this,o,e,i,l,u,d,E,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function eA(n,e,t,i,r,s,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===tr,a),c===null)return null;Wu.copy(a),Wu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wu);return l<t.near||l>t.far?null:{distance:l,point:Wu.clone(),object:n}}function ju(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Vu),n.getVertexPosition(c,Hu),n.getVertexPosition(l,zu);let u=eA(n,e,t,i,Vu,Hu,zu,xb);if(u){let d=new L;Dr.getBarycoord(xb,Vu,Hu,zu,d),r&&(u.uv=Dr.getInterpolatedAttribute(r,a,c,l,d,new Oe)),s&&(u.uv1=Dr.getInterpolatedAttribute(s,a,c,l,d,new Oe)),o&&(u.normal=Dr.getInterpolatedAttribute(o,a,c,l,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Dr.getNormal(Vu,Hu,zu,f.normal),u.face=f,u.barycoord=d}return u}var mn=class n extends Vn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(d,2));function g(y,m,p,E,S,M,T,C,D,O,_){let b=M/D,A=T/O,U=M/2,k=T/2,j=C/2,W=D+1,z=O+1,V=0,Z=0,ue=new L;for(let se=0;se<z;se++){let fe=se*A-k;for(let He=0;He<W;He++){let Ue=He*b-U;ue[y]=Ue*E,ue[m]=fe*S,ue[p]=j,l.push(ue.x,ue.y,ue.z),ue[y]=0,ue[m]=0,ue[p]=C>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(He/D),d.push(1-se/O),V+=1}}for(let se=0;se<O;se++)for(let fe=0;fe<D;fe++){let He=f+fe+W*se,Ue=f+fe+W*(se+1),Mt=f+(fe+1)+W*(se+1),ct=f+(fe+1)+W*se;c.push(He,Ue,ct),c.push(Ue,Mt,ct),Z+=6}a.addGroup(h,Z,_),h+=Z,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Ts(n[t]);for(let r in i)e[r]=i[r]}return e}function tA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ry(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var sE={clone:Ts,merge:ln},nA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nA,this.fragmentShader=iA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=tA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},uc=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new L,bb=new Oe,Eb=new Oe,Zt=class extends uc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,bb,Eb),t.subVectors(Eb,bb)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Co=-90,Do=1,id=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(Co,Do,e,t);r.layers=this.layers,this.add(r);let s=new Zt(Co,Do,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Co,Do,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Co,Do,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Co,Do,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Co,Do,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dc=class extends ki{constructor(e=[],t=Ur,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mn(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Li});s.uniforms.tEquirect.value=t;let o=new $e(r,s),a=t.minFilter;return t.minFilter===Br&&(t.minFilter=en),new id(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ei=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},rA={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rA)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var hc=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rr,this.environmentIntensity=1,this.environmentRotation=new Rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var rd=class extends ki{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Jt,u=Jt,d,f){super(null,o,a,c,l,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eg=new L,sA=new L,oA=new ke,Qn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Eg.subVectors(i,t).cross(sA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Eg),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||oA.getNormalMatrix(e),r=this.coplanarPoint(Eg).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Fo,aA=new Oe(.5,.5),$u=new L,Bo=class{constructor(e=new Qn,t=new Qn,i=new Qn,r=new Qn,s=new Qn,o=new Qn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],f=s[6],h=s[7],g=s[8],y=s[9],m=s[10],p=s[11],E=s[12],S=s[13],M=s[14],T=s[15];if(r[0].setComponents(l-o,h-u,p-g,T-E).normalize(),r[1].setComponents(l+o,h+u,p+g,T+E).normalize(),r[2].setComponents(l+a,h+d,p+y,T+S).normalize(),r[3].setComponents(l-a,h-d,p-y,T-S).normalize(),i)r[4].setComponents(c,f,m,M).normalize(),r[5].setComponents(l-c,h-f,p-m,T-M).normalize();else if(r[4].setComponents(l-c,h-f,p-m,T-M).normalize(),t===xi)r[5].setComponents(l+c,h+f,p+m,T+M).normalize();else if(t===sc)r[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=aA.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if($u.x=r.normal.x>0?e.max.x:e.min.x,$u.y=r.normal.y>0?e.max.y:e.min.y,$u.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($u)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends ki{constructor(e,t,i=Ei,r,s,o,a=Jt,c=Jt,l,u=Pi,d=1){if(u!==Pi&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sd=class extends Pr{constructor(e,t=Ei,i=Ur,r,s,o=Jt,a=Jt,c,l=Pi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pc=class extends ki{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mc=class n extends Vn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,f=t,h=2*d+f,g=i*2+s,y=r+1,m=new L,p=new L;for(let E=0;E<=g;E++){let S=0,M=0,T=0,C=0;if(E<=i){let _=E/i,b=_*Math.PI/2;M=-u-e*Math.cos(b),T=e*Math.sin(b),C=-e*Math.cos(b),S=_*d}else if(E<=i+s){let _=(E-i)/s;M=-u+_*t,T=e,C=0,S=d+_*f}else{let _=(E-i-s)/i,b=_*Math.PI/2;M=u+e*Math.sin(b),T=e*Math.cos(b),C=e*Math.sin(b),S=d+f+_*d}let D=Math.max(0,Math.min(1,S/h)),O=0;E===0?O=.5/r:E===g&&(O=-.5/r);for(let _=0;_<=r;_++){let b=_/r,A=b*Math.PI*2,U=Math.sin(A),k=Math.cos(A);p.x=-T*k,p.y=M,p.z=T*U,a.push(p.x,p.y,p.z),m.set(-T*k,C,T*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+O,D)}if(E>0){let _=(E-1)*y;for(let b=0;b<r;b++){let A=_+b,U=_+b+1,k=E*y+b,j=E*y+b+1;o.push(A,U,k),o.push(U,j,k)}}}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},gc=class n extends Vn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,u=new Oe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vo=class n extends Vn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,y=[],m=i/2,p=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(h,2));function E(){let M=new L,T=new L,C=0,D=(t-e)/i;for(let O=0;O<=s;O++){let _=[],b=O/s,A=b*(t-e)+e;for(let U=0;U<=r;U++){let k=U/r,j=k*c+a,W=Math.sin(j),z=Math.cos(j);T.x=A*W,T.y=-b*i+m,T.z=A*z,d.push(T.x,T.y,T.z),M.set(W,D,z).normalize(),f.push(M.x,M.y,M.z),h.push(k,1-b),_.push(g++)}y.push(_)}for(let O=0;O<r;O++)for(let _=0;_<s;_++){let b=y[_][O],A=y[_+1][O],U=y[_+1][O+1],k=y[_][O+1];(e>0||_!==0)&&(u.push(b,A,k),C+=3),(t>0||_!==s-1)&&(u.push(A,U,k),C+=3)}l.addGroup(p,C,0),p+=C}function S(M){let T=g,C=new Oe,D=new L,O=0,_=M===!0?e:t,b=M===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,m*b,0),f.push(0,b,0),h.push(.5,.5),g++;let A=g;for(let U=0;U<=r;U++){let j=U/r*c+a,W=Math.cos(j),z=Math.sin(j);D.x=_*z,D.y=m*b,D.z=_*W,d.push(D.x,D.y,D.z),f.push(0,b,0),C.x=W*.5+.5,C.y=z*.5*b+.5,h.push(C.x,C.y),g++}for(let U=0;U<r;U++){let k=T+U,j=A+U;M===!0?u.push(j,j+1,k):u.push(j+1,j,k),O+=3}l.addGroup(p,O,M===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class n extends Vn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,f=t/c,h=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let E=p*f-o;for(let S=0;S<l;S++){let M=S*d-s;g.push(M,-E,0),y.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let S=E+l*p,M=E+l*(p+1),T=E+1+l*(p+1),C=E+1+l*p;h.push(S,M,C),h.push(M,T,C)}this.setIndex(h),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var od=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kg,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ad=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qu(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var Ms=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ld=class extends Ms{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wg,endingEnd:wg}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tg:s=e,a=2*t-i;break;case Cg:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tg:o=e,c=2*i-t;break;case Cg:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,E=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,S=(-1-h)*m+(1.5+h)*y+.5*g,M=h*m-h*y;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+E*o[l+T]+S*o[c+T]+M*o[d+T];return s}},ud=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*d+o[c+f]*u;return s}},dd=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qu(t,this.TimeBufferType),this.values=qu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qu(e.times,Array),values:qu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ld(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ic:t=this.InterpolantFactoryMethodDiscrete;break;case Qu:t=this.InterpolantFactoryMethodLinear;break;case Xu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ic;case this.InterpolantFactoryMethodLinear:return Qu;case this.InterpolantFactoryMethodSmooth:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Re("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Re("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Re("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&SI(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Re("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Xu,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Qu;var Or=class extends zn{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=ic;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}};fd.prototype.ValueTypeName="color";var hd=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}};hd.prototype.ValueTypeName="number";var pd=class extends Ms{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Sn.slerpFlat(s,0,o,l-a,o,l,c);return s}},yc=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}};yc.prototype.ValueTypeName="quaternion";yc.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends zn{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=ic;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}};md.prototype.ValueTypeName="vector";var Yu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},gd=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},oE=new gd,sy=(()=>{class n{constructor(t){this.manager=t!==void 0?t:oE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let r=this;return new Promise(function(s,o){r.load(t,s,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}return n.DEFAULT_MATERIAL_NAME="__DEFAULT",n})();var Io=new WeakMap,yd=class extends sy{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Yu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Io.get(o);d===void 0&&(d=[],Io.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=No("img");function c(){u(),t&&t(this);let d=Io.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}Io.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),Yu.remove(`image:${e}`);let f=Io.get(this)||[];for(let h=0;h<f.length;h++){let g=f[h];g.onError&&g.onError(d)}Io.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yu.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ho=class extends sy{constructor(e){super(e)}load(e,t,i,r){let s=new ki,o=new yd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},zo=class extends ti{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Mg=new Ct,Mb=new L,Sb=new L,vd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Mb.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mb),Sb.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sb),t.updateMatrixWorld(),Mg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mg,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ag=class extends vd{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=bs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vc=class extends zo{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ag}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rg=class extends vd{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Go=class extends zo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Rg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_c=class extends uc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var xc=class extends zo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var _d=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var oy="\\[\\]\\.:\\/",cA=new RegExp("["+oy+"]","g"),ay="[^"+oy+"]",lA="[^"+oy.replace("\\.","")+"]",uA=/((?:WC+[\/:])*)/.source.replace("WC",ay),dA=/(WCOD+)?/.source.replace("WCOD",lA),fA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ay),hA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ay),pA=new RegExp("^"+uA+dA+fA+hA+"$"),mA=["material","materials","bones","map"],Ng=class{constructor(e,t,i){let r=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cA,"")}static parseTrackName(t){let i=pA.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);mA.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===i||c.uuid===i)return c;let l=r(c.children);if(l)return l}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;Re("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=Ng,n})();Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p6=new Float32Array(1);var Wo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bc=class extends Oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ie("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function cy(n,e,t,i){let r=gA(i);switch(t){case Yg:return n*e;case Jg:return n*e/r.components*r.byteLength;case Od:return n*e/r.components*r.byteLength;case ws:return n*e*2/r.components*r.byteLength;case Ld:return n*e*2/r.components*r.byteLength;case Zg:return n*e*3/r.components*r.byteLength;case ri:return n*e*4/r.components*r.byteLength;case Fd:return n*e*4/r.components*r.byteLength;case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ud:case Vd:return Math.max(n,16)*Math.max(e,8)/4;case kd:case Bd:return Math.max(n,8)*Math.max(e,8)/2;case Hd:case zd:case Wd:case jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gd:case $d:case qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ef:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case of:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case af:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lf:case uf:case df:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ff:case hf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pf:case mf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gA(n){switch(n){case wn:case jg:return{byteLength:1,components:1};case $o:case $g:case Fi:return{byteLength:2,components:1};case Nd:case Pd:return{byteLength:2,components:4};case Ei:case Rd:case Mi:return{byteLength:4,components:1};case qg:case Xg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");function IE(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function vA(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],y=d[h];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let y=d[h];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var _A=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xA=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,EA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,TA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,CA=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,DA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RA=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,NA=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,PA=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,OA=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,LA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,VA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,HA=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,GA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,WA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$A=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YA="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,KA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,QA=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,y1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,D1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,iR=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sR=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,oR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aR=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dR=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fR=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hR=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_R=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ER=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wR=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,TR=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,CR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,DR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AR=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RR=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,PR=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OR=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FR=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kR=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UR=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,BR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VR=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,GR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$R=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XR=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ZR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,JR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:_A,alphahash_pars_fragment:xA,alphamap_fragment:bA,alphamap_pars_fragment:EA,alphatest_fragment:MA,alphatest_pars_fragment:SA,aomap_fragment:wA,aomap_pars_fragment:TA,batching_pars_vertex:CA,batching_vertex:DA,begin_vertex:IA,beginnormal_vertex:AA,bsdfs:RA,iridescence_fragment:NA,bumpmap_pars_fragment:PA,clipping_planes_fragment:OA,clipping_planes_pars_fragment:LA,clipping_planes_pars_vertex:FA,clipping_planes_vertex:kA,color_fragment:UA,color_pars_fragment:BA,color_pars_vertex:VA,color_vertex:HA,common:zA,cube_uv_reflection_fragment:GA,defaultnormal_vertex:WA,displacementmap_pars_vertex:jA,displacementmap_vertex:$A,emissivemap_fragment:qA,emissivemap_pars_fragment:XA,colorspace_fragment:YA,colorspace_pars_fragment:ZA,envmap_fragment:JA,envmap_common_pars_fragment:KA,envmap_pars_fragment:QA,envmap_pars_vertex:e1,envmap_physical_pars_fragment:d1,envmap_vertex:t1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:r1,fog_pars_fragment:s1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:a1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:l1,lights_pars_begin:u1,lights_toon_fragment:f1,lights_toon_pars_fragment:h1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:y1,lights_fragment_begin:v1,lights_fragment_maps:_1,lights_fragment_end:x1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:S1,map_fragment:w1,map_pars_fragment:T1,map_particle_fragment:C1,map_particle_pars_fragment:D1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:A1,morphinstance_vertex:R1,morphcolor_vertex:N1,morphnormal_vertex:P1,morphtarget_pars_vertex:O1,morphtarget_vertex:L1,normal_fragment_begin:F1,normal_fragment_maps:k1,normal_pars_fragment:U1,normal_pars_vertex:B1,normal_vertex:V1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:j1,opaque_fragment:$1,packing:q1,premultiplied_alpha_fragment:X1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:J1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:eR,shadowmap_pars_vertex:tR,shadowmap_vertex:nR,shadowmask_pars_fragment:iR,skinbase_vertex:rR,skinning_pars_vertex:sR,skinning_vertex:oR,skinnormal_vertex:aR,specularmap_fragment:cR,specularmap_pars_fragment:lR,tonemapping_fragment:uR,tonemapping_pars_fragment:dR,transmission_fragment:fR,transmission_pars_fragment:hR,uv_pars_fragment:pR,uv_pars_vertex:mR,uv_vertex:gR,worldpos_vertex:yR,background_vert:vR,background_frag:_R,backgroundCube_vert:xR,backgroundCube_frag:bR,cube_vert:ER,cube_frag:MR,depth_vert:SR,depth_frag:wR,distance_vert:TR,distance_frag:CR,equirect_vert:DR,equirect_frag:IR,linedashed_vert:AR,linedashed_frag:RR,meshbasic_vert:NR,meshbasic_frag:PR,meshlambert_vert:OR,meshlambert_frag:LR,meshmatcap_vert:FR,meshmatcap_frag:kR,meshnormal_vert:UR,meshnormal_frag:BR,meshphong_vert:VR,meshphong_frag:HR,meshphysical_vert:zR,meshphysical_frag:GR,meshtoon_vert:WR,meshtoon_frag:jR,points_vert:$R,points_frag:qR,shadow_vert:XR,shadow_frag:YR,sprite_vert:ZR,sprite_frag:JR},ce={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Bi={basic:{uniforms:ln([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:ln([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:ln([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:ln([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:ln([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:ln([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:ln([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:ln([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:ln([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:ln([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:ln([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:ln([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:ln([ce.lights,ce.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Bi.physical={uniforms:ln([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var vf={r:0,b:0,g:0},Cs=new Rr,KR=new Ct;function QR(n,e,t,i,r,s,o){let a=new nt(0),c=s===!0?0:1,l,u,d=null,f=0,h=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function y(S){let M=!1,T=g(S);T===null?p(a,c):T&&T.isColor&&(p(T,1),M=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,M){let T=g(M);T&&(T.isCubeTexture||T.mapping===Mc)?(u===void 0&&(u=new $e(new mn(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ts(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,D,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Cs.copy(M.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(KR.makeRotationFromEuler(Cs)),u.material.toneMapped=tt.getTransfer(T.colorSpace)!==dt,(d!==T||f!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new $e(new ni(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ts(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(vf,ry(n)),i.buffers.color.setClear(vf.r,vf.g,vf.b,M,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:y,addToRenderList:m,dispose:E}}function eN(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(b,A,U,k,j){let W=!1,z=d(k,U,A);s!==z&&(s=z,l(s.object)),W=h(b,k,U,j),W&&g(b,k,U,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(b,A,U,k),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,A,U){let k=U.wireframe===!0,j=i[b.id];j===void 0&&(j={},i[b.id]=j);let W=j[A.id];W===void 0&&(W={},j[A.id]=W);let z=W[k];return z===void 0&&(z=f(c()),W[k]=z),z}function f(b){let A=[],U=[],k=[];for(let j=0;j<t;j++)A[j]=0,U[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:U,attributeDivisors:k,object:b,attributes:{},index:null}}function h(b,A,U,k){let j=s.attributes,W=A.attributes,z=0,V=U.getAttributes();for(let Z in V)if(V[Z].location>=0){let se=j[Z],fe=W[Z];if(fe===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),se===void 0||se.attribute!==fe||fe&&se.data!==fe.data)return!0;z++}return s.attributesNum!==z||s.index!==k}function g(b,A,U,k){let j={},W=A.attributes,z=0,V=U.getAttributes();for(let Z in V)if(V[Z].location>=0){let se=W[Z];se===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let fe={};fe.attribute=se,se&&se.data&&(fe.data=se.data),j[Z]=fe,z++}s.attributes=j,s.attributesNum=z,s.index=k}function y(){let b=s.newAttributes;for(let A=0,U=b.length;A<U;A++)b[A]=0}function m(b){p(b,0)}function p(b,A){let U=s.newAttributes,k=s.enabledAttributes,j=s.attributeDivisors;U[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),j[b]!==A&&(n.vertexAttribDivisor(b,A),j[b]=A)}function E(){let b=s.newAttributes,A=s.enabledAttributes;for(let U=0,k=A.length;U<k;U++)A[U]!==b[U]&&(n.disableVertexAttribArray(U),A[U]=0)}function S(b,A,U,k,j,W,z){z===!0?n.vertexAttribIPointer(b,A,U,j,W):n.vertexAttribPointer(b,A,U,k,j,W)}function M(b,A,U,k){y();let j=k.attributes,W=U.getAttributes(),z=A.defaultAttributeValues;for(let V in W){let Z=W[V];if(Z.location>=0){let ue=j[V];if(ue===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){let se=ue.normalized,fe=ue.itemSize,He=e.get(ue);if(He===void 0)continue;let Ue=He.buffer,Mt=He.type,ct=He.bytesPerElement,q=Mt===n.INT||Mt===n.UNSIGNED_INT||ue.gpuType===Rd;if(ue.isInterleavedBufferAttribute){let J=ue.data,ge=J.stride,Be=ue.offset;if(J.isInstancedInterleavedBuffer){for(let xe=0;xe<Z.locationSize;xe++)p(Z.location+xe,J.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<Z.locationSize;xe++)m(Z.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let xe=0;xe<Z.locationSize;xe++)S(Z.location+xe,fe/Z.locationSize,Mt,se,ge*ct,(Be+fe/Z.locationSize*xe)*ct,q)}else{if(ue.isInstancedBufferAttribute){for(let J=0;J<Z.locationSize;J++)p(Z.location+J,ue.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let J=0;J<Z.locationSize;J++)m(Z.location+J);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let J=0;J<Z.locationSize;J++)S(Z.location+J,fe/Z.locationSize,Mt,se,fe*ct,fe/Z.locationSize*J*ct,q)}}else if(z!==void 0){let se=z[V];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Z.location,se);break;case 3:n.vertexAttrib3fv(Z.location,se);break;case 4:n.vertexAttrib4fv(Z.location,se);break;default:n.vertexAttrib1fv(Z.location,se)}}}}E()}function T(){O();for(let b in i){let A=i[b];for(let U in A){let k=A[U];for(let j in k)u(k[j].object),delete k[j];delete A[U]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let U in A){let k=A[U];for(let j in k)u(k[j].object),delete k[j];delete A[U]}delete i[b.id]}function D(b){for(let A in i){let U=i[A];if(U[b.id]===void 0)continue;let k=U[b.id];for(let j in k)u(k[j].object),delete k[j];delete U[b.id]}}function O(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:O,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function tN(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,i,1)}function c(l,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*f[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nN(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==ri&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let O=D===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==wn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Mi&&!O)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:C}}function iN(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Qn,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let E=s?0:i,S=E*4,M=p.clippingState||null;c.value=M,M=u(g,f,S,h);for(let T=0;T!==S;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=h+y*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=h;S!==y;++S,M+=4)o.copy(d[S]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function rN(n){let e=new WeakMap;function t(o,a){return a===Dd?o.mapping=Ur:a===Id&&(o.mapping=Ss),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dd||a===Id)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new fc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Hr=4,aE=[.125,.215,.35,.446,.526,.582],Is=20,sN=256,Ic=new _c,cE=new nt,ly=null,uy=0,dy=0,fy=!1,oN=new L,xf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=oN}=s;ly=this._renderer.getRenderTarget(),uy=this._renderer.getActiveCubeFace(),dy=this._renderer.getActiveMipmapLevel(),fy=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dE(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uE(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ly,uy,dy),this._renderer.xr.enabled=fy,e.scissorTest=!1,Yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ly=this._renderer.getRenderTarget(),uy=this._renderer.getActiveCubeFace(),dy=this._renderer.getActiveMipmapLevel(),fy=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Fi,format:ri,colorSpace:xs,depthBuffer:!1},r=lE(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lE(e,t,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=aN(s)),this._blurMaterial=lN(s,e,t),this._ggxMaterial=cN(s,e,t)}return r}_compileMaterial(e){let t=new $e(new Vn,e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,i,r,s){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(cE),d.toneMapping=bi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new mn,new Es({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,p=!0):(m.color.copy(cE),p=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[S],s.y,s.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[S]));let T=this._cubeSize;Yo(r,M*T,S>2?T:0,T,T),d.setRenderTarget(r),p&&d.render(y,c),d.render(e,c)}d.toneMapping=h,d.autoClear=f,e.background=E}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ur||e.mapping===Ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dE()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uE());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Yo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ic)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),f=0+l*1.25,h=d*f,{_lodMax:g}=this,y=this._sizeLods[i],m=3*y*(i>g-Hr?i-g+Hr:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=h,c.mipInt.value=g-t,Yo(s,m,p,3*y,2*y),r.setRenderTarget(s),r.render(a,Ic),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,Yo(e,m,p,3*y,2*y),r.setRenderTarget(e),r.render(a,Ic)}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Re("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[r];d.material=l;let f=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Is-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):Is;m>Is&&Ie(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],E=0;for(let D=0;D<Is;++D){let O=D/y,_=Math.exp(-O*O/2);p.push(_),D===0?E+=_:D<m&&(E+=2*_)}for(let D=0;D<p.length;D++)p[D]=p[D]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let M=this._sizeLods[r],T=3*M*(r>S-Hr?r-S+Hr:0),C=4*(this._cubeSize-M);Yo(t,T,C,3*M,2*M),c.setRenderTarget(t),c.render(d,Ic)}};function aN(n){let e=[],t=[],i=[],r=n,s=n-Hr+1+aE.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Hr?c=aE[o-n+Hr-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,y=3,m=2,p=1,E=new Float32Array(y*g*h),S=new Float32Array(m*g*h),M=new Float32Array(p*g*h);for(let C=0;C<h;C++){let D=C%3*2/3-1,O=C>2?0:-1,_=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];E.set(_,y*g*C),S.set(f,m*g*C);let b=[C,C,C,C,C,C];M.set(b,p*g*C)}let T=new Vn;T.setAttribute("position",new Un(E,y)),T.setAttribute("uv",new Un(S,m)),T.setAttribute("faceIndex",new Un(M,p)),i.push(new $e(T,null)),r>Hr&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function lE(n,e,t){let i=new Bn(n,e,t);return i.texture.mapping=Mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function cN(n,e,t){return new Hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sN,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ef(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function lN(n,e,t){let i=new Float32Array(Is),r=new L(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function uE(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function dE(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ef(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function uN(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Dd||c===Id,u=c===Ur||c===Ss;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xf(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new xf(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function dN(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Oo("WebGLRenderer: "+i+" extension not supported."),r}}}function fN(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function l(d){let f=[],h=d.index,g=d.attributes.position,y=0;if(h!==null){let E=h.array;y=h.version;for(let S=0,M=E.length;S<M;S+=3){let T=E[S+0],C=E[S+1],D=E[S+2];f.push(T,C,C,D,D,T)}}else if(g!==void 0){let E=g.array;y=g.version;for(let S=0,M=E.length/3-1;S<M;S+=3){let T=S+0,C=S+1,D=S+2;f.push(T,C,C,D,D,T)}}else return;let m=new(ey(f)?lc:cc)(f,1);m.version=y;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function hN(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function l(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,f*o,g),t.update(h,i,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function d(f,h,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,h[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,f,0,y,0,g);let p=0;for(let E=0;E<g;E++)p+=h[E]*y[E];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function pN(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function mN(n,e,t){let i=new WeakMap,r=new At;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let b=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var h=b;f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;g===!0&&(M=1),y===!0&&(M=2),m===!0&&(M=3);let T=a.attributes.position.count*M,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let D=new Float32Array(T*C*4*d),O=new oc(D,T,C,d);O.type=Mi,O.needsUpdate=!0;let _=M*4;for(let A=0;A<d;A++){let U=p[A],k=E[A],j=S[A],W=T*C*4*A;for(let z=0;z<U.count;z++){let V=z*_;g===!0&&(r.fromBufferAttribute(U,z),D[W+V+0]=r.x,D[W+V+1]=r.y,D[W+V+2]=r.z,D[W+V+3]=0),y===!0&&(r.fromBufferAttribute(k,z),D[W+V+4]=r.x,D[W+V+5]=r.y,D[W+V+6]=r.z,D[W+V+7]=0),m===!0&&(r.fromBufferAttribute(j,z),D[W+V+8]=r.x,D[W+V+9]=r.y,D[W+V+10]=r.z,D[W+V+11]=j.itemSize===4?r.w:1)}}f={count:d,texture:O,size:new Oe(T,C)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];let y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function gN(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var yN={[Ug]:"LINEAR_TONE_MAPPING",[Bg]:"REINHARD_TONE_MAPPING",[Vg]:"CINEON_TONE_MAPPING",[Hg]:"ACES_FILMIC_TONE_MAPPING",[Gg]:"AGX_TONE_MAPPING",[Wg]:"NEUTRAL_TONE_MAPPING",[zg]:"CUSTOM_TONE_MAPPING"};function vN(n,e,t,i,r){let s=new Bn(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),o=new Bn(e,t,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),a=new Vn;a.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let c=new od({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new $e(a,c),u=new _c(-1,1,1,-1,0,1),d=null,f=null,h=!1,g,y=null,m=[],p=!1;this.setSize=function(E,S){s.setSize(E,S),o.setSize(E,S);for(let M=0;M<m.length;M++){let T=m[M];T.setSize&&T.setSize(E,S)}},this.setEffects=function(E){m=E,p=m.length>0&&m[0].isRenderPass===!0;let S=s.width,M=s.height;for(let T=0;T<m.length;T++){let C=m[T];C.setSize&&C.setSize(S,M)}},this.begin=function(E,S){if(h||E.toneMapping===bi&&m.length===0)return!1;if(y=S,S!==null){let M=S.width,T=S.height;(s.width!==M||s.height!==T)&&this.setSize(M,T)}return p===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=bi,!0},this.hasRenderPass=function(){return p},this.end=function(E,S){E.toneMapping=g,h=!0;let M=s,T=o;for(let C=0;C<m.length;C++){let D=m[C];if(D.enabled!==!1&&(D.render(E,T,M,S),D.needsSwap!==!1)){let O=M;M=T,T=O}}if(d!==E.outputColorSpace||f!==E.toneMapping){d=E.outputColorSpace,f=E.toneMapping,c.defines={},tt.getTransfer(d)===dt&&(c.defines.SRGB_TRANSFER="");let C=yN[f];C&&(c.defines[C]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(y),E.render(l,u),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}var AE=new ki,my=new Pr(1,1),RE=new oc,NE=new nd,PE=new dc,fE=[],hE=[],pE=new Float32Array(16),mE=new Float32Array(9),gE=new Float32Array(4);function Jo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=fE[r];if(s===void 0&&(s=new Float32Array(r),fE[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mf(n,e){let t=hE[e];t===void 0&&(t=new Int32Array(e),hE[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _N(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function bN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function EN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function MN(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;gE.set(i),n.uniformMatrix2fv(this.addr,!1,gE),Wt(t,i)}}function SN(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;mE.set(i),n.uniformMatrix3fv(this.addr,!1,mE),Wt(t,i)}}function wN(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;pE.set(i),n.uniformMatrix4fv(this.addr,!1,pE),Wt(t,i)}}function TN(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function CN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function DN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function IN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function AN(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function RN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function NN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function PN(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function ON(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(my.compareFunction=t.isReversedDepthBuffer()?yf:gf,s=my):s=AE,t.setTexture2D(e||s,r)}function LN(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||NE,r)}function FN(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||PE,r)}function kN(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||RE,r)}function UN(n){switch(n){case 5126:return _N;case 35664:return xN;case 35665:return bN;case 35666:return EN;case 35674:return MN;case 35675:return SN;case 35676:return wN;case 5124:case 35670:return TN;case 35667:case 35671:return CN;case 35668:case 35672:return DN;case 35669:case 35673:return IN;case 5125:return AN;case 36294:return RN;case 36295:return NN;case 36296:return PN;case 35678:case 36198:case 36298:case 36306:case 35682:return ON;case 35679:case 36299:case 36307:return LN;case 35680:case 36300:case 36308:case 36293:return FN;case 36289:case 36303:case 36311:case 36292:return kN}}function BN(n,e){n.uniform1fv(this.addr,e)}function VN(n,e){let t=Jo(e,this.size,2);n.uniform2fv(this.addr,t)}function HN(n,e){let t=Jo(e,this.size,3);n.uniform3fv(this.addr,t)}function zN(n,e){let t=Jo(e,this.size,4);n.uniform4fv(this.addr,t)}function GN(n,e){let t=Jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function WN(n,e){let t=Jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jN(n,e){let t=Jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $N(n,e){n.uniform1iv(this.addr,e)}function qN(n,e){n.uniform2iv(this.addr,e)}function XN(n,e){n.uniform3iv(this.addr,e)}function YN(n,e){n.uniform4iv(this.addr,e)}function ZN(n,e){n.uniform1uiv(this.addr,e)}function JN(n,e){n.uniform2uiv(this.addr,e)}function KN(n,e){n.uniform3uiv(this.addr,e)}function QN(n,e){n.uniform4uiv(this.addr,e)}function eP(n,e,t){let i=this.cache,r=e.length,s=Mf(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=my:o=AE;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function tP(n,e,t){let i=this.cache,r=e.length,s=Mf(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||NE,s[o])}function nP(n,e,t){let i=this.cache,r=e.length,s=Mf(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||PE,s[o])}function iP(n,e,t){let i=this.cache,r=e.length,s=Mf(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||RE,s[o])}function rP(n){switch(n){case 5126:return BN;case 35664:return VN;case 35665:return HN;case 35666:return zN;case 35674:return GN;case 35675:return WN;case 35676:return jN;case 5124:case 35670:return $N;case 35667:case 35671:return qN;case 35668:case 35672:return XN;case 35669:case 35673:return YN;case 5125:return ZN;case 36294:return JN;case 36295:return KN;case 36296:return QN;case 35678:case 36198:case 36298:case 36306:case 35682:return eP;case 35679:case 36299:case 36307:return tP;case 35680:case 36300:case 36308:case 36293:return nP;case 36289:case 36303:case 36311:case 36292:return iP}}var gy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=UN(t.type)}},yy=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rP(t.type)}},vy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},hy=/(\w+)(\])?(\[|\.)?/g;function yE(n,e){n.seq.push(e),n.map[e.id]=e}function sP(n,e,t){let i=n.name,r=i.length;for(hy.lastIndex=0;;){let s=hy.exec(i),o=hy.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){yE(t,l===void 0?new gy(a,n,e):new yy(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new vy(a),yE(t,d)),t=d}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);sP(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function vE(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var oP=37297,aP=0;function cP(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _E=new ke;function lP(n){tt._getMatrix(_E,tt.workingColorSpace,n);let e=`mat3( ${_E.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case rc:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xE(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+cP(n.getShaderSource(e),a)}else return s}function uP(n,e){let t=lP(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var dP={[Ug]:"Linear",[Bg]:"Reinhard",[Vg]:"Cineon",[Hg]:"ACESFilmic",[Gg]:"AgX",[Wg]:"Neutral",[zg]:"Custom"};function fP(n,e){let t=dP[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _f=new L;function hP(){tt.getLuminanceCoefficients(_f);let n=_f.x.toFixed(4),e=_f.y.toFixed(4),t=_f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pP(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function mP(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gP(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Rc(n){return n!==""}function bE(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function EE(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yP=/^[ \t]*#include +<([\w\d./]+)>/gm;function _y(n){return n.replace(yP,_P)}var vP=new Map;function _P(n,e){let t=Ge[e];if(t===void 0){let i=vP.get(e);if(i!==void 0)t=Ge[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _y(t)}var xP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ME(n){return n.replace(xP,bP)}function bP(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function SE(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var EP={[Ec]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function MP(n){return EP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SP={[Ur]:"ENVMAP_TYPE_CUBE",[Ss]:"ENVMAP_TYPE_CUBE",[Mc]:"ENVMAP_TYPE_CUBE_UV"};function wP(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":SP[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var TP={[Ss]:"ENVMAP_MODE_REFRACTION"};function CP(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":TP[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DP={[kg]:"ENVMAP_BLENDING_MULTIPLY",[jb]:"ENVMAP_BLENDING_MIX",[$b]:"ENVMAP_BLENDING_ADD"};function IP(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":DP[n.combine]||"ENVMAP_BLENDING_NONE"}function AP(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function RP(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=MP(t),l=wP(t),u=CP(t),d=IP(t),f=AP(t),h=pP(t),g=mP(s),y=r.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rc).join(`
`),p.length>0&&(p+=`
`)):(m=[SE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),p=[SE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==bi?fP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,uP("linearToOutputTexel",t.outputColorSpace),hP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rc).join(`
`)),o=_y(o),o=bE(o,t),o=EE(o,t),a=_y(a),a=bE(a,t),a=EE(a,t),o=ME(o),a=ME(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=E+m+o,M=E+p+a,T=vE(r,r.VERTEX_SHADER,S),C=vE(r,r.FRAGMENT_SHADER,M);r.attachShader(y,T),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function D(A){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(y)||"",k=r.getShaderInfoLog(T)||"",j=r.getShaderInfoLog(C)||"",W=U.trim(),z=k.trim(),V=j.trim(),Z=!0,ue=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,T,C);else{let se=xE(r,T,"vertex"),fe=xE(r,C,"fragment");Re("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+se+`
`+fe)}else W!==""?Ie("WebGLProgram: Program Info Log:",W):(z===""||V==="")&&(ue=!1);ue&&(A.diagnostics={runnable:Z,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(T),r.deleteShader(C),O=new Zo(r,y),_=gP(r,y)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let _;this.getAttributes=function(){return _===void 0&&D(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(y,oP)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aP++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=C,this}var NP=0,xy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new by(e),t.set(e,i)),i}},by=class{constructor(e){this.id=NP++,this.code=e,this.usedTimes=0}};function PP(n,e,t,i,r,s,o){let a=new ac,c=new xy,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,A,U,k){let j=U.fog,W=k.geometry,z=_.isMeshStandardMaterial?U.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||z),Z=V&&V.mapping===Mc?V.image.height:null,ue=g[_.type];_.precision!==null&&(h=r.getMaxPrecision(_.precision),h!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=se!==void 0?se.length:0,He=0;W.morphAttributes.position!==void 0&&(He=1),W.morphAttributes.normal!==void 0&&(He=2),W.morphAttributes.color!==void 0&&(He=3);let Ue,Mt,ct,q;if(ue){let ht=Bi[ue];Ue=ht.vertexShader,Mt=ht.fragmentShader}else Ue=_.vertexShader,Mt=_.fragmentShader,c.update(_),ct=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);let J=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,xe=k.isBatchedMesh===!0,rt=!!_.map,$t=!!_.matcap,it=!!V,ft=!!_.aoMap,bt=!!_.lightMap,We=!!_.bumpMap,kt=!!_.normalMap,I=!!_.displacementMap,Ut=!!_.emissiveMap,ut=!!_.metalnessMap,St=!!_.roughnessMap,Ee=_.anisotropy>0,w=_.clearcoat>0,v=_.dispersion>0,N=_.iridescence>0,$=_.sheen>0,Y=_.transmission>0,G=Ee&&!!_.anisotropyMap,Se=w&&!!_.clearcoatMap,ie=w&&!!_.clearcoatNormalMap,be=w&&!!_.clearcoatRoughnessMap,Ne=N&&!!_.iridescenceMap,Q=N&&!!_.iridescenceThicknessMap,oe=$&&!!_.sheenColorMap,_e=$&&!!_.sheenRoughnessMap,Me=!!_.specularMap,re=!!_.specularColorMap,je=!!_.specularIntensityMap,R=Y&&!!_.transmissionMap,de=Y&&!!_.thicknessMap,ee=!!_.gradientMap,he=!!_.alphaMap,K=_.alphaTest>0,X=!!_.alphaHash,ne=!!_.extensions,Le=bi;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Le=n.toneMapping);let wt={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:Mt,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:xe,batchingColor:xe&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xs,alphaToCoverage:!!_.alphaToCoverage,map:rt,matcap:$t,envMap:it,envMapMode:it&&V.mapping,envMapCubeUVHeight:Z,aoMap:ft,lightMap:bt,bumpMap:We,normalMap:kt,displacementMap:I,emissiveMap:Ut,normalMapObjectSpace:kt&&_.normalMapType===Yb,normalMapTangentSpace:kt&&_.normalMapType===Kg,metalnessMap:ut,roughnessMap:St,anisotropy:Ee,anisotropyMap:G,clearcoat:w,clearcoatMap:Se,clearcoatNormalMap:ie,clearcoatRoughnessMap:be,dispersion:v,iridescence:N,iridescenceMap:Ne,iridescenceThicknessMap:Q,sheen:$,sheenColorMap:oe,sheenRoughnessMap:_e,specularMap:Me,specularColorMap:re,specularIntensityMap:je,transmission:Y,transmissionMap:R,thicknessMap:de,gradientMap:ee,opaque:_.transparent===!1&&_.blending===ys&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:K,alphaHash:X,combine:_.combine,mapUv:rt&&y(_.map.channel),aoMapUv:ft&&y(_.aoMap.channel),lightMapUv:bt&&y(_.lightMap.channel),bumpMapUv:We&&y(_.bumpMap.channel),normalMapUv:kt&&y(_.normalMap.channel),displacementMapUv:I&&y(_.displacementMap.channel),emissiveMapUv:Ut&&y(_.emissiveMap.channel),metalnessMapUv:ut&&y(_.metalnessMap.channel),roughnessMapUv:St&&y(_.roughnessMap.channel),anisotropyMapUv:G&&y(_.anisotropyMap.channel),clearcoatMapUv:Se&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(_.sheenRoughnessMap.channel),specularMapUv:Me&&y(_.specularMap.channel),specularColorMapUv:re&&y(_.specularColorMap.channel),specularIntensityMapUv:je&&y(_.specularIntensityMap.channel),transmissionMapUv:R&&y(_.transmissionMap.channel),thicknessMapUv:de&&y(_.thicknessMap.channel),alphaMapUv:he&&y(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(kt||Ee),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(rt||he),fog:!!j,useFog:_.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:He,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:rt&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ii,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)b.push(A),b.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(E(b,_),S(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function E(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function S(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let b=g[_.type],A;if(b){let U=Bi[b];A=sE.clone(U.uniforms)}else A=_.uniforms;return A}function T(_,b){let A=d.get(b);return A!==void 0?++A.usedTimes:(A=new RP(n,b,_,s),u.push(A),d.set(b,A)),A}function C(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),d.delete(_.cacheKey),_.destroy()}}function D(_){c.remove(_)}function O(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:C,releaseShaderCache:D,programs:u,dispose:O}}function OP(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function LP(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function TE(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,h,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function c(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||LP),i.length>1&&i.sort(f||wE),r.length>1&&r.sort(f||wE)}function u(){for(let d=e,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function FP(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new TE,n.set(i,[o])):r>=s.length?(o=new TE,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function kP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new nt};break;case"SpotLight":t={position:new L,direction:new L,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function UP(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var BP=0;function VP(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function HP(n){let e=new kP,t=UP(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let r=new L,s=new Ct,o=new Ct;function a(l){let u=0,d=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let h=0,g=0,y=0,m=0,p=0,E=0,S=0,M=0,T=0,C=0,D=0;l.sort(VP);for(let _=0,b=l.length;_<b;_++){let A=l[_],U=A.color,k=A.intensity,j=A.distance,W=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ws?W=A.shadow.map.texture:W=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=U.r*k,d+=U.g*k,f+=U.b*k;else if(A.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(A.sh.coefficients[z],k);D++}else if(A.isDirectionalLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=W,i.directionalShadowMatrix[h]=A.shadow.matrix,E++}i.directional[h]=z,h++}else if(A.isSpotLight){let z=e.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(U).multiplyScalar(k),z.distance=j,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,i.spot[y]=z;let V=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,V.updateMatrices(A),A.castShadow&&C++),i.spotLightMatrix[y]=V.matrix,A.castShadow){let Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=W,M++}y++}else if(A.isRectAreaLight){let z=e.get(A);z.color.copy(U).multiplyScalar(k),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=z,m++}else if(A.isPointLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let V=A.shadow,Z=t.get(A);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=A.shadow.matrix,S++}i.point[g]=z,g++}else if(A.isHemisphereLight){let z=e.get(A);z.skyColor.copy(A.color).multiplyScalar(k),z.groundColor.copy(A.groundColor).multiplyScalar(k),i.hemi[p]=z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.directionalLength!==h||O.pointLength!==g||O.spotLength!==y||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==E||O.numPointShadows!==S||O.numSpotShadows!==M||O.numSpotMaps!==T||O.numLightProbes!==D)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,O.directionalLength=h,O.pointLength=g,O.spotLength=y,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=E,O.numPointShadows=S,O.numSpotShadows=M,O.numSpotMaps=T,O.numLightProbes=D,i.version=BP++)}function c(l,u){let d=0,f=0,h=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let S=l[p];if(S.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(S.isSpotLight){let M=i.spot[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function CE(n){let e=new HP(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function zP(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new CE(n),e.set(r,[a])):s>=o.length?(a=new CE(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var GP=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WP=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jP=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],$P=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],DE=new Ct,Ac=new L,py=new L;function qP(n,e,t){let i=new Bo,r=new Oe,s=new Oe,o=new At,a=new ad,c=new cd,l={},u=t.maxTextureSize,d={[tr]:gn,[gn]:tr,[ii]:ii},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:GP,fragmentShader:WP}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Vn;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let p=this.type;this.render=function(C,D,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;C.type===xd&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),C.type=Ec);let _=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==this.type;k&&D.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(W=>W.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,W=C.length;j<W;j++){let z=C[j],V=z.shadow;if(V===void 0){Ie("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Z=V.getFrameExtents();if(r.multiply(Z),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,V.mapSize.y=s.y)),V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===jo){if(z.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Bn(r.x,r.y,{format:ws,type:Fi,minFilter:en,magFilter:en,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new Pr(r.x,r.y,Mi),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt}else{z.isPointLight?(V.map=new fc(r.x),V.map.depthTexture=new sd(r.x,Ei)):(V.map=new Bn(r.x,r.y),V.map.depthTexture=new Pr(r.x,r.y,Ei)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Pi;let se=n.state.buffers.depth.getReversed();this.type===Ec?(V.map.depthTexture.compareFunction=se?yf:gf,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt)}V.camera.updateProjectionMatrix()}let ue=V.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<ue;se++){if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,se),n.clear();else{se===0&&(n.setRenderTarget(V.map),n.clear());let fe=V.getViewport(se);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),U.viewport(o)}if(z.isPointLight){let fe=V.camera,He=V.matrix,Ue=z.distance||fe.far;Ue!==fe.far&&(fe.far=Ue,fe.updateProjectionMatrix()),Ac.setFromMatrixPosition(z.matrixWorld),fe.position.copy(Ac),py.copy(fe.position),py.add(jP[se]),fe.up.copy($P[se]),fe.lookAt(py),fe.updateMatrixWorld(),He.makeTranslation(-Ac.x,-Ac.y,-Ac.z),DE.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(DE,fe.coordinateSystem,fe.reversedDepth)}else V.updateMatrices(z);i=V.getFrustum(),M(D,O,V.camera,z,this.type)}V.isPointLightShadow!==!0&&this.type===jo&&E(V,O),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,b,A)};function E(C,D){let O=e.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Bn(r.x,r.y,{format:ws,type:Fi})),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(D,null,O,f,y,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(D,null,O,h,y,null)}function S(C,D,O,_){let b=null,A=O.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)b=A;else if(b=O.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let U=b.uuid,k=D.uuid,j=l[U];j===void 0&&(j={},l[U]=j);let W=j[k];W===void 0&&(W=b.clone(),j[k]=W,D.addEventListener("dispose",T)),b=W}if(b.visible=D.visible,b.wireframe=D.wireframe,_===jo?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:d[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=n.properties.get(b);U.light=O}return b}function M(C,D,O,_,b){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===jo)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld);let k=e.update(C),j=C.material;if(Array.isArray(j)){let W=k.groups;for(let z=0,V=W.length;z<V;z++){let Z=W[z],ue=j[Z.materialIndex];if(ue&&ue.visible){let se=S(C,ue,_,b);C.onBeforeShadow(n,C,D,O,k,se,Z),n.renderBufferDirect(O,null,k,se,C,Z),C.onAfterShadow(n,C,D,O,k,se,Z)}}}else if(j.visible){let W=S(C,j,_,b);C.onBeforeShadow(n,C,D,O,k,W,null),n.renderBufferDirect(O,null,k,W,C,null),C.onAfterShadow(n,C,D,O,k,W,null)}}let U=C.children;for(let k=0,j=U.length;k<j;k++)M(U[k],D,O,_,b)}function T(C){C.target.removeEventListener("dispose",T);for(let O in l){let _=l[O],b=C.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var XP={[bd]:Ed,[Md]:Td,[Sd]:Cd,[vs]:wd,[Ed]:bd,[Td]:Md,[Cd]:Sd,[wd]:vs};function YP(n,e){function t(){let R=!1,de=new At,ee=null,he=new At(0,0,0,0);return{setMask:function(K){ee!==K&&!R&&(n.colorMask(K,K,K,K),ee=K)},setLocked:function(K){R=K},setClear:function(K,X,ne,Le,wt){wt===!0&&(K*=Le,X*=Le,ne*=Le),de.set(K,X,ne,Le),he.equals(de)===!1&&(n.clearColor(K,X,ne,Le),he.copy(de))},reset:function(){R=!1,ee=null,he.set(-1,0,0,0)}}}function i(){let R=!1,de=!1,ee=null,he=null,K=null;return{setReversed:function(X){if(de!==X){let ne=e.get("EXT_clip_control");X?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),de=X;let Le=K;K=null,this.setClear(Le)}},getReversed:function(){return de},setTest:function(X){X?J(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(X){ee!==X&&!R&&(n.depthMask(X),ee=X)},setFunc:function(X){if(de&&(X=XP[X]),he!==X){switch(X){case bd:n.depthFunc(n.NEVER);break;case Ed:n.depthFunc(n.ALWAYS);break;case Md:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Sd:n.depthFunc(n.EQUAL);break;case wd:n.depthFunc(n.GEQUAL);break;case Td:n.depthFunc(n.GREATER);break;case Cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=X}},setLocked:function(X){R=X},setClear:function(X){K!==X&&(de&&(X=1-X),n.clearDepth(X),K=X)},reset:function(){R=!1,ee=null,he=null,K=null,de=!1}}}function r(){let R=!1,de=null,ee=null,he=null,K=null,X=null,ne=null,Le=null,wt=null;return{setTest:function(ht){R||(ht?J(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(ht){de!==ht&&!R&&(n.stencilMask(ht),de=ht)},setFunc:function(ht,Si,Hi){(ee!==ht||he!==Si||K!==Hi)&&(n.stencilFunc(ht,Si,Hi),ee=ht,he=Si,K=Hi)},setOp:function(ht,Si,Hi){(X!==ht||ne!==Si||Le!==Hi)&&(n.stencilOp(ht,Si,Hi),X=ht,ne=Si,Le=Hi)},setLocked:function(ht){R=ht},setClear:function(ht){wt!==ht&&(n.clearStencil(ht),wt=ht)},reset:function(){R=!1,de=null,ee=null,he=null,K=null,X=null,ne=null,Le=null,wt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,E=null,S=null,M=null,T=null,C=null,D=new nt(0,0,0),O=0,_=!1,b=null,A=null,U=null,k=null,j=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=V>=2);let ue=null,se={},fe=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Ue=new At().fromArray(fe),Mt=new At().fromArray(He);function ct(R,de,ee,he){let K=new Uint8Array(4),X=n.createTexture();n.bindTexture(R,X),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<ee;ne++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,K):n.texImage2D(de+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,K);return X}let q={};q[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(vs),We(!1),kt(Pg),J(n.CULL_FACE),ft(Li);function J(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function ge(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Be(R,de){return d[R]!==de?(n.bindFramebuffer(R,de),d[R]=de,R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=de),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=de),!0):!1}function xe(R,de){let ee=h,he=!1;if(R){ee=f.get(de),ee===void 0&&(ee=[],f.set(de,ee));let K=R.textures;if(ee.length!==K.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let X=0,ne=K.length;X<ne;X++)ee[X]=n.COLOR_ATTACHMENT0+X;ee.length=K.length,he=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,he=!0);he&&n.drawBuffers(ee)}function rt(R){return g!==R?(n.useProgram(R),g=R,!0):!1}let $t={[Ir]:n.FUNC_ADD,[Db]:n.FUNC_SUBTRACT,[Ib]:n.FUNC_REVERSE_SUBTRACT};$t[Ab]=n.MIN,$t[Rb]=n.MAX;let it={[Nb]:n.ZERO,[Pb]:n.ONE,[Ob]:n.SRC_COLOR,[Zu]:n.SRC_ALPHA,[Vb]:n.SRC_ALPHA_SATURATE,[Ub]:n.DST_COLOR,[Fb]:n.DST_ALPHA,[Lb]:n.ONE_MINUS_SRC_COLOR,[Ju]:n.ONE_MINUS_SRC_ALPHA,[Bb]:n.ONE_MINUS_DST_COLOR,[kb]:n.ONE_MINUS_DST_ALPHA,[Hb]:n.CONSTANT_COLOR,[zb]:n.ONE_MINUS_CONSTANT_COLOR,[Gb]:n.CONSTANT_ALPHA,[Wb]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(R,de,ee,he,K,X,ne,Le,wt,ht){if(R===Li){y===!0&&(ge(n.BLEND),y=!1);return}if(y===!1&&(J(n.BLEND),y=!0),R!==Cb){if(R!==m||ht!==_){if((p!==Ir||M!==Ir)&&(n.blendEquation(n.FUNC_ADD),p=Ir,M=Ir),ht)switch(R){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Og:n.blendFunc(n.ONE,n.ONE);break;case Lg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Re("WebGLState: Invalid blending: ",R);break}else switch(R){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Og:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lg:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fg:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",R);break}E=null,S=null,T=null,C=null,D.set(0,0,0),O=0,m=R,_=ht}return}K=K||de,X=X||ee,ne=ne||he,(de!==p||K!==M)&&(n.blendEquationSeparate($t[de],$t[K]),p=de,M=K),(ee!==E||he!==S||X!==T||ne!==C)&&(n.blendFuncSeparate(it[ee],it[he],it[X],it[ne]),E=ee,S=he,T=X,C=ne),(Le.equals(D)===!1||wt!==O)&&(n.blendColor(Le.r,Le.g,Le.b,wt),D.copy(Le),O=wt),m=R,_=!1}function bt(R,de){R.side===ii?ge(n.CULL_FACE):J(n.CULL_FACE);let ee=R.side===gn;de&&(ee=!ee),We(ee),R.blending===ys&&R.transparent===!1?ft(Li):ft(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),s.setMask(R.colorWrite);let he=R.stencilWrite;a.setTest(he),he&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ut(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(R){b!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),b=R)}function kt(R){R!==wb?(J(n.CULL_FACE),R!==A&&(R===Pg?n.cullFace(n.BACK):R===Tb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),A=R}function I(R){R!==U&&(z&&n.lineWidth(R),U=R)}function Ut(R,de,ee){R?(J(n.POLYGON_OFFSET_FILL),(k!==de||j!==ee)&&(n.polygonOffset(de,ee),k=de,j=ee)):ge(n.POLYGON_OFFSET_FILL)}function ut(R){R?J(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function St(R){R===void 0&&(R=n.TEXTURE0+W-1),ue!==R&&(n.activeTexture(R),ue=R)}function Ee(R,de,ee){ee===void 0&&(ue===null?ee=n.TEXTURE0+W-1:ee=ue);let he=se[ee];he===void 0&&(he={type:void 0,texture:void 0},se[ee]=he),(he.type!==R||he.texture!==de)&&(ue!==ee&&(n.activeTexture(ee),ue=ee),n.bindTexture(R,de||q[R]),he.type=R,he.texture=de)}function w(){let R=se[ue];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(R){Re("WebGLState:",R)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(R){Re("WebGLState:",R)}}function $(){try{n.texSubImage2D(...arguments)}catch(R){Re("WebGLState:",R)}}function Y(){try{n.texSubImage3D(...arguments)}catch(R){Re("WebGLState:",R)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Re("WebGLState:",R)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Re("WebGLState:",R)}}function ie(){try{n.texStorage2D(...arguments)}catch(R){Re("WebGLState:",R)}}function be(){try{n.texStorage3D(...arguments)}catch(R){Re("WebGLState:",R)}}function Ne(){try{n.texImage2D(...arguments)}catch(R){Re("WebGLState:",R)}}function Q(){try{n.texImage3D(...arguments)}catch(R){Re("WebGLState:",R)}}function oe(R){Ue.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Ue.copy(R))}function _e(R){Mt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Mt.copy(R))}function Me(R,de){let ee=l.get(de);ee===void 0&&(ee=new WeakMap,l.set(de,ee));let he=ee.get(R);he===void 0&&(he=n.getUniformBlockIndex(de,R.name),ee.set(R,he))}function re(R,de){let he=l.get(de).get(R);c.get(de)!==he&&(n.uniformBlockBinding(de,he,R.__bindingPointIndex),c.set(de,he))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,se={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,E=null,S=null,M=null,T=null,C=null,D=new nt(0,0,0),O=0,_=!1,b=null,A=null,U=null,k=null,j=null,Ue.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:ge,bindFramebuffer:Be,drawBuffers:xe,useProgram:rt,setBlending:ft,setMaterial:bt,setFlipSided:We,setCullFace:kt,setLineWidth:I,setPolygonOffset:Ut,setScissorTest:ut,activeTexture:St,bindTexture:Ee,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:N,texImage2D:Ne,texImage3D:Q,updateUBOMapping:Me,uniformBlockBinding:re,texStorage2D:ie,texStorage3D:be,texSubImage2D:$,texSubImage3D:Y,compressedTexSubImage2D:G,compressedTexSubImage3D:Se,scissor:oe,viewport:_e,reset:je}}function ZP(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return h?new OffscreenCanvas(w,v):No("canvas")}function y(w,v,N){let $=1,Y=Ee(w);if((Y.width>N||Y.height>N)&&($=N/Math.max(Y.width,Y.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let G=Math.floor($*Y.width),Se=Math.floor($*Y.height);d===void 0&&(d=g(G,Se));let ie=v?g(G,Se):d;return ie.width=G,ie.height=Se,ie.getContext("2d").drawImage(w,0,0,G,Se),Ie("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+G+"x"+Se+")."),ie}else return"data"in w&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,v,N,$,Y=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let G=v;if(v===n.RED&&(N===n.FLOAT&&(G=n.R32F),N===n.HALF_FLOAT&&(G=n.R16F),N===n.UNSIGNED_BYTE&&(G=n.R8)),v===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.R8UI),N===n.UNSIGNED_SHORT&&(G=n.R16UI),N===n.UNSIGNED_INT&&(G=n.R32UI),N===n.BYTE&&(G=n.R8I),N===n.SHORT&&(G=n.R16I),N===n.INT&&(G=n.R32I)),v===n.RG&&(N===n.FLOAT&&(G=n.RG32F),N===n.HALF_FLOAT&&(G=n.RG16F),N===n.UNSIGNED_BYTE&&(G=n.RG8)),v===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.RG8UI),N===n.UNSIGNED_SHORT&&(G=n.RG16UI),N===n.UNSIGNED_INT&&(G=n.RG32UI),N===n.BYTE&&(G=n.RG8I),N===n.SHORT&&(G=n.RG16I),N===n.INT&&(G=n.RG32I)),v===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.RGB8UI),N===n.UNSIGNED_SHORT&&(G=n.RGB16UI),N===n.UNSIGNED_INT&&(G=n.RGB32UI),N===n.BYTE&&(G=n.RGB8I),N===n.SHORT&&(G=n.RGB16I),N===n.INT&&(G=n.RGB32I)),v===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),N===n.UNSIGNED_INT&&(G=n.RGBA32UI),N===n.BYTE&&(G=n.RGBA8I),N===n.SHORT&&(G=n.RGBA16I),N===n.INT&&(G=n.RGBA32I)),v===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),v===n.RGBA){let Se=Y?rc:tt.getTransfer($);N===n.FLOAT&&(G=n.RGBA32F),N===n.HALF_FLOAT&&(G=n.RGBA16F),N===n.UNSIGNED_BYTE&&(G=Se===dt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(w,v){let N;return w?v===null||v===Ei||v===qo?N=n.DEPTH24_STENCIL8:v===Mi?N=n.DEPTH32F_STENCIL8:v===$o&&(N=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ei||v===qo?N=n.DEPTH_COMPONENT24:v===Mi?N=n.DEPTH_COMPONENT32F:v===$o&&(N=n.DEPTH_COMPONENT16),N}function T(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function C(w){let v=w.target;v.removeEventListener("dispose",C),O(v),v.isVideoTexture&&u.delete(v)}function D(w){let v=w.target;v.removeEventListener("dispose",D),b(v)}function O(w){let v=i.get(w);if(v.__webglInit===void 0)return;let N=w.source,$=f.get(N);if($){let Y=$[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&_(w),Object.keys($).length===0&&f.delete(N)}i.remove(w)}function _(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let N=w.source,$=f.get(N);delete $[v.__cacheKey],o.memory.textures--}function b(w){let v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let Y=0;Y<v.__webglFramebuffer[$].length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[$][Y]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let N=w.textures;for(let $=0,Y=N.length;$<Y;$++){let G=i.get(N[$]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(N[$])}i.remove(w)}let A=0;function U(){A=0}function k(){let w=A;return w>=r.maxTextures&&Ie("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),A+=1,w}function j(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function W(w,v){let N=i.get(w);if(w.isVideoTexture&&ut(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let $=w.image;if($===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{q(N,w,v);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+v)}function z(w,v){let N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){q(N,w,v);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+v)}function V(w,v){let N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){q(N,w,v);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+v)}function Z(w,v){let N=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&N.__version!==w.version){J(N,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+v)}let ue={[_s]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Ku]:n.MIRRORED_REPEAT},se={[Jt]:n.NEAREST,[qb]:n.NEAREST_MIPMAP_NEAREST,[Sc]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Ad]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},fe={[Zb]:n.NEVER,[tE]:n.ALWAYS,[Jb]:n.LESS,[gf]:n.LEQUAL,[Kb]:n.EQUAL,[yf]:n.GEQUAL,[Qb]:n.GREATER,[eE]:n.NOTEQUAL};function He(w,v){if(v.type===Mi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===en||v.magFilter===Ad||v.magFilter===Sc||v.magFilter===Br||v.minFilter===en||v.minFilter===Ad||v.minFilter===Sc||v.minFilter===Br)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ue[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ue[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ue[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,se[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,se[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Jt||v.minFilter!==Sc&&v.minFilter!==Br||v.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ue(w,v){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C));let $=v.source,Y=f.get($);Y===void 0&&(Y={},f.set($,Y));let G=j(v);if(G!==w.__cacheKey){Y[G]===void 0&&(Y[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Y[G].usedTimes++;let Se=Y[w.__cacheKey];Se!==void 0&&(Y[w.__cacheKey].usedTimes--,Se.usedTimes===0&&_(v)),w.__cacheKey=G,w.__webglTexture=Y[G].texture}return N}function Mt(w,v,N){return Math.floor(Math.floor(w/N)/v)}function ct(w,v,N,$){let G=w.updateRanges;if(G.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,N,$,v.data);else{G.sort((Q,oe)=>Q.start-oe.start);let Se=0;for(let Q=1;Q<G.length;Q++){let oe=G[Se],_e=G[Q],Me=oe.start+oe.count,re=Mt(_e.start,v.width,4),je=Mt(oe.start,v.width,4);_e.start<=Me+1&&re===je&&Mt(_e.start+_e.count-1,v.width,4)===re?oe.count=Math.max(oe.count,_e.start+_e.count-oe.start):(++Se,G[Se]=_e)}G.length=Se+1;let ie=n.getParameter(n.UNPACK_ROW_LENGTH),be=n.getParameter(n.UNPACK_SKIP_PIXELS),Ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Q=0,oe=G.length;Q<oe;Q++){let _e=G[Q],Me=Math.floor(_e.start/4),re=Math.ceil(_e.count/4),je=Me%v.width,R=Math.floor(Me/v.width),de=re,ee=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,R),t.texSubImage2D(n.TEXTURE_2D,0,je,R,de,ee,N,$,v.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function q(w,v,N){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);let Y=Ue(w,v),G=v.source;t.bindTexture($,w.__webglTexture,n.TEXTURE0+N);let Se=i.get(G);if(G.version!==Se.__version||Y===!0){t.activeTexture(n.TEXTURE0+N);let ie=tt.getPrimaries(tt.workingColorSpace),be=v.colorSpace===nr?null:tt.getPrimaries(v.colorSpace),Ne=v.colorSpace===nr||ie===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Q=y(v.image,!1,r.maxTextureSize);Q=St(v,Q);let oe=s.convert(v.format,v.colorSpace),_e=s.convert(v.type),Me=S(v.internalFormat,oe,_e,v.colorSpace,v.isVideoTexture);He($,v);let re,je=v.mipmaps,R=v.isVideoTexture!==!0,de=Se.__version===void 0||Y===!0,ee=G.dataReady,he=T(v,Q);if(v.isDepthTexture)Me=M(v.format===Vr,v.type),de&&(R?t.texStorage2D(n.TEXTURE_2D,1,Me,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Me,Q.width,Q.height,0,oe,_e,null));else if(v.isDataTexture)if(je.length>0){R&&de&&t.texStorage2D(n.TEXTURE_2D,he,Me,je[0].width,je[0].height);for(let K=0,X=je.length;K<X;K++)re=je[K],R?ee&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,re.width,re.height,oe,_e,re.data):t.texImage2D(n.TEXTURE_2D,K,Me,re.width,re.height,0,oe,_e,re.data);v.generateMipmaps=!1}else R?(de&&t.texStorage2D(n.TEXTURE_2D,he,Me,Q.width,Q.height),ee&&ct(v,Q,oe,_e)):t.texImage2D(n.TEXTURE_2D,0,Me,Q.width,Q.height,0,oe,_e,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){R&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Me,je[0].width,je[0].height,Q.depth);for(let K=0,X=je.length;K<X;K++)if(re=je[K],v.format!==ri)if(oe!==null)if(R){if(ee)if(v.layerUpdates.size>0){let ne=cy(re.width,re.height,v.format,v.type);for(let Le of v.layerUpdates){let wt=re.data.subarray(Le*ne/re.data.BYTES_PER_ELEMENT,(Le+1)*ne/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Le,re.width,re.height,1,oe,wt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,re.width,re.height,Q.depth,oe,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Me,re.width,re.height,Q.depth,0,re.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,re.width,re.height,Q.depth,oe,_e,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Me,re.width,re.height,Q.depth,0,oe,_e,re.data)}else{R&&de&&t.texStorage2D(n.TEXTURE_2D,he,Me,je[0].width,je[0].height);for(let K=0,X=je.length;K<X;K++)re=je[K],v.format!==ri?oe!==null?R?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,re.width,re.height,oe,re.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Me,re.width,re.height,0,re.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ee&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,re.width,re.height,oe,_e,re.data):t.texImage2D(n.TEXTURE_2D,K,Me,re.width,re.height,0,oe,_e,re.data)}else if(v.isDataArrayTexture)if(R){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Me,Q.width,Q.height,Q.depth),ee)if(v.layerUpdates.size>0){let K=cy(Q.width,Q.height,v.format,v.type);for(let X of v.layerUpdates){let ne=Q.data.subarray(X*K/Q.data.BYTES_PER_ELEMENT,(X+1)*K/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,X,Q.width,Q.height,1,oe,_e,ne)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,oe,_e,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,Q.width,Q.height,Q.depth,0,oe,_e,Q.data);else if(v.isData3DTexture)R?(de&&t.texStorage3D(n.TEXTURE_3D,he,Me,Q.width,Q.height,Q.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,oe,_e,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Me,Q.width,Q.height,Q.depth,0,oe,_e,Q.data);else if(v.isFramebufferTexture){if(de)if(R)t.texStorage2D(n.TEXTURE_2D,he,Me,Q.width,Q.height);else{let K=Q.width,X=Q.height;for(let ne=0;ne<he;ne++)t.texImage2D(n.TEXTURE_2D,ne,Me,K,X,0,oe,_e,null),K>>=1,X>>=1}}else if(je.length>0){if(R&&de){let K=Ee(je[0]);t.texStorage2D(n.TEXTURE_2D,he,Me,K.width,K.height)}for(let K=0,X=je.length;K<X;K++)re=je[K],R?ee&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,oe,_e,re):t.texImage2D(n.TEXTURE_2D,K,Me,oe,_e,re);v.generateMipmaps=!1}else if(R){if(de){let K=Ee(Q);t.texStorage2D(n.TEXTURE_2D,he,Me,K.width,K.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,_e,Q)}else t.texImage2D(n.TEXTURE_2D,0,Me,oe,_e,Q);m(v)&&p($),Se.__version=G.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function J(w,v,N){if(v.image.length!==6)return;let $=Ue(w,v),Y=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+N);let G=i.get(Y);if(Y.version!==G.__version||$===!0){t.activeTexture(n.TEXTURE0+N);let Se=tt.getPrimaries(tt.workingColorSpace),ie=v.colorSpace===nr?null:tt.getPrimaries(v.colorSpace),be=v.colorSpace===nr||Se===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ne=v.isCompressedTexture||v.image[0].isCompressedTexture,Q=v.image[0]&&v.image[0].isDataTexture,oe=[];for(let X=0;X<6;X++)!Ne&&!Q?oe[X]=y(v.image[X],!0,r.maxCubemapSize):oe[X]=Q?v.image[X].image:v.image[X],oe[X]=St(v,oe[X]);let _e=oe[0],Me=s.convert(v.format,v.colorSpace),re=s.convert(v.type),je=S(v.internalFormat,Me,re,v.colorSpace),R=v.isVideoTexture!==!0,de=G.__version===void 0||$===!0,ee=Y.dataReady,he=T(v,_e);He(n.TEXTURE_CUBE_MAP,v);let K;if(Ne){R&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,je,_e.width,_e.height);for(let X=0;X<6;X++){K=oe[X].mipmaps;for(let ne=0;ne<K.length;ne++){let Le=K[ne];v.format!==ri?Me!==null?R?ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne,0,0,Le.width,Le.height,Me,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne,je,Le.width,Le.height,0,Le.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne,0,0,Le.width,Le.height,Me,re,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne,je,Le.width,Le.height,0,Me,re,Le.data)}}}else{if(K=v.mipmaps,R&&de){K.length>0&&he++;let X=Ee(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,je,X.width,X.height)}for(let X=0;X<6;X++)if(Q){R?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,oe[X].width,oe[X].height,Me,re,oe[X].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,je,oe[X].width,oe[X].height,0,Me,re,oe[X].data);for(let ne=0;ne<K.length;ne++){let wt=K[ne].image[X].image;R?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne+1,0,0,wt.width,wt.height,Me,re,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne+1,je,wt.width,wt.height,0,Me,re,wt.data)}}else{R?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Me,re,oe[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,je,Me,re,oe[X]);for(let ne=0;ne<K.length;ne++){let Le=K[ne];R?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne+1,0,0,Me,re,Le.image[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ne+1,je,Me,re,Le.image[X])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),G.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ge(w,v,N,$,Y,G){let Se=s.convert(N.format,N.colorSpace),ie=s.convert(N.type),be=S(N.internalFormat,Se,ie,N.colorSpace),Ne=i.get(v),Q=i.get(N);if(Q.__renderTarget=v,!Ne.__hasExternalTextures){let oe=Math.max(1,v.width>>G),_e=Math.max(1,v.height>>G);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,G,be,oe,_e,v.depth,0,Se,ie,null):t.texImage2D(Y,G,be,oe,_e,0,Se,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Ut(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Y,Q.__webglTexture,0,I(v)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Y,Q.__webglTexture,G),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(w,v,N){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let $=v.depthTexture,Y=$&&$.isDepthTexture?$.type:null,G=M(v.stencilBuffer,Y),Se=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ut(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(v),G,v.width,v.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(v),G,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,G,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,w)}else{let $=v.textures;for(let Y=0;Y<$.length;Y++){let G=$[Y],Se=s.convert(G.format,G.colorSpace),ie=s.convert(G.type),be=S(G.internalFormat,Se,ie,G.colorSpace);Ut(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(v),be,v.width,v.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(v),be,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,be,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(w,v,N){let $=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(v.depthTexture);if(Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,v.depthTexture.addEventListener("dispose",C)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),He(n.TEXTURE_CUBE_MAP,v.depthTexture);let Ne=s.convert(v.depthTexture.format),Q=s.convert(v.depthTexture.type),oe;v.depthTexture.format===Pi?oe=n.DEPTH_COMPONENT24:v.depthTexture.format===Vr&&(oe=n.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,v.width,v.height,0,Ne,Q,null)}}else W(v.depthTexture,0);let G=Y.__webglTexture,Se=I(v),ie=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,be=v.depthTexture.format===Vr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Pi)Ut(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ie,G,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,be,ie,G,0);else if(v.depthTexture.format===Vr)Ut(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ie,G,0,Se):n.framebufferTexture2D(n.FRAMEBUFFER,be,ie,G,0);else throw new Error("Unknown depthTexture format")}function rt(w){let v=i.get(w),N=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Y)};$.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=$}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)xe(v.__webglFramebuffer[$],w,$);else{let $=w.texture.mipmaps;$&&$.length>0?xe(v.__webglFramebuffer[0],w,0):xe(v.__webglFramebuffer,w,0)}else if(N){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),Be(v.__webglDepthbuffer[$],w,!1);else{let Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,G)}}else{let $=w.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Be(v.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,G)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(w,v,N){let $=i.get(w);v!==void 0&&ge($.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&rt(w)}function it(w){let v=w.texture,N=i.get(w),$=i.get(v);w.addEventListener("dispose",D);let Y=w.textures,G=w.isWebGLCubeRenderTarget===!0,Se=Y.length>1;if(Se||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++),G){N.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[ie]=[];for(let be=0;be<v.mipmaps.length;be++)N.__webglFramebuffer[ie][be]=n.createFramebuffer()}else N.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)N.__webglFramebuffer[ie]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ie=0,be=Y.length;ie<be;ie++){let Ne=i.get(Y[ie]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Ut(w)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ie=0;ie<Y.length;ie++){let be=Y[ie];N.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ie]);let Ne=s.convert(be.format,be.colorSpace),Q=s.convert(be.type),oe=S(be.internalFormat,Ne,Q,be.colorSpace,w.isXRRenderTarget===!0),_e=I(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,oe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,N.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),He(n.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0)for(let be=0;be<v.mipmaps.length;be++)ge(N.__webglFramebuffer[ie][be],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be);else ge(N.__webglFramebuffer[ie],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ie=0,be=Y.length;ie<be;ie++){let Ne=Y[ie],Q=i.get(Ne),oe=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Q.__webglTexture),He(oe,Ne),ge(N.__webglFramebuffer,w,Ne,n.COLOR_ATTACHMENT0+ie,oe,0),m(Ne)&&p(oe)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,$.__webglTexture),He(ie,v),v.mipmaps&&v.mipmaps.length>0)for(let be=0;be<v.mipmaps.length;be++)ge(N.__webglFramebuffer[be],w,v,n.COLOR_ATTACHMENT0,ie,be);else ge(N.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,ie,0);m(v)&&p(ie),t.unbindTexture()}w.depthBuffer&&rt(w)}function ft(w){let v=w.textures;for(let N=0,$=v.length;N<$;N++){let Y=v[N];if(m(Y)){let G=E(w),Se=i.get(Y).__webglTexture;t.bindTexture(G,Se),p(G),t.unbindTexture()}}}let bt=[],We=[];function kt(w){if(w.samples>0){if(Ut(w)===!1){let v=w.textures,N=w.width,$=w.height,Y=n.COLOR_BUFFER_BIT,G=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(w),ie=v.length>1;if(ie)for(let Ne=0;Ne<v.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let be=w.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ne=0;Ne<v.length;Ne++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ne]);let Q=i.get(v[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,N,$,0,0,N,$,Y,n.NEAREST),c===!0&&(bt.length=0,We.length=0,bt.push(n.COLOR_ATTACHMENT0+Ne),w.depthBuffer&&w.resolveDepthBuffer===!1&&(bt.push(G),We.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,We)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Ne=0;Ne<v.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ne]);let Q=i.get(v[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,Q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function I(w){return Math.min(r.maxSamples,w.samples)}function Ut(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ut(w){let v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function St(w,v){let N=w.colorSpace,$=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==xs&&N!==nr&&(tt.getTransfer(N)===dt?($!==ri||Y!==wn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",N)),v}function Ee(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=Z,this.rebindTextures=$t,this.setupRenderTarget=it,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function JP(n,e){function t(i,r=nr){let s,o=tt.getTransfer(r);if(i===wn)return n.UNSIGNED_BYTE;if(i===Nd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jg)return n.BYTE;if(i===$g)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===Rd)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Fi)return n.HALF_FLOAT;if(i===Yg)return n.ALPHA;if(i===Zg)return n.RGB;if(i===ri)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Jg)return n.RED;if(i===Od)return n.RED_INTEGER;if(i===ws)return n.RG;if(i===Ld)return n.RG_INTEGER;if(i===Fd)return n.RGBA_INTEGER;if(i===wc||i===Tc||i===Cc||i===Dc)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kd||i===Ud||i===Bd||i===Vd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ud)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hd||i===zd||i===Gd||i===Wd||i===jd||i===$d||i===qd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Hd||i===zd)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wd)return s.COMPRESSED_R11_EAC;if(i===jd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===$d)return s.COMPRESSED_RG11_EAC;if(i===qd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xd||i===Yd||i===Zd||i===Jd||i===Kd||i===Qd||i===ef||i===tf||i===nf||i===rf||i===sf||i===of||i===af||i===cf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qd)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ef)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===of)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===af)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cf)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lf||i===uf||i===df)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===lf)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===df)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ff||i===hf||i===pf||i===mf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ff)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var KP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QP=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ey=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hn({vertexShader:KP,fragmentShader:QP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},My=class extends Oi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,g=null,y=typeof XRWebGLBinding<"u",m=new Ey,p={},E=t.getContextAttributes(),S=null,M=null,T=[],C=[],D=new Oe,O=null,_=new Zt;_.viewport=new At;let b=new Zt;b.viewport=new At;let A=[_,b],U=new _d,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=T[q];return J===void 0&&(J=new Uo,T[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=T[q];return J===void 0&&(J=new Uo,T[q]=J),J.getGripSpace()},this.getHand=function(q){let J=T[q];return J===void 0&&(J=new Uo,T[q]=J),J.getHandSpace()};function W(q){let J=C.indexOf(q.inputSource);if(J===-1)return;let ge=T[J];ge!==void 0&&(ge.update(q.inputSource,q.frame,l||o),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",V);for(let q=0;q<T.length;q++){let J=C[q];J!==null&&(C[q]=null,T[q].disconnect(J))}k=null,j=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(S),h=null,f=null,d=null,r=null,M=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",z),r.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Be=null,xe=null;E.depth&&(xe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=E.stencil?Vr:Pi,Be=E.stencil?qo:Ei);let rt={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(rt),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Bn(f.textureWidth,f.textureHeight,{format:ri,type:wn,depthTexture:new Pr(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Bn(h.framebufferWidth,h.framebufferHeight,{format:ri,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ct.setContext(r),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(q){for(let J=0;J<q.removed.length;J++){let ge=q.removed[J],Be=C.indexOf(ge);Be>=0&&(C[Be]=null,T[Be].disconnect(ge))}for(let J=0;J<q.added.length;J++){let ge=q.added[J],Be=C.indexOf(ge);if(Be===-1){for(let rt=0;rt<T.length;rt++)if(rt>=C.length){C.push(ge),Be=rt;break}else if(C[rt]===null){C[rt]=ge,Be=rt;break}if(Be===-1)break}let xe=T[Be];xe&&xe.connect(ge)}}let Z=new L,ue=new L;function se(q,J,ge){Z.setFromMatrixPosition(J.matrixWorld),ue.setFromMatrixPosition(ge.matrixWorld);let Be=Z.distanceTo(ue),xe=J.projectionMatrix.elements,rt=ge.projectionMatrix.elements,$t=xe[14]/(xe[10]-1),it=xe[14]/(xe[10]+1),ft=(xe[9]+1)/xe[5],bt=(xe[9]-1)/xe[5],We=(xe[8]-1)/xe[0],kt=(rt[8]+1)/rt[0],I=$t*We,Ut=$t*kt,ut=Be/(-We+kt),St=ut*-We;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(St),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xe[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ee=$t+ut,w=it+ut,v=I-St,N=Ut+(Be-St),$=ft*it/w*Ee,Y=bt*it/w*Ee;q.projectionMatrix.makePerspective(v,N,$,Y,Ee,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function fe(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,ge=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),U.near=b.near=_.near=J,U.far=b.far=_.far=ge,(k!==U.near||j!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,j=U.far),U.layers.mask=q.layers.mask|6,_.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Be=q.parent,xe=U.cameras;fe(U,Be);for(let rt=0;rt<xe.length;rt++)fe(xe[rt],Be);xe.length===2?se(U,_,b):U.projectionMatrix.copy(_.projectionMatrix),He(q,U,Be)};function He(q,J,ge){ge===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=bs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return p[q]};let Ue=null;function Mt(q,J){if(u=J.getViewerPose(l||o),g=J,u!==null){let ge=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Be=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,Be=!0);for(let it=0;it<ge.length;it++){let ft=ge[it],bt=null;if(h!==null)bt=h.getViewport(ft);else{let kt=d.getViewSubImage(f,ft);bt=kt.viewport,it===0&&(e.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(M))}let We=A[it];We===void 0&&(We=new Zt,We.layers.enable(it),We.viewport=new At,A[it]=We),We.matrix.fromArray(ft.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(ft.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(bt.x,bt.y,bt.width,bt.height),it===0&&(U.matrix.copy(We.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Be===!0&&U.cameras.push(We)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let it=d.getDepthInformation(ge[0]);it&&it.isValid&&it.texture&&m.init(it,r.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let it=0;it<ge.length;it++){let ft=ge[it].camera;if(ft){let bt=p[ft];bt||(bt=new pc,p[ft]=bt);let We=d.getCameraImage(ft);bt.sourceTexture=We}}}}for(let ge=0;ge<T.length;ge++){let Be=C[ge],xe=T[ge];Be!==null&&xe!==void 0&&xe.update(Be,J,l||o)}Ue&&Ue(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let ct=new IE;ct.setAnimationLoop(Mt),this.setAnimationLoop=function(q){Ue=q},this.dispose=function(){}}},Ds=new Rr,eO=new Ct;function tO(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ry(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,E,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),S=E.envMap,M=E.envMapRotation;S&&(m.envMap.value=S,Ds.copy(M),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(eO.makeRotationFromEuler(Ds)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nO(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let M=S.program;i.uniformBlockBinding(E,M)}function l(E,S){let M=r[E.id];M===void 0&&(g(E),M=u(E),r[E.id]=M,E.addEventListener("dispose",m));let T=S.program;i.updateUBOMapping(E,T);let C=e.render.frame;s[E.id]!==C&&(f(E),s[E.id]=C)}function u(E){let S=d();E.__bindingPointIndex=S;let M=n.createBuffer(),T=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return Re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let S=r[E.id],M=E.uniforms,T=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,D=M.length;C<D;C++){let O=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,b=O.length;_<b;_++){let A=O[_];if(h(A,C,_,T)===!0){let U=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],j=0;for(let W=0;W<k.length;W++){let z=k[W],V=y(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,U+j,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,j),j+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,S,M,T){let C=E.value,D=S+"_"+M;if(T[D]===void 0)return typeof C=="number"||typeof C=="boolean"?T[D]=C:T[D]=C.clone(),!0;{let O=T[D];if(typeof C=="number"||typeof C=="boolean"){if(O!==C)return T[D]=C,!0}else if(O.equals(C)===!1)return O.copy(C),!0}return!1}function g(E){let S=E.uniforms,M=0,T=16;for(let D=0,O=S.length;D<O;D++){let _=Array.isArray(S[D])?S[D]:[S[D]];for(let b=0,A=_.length;b<A;b++){let U=_[b],k=Array.isArray(U.value)?U.value:[U.value];for(let j=0,W=k.length;j<W;j++){let z=k[j],V=y(z),Z=M%T,ue=Z%V.boundary,se=Z+ue;M+=ue,se!==0&&T-se<V.storage&&(M+=T-se),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=V.storage}}}let C=M%T;return C>0&&(M+=T-C),E.__size=M,E.__cache={},this}function y(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ie("WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var iO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function rO(){return Ui===null&&(Ui=new rd(iO,16,16,ws,Fi),Ui.name="DFG_LUT",Ui.minFilter=en,Ui.magFilter=en,Ui.wrapS=Ni,Ui.wrapT=Ni,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var bf=class{constructor(e={}){let{canvas:t=nE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=wn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=h,m=new Set([Fd,Ld,Od]),p=new Set([wn,Ei,$o,qo,Nd,Pd]),E=new Uint32Array(4),S=new Int32Array(4),M=null,T=null,C=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=kn;let A=0,U=0,k=null,j=-1,W=null,z=new At,V=new At,Z=null,ue=new nt(0),se=0,fe=t.width,He=t.height,Ue=1,Mt=null,ct=null,q=new At(0,0,fe,He),J=new At(0,0,fe,He),ge=!1,Be=new Bo,xe=!1,rt=!1,$t=new Ct,it=new L,ft=new At,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function kt(){return k===null?Ue:1}let I=i;function Ut(x,P){return t.getContext(x,P)}try{let x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"182"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",ht,!1),I===null){let P="webgl2";if(I=Ut(P,x),I===null)throw Ut(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw Re("WebGLRenderer: "+x.message),x}let ut,St,Ee,w,v,N,$,Y,G,Se,ie,be,Ne,Q,oe,_e,Me,re,je,R,de,ee,he,K;function X(){ut=new dN(I),ut.init(),ee=new JP(I,ut),St=new nN(I,ut,e,ee),Ee=new YP(I,ut),St.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),w=new pN(I),v=new OP,N=new ZP(I,ut,Ee,v,St,ee,w),$=new rN(_),Y=new uN(_),G=new vA(I),he=new eN(I,G),Se=new fN(I,G,w,he),ie=new gN(I,Se,G,w),je=new mN(I,St,N),_e=new iN(v),be=new PP(_,$,Y,ut,St,he,_e),Ne=new tO(_,v),Q=new FP,oe=new zP(ut),re=new QR(_,$,Y,Ee,ie,g,c),Me=new qP(_,ie,St),K=new nO(I,w,St,Ee),R=new tN(I,ut,w),de=new hN(I,ut,w),w.programs=be.programs,_.capabilities=St,_.extensions=ut,_.properties=v,_.renderLists=Q,_.shadowMap=Me,_.state=Ee,_.info=w}X(),y!==wn&&(O=new vN(y,t.width,t.height,r,s));let ne=new My(_,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let x=ut.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ut.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(x){x!==void 0&&(Ue=x,this.setSize(fe,He,!1))},this.getSize=function(x){return x.set(fe,He)},this.setSize=function(x,P,H=!0){if(ne.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=x,He=P,t.width=Math.floor(x*Ue),t.height=Math.floor(P*Ue),H===!0&&(t.style.width=x+"px",t.style.height=P+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(fe*Ue,He*Ue).floor()},this.setDrawingBufferSize=function(x,P,H){fe=x,He=P,Ue=H,t.width=Math.floor(x*H),t.height=Math.floor(P*H),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(y===wn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(z)},this.getViewport=function(x){return x.copy(q)},this.setViewport=function(x,P,H,B){x.isVector4?q.set(x.x,x.y,x.z,x.w):q.set(x,P,H,B),Ee.viewport(z.copy(q).multiplyScalar(Ue).round())},this.getScissor=function(x){return x.copy(J)},this.setScissor=function(x,P,H,B){x.isVector4?J.set(x.x,x.y,x.z,x.w):J.set(x,P,H,B),Ee.scissor(V.copy(J).multiplyScalar(Ue).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(x){Ee.setScissorTest(ge=x)},this.setOpaqueSort=function(x){Mt=x},this.setTransparentSort=function(x){ct=x},this.getClearColor=function(x){return x.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,H=!0){let B=0;if(x){let F=!1;if(k!==null){let ae=k.texture.format;F=m.has(ae)}if(F){let ae=k.texture.type,me=p.has(ae),le=re.getClearColor(),ye=re.getClearAlpha(),we=le.r,Ae=le.g,Ce=le.b;me?(E[0]=we,E[1]=Ae,E[2]=Ce,E[3]=ye,I.clearBufferuiv(I.COLOR,0,E)):(S[0]=we,S[1]=Ae,S[2]=Ce,S[3]=ye,I.clearBufferiv(I.COLOR,0,S))}else B|=I.COLOR_BUFFER_BIT}P&&(B|=I.DEPTH_BUFFER_BIT),H&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),re.dispose(),Q.dispose(),oe.dispose(),v.dispose(),$.dispose(),Y.dispose(),ie.dispose(),he.dispose(),K.dispose(),be.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",sv),ne.removeEventListener("sessionend",ov),Gr.stop()};function Le(x){x.preventDefault(),ty("WebGLRenderer: Context Lost."),b=!0}function wt(){ty("WebGLRenderer: Context Restored."),b=!1;let x=w.autoReset,P=Me.enabled,H=Me.autoUpdate,B=Me.needsUpdate,F=Me.type;X(),w.autoReset=x,Me.enabled=P,Me.autoUpdate=H,Me.needsUpdate=B,Me.type=F}function ht(x){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Si(x){let P=x.target;P.removeEventListener("dispose",Si),Hi(P)}function Hi(x){tS(x),v.remove(x)}function tS(x){let P=v.get(x).programs;P!==void 0&&(P.forEach(function(H){be.releaseProgram(H)}),x.isShaderMaterial&&be.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,H,B,F,ae){P===null&&(P=bt);let me=F.isMesh&&F.matrixWorld.determinant()<0,le=iS(x,P,H,B,F);Ee.setMaterial(B,me);let ye=H.index,we=1;if(B.wireframe===!0){if(ye=Se.getWireframeAttribute(H),ye===void 0)return;we=2}let Ae=H.drawRange,Ce=H.attributes.position,qe=Ae.start*we,gt=(Ae.start+Ae.count)*we;ae!==null&&(qe=Math.max(qe,ae.start*we),gt=Math.min(gt,(ae.start+ae.count)*we)),ye!==null?(qe=Math.max(qe,0),gt=Math.min(gt,ye.count)):Ce!=null&&(qe=Math.max(qe,0),gt=Math.min(gt,Ce.count));let Nt=gt-qe;if(Nt<0||Nt===1/0)return;he.setup(F,B,le,H,ye);let Pt,Et=R;if(ye!==null&&(Pt=G.get(ye),Et=de,Et.setIndex(Pt)),F.isMesh)B.wireframe===!0?(Ee.setLineWidth(B.wireframeLinewidth*kt()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(F.isLine){let De=B.linewidth;De===void 0&&(De=1),Ee.setLineWidth(De*kt()),F.isLineSegments?Et.setMode(I.LINES):F.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else F.isPoints?Et.setMode(I.POINTS):F.isSprite&&Et.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Oo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let De=F._multiDrawStarts,pt=F._multiDrawCounts,st=F._multiDrawCount,Cn=ye?G.get(ye).bytesPerElement:1,Ls=v.get(B).currentProgram.getUniforms();for(let Dn=0;Dn<st;Dn++)Ls.setValue(I,"_gl_DrawID",Dn),Et.render(De[Dn]/Cn,pt[Dn])}else if(F.isInstancedMesh)Et.renderInstances(qe,Nt,F.count);else if(H.isInstancedBufferGeometry){let De=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pt=Math.min(H.instanceCount,De);Et.renderInstances(qe,Nt,pt)}else Et.render(qe,Nt)};function rv(x,P,H){x.transparent===!0&&x.side===ii&&x.forceSinglePass===!1?(x.side=gn,x.needsUpdate=!0,Vc(x,P,H),x.side=tr,x.needsUpdate=!0,Vc(x,P,H),x.side=ii):Vc(x,P,H)}this.compile=function(x,P,H=null){H===null&&(H=x),T=oe.get(H),T.init(P),D.push(T),H.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),x!==H&&x.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),T.setupLights();let B=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ae=F.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){let le=ae[me];rv(le,H,F),B.add(le)}else rv(ae,H,F),B.add(ae)}),T=D.pop(),B},this.compileAsync=function(x,P,H=null){let B=this.compile(x,P,H);return new Promise(F=>{function ae(){if(B.forEach(function(me){v.get(me).currentProgram.isReady()&&B.delete(me)}),B.size===0){F(x);return}setTimeout(ae,10)}ut.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Jf=null;function nS(x){Jf&&Jf(x)}function sv(){Gr.stop()}function ov(){Gr.start()}let Gr=new IE;Gr.setAnimationLoop(nS),typeof self<"u"&&Gr.setContext(self),this.setAnimationLoop=function(x){Jf=x,ne.setAnimationLoop(x),x===null?Gr.stop():Gr.start()},ne.addEventListener("sessionstart",sv),ne.addEventListener("sessionend",ov),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;let H=ne.enabled===!0&&ne.isPresenting===!0,B=O!==null&&(k===null||H)&&O.begin(_,k);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(_,x,P,k),T=oe.get(x,D.length),T.init(P),D.push(T),$t.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Be.setFromProjectionMatrix($t,xi,P.reversedDepth),rt=this.localClippingEnabled,xe=_e.init(this.clippingPlanes,rt),M=Q.get(x,C.length),M.init(),C.push(M),ne.enabled===!0&&ne.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&Kf(me,P,-1/0,_.sortObjects)}Kf(x,P,0,_.sortObjects),M.finish(),_.sortObjects===!0&&M.sort(Mt,ct),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&re.addToRenderList(M,x),this.info.render.frame++,xe===!0&&_e.beginShadows();let F=T.state.shadowsArray;if(Me.render(F,x,P),xe===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(B&&O.hasRenderPass())===!1){let me=M.opaque,le=M.transmissive;if(T.setupLights(),P.isArrayCamera){let ye=P.cameras;if(le.length>0)for(let we=0,Ae=ye.length;we<Ae;we++){let Ce=ye[we];cv(me,le,x,Ce)}We&&re.render(x);for(let we=0,Ae=ye.length;we<Ae;we++){let Ce=ye[we];av(M,x,Ce,Ce.viewport)}}else le.length>0&&cv(me,le,x,P),We&&re.render(x),av(M,x,P)}k!==null&&U===0&&(N.updateMultisampleRenderTarget(k),N.updateRenderTargetMipmap(k)),B&&O.end(_),x.isScene===!0&&x.onAfterRender(_,x,P),he.resetDefaultState(),j=-1,W=null,D.pop(),D.length>0?(T=D[D.length-1],xe===!0&&_e.setGlobalState(_.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?M=C[C.length-1]:M=null};function Kf(x,P,H,B){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Be.intersectsSprite(x)){B&&ft.setFromMatrixPosition(x.matrixWorld).applyMatrix4($t);let me=ie.update(x),le=x.material;le.visible&&M.push(x,me,le,H,ft.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Be.intersectsObject(x))){let me=ie.update(x),le=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ft.copy(x.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ft.copy(me.boundingSphere.center)),ft.applyMatrix4(x.matrixWorld).applyMatrix4($t)),Array.isArray(le)){let ye=me.groups;for(let we=0,Ae=ye.length;we<Ae;we++){let Ce=ye[we],qe=le[Ce.materialIndex];qe&&qe.visible&&M.push(x,me,qe,H,ft.z,Ce)}}else le.visible&&M.push(x,me,le,H,ft.z,null)}}let ae=x.children;for(let me=0,le=ae.length;me<le;me++)Kf(ae[me],P,H,B)}function av(x,P,H,B){let{opaque:F,transmissive:ae,transparent:me}=x;T.setupLightsView(H),xe===!0&&_e.setGlobalState(_.clippingPlanes,H),B&&Ee.viewport(z.copy(B)),F.length>0&&Bc(F,P,H),ae.length>0&&Bc(ae,P,H),me.length>0&&Bc(me,P,H),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function cv(x,P,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let qe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Bn(1,1,{generateMipmaps:!0,type:qe?Fi:wn,minFilter:Br,samples:St.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ae=T.state.transmissionRenderTarget[B.id],me=B.viewport||z;ae.setSize(me.z*_.transmissionResolutionScale,me.w*_.transmissionResolutionScale);let le=_.getRenderTarget(),ye=_.getActiveCubeFace(),we=_.getActiveMipmapLevel();_.setRenderTarget(ae),_.getClearColor(ue),se=_.getClearAlpha(),se<1&&_.setClearColor(16777215,.5),_.clear(),We&&re.render(H);let Ae=_.toneMapping;_.toneMapping=bi;let Ce=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),xe===!0&&_e.setGlobalState(_.clippingPlanes,B),Bc(x,H,B),N.updateMultisampleRenderTarget(ae),N.updateRenderTargetMipmap(ae),ut.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let gt=0,Nt=P.length;gt<Nt;gt++){let Pt=P[gt],{object:Et,geometry:De,material:pt,group:st}=Pt;if(pt.side===ii&&Et.layers.test(B.layers)){let Cn=pt.side;pt.side=gn,pt.needsUpdate=!0,lv(Et,H,B,De,pt,st),pt.side=Cn,pt.needsUpdate=!0,qe=!0}}qe===!0&&(N.updateMultisampleRenderTarget(ae),N.updateRenderTargetMipmap(ae))}_.setRenderTarget(le,ye,we),_.setClearColor(ue,se),Ce!==void 0&&(B.viewport=Ce),_.toneMapping=Ae}function Bc(x,P,H){let B=P.isScene===!0?P.overrideMaterial:null;for(let F=0,ae=x.length;F<ae;F++){let me=x[F],{object:le,geometry:ye,group:we}=me,Ae=me.material;Ae.allowOverride===!0&&B!==null&&(Ae=B),le.layers.test(H.layers)&&lv(le,P,H,ye,Ae,we)}}function lv(x,P,H,B,F,ae){x.onBeforeRender(_,P,H,B,F,ae),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(_,P,H,B,x,ae),F.transparent===!0&&F.side===ii&&F.forceSinglePass===!1?(F.side=gn,F.needsUpdate=!0,_.renderBufferDirect(H,P,B,F,x,ae),F.side=tr,F.needsUpdate=!0,_.renderBufferDirect(H,P,B,F,x,ae),F.side=ii):_.renderBufferDirect(H,P,B,F,x,ae),x.onAfterRender(_,P,H,B,F,ae)}function Vc(x,P,H){P.isScene!==!0&&(P=bt);let B=v.get(x),F=T.state.lights,ae=T.state.shadowsArray,me=F.state.version,le=be.getParameters(x,F.state,ae,P,H),ye=be.getProgramCacheKey(le),we=B.programs;B.environment=x.isMeshStandardMaterial?P.environment:null,B.fog=P.fog,B.envMap=(x.isMeshStandardMaterial?Y:$).get(x.envMap||B.environment),B.envMapRotation=B.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,we===void 0&&(x.addEventListener("dispose",Si),we=new Map,B.programs=we);let Ae=we.get(ye);if(Ae!==void 0){if(B.currentProgram===Ae&&B.lightsStateVersion===me)return dv(x,le),Ae}else le.uniforms=be.getUniforms(x),x.onBeforeCompile(le,_),Ae=be.acquireProgram(le,ye),we.set(ye,Ae),B.uniforms=le.uniforms;let Ce=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ce.clippingPlanes=_e.uniform),dv(x,le),B.needsLights=sS(x),B.lightsStateVersion=me,B.needsLights&&(Ce.ambientLightColor.value=F.state.ambient,Ce.lightProbe.value=F.state.probe,Ce.directionalLights.value=F.state.directional,Ce.directionalLightShadows.value=F.state.directionalShadow,Ce.spotLights.value=F.state.spot,Ce.spotLightShadows.value=F.state.spotShadow,Ce.rectAreaLights.value=F.state.rectArea,Ce.ltc_1.value=F.state.rectAreaLTC1,Ce.ltc_2.value=F.state.rectAreaLTC2,Ce.pointLights.value=F.state.point,Ce.pointLightShadows.value=F.state.pointShadow,Ce.hemisphereLights.value=F.state.hemi,Ce.directionalShadowMap.value=F.state.directionalShadowMap,Ce.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ce.spotShadowMap.value=F.state.spotShadowMap,Ce.spotLightMatrix.value=F.state.spotLightMatrix,Ce.spotLightMap.value=F.state.spotLightMap,Ce.pointShadowMap.value=F.state.pointShadowMap,Ce.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Ae,B.uniformsList=null,Ae}function uv(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Zo.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function dv(x,P){let H=v.get(x);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function iS(x,P,H,B,F){P.isScene!==!0&&(P=bt),N.resetTextureUnits();let ae=P.fog,me=B.isMeshStandardMaterial?P.environment:null,le=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xs,ye=(B.isMeshStandardMaterial?Y:$).get(B.envMap||me),we=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ae=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!H.morphAttributes.position,qe=!!H.morphAttributes.normal,gt=!!H.morphAttributes.color,Nt=bi;B.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let Pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,De=v.get(B),pt=T.state.lights;if(xe===!0&&(rt===!0||x!==W)){let un=x===W&&B.id===j;_e.setState(B,x,un)}let st=!1;B.version===De.__version?(De.needsLights&&De.lightsStateVersion!==pt.state.version||De.outputColorSpace!==le||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==ye||B.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==_e.numPlanes||De.numIntersection!==_e.numIntersection)||De.vertexAlphas!==we||De.vertexTangents!==Ae||De.morphTargets!==Ce||De.morphNormals!==qe||De.morphColors!==gt||De.toneMapping!==Nt||De.morphTargetsCount!==Et)&&(st=!0):(st=!0,De.__version=B.version);let Cn=De.currentProgram;st===!0&&(Cn=Vc(B,P,F));let Ls=!1,Dn=!1,sa=!1,Tt=Cn.getUniforms(),yn=De.uniforms;if(Ee.useProgram(Cn.program)&&(Ls=!0,Dn=!0,sa=!0),B.id!==j&&(j=B.id,Dn=!0),Ls||W!==x){Ee.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",x.projectionMatrix),Tt.setValue(I,"viewMatrix",x.matrixWorldInverse);let vn=Tt.map.cameraPosition;vn!==void 0&&vn.setValue(I,it.setFromMatrixPosition(x.matrixWorld)),St.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),W!==x&&(W=x,Dn=!0,sa=!0)}if(De.needsLights&&(pt.state.directionalShadowMap.length>0&&Tt.setValue(I,"directionalShadowMap",pt.state.directionalShadowMap,N),pt.state.spotShadowMap.length>0&&Tt.setValue(I,"spotShadowMap",pt.state.spotShadowMap,N),pt.state.pointShadowMap.length>0&&Tt.setValue(I,"pointShadowMap",pt.state.pointShadowMap,N)),F.isSkinnedMesh){Tt.setOptional(I,F,"bindMatrix"),Tt.setOptional(I,F,"bindMatrixInverse");let un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Tt.setValue(I,"boneTexture",un.boneTexture,N))}F.isBatchedMesh&&(Tt.setOptional(I,F,"batchingTexture"),Tt.setValue(I,"batchingTexture",F._matricesTexture,N),Tt.setOptional(I,F,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",F._indirectTexture,N),Tt.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",F._colorsTexture,N));let Gn=H.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&je.update(F,H,Cn),(Dn||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,Tt.setValue(I,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(yn.envMap.value=ye,yn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&P.environment!==null&&(yn.envMapIntensity.value=P.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=rO()),Dn&&(Tt.setValue(I,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&rS(yn,sa),ae&&B.fog===!0&&Ne.refreshFogUniforms(yn,ae),Ne.refreshMaterialUniforms(yn,B,Ue,He,T.state.transmissionRenderTarget[x.id]),Zo.upload(I,uv(De),yn,N)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Zo.upload(I,uv(De),yn,N),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Tt.setValue(I,"center",F.center),Tt.setValue(I,"modelViewMatrix",F.modelViewMatrix),Tt.setValue(I,"normalMatrix",F.normalMatrix),Tt.setValue(I,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let un=B.uniformsGroups;for(let vn=0,Qf=un.length;vn<Qf;vn++){let Wr=un[vn];K.update(Wr,Cn),K.bind(Wr,Cn)}}return Cn}function rS(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function sS(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(x,P,H){let B=v.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),v.get(x.texture).__webglTexture=P,v.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let H=v.get(x);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0};let oS=I.createFramebuffer();this.setRenderTarget=function(x,P=0,H=0){k=x,A=P,U=H;let B=null,F=!1,ae=!1;if(x){let le=v.get(x);if(le.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(I.FRAMEBUFFER,le.__webglFramebuffer),z.copy(x.viewport),V.copy(x.scissor),Z=x.scissorTest,Ee.viewport(z),Ee.scissor(V),Ee.setScissorTest(Z),j=-1;return}else if(le.__webglFramebuffer===void 0)N.setupRenderTarget(x);else if(le.__hasExternalTextures)N.rebindTextures(x,v.get(x.texture).__webglTexture,v.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ae=x.depthTexture;if(le.__boundDepthTexture!==Ae){if(Ae!==null&&v.has(Ae)&&(x.width!==Ae.image.width||x.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(x)}}let ye=x.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ae=!0);let we=v.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(we[P])?B=we[P][H]:B=we[P],F=!0):x.samples>0&&N.useMultisampledRTT(x)===!1?B=v.get(x).__webglMultisampledFramebuffer:Array.isArray(we)?B=we[H]:B=we,z.copy(x.viewport),V.copy(x.scissor),Z=x.scissorTest}else z.copy(q).multiplyScalar(Ue).floor(),V.copy(J).multiplyScalar(Ue).floor(),Z=ge;if(H!==0&&(B=oS),Ee.bindFramebuffer(I.FRAMEBUFFER,B)&&Ee.drawBuffers(x,B),Ee.viewport(z),Ee.scissor(V),Ee.setScissorTest(Z),F){let le=v.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,le.__webglTexture,H)}else if(ae){let le=P;for(let ye=0;ye<x.textures.length;ye++){let we=v.get(x.textures[ye]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ye,we.__webglTexture,H,le)}}else if(x!==null&&H!==0){let le=v.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,le.__webglTexture,H)}j=-1},this.readRenderTargetPixels=function(x,P,H,B,F,ae,me,le=0){if(!(x&&x.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=v.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(ye=ye[me]),ye){Ee.bindFramebuffer(I.FRAMEBUFFER,ye);try{let we=x.textures[le],Ae=we.format,Ce=we.type;if(!St.textureFormatReadable(Ae)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Ce)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-B&&H>=0&&H<=x.height-F&&(x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+le),I.readPixels(P,H,B,F,ee.convert(Ae),ee.convert(Ce),ae))}finally{let we=k!==null?v.get(k).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(x,P,H,B,F,ae,me,le=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=v.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(ye=ye[me]),ye)if(P>=0&&P<=x.width-B&&H>=0&&H<=x.height-F){Ee.bindFramebuffer(I.FRAMEBUFFER,ye);let we=x.textures[le],Ae=we.format,Ce=we.type;if(!St.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.bufferData(I.PIXEL_PACK_BUFFER,ae.byteLength,I.STREAM_READ),x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+le),I.readPixels(P,H,B,F,ee.convert(Ae),ee.convert(Ce),0);let gt=k!==null?v.get(k).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,gt);let Nt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await iE(I,Nt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ae),I.deleteBuffer(qe),I.deleteSync(Nt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,H=0){let B=Math.pow(2,-H),F=Math.floor(x.image.width*B),ae=Math.floor(x.image.height*B),me=P!==null?P.x:0,le=P!==null?P.y:0;N.setTexture2D(x,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,me,le,F,ae),Ee.unbindTexture()};let aS=I.createFramebuffer(),cS=I.createFramebuffer();this.copyTextureToTexture=function(x,P,H=null,B=null,F=0,ae=null){ae===null&&(F!==0?(Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=F,F=0):ae=0);let me,le,ye,we,Ae,Ce,qe,gt,Nt,Pt=x.isCompressedTexture?x.mipmaps[ae]:x.image;if(H!==null)me=H.max.x-H.min.x,le=H.max.y-H.min.y,ye=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,Ae=H.min.y,Ce=H.isBox3?H.min.z:0;else{let Gn=Math.pow(2,-F);me=Math.floor(Pt.width*Gn),le=Math.floor(Pt.height*Gn),x.isDataArrayTexture?ye=Pt.depth:x.isData3DTexture?ye=Math.floor(Pt.depth*Gn):ye=1,we=0,Ae=0,Ce=0}B!==null?(qe=B.x,gt=B.y,Nt=B.z):(qe=0,gt=0,Nt=0);let Et=ee.convert(P.format),De=ee.convert(P.type),pt;P.isData3DTexture?(N.setTexture3D(P,0),pt=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(N.setTexture2DArray(P,0),pt=I.TEXTURE_2D_ARRAY):(N.setTexture2D(P,0),pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);let st=I.getParameter(I.UNPACK_ROW_LENGTH),Cn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ls=I.getParameter(I.UNPACK_SKIP_PIXELS),Dn=I.getParameter(I.UNPACK_SKIP_ROWS),sa=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,we),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ce);let Tt=x.isDataArrayTexture||x.isData3DTexture,yn=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let Gn=v.get(x),un=v.get(P),vn=v.get(Gn.__renderTarget),Qf=v.get(un.__renderTarget);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qf.__webglFramebuffer);for(let Wr=0;Wr<ye;Wr++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,v.get(x).__webglTexture,F,Ce+Wr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,v.get(P).__webglTexture,ae,Nt+Wr)),I.blitFramebuffer(we,Ae,me,le,qe,gt,me,le,I.DEPTH_BUFFER_BIT,I.NEAREST);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||x.isRenderTargetTexture||v.has(x)){let Gn=v.get(x),un=v.get(P);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,aS),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,cS);for(let vn=0;vn<ye;vn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gn.__webglTexture,F,Ce+vn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gn.__webglTexture,F),yn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,ae,Nt+vn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,ae),F!==0?I.blitFramebuffer(we,Ae,me,le,qe,gt,me,le,I.COLOR_BUFFER_BIT,I.NEAREST):yn?I.copyTexSubImage3D(pt,ae,qe,gt,Nt+vn,we,Ae,me,le):I.copyTexSubImage2D(pt,ae,qe,gt,we,Ae,me,le);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else yn?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(pt,ae,qe,gt,Nt,me,le,ye,Et,De,Pt.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(pt,ae,qe,gt,Nt,me,le,ye,Et,Pt.data):I.texSubImage3D(pt,ae,qe,gt,Nt,me,le,ye,Et,De,Pt):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ae,qe,gt,me,le,Et,De,Pt.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ae,qe,gt,Pt.width,Pt.height,Et,Pt.data):I.texSubImage2D(I.TEXTURE_2D,ae,qe,gt,me,le,Et,De,Pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,st),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Cn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ls),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,sa),ae===0&&P.generateMipmaps&&I.generateMipmap(pt),Ee.unbindTexture()},this.initRenderTarget=function(x){v.get(x).__webglFramebuffer===void 0&&N.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?N.setTextureCube(x,0):x.isData3DTexture?N.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?N.setTexture2DArray(x,0):N.setTexture2D(x,0),Ee.unbindTexture()},this.resetState=function(){A=0,U=0,k=null,Ee.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var OE=new L,oO=new Sn,LE=new L,Sf=class extends ti{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var Vi=new Ct,aO=new Ct,wf=class{constructor(e={}){let t=this,i,r,s,o,a={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let u=document.createElement("div");u.style.transformStyle="preserve-3d",l.appendChild(u),this.getSize=function(){return{width:i,height:r}},this.render=function(m,p){let E=p.projectionMatrix.elements[5]*o;p.view&&p.view.enabled?(l.style.transform=`translate( ${-p.view.offsetX*(i/p.view.width)}px, ${-p.view.offsetY*(r/p.view.height)}px )`,l.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):l.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let S,M;p.isOrthographicCamera&&(S=-(p.right+p.left)/2,M=(p.top+p.bottom)/2);let T=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,C=p.isOrthographicCamera?`scale( ${T} )scale(`+E+")translate("+d(S)+"px,"+d(M)+"px)"+f(p.matrixWorldInverse):`scale( ${T} )translateZ(`+E+"px)"+f(p.matrixWorldInverse),O=(p.isPerspectiveCamera?"perspective("+E+"px) ":"")+C+"translate("+s+"px,"+o+"px)";a.camera.style!==O&&(u.style.transform=O,a.camera.style=O),y(m,m,p,C)},this.setSize=function(m,p){i=m,r=p,s=i/2,o=r/2,c.style.width=m+"px",c.style.height=p+"px",l.style.width=m+"px",l.style.height=p+"px",u.style.width=m+"px",u.style.height=p+"px"};function d(m){return Math.abs(m)<1e-10?0:m}function f(m){let p=m.elements;return"matrix3d("+d(p[0])+","+d(-p[1])+","+d(p[2])+","+d(p[3])+","+d(p[4])+","+d(-p[5])+","+d(p[6])+","+d(p[7])+","+d(p[8])+","+d(-p[9])+","+d(p[10])+","+d(p[11])+","+d(p[12])+","+d(-p[13])+","+d(p[14])+","+d(p[15])+")"}function h(m){let p=m.elements;return"translate(-50%,-50%)"+("matrix3d("+d(p[0])+","+d(p[1])+","+d(p[2])+","+d(p[3])+","+d(-p[4])+","+d(-p[5])+","+d(-p[6])+","+d(-p[7])+","+d(p[8])+","+d(p[9])+","+d(p[10])+","+d(p[11])+","+d(p[12])+","+d(p[13])+","+d(p[14])+","+d(p[15])+")")}function g(m){m.isCSS3DObject&&(m.element.style.display="none");for(let p=0,E=m.children.length;p<E;p++)g(m.children[p])}function y(m,p,E,S){if(m.visible===!1){g(m);return}if(m.isCSS3DObject){let M=m.layers.test(E.layers)===!0,T=m.element;if(T.style.display=M===!0?"":"none",M===!0){m.onBeforeRender(t,p,E);let C;m.isCSS3DSprite?(Vi.copy(E.matrixWorldInverse),Vi.transpose(),m.rotation2D!==0&&Vi.multiply(aO.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(OE,oO,LE),Vi.setPosition(OE),Vi.scale(LE),Vi.elements[3]=0,Vi.elements[7]=0,Vi.elements[11]=0,Vi.elements[15]=1,C=h(Vi)):C=h(m.matrixWorld);let D=a.objects.get(m);if(D===void 0||D.style!==C){T.style.transform=C;let O={style:C};a.objects.set(m,O)}T.parentNode!==u&&u.appendChild(T),m.onAfterRender(t,p,E)}}for(let M=0,T=m.children.length;M<T;M++)y(m.children[M],p,E,S)}}};var FE={type:"change"},wy={type:"start"},UE={type:"end"},Tf=new ko,kE=new Qn,cO=Math.cos(70*iy.DEG2RAD),jt=new L,Tn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sy=1e-6,Cf=class extends bc{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fr.ROTATE,MIDDLE:Fr.DOLLY,RIGHT:Fr.PAN},this.touches={ONE:kr.ROTATE,TWO:kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Sn,this._lastTargetPosition=new L,this._quat=new Sn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wo,this._sphericalDelta=new Wo,this._scale=1,this._panOffset=new L,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new L,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uO.bind(this),this._onPointerDown=lO.bind(this),this._onPointerUp=dO.bind(this),this._onContextMenu=vO.bind(this),this._onMouseWheel=pO.bind(this),this._onKeyDown=mO.bind(this),this._onTouchStart=gO.bind(this),this._onTouchMove=yO.bind(this),this._onMouseDown=fO.bind(this),this._onMouseMove=hO.bind(this),this._interceptControlDown=_O.bind(this),this._interceptControlUp=xO.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(FE),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),r<-Math.PI?r+=Tn:r>Math.PI&&(r-=Tn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=jt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Tf.origin.copy(this.object.position),Tf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tf.direction))<cO?this.object.lookAt(this.target):(kE.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tf.intersectPlane(kE,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Sy||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sy||this._lastTargetPosition.distanceToSquared(this.target)>Sy?(this.dispatchEvent(FE),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;jt.copy(r).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function lO(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function uO(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dO(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(UE),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fO(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xt.DOLLY;break;case Fr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}break;case Fr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(wy)}function hO(n){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function pO(n){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(n.preventDefault(),this.dispatchEvent(wy),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(UE))}function mO(n){this.enabled!==!1&&this._handleKeyDown(n)}function gO(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case kr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xt.TOUCH_ROTATE;break;case kr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xt.TOUCH_DOLLY_PAN;break;case kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(wy)}function yO(n){switch(this._trackPointer(n),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xt.NONE}}function vO(n){this.enabled!==!1&&n.preventDefault()}function _O(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xO(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var bO=["*"],Nc=class n{constructor(e){this.cdr=e;this.boundOnDrag=this.onDrag.bind(this),this.boundStopDrag=this.stopDrag.bind(this)}title="Window";icon="\u{1F4C1}";x=100;y=50;width=400;height=300;zIndex=10;windowId="";onClose=new nn;onMinimize=new nn;onFocus=new nn;isMinimized=!1;isMaximized=!1;posX=0;posY=0;currentWidth=0;currentHeight=0;savedState={x:0,y:0,width:0,height:0};isDragging=!1;dragOffsetX=0;dragOffsetY=0;boundOnDrag;boundStopDrag;ngOnInit(){this.posX=this.x,this.posY=this.y,this.currentWidth=this.width,this.currentHeight=this.height,document.addEventListener("mousemove",this.boundOnDrag),document.addEventListener("mouseup",this.boundStopDrag)}ngOnDestroy(){document.removeEventListener("mousemove",this.boundOnDrag),document.removeEventListener("mouseup",this.boundStopDrag)}startDrag(e){e.target.closest("button")||this.isMaximized||(e.preventDefault(),this.isDragging=!0,this.dragOffsetX=e.clientX-this.posX,this.dragOffsetY=e.clientY-this.posY)}onDrag(e){this.isDragging&&(this.posX=e.clientX-this.dragOffsetX,this.posY=Math.max(0,e.clientY-this.dragOffsetY),this.cdr.detectChanges())}stopDrag(){this.isDragging=!1}minimize(e){e.stopPropagation(),this.onMinimize.emit(this.windowId)}restore(){this.isMinimized=!1}toggleMaximize(e){e.stopPropagation(),this.isMaximized?(this.posX=this.savedState.x,this.posY=this.savedState.y,this.currentWidth=this.savedState.width,this.currentHeight=this.savedState.height,this.isMaximized=!1):(this.savedState={x:this.posX,y:this.posY,width:this.currentWidth,height:this.currentHeight},this.posX=0,this.posY=0,this.currentWidth=800,this.currentHeight=560,this.isMaximized=!0)}close(e){e.stopPropagation(),this.onClose.emit(this.windowId)}bringToFront(e){this.onFocus.emit(this.windowId)}static \u0275fac=function(t){return new(t||n)(En(Ga))};static \u0275cmp=pi({type:n,selectors:[["app-win-window"]],inputs:{title:"title",icon:"icon",x:"x",y:"y",width:"width",height:"height",zIndex:"zIndex",windowId:"windowId",isMinimized:"isMinimized"},outputs:{onClose:"onClose",onMinimize:"onMinimize",onFocus:"onFocus"},ngContentSelectors:bO,decls:16,vars:21,consts:[[1,"win-window","absolute","shadow-lg",3,"mousedown"],[1,"title-bar","flex","items-center","justify-between","px-1","py-0.5","select-none",3,"mousedown"],[1,"flex","items-center","gap-1","flex-1","min-w-0"],[1,"text-sm","flex-shrink-0"],[1,"text-white","text-xs","font-bold","truncate"],[1,"flex","gap-0.5","flex-shrink-0","ml-2"],["title","Minimize",1,"win-btn",3,"click"],["title","Maximize",1,"win-btn",3,"click"],["title","Close",1,"win-btn","close-btn",3,"click"],[1,"window-content","bg-white","overflow-auto"]],template:function(t,i){t&1&&(Fm(),gi(0,"div",0),xr("mousedown",function(s){return i.bringToFront(s)}),gi(1,"div",1),xr("mousedown",function(s){return i.startDrag(s)}),gi(2,"div",2)(3,"span",3),Te(4),$i(),gi(5,"span",4),Te(6),$i()(),gi(7,"div",5)(8,"button",6),xr("click",function(s){return i.minimize(s)}),Te(9,"_"),$i(),gi(10,"button",7),xr("click",function(s){return i.toggleMaximize(s)}),Te(11),$i(),gi(12,"button",8),xr("click",function(s){return i.close(s)}),Te(13,"\u2715"),$i()()(),gi(14,"div",9),km(15),$i()()),t&2&&(br("left",i.posX,"px")("top",i.posY,"px")("width",i.currentWidth,"px")("height",i.currentHeight,"px")("z-index",i.zIndex),qi("minimized",i.isMinimized)("maximized",i.isMaximized),et(),qi("cursor-move",!i.isMaximized),et(3),Qt(i.icon),et(2),Qt(i.title),et(5),Qt(i.isMaximized?"\u2750":"\u2610"),et(3),br("height",i.currentHeight-30,"px"))},dependencies:[Ri],styles:[".win-window[_ngcontent-%COMP%]{border:2px outset #dfdfdf;background:silver;min-width:200px;min-height:100px}.win-window.minimized[_ngcontent-%COMP%]{display:none}.win-window.maximized[_ngcontent-%COMP%]{border:none}.title-bar[_ngcontent-%COMP%]{background:linear-gradient(90deg,navy,#1084d0);height:24px}.win-btn[_ngcontent-%COMP%]{width:18px;height:16px;background:silver;border:2px outset #dfdfdf;font-size:10px;line-height:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}.win-btn[_ngcontent-%COMP%]:active{border-style:inset}.close-btn[_ngcontent-%COMP%]:hover{background:red;color:#fff}.window-content[_ngcontent-%COMP%]{border:2px inset #dfdfdf;margin:2px}"]})};function EO(n,e){if(n&1){let t=_r();pe(0,"button",8),Jn("click",function(){let r=Xn(t).$implicit,s=sn();return Yn(s.onWindowClick.emit(r.id))}),pe(1,"span"),Te(2),ve(),pe(3,"span",9),Te(4),ve()()}if(n&2){let t=e.$implicit,i=sn();qi("active",t.id===i.activeWindowId),et(2),Qt(t.icon),et(2),Qt(t.title)}}var Df=class n{windows=[];activeWindowId="";onWindowClick=new nn;onStartClick=new nn;currentTime="";showStartMenu=!1;constructor(){this.updateTime(),setInterval(()=>this.updateTime(),1e3)}updateTime(){let e=new Date;this.currentTime=e.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!0})}toggleStartMenu(){this.showStartMenu=!this.showStartMenu,this.onStartClick.emit()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=pi({type:n,selectors:[["app-taskbar"]],inputs:{windows:"windows",activeWindowId:"activeWindowId"},outputs:{onWindowClick:"onWindowClick",onStartClick:"onStartClick"},decls:14,vars:2,consts:[[1,"taskbar","fixed","bottom-0","left-0","right-0","h-10","flex","items-center","px-1","gap-1"],[1,"start-btn","flex","items-center","gap-1","px-2","h-7","font-bold","text-sm",3,"click"],[1,"text-base"],[1,"h-6","w-px","bg-gray-500","mx-1"],[1,"flex-1","flex","gap-1","overflow-x-auto"],["class","task-btn flex items-center gap-1 px-2 h-7 text-xs min-w-24 max-w-40 truncate",3,"active","click",4,"ngFor","ngForOf"],[1,"tray","flex","items-center","gap-2","px-2","h-7","text-xs"],[1,"font-mono"],[1,"task-btn","flex","items-center","gap-1","px-2","h-7","text-xs","min-w-24","max-w-40","truncate",3,"click"],[1,"truncate"]],template:function(t,i){t&1&&(pe(0,"div",0)(1,"button",1),Jn("click",function(){return i.toggleStartMenu()}),pe(2,"span",2),Te(3,"\u{1FA9F}"),ve(),pe(4,"span"),Te(5,"Start"),ve()(),mi(6,"div",3),pe(7,"div",4),Mn(8,EO,5,4,"button",5),ve(),pe(9,"div",6)(10,"span"),Te(11,"\u{1F50A}"),ve(),pe(12,"span",7),Te(13),ve()()()),t&2&&(et(8),Vt("ngForOf",i.windows),et(5),Qt(i.currentTime))},dependencies:[Ri,go],styles:[".taskbar[_ngcontent-%COMP%]{background:silver;border-top:2px outset #dfdfdf;z-index:9999}.start-btn[_ngcontent-%COMP%]{background:silver;border:2px outset #dfdfdf}.start-btn[_ngcontent-%COMP%]:active{border-style:inset}.task-btn[_ngcontent-%COMP%]{background:silver;border:2px outset #dfdfdf}.task-btn.active[_ngcontent-%COMP%]{border-style:inset;background:#a0a0a0}.tray[_ngcontent-%COMP%]{background:silver;border:2px inset #dfdfdf}"]})};var VE=!(typeof navigator>"u")&&navigator.product==="ReactNative",HE={timeout:VE?6e4:12e4},zE=function(n){let e=te(te({},HE),typeof n=="string"?{url:n}:n);if(e.timeout=GE(e.timeout),e.query){let{url:t,searchParams:i}=(function(r){let s=r.indexOf("?");if(s===-1)return{url:r,searchParams:new URLSearchParams};let o=r.slice(0,s),a=r.slice(s+1);if(!VE)return{url:o,searchParams:new URLSearchParams(a)};if(typeof decodeURIComponent!="function")throw new Error("Broken `URLSearchParams` implementation, and `decodeURIComponent` is not defined");let c=new URLSearchParams;for(let l of a.split("&")){let[u,d]=l.split("=");u&&c.append(BE(u),BE(d||""))}return{url:o,searchParams:c}})(e.url);for(let[r,s]of Object.entries(e.query)){if(s!==void 0)if(Array.isArray(s))for(let a of s)i.append(r,a);else i.append(r,s);let o=i.toString();o&&(e.url=`${t}?${o}`)}}return e.method=e.body&&!e.method?"POST":(e.method||"GET").toUpperCase(),e};function BE(n){return decodeURIComponent(n.replace(/\+/g," "))}function GE(n){if(n===!1||n===0)return!1;if(n.connect||n.socket)return n;let e=Number(n);return isNaN(e)?GE(HE.timeout):{connect:e,socket:e}}var MO=/^https?:\/\//i,WE=function(n){if(!MO.test(n.url))throw new Error(`"${n.url}" is not a valid URL`)};function If(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var SO=["request","response","progress","error","abort"],jE=["processOptions","validateOptions","interceptRequest","finalizeOptions","onRequest","onResponse","onError","onReturn","onHeaders"];function XE(n,e){let t=[],i=jE.reduce((s,o)=>(s[o]=s[o]||[],s),{processOptions:[zE],validateOptions:[WE]});function r(s){let o=SO.reduce((h,g)=>(h[g]=(function(){let y=Object.create(null),m=0;return{publish:function(p){for(let E in y)y[E](p)},subscribe:function(p){let E=m++;return y[E]=p,function(){delete y[E]}}}})(),h),{}),a=(h=>function(g,y,...m){let p=g==="onError",E=y;for(let S=0;S<h[g].length&&(E=(0,h[g][S])(E,...m),!p||E);S++);return E})(i),c=a("processOptions",s);a("validateOptions",c);let l={options:c,channels:o,applyMiddleware:a},u,d=o.request.subscribe(h=>{u=e(h,(g,y)=>((m,p,E)=>{let S=m,M=p;if(!S)try{M=a("onResponse",p,E)}catch(T){M=null,S=T}S=S&&a("onError",S,E),S?o.error.publish(S):M&&o.response.publish(M)})(g,y,h))});o.abort.subscribe(()=>{d(),u&&u.abort()});let f=a("onReturn",o,l);return f===o&&o.request.publish(l),f}return r.use=function(s){if(!s)throw new Error("Tried to add middleware that resolved to falsey value");if(typeof s=="function")throw new Error("Tried to add middleware that was a function. It probably expects you to pass options to it.");if(s.onReturn&&i.onReturn.length>0)throw new Error("Tried to add new middleware with `onReturn` handler, but another handler has already been registered for this event");return jE.forEach(o=>{s[o]&&i[o].push(s[o])}),t.push(s),r},r.clone=()=>XE(t,e),n.forEach(r.use),r}var $E,qE,wO=If((function(){if(qE)return $E;qE=1;var n=function(t){return t.replace(/^\s+|\s+$/g,"")},e=function(t){return Object.prototype.toString.call(t)==="[object Array]"};return $E=function(t){if(!t)return{};for(var i=Object.create(null),r=n(t).split(`
`),s=0;s<r.length;s++){var o=r[s],a=o.indexOf(":"),c=n(o.slice(0,a)).toLowerCase(),l=n(o.slice(a+1));typeof i[c]>"u"?i[c]=l:e(i[c])?i[c].push(l):i[c]=[i[c],l]}return i}})()),Pc=class{onabort;onerror;onreadystatechange;ontimeout;readyState=0;response;responseText="";responseType="";status;statusText;withCredentials;#t;#e;#i;#r={};#n;#s={};#o;open(e,t,i){this.#t=e,this.#e=t,this.#i="",this.readyState=1,this.onreadystatechange?.(),this.#n=void 0}abort(){this.#n&&this.#n.abort()}getAllResponseHeaders(){return this.#i}setRequestHeader(e,t){this.#r[e]=t}setInit(e,t=!0){this.#s=e,this.#o=t}send(e){let t=this.responseType!=="arraybuffer",i=Ye(te({},this.#s),{method:this.#t,headers:this.#r,body:e});typeof AbortController=="function"&&this.#o&&(this.#n=new AbortController,typeof EventTarget<"u"&&this.#n.signal instanceof EventTarget&&(i.signal=this.#n.signal)),typeof document<"u"&&(i.credentials=this.withCredentials?"include":"omit"),fetch(this.#e,i).then(r=>(r.headers.forEach((s,o)=>{this.#i+=`${o}: ${s}\r
`}),this.status=r.status,this.statusText=r.statusText,this.readyState=3,this.onreadystatechange?.(),t?r.text():r.arrayBuffer())).then(r=>{typeof r=="string"?this.responseText=r:this.response=r,this.readyState=4,this.onreadystatechange?.()}).catch(r=>{r.name!=="AbortError"?this.onerror?.(r):this.onabort?.()})}},Ty=typeof XMLHttpRequest=="function"?"xhr":"fetch",TO=Ty==="xhr"?XMLHttpRequest:Pc,CO=(n,e)=>{let t=n.options,i=n.applyMiddleware("finalizeOptions",t),r={},s=n.applyMiddleware("interceptRequest",void 0,{adapter:Ty,context:n});if(s){let y=setTimeout(e,0,null,s);return{abort:()=>clearTimeout(y)}}let o=new TO;o instanceof Pc&&typeof i.fetch=="object"&&o.setInit(i.fetch,i.useAbortSignal??!0);let a=i.headers,c=i.timeout,l=!1,u=!1,d=!1;if(o.onerror=y=>{g(o instanceof Pc?y instanceof Error?y:new Error(`Request error while attempting to reach is ${i.url}`,{cause:y}):new Error(`Request error while attempting to reach is ${i.url}${y.lengthComputable?`(${y.loaded} of ${y.total} bytes transferred)`:""}`))},o.ontimeout=y=>{g(new Error(`Request timeout while attempting to reach ${i.url}${y.lengthComputable?`(${y.loaded} of ${y.total} bytes transferred)`:""}`))},o.onabort=()=>{h(!0),l=!0},o.onreadystatechange=function(){c&&(h(),r.socket=setTimeout(()=>f("ESOCKETTIMEDOUT"),c.socket)),!l&&o&&o.readyState===4&&o.status!==0&&(function(){if(!(l||u||d)){if(o.status===0)return void g(new Error("Unknown XHR error"));h(),u=!0,e(null,{body:o.response||(o.responseType===""||o.responseType==="text"?o.responseText:""),url:i.url,method:i.method,headers:wO(o.getAllResponseHeaders()),statusCode:o.status,statusMessage:o.statusText})}})()},o.open(i.method,i.url,!0),o.withCredentials=!!i.withCredentials,a&&o.setRequestHeader)for(let y in a)a.hasOwnProperty(y)&&o.setRequestHeader(y,a[y]);return i.rawBody&&(o.responseType="arraybuffer"),n.applyMiddleware("onRequest",{options:i,adapter:Ty,request:o,context:n}),o.send(i.body||null),c&&(r.connect=setTimeout(()=>f("ETIMEDOUT"),c.connect)),{abort:function(){l=!0,o&&o.abort()}};function f(y){d=!0,o.abort();let m=new Error(y==="ESOCKETTIMEDOUT"?`Socket timed out on request to ${i.url}`:`Connection timed out on request to ${i.url}`);m.code=y,n.channels.error.publish(m)}function h(y){(y||l||o&&o.readyState>=2&&r.connect)&&clearTimeout(r.connect),r.socket&&clearTimeout(r.socket)}function g(y){if(u)return;h(!0),u=!0,o=null;let m=y||new Error(`Network error while attempting to reach ${i.url}`);m.isNetworkError=!0,m.request=i,e(m)}},YE=(n=[],e=CO)=>XE(n,e);function DO(n){return{}}var ZE,JE,KE,QE,eM,Cy={exports:{}},lX=If((eM||(eM=1,(function(n,e){e.formatArgs=function(i){if(i[0]=(this.useColors?"%c":"")+this.namespace+(this.useColors?" %c":" ")+i[0]+(this.useColors?"%c ":" ")+"+"+n.exports.humanize(this.diff),!this.useColors)return;let r="color: "+this.color;i.splice(1,0,r,"color: inherit");let s=0,o=0;i[0].replace(/%[a-zA-Z%]/g,a=>{a!=="%%"&&(s++,a==="%c"&&(o=s))}),i.splice(o,0,r)},e.save=function(i){try{i?e.storage.setItem("debug",i):e.storage.removeItem("debug")}catch{}},e.load=function(){let i;try{i=e.storage.getItem("debug")||e.storage.getItem("DEBUG")}catch{}return!i&&typeof process<"u"&&"env"in process&&(i=process.env.DEBUG),i},e.useColors=function(){if(typeof window<"u"&&window.process&&(window.process.type==="renderer"||window.process.__nwjs))return!0;if(typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))return!1;let i;return typeof document<"u"&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<"u"&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<"u"&&navigator.userAgent&&(i=navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/))&&parseInt(i[1],10)>=31||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)},e.storage=(function(){try{return localStorage}catch{}})(),e.destroy=(()=>{let i=!1;return()=>{i||(i=!0,console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))}})(),e.colors=["#0000CC","#0000FF","#0033CC","#0033FF","#0066CC","#0066FF","#0099CC","#0099FF","#00CC00","#00CC33","#00CC66","#00CC99","#00CCCC","#00CCFF","#3300CC","#3300FF","#3333CC","#3333FF","#3366CC","#3366FF","#3399CC","#3399FF","#33CC00","#33CC33","#33CC66","#33CC99","#33CCCC","#33CCFF","#6600CC","#6600FF","#6633CC","#6633FF","#66CC00","#66CC33","#9900CC","#9900FF","#9933CC","#9933FF","#99CC00","#99CC33","#CC0000","#CC0033","#CC0066","#CC0099","#CC00CC","#CC00FF","#CC3300","#CC3333","#CC3366","#CC3399","#CC33CC","#CC33FF","#CC6600","#CC6633","#CC9900","#CC9933","#CCCC00","#CCCC33","#FF0000","#FF0033","#FF0066","#FF0099","#FF00CC","#FF00FF","#FF3300","#FF3333","#FF3366","#FF3399","#FF33CC","#FF33FF","#FF6600","#FF6633","#FF9900","#FF9933","#FFCC00","#FFCC33"],e.log=console.debug||console.log||(()=>{}),n.exports=(QE?KE:(QE=1,KE=function(i){function r(a){let c,l,u,d=null;function f(...h){if(!f.enabled)return;let g=f,y=Number(new Date),m=y-(c||y);g.diff=m,g.prev=c,g.curr=y,c=y,h[0]=r.coerce(h[0]),typeof h[0]!="string"&&h.unshift("%O");let p=0;h[0]=h[0].replace(/%([a-zA-Z%])/g,(E,S)=>{if(E==="%%")return"%";p++;let M=r.formatters[S];if(typeof M=="function"){let T=h[p];E=M.call(g,T),h.splice(p,1),p--}return E}),r.formatArgs.call(g,h),(g.log||r.log).apply(g,h)}return f.namespace=a,f.useColors=r.useColors(),f.color=r.selectColor(a),f.extend=s,f.destroy=r.destroy,Object.defineProperty(f,"enabled",{enumerable:!0,configurable:!1,get:()=>d!==null?d:(l!==r.namespaces&&(l=r.namespaces,u=r.enabled(a)),u),set:h=>{d=h}}),typeof r.init=="function"&&r.init(f),f}function s(a,c){let l=r(this.namespace+(typeof c>"u"?":":c)+a);return l.log=this.log,l}function o(a,c){let l=0,u=0,d=-1,f=0;for(;l<a.length;)if(u<c.length&&(c[u]===a[l]||c[u]==="*"))c[u]==="*"?(d=u,f=l,u++):(l++,u++);else{if(d===-1)return!1;u=d+1,f++,l=f}for(;u<c.length&&c[u]==="*";)u++;return u===c.length}return r.debug=r,r.default=r,r.coerce=function(a){return a instanceof Error?a.stack||a.message:a},r.disable=function(){let a=[...r.names,...r.skips.map(c=>"-"+c)].join(",");return r.enable(""),a},r.enable=function(a){r.save(a),r.namespaces=a,r.names=[],r.skips=[];let c=(typeof a=="string"?a:"").trim().replace(/\s+/g,",").split(",").filter(Boolean);for(let l of c)l[0]==="-"?r.skips.push(l.slice(1)):r.names.push(l)},r.enabled=function(a){for(let c of r.skips)if(o(a,c))return!1;for(let c of r.names)if(o(a,c))return!0;return!1},r.humanize=(function(){if(JE)return ZE;JE=1;var a=1e3,c=60*a,l=60*c,u=24*l,d=7*u;function f(h,g,y,m){var p=g>=1.5*y;return Math.round(h/y)+" "+m+(p?"s":"")}return ZE=function(h,g){g=g||{};var y,m,p=typeof h;if(p==="string"&&h.length>0)return(function(E){if(!((E=String(E)).length>100)){var S=/^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(E);if(S){var M=parseFloat(S[1]);switch((S[2]||"ms").toLowerCase()){case"years":case"year":case"yrs":case"yr":case"y":return 315576e5*M;case"weeks":case"week":case"w":return M*d;case"days":case"day":case"d":return M*u;case"hours":case"hour":case"hrs":case"hr":case"h":return M*l;case"minutes":case"minute":case"mins":case"min":case"m":return M*c;case"seconds":case"second":case"secs":case"sec":case"s":return M*a;case"milliseconds":case"millisecond":case"msecs":case"msec":case"ms":return M;default:return}}}})(h);if(p==="number"&&isFinite(h))return g.long?(y=h,(m=Math.abs(y))>=u?f(y,m,u,"day"):m>=l?f(y,m,l,"hour"):m>=c?f(y,m,c,"minute"):m>=a?f(y,m,a,"second"):y+" ms"):(function(E){var S=Math.abs(E);return S>=u?Math.round(E/u)+"d":S>=l?Math.round(E/l)+"h":S>=c?Math.round(E/c)+"m":S>=a?Math.round(E/a)+"s":E+"ms"})(h);throw new Error("val is not a non-empty string or a valid number. val="+JSON.stringify(h))}})(),r.destroy=function(){console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")},Object.keys(i).forEach(a=>{r[a]=i[a]}),r.names=[],r.skips=[],r.formatters={},r.selectColor=function(a){let c=0;for(let l=0;l<a.length;l++)c=(c<<5)-c+a.charCodeAt(l),c|=0;return r.colors[Math.abs(c)%r.colors.length]},r.enable(r.load()),r}))(e);let{formatters:t}=n.exports;t.j=function(i){try{return JSON.stringify(i)}catch(r){return"[UnexpectedJSONParseError]: "+r.message}}})(Cy,Cy.exports)),Cy.exports));var IO=typeof Buffer>"u"?()=>!1:n=>Buffer.isBuffer(n);function tM(n){return Object.prototype.toString.call(n)==="[object Object]"}function AO(n){if(tM(n)===!1)return!1;let e=n.constructor;if(e===void 0)return!0;let t=e.prototype;return!(tM(t)===!1||t.hasOwnProperty("isPrototypeOf")===!1)}var RO=["boolean","string","number"];function iM(){return{processOptions:n=>{let e=n.body;return!e||typeof e.pipe=="function"||IO(e)||RO.indexOf(typeof e)===-1&&!Array.isArray(e)&&!AO(e)?n:Object.assign({},n,{body:JSON.stringify(n.body),headers:Object.assign({},n.headers,{"Content-Type":"application/json"})})}}}function rM(n){return{onResponse:t=>{let i=t.headers["content-type"]||"",r=n&&n.force||i.indexOf("application/json")!==-1;return t.body&&i&&r?Object.assign({},t,{body:e(t.body)}):t},processOptions:t=>Object.assign({},t,{headers:Object.assign({Accept:"application/json"},t.headers)})};function e(t){try{return JSON.parse(t)}catch(i){throw i.message=`Failed to parsed response body as JSON: ${i.message}`,i}}}var Oc={};typeof globalThis<"u"?Oc=globalThis:typeof window<"u"?Oc=window:typeof global<"u"?Oc=global:typeof self<"u"&&(Oc=self);var NO=Oc;function sM(n={}){let e=n.implementation||NO.Observable;if(!e)throw new Error("`Observable` is not available in global scope, and no implementation was passed");return{onReturn:(t,i)=>new e(r=>(t.error.subscribe(s=>r.error(s)),t.progress.subscribe(s=>r.next(Object.assign({type:"progress"},s))),t.response.subscribe(s=>{r.next(Object.assign({type:"response"},s)),r.complete()}),t.request.publish(i),()=>t.abort.publish()))}}function oM(){return{onRequest:n=>{if(n.adapter!=="xhr")return;let e=n.request,t=n.context;function i(r){return s=>{let o=s.lengthComputable?s.loaded/s.total*100:-1;t.channels.progress.publish({stage:r,percent:o,total:s.total,loaded:s.loaded,lengthComputable:s.lengthComputable})}}"upload"in e&&"onprogress"in e.upload&&(e.upload.onprogress=i("upload")),"onprogress"in e&&(e.onprogress=i("download"))}}}var Dy=(n={})=>{let e=n.implementation||Promise;if(!e)throw new Error("`Promise` is not available in global scope, and no implementation was passed");return{onReturn:(t,i)=>new e((r,s)=>{let o=i.options.cancelToken;o&&o.promise.then(a=>{t.abort.publish(a),s(a)}),t.error.subscribe(s),t.response.subscribe(a=>{r(n.onlyBody?a.body:a)}),setTimeout(()=>{try{t.request.publish(i)}catch(a){s(a)}},0)})}},Af=class{__CANCEL__=!0;message;constructor(e){this.message=e}toString(){return"Cancel"+(this.message?`: ${this.message}`:"")}},PO=(()=>{class n{promise;reason;constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let i=null;this.promise=new Promise(r=>{i=r}),t(r=>{this.reason||(this.reason=new Af(r),i(this.reason))})}static source=()=>{let t;return{token:new n(i=>{t=i}),cancel:t}}}return n})();Dy.Cancel=Af,Dy.CancelToken=PO,Dy.isCancel=n=>!(!n||!n?.__CANCEL__);var aM=(n,e,t)=>(t.method==="GET"||t.method==="HEAD")&&(n.isNetworkError||!1);function OO(n){return 100*Math.pow(2,n)+100*Math.random()}var Rf=(n={})=>(e=>{let t=e.maxRetries||5,i=e.retryDelay||OO,r=e.shouldRetry;return{onError:(s,o)=>{let a=o.options,c=a.maxRetries||t,l=a.retryDelay||i,u=a.shouldRetry||r,d=a.attemptNumber||0;if((f=a.body)!==null&&typeof f=="object"&&typeof f.pipe=="function"||!u(s,d,a)||d>=c)return s;var f;let h=Object.assign({},o,{options:Object.assign({},a,{attemptNumber:d+1})});return setTimeout(()=>o.channels.request.publish(h),l(d)),null}}})(te({shouldRetry:aM},n));Rf.shouldRetry=aM;var Iy=class extends Error{request;code;constructor(e,t){super(e.message),this.request=t,this.code=e.code}},uX=(nM=DO,function(n={}){let{maxRetries:e=3,ms:t=1e3,maxFree:i=256}=n,{finalizeOptions:r}=nM({keepAlive:!0,keepAliveMsecs:t,maxFreeSockets:i});return{finalizeOptions:r,onError:(s,o)=>{if((o.options.method==="GET"||o.options.method==="POST")&&s instanceof Iy&&s.code==="ECONNRESET"&&s.request.reusedSocket){let a=o.options.attemptNumber||0;if(a<e){let c=Object.assign({},o,{options:Object.assign({},o.options,{attemptNumber:a+1})});return setImmediate(()=>o.channels.request.publish(c)),null}}return s}}}),nM;var cM="drafts",lM="versions",Ko=".",Nf=`${cM}${Ko}`,uM=`${lM}${Ko}`;function Qo(n){return n.startsWith(Nf)}function ea(n){return n.startsWith(uM)}function Pf(n){if(ea(n)){let e=ta(n);return Nf+e}return Qo(n)?n:Nf+n}function As(n,e){if(e==="drafts"||e==="published")throw new Error('Version can not be "published" or "drafts"');return`${uM}${e}${Ko}${ta(n)}`}function Of(n){if(!ea(n))return;let[e,t,...i]=n.split(Ko);return t}function ta(n){return ea(n)?n.split(Ko).slice(2).join(Ko):Qo(n)?n.slice(Nf.length):n}var LO=n=>crypto.getRandomValues(new Uint8Array(n)),FO=(n,e,t)=>{let i=(2<<Math.log(n.length-1)/Math.LN2)-1,r=-~(1.6*i*e/n.length);return(s=e)=>{let o="";for(;;){let a=t(r),c=r|0;for(;c--;)if(o+=n[a[c]&i]||"",o.length===s)return o}}},dM=(n,e=21)=>FO(n,e,LO);var fM=/\r\n|[\n\r\u2028\u2029]/;function kO(n,e,t){let i=n.split(fM),r={start:hM(e.start,i),end:e.end?hM(e.end,i):void 0},{start:s,end:o,markerLines:a}=UO(r,i),c=`${o}`.length;return n.split(fM,o).slice(s,o).map((l,u)=>{let d=s+1+u,f=` ${` ${d}`.slice(-c)} |`,h=a[d],g=!a[d+1];if(!h)return` ${f}${l.length>0?` ${l}`:""}`;let y="";if(Array.isArray(h)){let m=l.slice(0,Math.max(h[0]-1,0)).replace(/[^\t]/g," "),p=h[1]||1;y=[`
 `,f.replace(/\d/g," ")," ",m,"^".repeat(p)].join(""),g&&t&&(y+=" "+t)}return[">",f,l.length>0?` ${l}`:"",y].join("")}).join(`
`)}function UO(n,e){let t=te({},n.start),i=te(te({},t),n.end),r=2,s=3,o=t.line??-1,a=t.column??0,c=i.line,l=i.column,u=Math.max(o-(r+1),0),d=Math.min(e.length,c+s);o===-1&&(u=0),c===-1&&(d=e.length);let f=c-o,h={};if(f)for(let g=0;g<=f;g++){let y=g+o;if(!a)h[y]=!0;else if(g===0){let m=e[y-1].length;h[y]=[a,m-a+1]}else if(g===f)h[y]=[0,l];else{let m=e[y-g].length;h[y]=[0,m]}}else a===l?a?h[o]=[a,0]:h[o]=!0:h[o]=[a,l-a];return{start:u,end:d,markerLines:h}}function hM(n,e){let t=0;for(let i=0;i<e.length;i++){let r=e[i].length+1;if(t+r>n)return{line:i+1,column:n-t};t+=r}return{line:e.length,column:e[e.length-1]?.length??0}}var Ay=5;var Py=class extends Error{response;statusCode=400;responseBody;details;constructor(e,t){let i=xM(e,t);super(i.message),Object.assign(this,i)}},Oy=class extends Error{response;statusCode=500;responseBody;details;constructor(e){let t=xM(e);super(t.message),Object.assign(this,t)}};function xM(n,e){let t=n.body,i={response:n,statusCode:n.statusCode,responseBody:HO(t,n),message:"",details:void 0};if(!eh(t))return i.message=Ry(n,t),i;let r=t.error;if(typeof r=="string"&&typeof t.message=="string")return i.message=`${r} - ${t.message}`,i;if(typeof r!="object"||r===null)return typeof r=="string"?i.message=r:typeof t.message=="string"?i.message=t.message:i.message=Ry(n,t),i;if(BO(r)||VO(r)){let s=r.items||[],o=s.slice(0,Ay).map(c=>c.error?.description).filter(Boolean),a=o.length?`:
- ${o.join(`
- `)}`:"";return s.length>Ay&&(a+=`
...and ${s.length-Ay} more`),i.message=`${r.description}${a}`,i.details=t.error,i}if(bM(r)){let s=e?.options?.query?.tag;return i.message=EM(r,s),i.details=t.error,i}return"description"in r&&typeof r.description=="string"?(i.message=r.description,i.details=r,i):(i.message=Ry(n,t),i)}function BO(n){return"type"in n&&n.type==="mutationError"&&"description"in n&&typeof n.description=="string"}function VO(n){return"type"in n&&n.type==="actionError"&&"description"in n&&typeof n.description=="string"}function bM(n){return eh(n)&&n.type==="queryParseError"&&typeof n.query=="string"&&typeof n.start=="number"&&typeof n.end=="number"}function EM(n,e){let{query:t,start:i,end:r,description:s}=n;if(!t||typeof i>"u")return`GROQ query parse error: ${s}`;let o=e?`

Tag: ${e}`:"";return`GROQ query parse error:
${kO(t,{start:i,end:r},s)}${o}`}function Ry(n,e){let t=typeof e=="string"?` (${zO(e,100)})`:"",i=n.statusMessage?` ${n.statusMessage}`:"";return`${n.method}-request to ${n.url} resulted in HTTP ${n.statusCode}${i}${t}`}function HO(n,e){return(e.headers["content-type"]||"").toLowerCase().indexOf("application/json")!==-1?JSON.stringify(n,null,2):n}function zO(n,e){return n.length>e?`${n.slice(0,e)}\u2026`:n}var Ly=class extends Error{projectId;addOriginUrl;constructor({projectId:e}){super("CorsOriginError"),this.name="CorsOriginError",this.projectId=e;let t=new URL(`https://sanity.io/manage/project/${e}/api`);if(typeof location<"u"){let{origin:i}=location;t.searchParams.set("cors","add"),t.searchParams.set("origin",i),this.addOriginUrl=t,this.message=`The current origin is not allowed to connect to the Live Content API. Add it here: ${t}`}else this.message=`The current origin is not allowed to connect to the Live Content API. Change your configuration here: ${t}`}},GO={onResponse:(n,e)=>{if(n.statusCode>=500)throw new Oy(n);if(n.statusCode>=400)throw new Py(n,e);return n}};function WO(n={}){let e={},t=i=>n.ignoreWarnings===void 0?!1:(Array.isArray(n.ignoreWarnings)?n.ignoreWarnings:[n.ignoreWarnings]).some(r=>typeof r=="string"?i.includes(r):r instanceof RegExp?r.test(i):!1);return{onResponse:i=>{let r=i.headers["x-sanity-warning"],s=Array.isArray(r)?r:[r];for(let o of s)!o||e[o]||t(o)||(e[o]=!0,console.warn(o));return i}}}function pM(n,e={}){return YE([Rf({shouldRetry:jO}),...n,WO(e),iM(),rM(),oM(),GO,sM({implementation:Qe})])}function jO(n,e,t){if(t.maxRetries===0)return!1;let i=t.method==="GET"||t.method==="HEAD",r=(t.uri||t.url).startsWith("/data/query"),s=n.response&&(n.response.statusCode===429||n.response.statusCode===502||n.response.statusCode===503);return(i||r)&&s?!0:Rf.shouldRetry(n,e,t)}var $O="https://www.sanity.io/help/";function ev(n){return $O+n}var mM=["image","file"],gM=["before","after","replace"],MM=n=>{if(!/^(~[a-z0-9]{1}[-\w]{0,63}|[a-z0-9]{1}[-\w]{0,63})$/.test(n))throw new Error("Datasets can only contain lowercase characters, numbers, underscores and dashes, and start with tilde, and be maximum 64 characters")},qO=n=>{if(!/^[-a-z0-9]+$/i.test(n))throw new Error("`projectId` can only contain only a-z, 0-9 and dashes")},XO=n=>{if(mM.indexOf(n)===-1)throw new Error(`Invalid asset type: ${n}. Must be one of ${mM.join(", ")}`)},Lc=(n,e)=>{if(e===null||typeof e!="object"||Array.isArray(e))throw new Error(`${n}() takes an object of properties`)},Lf=(n,e)=>{if(typeof e!="string"||!/^[a-z0-9_][a-z0-9_.-]{0,127}$/i.test(e)||e.includes(".."))throw new Error(`${n}(): "${e}" is not a valid document ID`)},ia=(n,e)=>{if(!e._id)throw new Error(`${n}() requires that the document contains an ID ("_id" property)`);Lf(n,e._id)},YO=(n,e)=>{if(typeof e!="string")throw new Error(`\`${n}()\`: \`${e}\` is not a valid document type`)},SM=(n,e)=>{if(!e._type)throw new Error(`\`${n}()\` requires that the document contains a type (\`_type\` property)`);YO(n,e._type)},ZO=(n,e)=>{if(e._id&&e._id!==n)throw new Error(`The provided document ID (\`${e._id}\`) does not match the generated version ID (\`${n}\`)`)},JO=(n,e,t)=>{let i="insert(at, selector, items)";if(gM.indexOf(n)===-1){let r=gM.map(s=>`"${s}"`).join(", ");throw new Error(`${i} takes an "at"-argument which is one of: ${r}`)}if(typeof e!="string")throw new Error(`${i} takes a "selector"-argument which must be a string`);if(!Array.isArray(t))throw new Error(`${i} takes an "items"-argument which must be an array`)},Ps=n=>{if(!n.dataset)throw new Error("`dataset` must be provided to perform queries");return n.dataset||""},wM=n=>{if(typeof n!="string"||!/^[a-z0-9._-]{1,75}$/i.test(n))throw new Error("Tag can only contain alphanumeric characters, underscores, dashes and dots, and be between one and 75 characters long.");return n},TM=n=>{if(!n["~experimental_resource"])throw new Error("`resource` must be provided to perform resource queries");let{type:e,id:t}=n["~experimental_resource"];switch(e){case"dataset":{if(t.split(".").length!==2)throw new Error('Dataset resource ID must be in the format "project.dataset"');return}case"dashboard":case"media-library":case"canvas":return;default:throw new Error(`Unsupported resource type: ${e.toString()}`)}},Rs=(n,e)=>{if(e["~experimental_resource"])throw new Error(`\`${n}\` does not support resource-based operations`)};function KO(n){let e=!1,t;return(...i)=>(e||(t=n(...i),e=!0),t)}var ir=n=>KO((...e)=>console.warn(n.join(" "),...e)),QO=ir(["Because you set `withCredentials` to true, we will override your `useCdn`","setting to be false since (cookie-based) credentials are never set on the CDN"]),eL=ir(["Since you haven't set a value for `useCdn`, we will deliver content using our","global, edge-cached API-CDN. If you wish to have content delivered faster, set","`useCdn: false` to use the Live API. Note: You may incur higher costs using the live API."]),tL=ir(["The Sanity client is configured with the `perspective` set to `drafts` or `previewDrafts`, which doesn't support the API-CDN.","The Live API will be used instead. Set `useCdn: false` in your configuration to hide this warning."]),nL=ir(["The `previewDrafts` perspective has been renamed to  `drafts` and will be removed in a future API version"]),iL=ir(["You have configured Sanity client to use a token in the browser. This may cause unintentional security issues.",`See ${ev("js-client-browser-token")} for more information and how to hide this warning.`]),rL=ir(["You have configured Sanity client to use a token, but also provided `withCredentials: true`.","This is no longer supported - only token will be used - remove `withCredentials: true`."]),sL=ir(["Using the Sanity client without specifying an API version is deprecated.",`See ${ev("js-client-api-version")}`]),oL=ir(["The default export of @sanity/client has been deprecated. Use the named export `createClient` instead."]),aL=ir(["You have called `createVersion()` with a defined `document`. The recommended approach is to provide a `baseId` and `releaseId` instead."]),cL="apicdn.sanity.io",Fc={apiHost:"https://api.sanity.io",apiVersion:"1",useProjectHostname:!0,stega:{enabled:!1}},lL=["localhost","127.0.0.1","0.0.0.0"],uL=n=>lL.indexOf(n)!==-1;function dL(n){if(n==="1"||n==="X")return;let e=new Date(n);if(!(/^\d{4}-\d{2}-\d{2}$/.test(n)&&e instanceof Date&&e.getTime()>0))throw new Error("Invalid API version string, expected `1` or date in format `YYYY-MM-DD`")}function CM(n){if(Array.isArray(n)&&n.length>1&&n.includes("raw"))throw new TypeError('Invalid API perspective value: "raw". The raw-perspective can not be combined with other perspectives')}var DM=(n,e)=>{let t=Ye(te(te({},e),n),{stega:te(te({},typeof e.stega=="boolean"?{enabled:e.stega}:e.stega||Fc.stega),typeof n.stega=="boolean"?{enabled:n.stega}:n.stega||{})});t.apiVersion||sL();let i=te(te({},Fc),t),r=i.useProjectHostname&&!i["~experimental_resource"];if(typeof Promise>"u"){let f=ev("js-client-promise-polyfill");throw new Error(`No native Promise-implementation found, polyfill needed - see ${f}`)}if(r&&!i.projectId)throw new Error("Configuration must contain `projectId`");if(i["~experimental_resource"]&&TM(i),typeof i.perspective<"u"&&CM(i.perspective),"encodeSourceMap"in i)throw new Error("It looks like you're using options meant for '@sanity/preview-kit/client'. 'encodeSourceMap' is not supported in '@sanity/client'. Did you mean 'stega.enabled'?");if("encodeSourceMapAtPath"in i)throw new Error("It looks like you're using options meant for '@sanity/preview-kit/client'. 'encodeSourceMapAtPath' is not supported in '@sanity/client'. Did you mean 'stega.filter'?");if(typeof i.stega.enabled!="boolean")throw new Error(`stega.enabled must be a boolean, received ${i.stega.enabled}`);if(i.stega.enabled&&i.stega.studioUrl===void 0)throw new Error("stega.studioUrl must be defined when stega.enabled is true");if(i.stega.enabled&&typeof i.stega.studioUrl!="string"&&typeof i.stega.studioUrl!="function")throw new Error(`stega.studioUrl must be a string or a function, received ${i.stega.studioUrl}`);let s=typeof window<"u"&&window.location&&window.location.hostname,o=s&&uL(window.location.hostname),a=!!i.token;i.withCredentials&&a&&(rL(),i.withCredentials=!1),s&&o&&a&&i.ignoreBrowserTokenWarning!==!0?iL():typeof i.useCdn>"u"&&eL(),r&&qO(i.projectId),i.dataset&&MM(i.dataset),"requestTagPrefix"in i&&(i.requestTagPrefix=i.requestTagPrefix?wM(i.requestTagPrefix).replace(/\.+$/,""):void 0),i.apiVersion=`${i.apiVersion}`.replace(/^v/,""),i.isDefaultApi=i.apiHost===Fc.apiHost,i.useCdn===!0&&i.withCredentials&&QO(),i.useCdn=i.useCdn!==!1&&!i.withCredentials,dL(i.apiVersion);let c=i.apiHost.split("://",2),l=c[0],u=c[1],d=i.isDefaultApi?cL:u;return r?(i.url=`${l}://${i.projectId}.${u}/v${i.apiVersion}`,i.cdnUrl=`${l}://${i.projectId}.${d}/v${i.apiVersion}`):(i.url=`${i.apiHost}/v${i.apiVersion}`,i.cdnUrl=i.url),i},Ff=class extends Error{name="ConnectionFailedError"},Fy=class extends Error{name="DisconnectError";reason;constructor(e,t,i={}){super(e,i),this.reason=t}},ky=class extends Error{name="ChannelError";data;constructor(e,t){super(e),this.data=t}},Uy=class extends Error{name="MessageError";data;constructor(e,t,i={}){super(e,i),this.data=t}},kf=class extends Error{name="MessageParseError"},fL=["channelError","disconnect"];function IM(n,e){return ml(()=>{let t=n();return yh(t)?t:sr(t)}).pipe(wi(t=>hL(t,e)))}function hL(n,e){return new Qe(t=>{let i=e.includes("open"),r=e.includes("reconnect");function s(l){if("data"in l){let[u,d]=yM(l);t.error(u?new kf("Unable to parse EventSource error message",{cause:d}):new Uy((d?.data).message,d));return}n.readyState===n.CLOSED?t.error(new Ff("EventSource connection failed")):r&&t.next({type:"reconnect"})}function o(){t.next({type:"open"})}function a(l){let[u,d]=yM(l);if(u){t.error(new kf("Unable to parse EventSource message",{cause:u}));return}if(l.type==="channelError"){let f=new URL(n.url).searchParams.get("tag");t.error(new ky(pL(d?.data,f),d.data));return}if(l.type==="disconnect"){t.error(new Fy(`Server disconnected client: ${d.data?.reason||"unknown error"}`));return}t.next(te({type:l.type,id:l.lastEventId},d.data?{data:d.data}:{}))}n.addEventListener("error",s),i&&n.addEventListener("open",o);let c=[...new Set([...fL,...e])].filter(l=>l!=="error"&&l!=="open"&&l!=="reconnect");return c.forEach(l=>n.addEventListener(l,a)),()=>{n.removeEventListener("error",s),i&&n.removeEventListener("open",o),c.forEach(l=>n.removeEventListener(l,a)),n.close()}})}function yM(n){try{let e=typeof n.data=="string"&&JSON.parse(n.data);return[null,te({type:n.type,id:n.lastEventId},mL(e)?{}:{data:e})]}catch(e){return[e,null]}}function pL(n,e){let t=n.error;return t?bM(t)?EM(t,e):t.description?t.description:typeof t=="string"?t:JSON.stringify(t,null,2):n.message||"Unknown listener error"}function mL(n){for(let e in n)return!1;return!0}function AM(n){if(typeof n=="string")return{id:n};if(Array.isArray(n))return{query:"*[_id in $ids]",params:{ids:n}};if(typeof n=="object"&&n!==null&&"query"in n&&typeof n.query=="string")return"params"in n&&typeof n.params=="object"&&n.params!==null?{query:n.query,params:n.params}:{query:n.query};let e=["* Document ID (<docId>)","* Array of document IDs","* Object containing `query`"].join(`
`);throw new Error(`Unknown selection - must be one of:

${e}`)}var Uf=class{selection;operations;constructor(e,t={}){this.selection=e,this.operations=t}set(e){return this._assign("set",e)}setIfMissing(e){return this._assign("setIfMissing",e)}diffMatchPatch(e){return Lc("diffMatchPatch",e),this._assign("diffMatchPatch",e)}unset(e){if(!Array.isArray(e))throw new Error("unset(attrs) takes an array of attributes to unset, non-array given");return this.operations=Object.assign({},this.operations,{unset:e}),this}inc(e){return this._assign("inc",e)}dec(e){return this._assign("dec",e)}insert(e,t,i){return JO(e,t,i),this._assign("insert",{[e]:t,items:i})}append(e,t){return this.insert("after",`${e}[-1]`,t)}prepend(e,t){return this.insert("before",`${e}[0]`,t)}splice(e,t,i,r){let s=typeof i>"u"||i===-1,o=t<0?t-1:t,a=s?-1:Math.max(0,t+i),c=o<0&&a>=0?"":a,l=`${e}[${o}:${c}]`;return this.insert("replace",l,r||[])}ifRevisionId(e){return this.operations.ifRevisionID=e,this}serialize(){return te(te({},AM(this.selection)),this.operations)}toJSON(){return this.serialize()}reset(){return this.operations={},this}_assign(e,t,i=!0){return Lc(e,t),this.operations=Object.assign({},this.operations,{[e]:Object.assign({},i&&this.operations[e]||{},t)}),this}_set(e,t){return this._assign(e,t,!1)}},Ns=class n extends Uf{#t;constructor(e,t,i){super(e,t),this.#t=i}clone(){return new n(this.selection,te({},this.operations),this.#t)}commit(e){if(!this.#t)throw new Error("No `client` passed to patch, either provide one or pass the patch to a clients `mutate()` method");let t=typeof this.selection=="string",i=Object.assign({returnFirst:t,returnDocuments:!0},e);return this.#t.mutate({patch:this.serialize()},i)}},zr=class n extends Uf{#t;constructor(e,t,i){super(e,t),this.#t=i}clone(){return new n(this.selection,te({},this.operations),this.#t)}commit(e){if(!this.#t)throw new Error("No `client` passed to patch, either provide one or pass the patch to a clients `mutate()` method");let t=typeof this.selection=="string",i=Object.assign({returnFirst:t,returnDocuments:!0},e);return this.#t.mutate({patch:this.serialize()},i)}},RM={returnDocuments:!1},Bf=class{operations;trxId;constructor(e=[],t){this.operations=e,this.trxId=t}create(e){return Lc("create",e),this._add({create:e})}createIfNotExists(e){let t="createIfNotExists";return Lc(t,e),ia(t,e),this._add({[t]:e})}createOrReplace(e){let t="createOrReplace";return Lc(t,e),ia(t,e),this._add({[t]:e})}delete(e){return Lf("delete",e),this._add({delete:{id:e}})}transactionId(e){return e?(this.trxId=e,this):this.trxId}serialize(){return[...this.operations]}toJSON(){return this.serialize()}reset(){return this.operations=[],this}_add(e){return this.operations.push(e),this}},Vf=class n extends Bf{#t;constructor(e,t,i){super(e,i),this.#t=t}clone(){return new n([...this.operations],this.#t,this.trxId)}commit(e){if(!this.#t)throw new Error("No `client` passed to transaction, either provide one or pass the transaction to a clients `mutate()` method");return this.#t.mutate(this.serialize(),Object.assign({transactionId:this.trxId},RM,e||{}))}patch(e,t){let i=typeof t=="function",r=typeof e!="string"&&e instanceof zr,s=typeof e=="object"&&("query"in e||"id"in e);if(r)return this._add({patch:e.serialize()});if(i){let o=t(new zr(e,{},this.#t));if(!(o instanceof zr))throw new Error("function passed to `patch()` must return the patch");return this._add({patch:o.serialize()})}if(s){let o=new zr(e,t||{},this.#t);return this._add({patch:o.serialize()})}return this._add({patch:te({id:e},t)})}},Hf=class n extends Bf{#t;constructor(e,t,i){super(e,i),this.#t=t}clone(){return new n([...this.operations],this.#t,this.trxId)}commit(e){if(!this.#t)throw new Error("No `client` passed to transaction, either provide one or pass the transaction to a clients `mutate()` method");return this.#t.mutate(this.serialize(),Object.assign({transactionId:this.trxId},RM,e||{}))}patch(e,t){let i=typeof t=="function";if(typeof e!="string"&&e instanceof Ns)return this._add({patch:e.serialize()});if(i){let r=t(new Ns(e,{},this.#t));if(!(r instanceof Ns))throw new Error("function passed to `patch()` must return the patch");return this._add({patch:r.serialize()})}return this._add({patch:te({id:e},t)})}},gL="X-Sanity-Project-ID";function yL(n,e={}){let t={};n.headers&&Object.assign(t,n.headers);let i=e.token||n.token;i&&(t.Authorization=`Bearer ${i}`),!e.useGlobalApi&&!n.useProjectHostname&&n.projectId&&(t[gL]=n.projectId);let r=!!(typeof e.withCredentials>"u"?n.withCredentials:e.withCredentials),s=typeof e.timeout>"u"?n.timeout:e.timeout;return Object.assign({},e,{headers:Object.assign({},t,e.headers||{}),timeout:typeof s>"u"?300*1e3:s,proxy:e.proxy||n.proxy,json:!0,withCredentials:r,fetch:typeof e.fetch=="object"&&typeof n.fetch=="object"?te(te({},n.fetch),e.fetch):e.fetch||n.fetch})}var NM=({query:n,params:e={},options:t={}})=>{let i=new URLSearchParams,c=t,{tag:r,includeMutations:s,returnQuery:o}=c,a=oa(c,["tag","includeMutations","returnQuery"]);r&&i.append("tag",r),i.append("query",n);for(let[l,u]of Object.entries(e))u!==void 0&&i.append(`$${l}`,JSON.stringify(u));for(let[l,u]of Object.entries(a))u&&i.append(l,`${u}`);return o===!1&&i.append("returnQuery","false"),s===!1&&i.append("includeMutations","false"),`?${i}`},vL=(n,e)=>n===!1?void 0:typeof n>"u"?e:n,_L=(n={})=>({dryRun:n.dryRun,returnIds:!0,returnDocuments:vL(n.returnDocuments,!0),visibility:n.visibility||"sync",autoGenerateArrayKeys:n.autoGenerateArrayKeys,skipCrossDatasetReferenceValidation:n.skipCrossDatasetReferenceValidation}),tv=n=>n.type==="response",xL=n=>n.body,bL=(n,e)=>n.reduce((t,i)=>(t[e(i)]=i,t),Object.create(null)),EL=11264;function PM(n,e,t,i,r={},s={}){let o="stega"in s?te(te({},t||{}),typeof s.stega=="boolean"?{enabled:s.stega}:s.stega||{}):t,a=o.enabled?fv(r):r,c=s.filterResponse===!1?y=>y:y=>y.result,g=Ye(te({useAbortSignal:typeof s.signal<"u",resultSourceMap:o.enabled?"withKeyArraySelector":s.resultSourceMap},s),{returnQuery:s.filterResponse===!1&&s.returnQuery!==!1}),{cache:l,next:u}=g,d=oa(g,["cache","next"]),f=typeof l<"u"||typeof u<"u"?Ye(te({},d),{fetch:{cache:l,next:u}}):d,h=Os(n,e,"query",{query:i,params:a},f);return o.enabled?h.pipe(Eh(ci(import("./chunk-A4BZ2N2B.js").then(function(y){return y.stegaEncodeSourceMap$1}).then(({stegaEncodeSourceMap:y})=>y))),Dt(([y,m])=>{let p=m(y.result,y.resultSourceMap,o);return c(Ye(te({},y),{result:p}))})):h.pipe(Dt(c))}function ra(n,e,t,i={}){let r=(()=>{if(!i.releaseId)return t;let o=Of(t);if(!o){if(Qo(t))throw new Error(`The document ID (\`${t}\`) is a draft, but \`options.releaseId\` is set as \`${i.releaseId}\``);return As(t,i.releaseId)}if(o!==i.releaseId)throw new Error(`The document ID (\`${t}\`) is already a version of \`${o}\` release, but this does not match the provided \`options.releaseId\` (\`${i.releaseId}\`)`);return t})(),s={uri:si(n,"doc",r),json:!0,tag:i.tag,signal:i.signal,query:i.includeAllVersions!==void 0?{includeAllVersions:i.includeAllVersions}:void 0};return Uc(n,e,s).pipe(or(tv),Dt(o=>{let a=o.body.documents;return a?i.includeAllVersions?a:a[0]:i.includeAllVersions?[]:void 0}))}function OM(n,e,t,i={}){let r={uri:si(n,"doc",t.join(",")),json:!0,tag:i.tag,signal:i.signal};return Uc(n,e,r).pipe(or(tv),Dt(s=>{let o=bL(s.body.documents||[],a=>a._id);return t.map(a=>o[a]||null)}))}function LM(n,e,t,i={}){return Os(n,e,"query",{query:"*[sanity::partOfRelease($releaseId)]",params:{releaseId:t}},i)}function FM(n,e,t,i){return ia("createIfNotExists",t),$f(n,e,t,"createIfNotExists",i)}function kM(n,e,t,i){return ia("createOrReplace",t),$f(n,e,t,"createOrReplace",i)}function UM(n,e,t,i,r){return ia("createVersion",t),SM("createVersion",t),aL(),Rt(n,e,{actionType:"sanity.action.document.version.create",publishedId:i,document:t},r)}function BM(n,e,t,i,r,s,o){if(!i)throw new Error("`createVersion()` requires `baseId` when no `document` is provided");if(!t)throw new Error("`createVersion()` requires `publishedId` when `baseId` is provided");Lf("createVersion",i),Lf("createVersion",t);let a={actionType:"sanity.action.document.version.create",publishedId:t,baseId:i,versionId:r?As(t,r):Pf(t),ifBaseRevisionId:s};return Rt(n,e,a,o)}function VM(n,e,t,i){return Os(n,e,"mutate",{mutations:[{delete:AM(t)}]},i)}function HM(n,e,t,i=!1,r){return Rt(n,e,{actionType:"sanity.action.document.version.discard",versionId:t,purge:i},r)}function zM(n,e,t,i){return ia("replaceVersion",t),SM("replaceVersion",t),Rt(n,e,{actionType:"sanity.action.document.version.replace",document:t},i)}function GM(n,e,t,i,r){return Rt(n,e,{actionType:"sanity.action.document.version.unpublish",versionId:t,publishedId:i},r)}function WM(n,e,t,i){let r;t instanceof zr||t instanceof Ns?r={patch:t.serialize()}:t instanceof Vf||t instanceof Hf?r=t.serialize():r=t;let s=Array.isArray(r)?r:[r],o=i&&i.transactionId||void 0;return Os(n,e,"mutate",{mutations:s,transactionId:o},i)}function Rt(n,e,t,i){let r=Array.isArray(t)?t:[t],s=i&&i.transactionId||void 0,o=i&&i.skipCrossDatasetReferenceValidation||void 0,a=i&&i.dryRun||void 0;return Os(n,e,"actions",{actions:r,transactionId:s,skipCrossDatasetReferenceValidation:o,dryRun:a},i)}function Os(n,e,t,i,r={}){let s=t==="mutate",o=t==="actions",a=t==="query",c=s||o?"":NM(i),l=!s&&!o&&c.length<EL,u=l?c:"",d=r.returnFirst,{timeout:f,token:h,tag:g,headers:y,returnQuery:m,lastLiveEventId:p,cacheMode:E}=r,S=si(n,t,u),M={method:l?"GET":"POST",uri:S,json:!0,body:l?void 0:i,query:s&&_L(r),timeout:f,headers:y,token:h,tag:g,returnQuery:m,perspective:r.perspective,resultSourceMap:r.resultSourceMap,lastLiveEventId:Array.isArray(p)?p[0]:p,cacheMode:E,canUseCdn:a,signal:r.signal,fetch:r.fetch,useAbortSignal:r.useAbortSignal,useCdn:r.useCdn};return Uc(n,e,M).pipe(or(tv),Dt(xL),Dt(T=>{if(!s)return T;let C=T.results||[];if(r.returnDocuments)return d?C[0]&&C[0].document:C.map(_=>_.document);let D=d?"documentId":"documentIds",O=d?C[0]&&C[0].id:C.map(_=>_.id);return{transactionId:T.transactionId,results:C,[D]:O}}))}function $f(n,e,t,i,r={}){let s={[i]:t},o=Object.assign({returnFirst:!0,returnDocuments:!0},r);return Os(n,e,"mutate",{mutations:[s]},o)}var kc=n=>n.config().dataset!==void 0&&n.config().projectId!==void 0||n.config()["~experimental_resource"]!==void 0,jM=(n,e)=>kc(n)&&e.startsWith(si(n,"query")),ML=(n,e)=>kc(n)&&e.startsWith(si(n,"mutate")),SL=(n,e)=>kc(n)&&e.startsWith(si(n,"doc","")),wL=(n,e)=>kc(n)&&e.startsWith(si(n,"listen")),TL=(n,e)=>kc(n)&&e.startsWith(si(n,"history","")),CL=(n,e)=>e.startsWith("/data/")||jM(n,e)||ML(n,e)||SL(n,e)||wL(n,e)||TL(n,e);function Uc(n,e,t){let i=t.url||t.uri,r=n.config(),s=typeof t.canUseCdn>"u"?["GET","HEAD"].indexOf(t.method||"GET")>=0&&CL(n,i):t.canUseCdn,o=(t.useCdn??r.useCdn)&&s,a=t.tag&&r.requestTagPrefix?[r.requestTagPrefix,t.tag].join("."):t.tag||r.requestTagPrefix;if(a&&t.tag!==null&&(t.query=te({tag:wM(a)},t.query)),["GET","HEAD","POST"].indexOf(t.method||"GET")>=0&&jM(n,i)){let u=t.resultSourceMap??r.resultSourceMap;u!==void 0&&u!==!1&&(t.query=te({resultSourceMap:u},t.query));let d=t.perspective||r.perspective;typeof d<"u"&&(d==="previewDrafts"&&nL(),CM(d),t.query=te({perspective:Array.isArray(d)?d.join(","):d},t.query),(Array.isArray(d)&&d.length>0||d==="previewDrafts"||d==="drafts")&&o&&(o=!1,tL())),t.lastLiveEventId&&(t.query=Ye(te({},t.query),{lastLiveEventId:t.lastLiveEventId})),t.returnQuery===!1&&(t.query=te({returnQuery:"false"},t.query)),o&&t.cacheMode=="noStale"&&(t.query=te({cacheMode:"noStale"},t.query))}let c=yL(r,Object.assign({},t,{url:nv(n,i,o)})),l=new Qe(u=>e(c,r.requester).subscribe(u));return t.signal?l.pipe(DL(t.signal)):l}function tn(n,e,t){return Uc(n,e,t).pipe(or(i=>i.type==="response"),Dt(i=>i.body))}function si(n,e,t){let i=n.config();if(i["~experimental_resource"]){TM(i);let o=RL(i),a=t!==void 0?`${e}/${t}`:e;return`${o}/${a}`.replace(/\/($|\?)/,"$1")}let r=Ps(i),s=`/${e}/${r}`;return`/data${t!==void 0?`${s}/${t}`:s}`.replace(/\/($|\?)/,"$1")}function nv(n,e,t=!1){let{url:i,cdnUrl:r}=n.config();return`${t?r:i}/${e.replace(/^\//,"")}`}function DL(n){return e=>new Qe(t=>{let i=()=>t.error(AL(n));if(n&&n.aborted){i();return}let r=e.subscribe(t);return n.addEventListener("abort",i),()=>{n.removeEventListener("abort",i),r.unsubscribe()}})}var IL=!!globalThis.DOMException;function AL(n){if(IL)return new DOMException(n?.reason??"The operation was aborted.","AbortError");let e=new Error(n?.reason??"The operation was aborted.");return e.name="AbortError",e}var RL=n=>{if(!n["~experimental_resource"])throw new Error("`resource` must be provided to perform resource queries");let{type:e,id:t}=n["~experimental_resource"];switch(e){case"dataset":{let i=t.split(".");if(i.length!==2)throw new Error('Dataset ID must be in the format "project.dataset"');return`/projects/${i[0]}/datasets/${i[1]}`}case"canvas":return`/canvases/${t}`;case"media-library":return`/media-libraries/${t}`;case"dashboard":return`/dashboards/${t}`;default:throw new Error(`Unsupported resource type: ${e.toString()}`)}};function $M(n,e,t){let i=Ps(n.config());return tn(n,e,{method:"POST",uri:`/agent/action/generate/${i}`,body:t})}function NL(n,e,t){let i=Ps(n.config());return tn(n,e,{method:"POST",uri:`/agent/action/patch/${i}`,body:t})}function PL(n,e,t){let i=Ps(n.config());return tn(n,e,{method:"POST",uri:`/agent/action/prompt/${i}`,body:t})}function qM(n,e,t){let i=Ps(n.config());return tn(n,e,{method:"POST",uri:`/agent/action/transform/${i}`,body:t})}function XM(n,e,t){let i=Ps(n.config());return tn(n,e,{method:"POST",uri:`/agent/action/translate/${i}`,body:t})}var By=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}generate(e){return $M(this.#t,this.#e,e)}transform(e){return qM(this.#t,this.#e,e)}translate(e){return XM(this.#t,this.#e,e)}},Vy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}generate(e){return ze($M(this.#t,this.#e,e))}transform(e){return ze(qM(this.#t,this.#e,e))}translate(e){return ze(XM(this.#t,this.#e,e))}prompt(e){return ze(PL(this.#t,this.#e,e))}patch(e){return ze(NL(this.#t,this.#e,e))}},Hy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}upload(e,t,i){return YM(this.#t,this.#e,e,t,i)}},zy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}upload(e,t,i){let r=YM(this.#t,this.#e,e,t,i);return ze(r.pipe(or(s=>s.type==="response"),Dt(s=>s.body.document)))}};function YM(n,e,t,i,r={}){XO(t);let s=r.extract||void 0;s&&!s.length&&(s=["none"]);let o=n.config(),a=LL(r,i),{tag:c,label:l,title:u,description:d,creditLine:f,filename:h,source:g}=a,y={label:l,title:u,description:d,filename:h,meta:s,creditLine:f};return g&&(y.sourceId=g.id,y.sourceName=g.name,y.sourceUrl=g.url),Uc(n,e,{tag:c,method:"POST",timeout:a.timeout||0,uri:OL(o,t),headers:a.contentType?{"Content-Type":a.contentType}:{},query:y,body:i})}function OL(n,e){let t=e==="image"?"images":"files";if(n["~experimental_resource"]){let{type:r,id:s}=n["~experimental_resource"];switch(r){case"dataset":throw new Error("Assets are not supported for dataset resources, yet. Configure the client with `{projectId: <projectId>, dataset: <datasetId>}` instead.");case"canvas":return`/canvases/${s}/assets/${t}`;case"media-library":return`/media-libraries/${s}/upload`;case"dashboard":return`/dashboards/${s}/assets/${t}`;default:throw new Error(`Unsupported resource type: ${r.toString()}`)}}let i=Ps(n);return`assets/${t}/${i}`}function LL(n,e){return typeof File>"u"||!(e instanceof File)?n:Object.assign({filename:n.preserveFilename===!1?void 0:e.name,contentType:e.type},n)}var FL=(n,e)=>Object.keys(e).concat(Object.keys(n)).reduce((t,i)=>(t[i]=typeof n[i]>"u"?e[i]:n[i],t),{}),kL=(n,e)=>e.reduce((t,i)=>(typeof n[i]>"u"||(t[i]=n[i]),t),{}),ZM=ml(()=>import("./chunk-3E7Y6U7T.js")).pipe(Dt(({default:n})=>n),Sh(1));function JM(){return function(n){return n.pipe(Gs((e,t)=>e instanceof Ff?vh(sr({type:"reconnect"}),_h(1e3).pipe(wi(()=>t))):fl(()=>e)))}}var UL=14800,BL=["includePreviousRevision","includeResult","includeMutations","includeAllVersions","visibility","effectFormat","tag"],VL={includeResult:!0};function KM(n,e,t={}){let{url:i,token:r,withCredentials:s,requestTagPrefix:o,headers:a}=this.config(),c=t.tag&&o?[o,t.tag].join("."):t.tag,l=Ye(te({},FL(t,VL)),{tag:c}),u=kL(l,BL),d=NM({query:n,params:e,options:te({tag:c},u)}),f=`${i}${si(this,"listen",d)}`;if(f.length>UL)return fl(()=>new Error("Query too large for listener"));let h=l.events?l.events:["mutation"],g={};return s&&(g.withCredentials=!0),(r||a)&&(g.headers={},r&&(g.headers.Authorization=`Bearer ${r}`),a&&Object.assign(g.headers,a)),IM(()=>(typeof EventSource>"u"||g.headers?ZM:sr(EventSource)).pipe(Dt(y=>new y(f,g))),h).pipe(JM(),or(y=>h.includes(y.type)),Dt(y=>te({type:y.type},"data"in y?y.data:{})))}function HL(n,e){return zL(typeof n=="function"?te({predicate:n},e):n)}function zL(n){return e=>{let t,i=!1,c=n,{predicate:r}=c,s=oa(c,["predicate"]),o=e.pipe(wh(l=>{n.predicate(l)&&(i=!0,t=l)}),Ws(()=>{i=!1,t=void 0}),da(s)),a=new Qe(l=>{i&&l.next(t),l.complete()});return xh(o,a)}}var vM="2021-03-25",zf=class{#t;constructor(e){this.#t=e}events({includeDrafts:e=!1,tag:t}={}){Rs("live",this.#t.config());let{projectId:i,apiVersion:r,token:s,withCredentials:o,requestTagPrefix:a,headers:c}=this.#t.config(),l=r.replace(/^v/,"");if(l!=="X"&&l<vM)throw new Error(`The live events API requires API version ${vM} or later. The current API version is ${l}. Please update your API version to use this feature.`);if(e&&!s&&!o)throw new Error("The live events API requires a token or withCredentials when 'includeDrafts: true'. Please update your client configuration. The token should have the lowest possible access role.");let u=si(this.#t,"live/events"),d=new URL(this.#t.getUrl(u,!1)),f=t&&a?[a,t].join("."):t;f&&d.searchParams.set("tag",f),e&&d.searchParams.set("includeDrafts","true");let h={};e&&o&&(h.withCredentials=!0),(e&&s||c)&&(h.headers={},e&&s&&(h.headers.Authorization=`Bearer ${s}`),c&&Object.assign(h.headers,c));let g=`${d.href}::${JSON.stringify(h)}`,y=Ny.get(g);if(y)return y;let m=IM(()=>(typeof EventSource>"u"||h.headers?ZM:sr(EventSource)).pipe(Dt(S=>new S(d.href,h))),["message","restart","welcome","reconnect","goaway"]),p=GL(d,{method:"OPTIONS",mode:"cors",credentials:h.withCredentials?"include":"omit",headers:h.headers}).pipe(Gs(()=>{throw new Ly({projectId:i})})),E=m.pipe(JM(),wi(S=>S.type==="reconnect"?p.pipe(wi(()=>sr(S))):sr(S)),Gs(S=>p.pipe(wi(()=>{throw S}))),Dt(S=>{if(S.type==="message"){let M=S,{data:T}=M,C=oa(M,["data"]);return Ye(te({},C),{tags:T.tags})}return S})).pipe(Ws(()=>Ny.delete(g)),HL({predicate:S=>S.type==="welcome"}));return Ny.set(g,E),E}};function GL(n,e){return new Qe(t=>{let i=new AbortController,r=i.signal;return fetch(n,Ye(te({},e),{signal:i.signal})).then(s=>{t.next(s),t.complete()},s=>{r.aborted||t.error(s)}),()=>i.abort()})}var Ny=new Map,Gy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}create(e,t){return na(this.#t,this.#e,"PUT",e,t)}edit(e,t){return na(this.#t,this.#e,"PATCH",e,t)}delete(e){return na(this.#t,this.#e,"DELETE",e)}list(){Rs("dataset",this.#t.config());let e=this.#t.config(),t=e.projectId,i="/datasets";return e.useProjectHostname===!1&&(i=`/projects/${t}/datasets`),tn(this.#t,this.#e,{uri:i,tag:null})}},Wy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}create(e,t){return Rs("dataset",this.#t.config()),ze(na(this.#t,this.#e,"PUT",e,t))}edit(e,t){return Rs("dataset",this.#t.config()),ze(na(this.#t,this.#e,"PATCH",e,t))}delete(e){return Rs("dataset",this.#t.config()),ze(na(this.#t,this.#e,"DELETE",e))}list(){Rs("dataset",this.#t.config());let e=this.#t.config(),t=e.projectId,i="/datasets";return e.useProjectHostname===!1&&(i=`/projects/${t}/datasets`),ze(tn(this.#t,this.#e,{uri:i,tag:null}))}};function na(n,e,t,i,r){return Rs("dataset",n.config()),MM(i),tn(n,e,{method:t,uri:`/datasets/${i}`,body:r,tag:null})}var Gf=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}getPlaybackInfo(e,t={}){let i=this.#t.config()["~experimental_resource"]?.id,{instanceId:r,libraryId:s}=$L(e),o=s||i;if(!o)throw new Error("Could not determine Media Library ID - you need to provide a valid Media Library ID in the client config or a Media Library GDR");let a=qL(r,o),c=XL(t);return tn(this.#t,this.#e,{method:"GET",uri:a,query:c})}},jy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}getPlaybackInfo(e,t={}){return ze(new Gf(this.#t.observable,this.#e).getPlaybackInfo(e,t))}},WL=/^media-library:(ml[^:]+):([^:]+)$/;function jL(n){return typeof n=="object"&&"_ref"in n}function $L(n){let e=jL(n)?n._ref:n,t=WL.exec(e);if(t){let[,i,r]=t;return{libraryId:i,instanceId:r}}if(typeof n=="string"&&n.startsWith("video-"))return{instanceId:n};throw new Error(`Invalid video asset instance identifier "${e}": must be a valid video instance id or a Global Dataset Reference (GDR) to the video asset in the Media Library`)}function qL(n,e){return`/media-libraries/${e}/video/${n}/playback-info`}function XL(n){let e={};if(n.transformations){let{thumbnail:t,animated:i,storyboard:r}=n.transformations;t&&(t.width&&(e.thumbnailWidth=t.width),t.height&&(e.thumbnailHeight=t.height),t.time!==void 0&&(e.thumbnailTime=t.time),t.fit&&(e.thumbnailFit=t.fit),t.format&&(e.thumbnailFormat=t.format)),i&&(i.width&&(e.animatedWidth=i.width),i.height&&(e.animatedHeight=i.height),i.start!==void 0&&(e.animatedStart=i.start),i.end!==void 0&&(e.animatedEnd=i.end),i.fps&&(e.animatedFps=i.fps),i.format&&(e.animatedFormat=i.format)),r&&r.format&&(e.storyboardFormat=r.format)}return n.expiration&&(e.expiration=n.expiration),e}var $y=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}list(e){let t={},i="/projects";return e?.includeMembers===!1&&(t.includeMembers="false"),e?.organizationId&&(t.organizationId=e.organizationId),tn(this.#t,this.#e,{uri:i,query:t})}getById(e){return tn(this.#t,this.#e,{uri:`/projects/${e}`})}},qy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}list(e){let t={},i="/projects";return e?.includeMembers===!1&&(t.includeMembers="false"),e?.organizationId&&(t.organizationId=e.organizationId),ze(tn(this.#t,this.#e,{uri:i,query:t}))}getById(e){return ze(tn(this.#t,this.#e,{uri:`/projects/${e}`}))}},_M=dM("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",8),Wf=(n,e)=>e?As(n,e):Pf(n);function jf(n,{releaseId:e,publishedId:t,document:i}){if(t&&i._id){let r=Wf(t,e);return ZO(r,i),r}if(i._id){let r=Qo(i._id),s=ea(i._id);if(!r&&!s)throw new Error(`\`${n}()\` requires a document with an \`_id\` that is a version or draft ID`);if(e){if(r)throw new Error(`\`${n}()\` was called with a document ID (\`${i._id}\`) that is a draft ID, but a release ID (\`${e}\`) was also provided.`);let o=Of(i._id);if(o!==e)throw new Error(`\`${n}()\` was called with a document ID (\`${i._id}\`) that is a version ID, but the release ID (\`${e}\`) does not match the document's version ID (\`${o}\`).`)}return i._id}if(t)return Wf(t,e);throw new Error(`\`${n}()\` requires either a publishedId or a document with an \`_id\``)}var YL=(n,e)=>{if(typeof n=="object"&&n!==null&&("releaseId"in n||"metadata"in n)){let{releaseId:t=_M(),metadata:i={}}=n;return[t,i,e]}return[_M(),{},n]},QM=(n,e)=>{let[t,i,r]=YL(n,e),s=Ye(te({},i),{releaseType:i.releaseType||"undecided"});return{action:{actionType:"sanity.action.release.create",releaseId:t,metadata:s},options:r}},Xy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}get({releaseId:e},t){return ra(this.#t,this.#e,`_.releases.${e}`,t)}create(e,t){let{action:i,options:r}=QM(e,t),{releaseId:s,metadata:o}=i;return Rt(this.#t,this.#e,i,r).pipe(Dt(a=>Ye(te({},a),{releaseId:s,metadata:o})))}edit({releaseId:e,patch:t},i){let r={actionType:"sanity.action.release.edit",releaseId:e,patch:t};return Rt(this.#t,this.#e,r,i)}publish({releaseId:e},t){let i={actionType:"sanity.action.release.publish",releaseId:e};return Rt(this.#t,this.#e,i,t)}archive({releaseId:e},t){let i={actionType:"sanity.action.release.archive",releaseId:e};return Rt(this.#t,this.#e,i,t)}unarchive({releaseId:e},t){let i={actionType:"sanity.action.release.unarchive",releaseId:e};return Rt(this.#t,this.#e,i,t)}schedule({releaseId:e,publishAt:t},i){let r={actionType:"sanity.action.release.schedule",releaseId:e,publishAt:t};return Rt(this.#t,this.#e,r,i)}unschedule({releaseId:e},t){let i={actionType:"sanity.action.release.unschedule",releaseId:e};return Rt(this.#t,this.#e,i,t)}delete({releaseId:e},t){let i={actionType:"sanity.action.release.delete",releaseId:e};return Rt(this.#t,this.#e,i,t)}fetchDocuments({releaseId:e},t){return LM(this.#t,this.#e,e,t)}},Yy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}get({releaseId:e},t){return ze(ra(this.#t,this.#e,`_.releases.${e}`,t))}async create(e,t){let{action:i,options:r}=QM(e,t),{releaseId:s,metadata:o}=i;return Ye(te({},await ze(Rt(this.#t,this.#e,i,r))),{releaseId:s,metadata:o})}edit({releaseId:e,patch:t},i){let r={actionType:"sanity.action.release.edit",releaseId:e,patch:t};return ze(Rt(this.#t,this.#e,r,i))}publish({releaseId:e},t){let i={actionType:"sanity.action.release.publish",releaseId:e};return ze(Rt(this.#t,this.#e,i,t))}archive({releaseId:e},t){let i={actionType:"sanity.action.release.archive",releaseId:e};return ze(Rt(this.#t,this.#e,i,t))}unarchive({releaseId:e},t){let i={actionType:"sanity.action.release.unarchive",releaseId:e};return ze(Rt(this.#t,this.#e,i,t))}schedule({releaseId:e,publishAt:t},i){let r={actionType:"sanity.action.release.schedule",releaseId:e,publishAt:t};return ze(Rt(this.#t,this.#e,r,i))}unschedule({releaseId:e},t){let i={actionType:"sanity.action.release.unschedule",releaseId:e};return ze(Rt(this.#t,this.#e,i,t))}delete({releaseId:e},t){let i={actionType:"sanity.action.release.delete",releaseId:e};return ze(Rt(this.#t,this.#e,i,t))}fetchDocuments({releaseId:e},t){return ze(LM(this.#t,this.#e,e,t))}},Zy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}getById(e){return tn(this.#t,this.#e,{uri:`/users/${e}`})}},Jy=class{#t;#e;constructor(e,t){this.#t=e,this.#e=t}getById(e){return ze(tn(this.#t,this.#e,{uri:`/users/${e}`}))}},Ky=class n{assets;datasets;live;mediaLibrary;projects;users;agent;releases;#t;#e;listen=KM;constructor(e,t=Fc){this.config(t),this.#e=e,this.assets=new Hy(this,this.#e),this.datasets=new Gy(this,this.#e),this.live=new zf(this),this.mediaLibrary={video:new Gf(this,this.#e)},this.projects=new $y(this,this.#e),this.users=new Zy(this,this.#e),this.agent={action:new By(this,this.#e)},this.releases=new Xy(this,this.#e)}clone(){return new n(this.#e,this.config())}config(e){if(e===void 0)return te({},this.#t);if(this.#t&&this.#t.allowReconfigure===!1)throw new Error("Existing client instance cannot be reconfigured - use `withConfig(newConfig)` to return a new client");return this.#t=DM(e,this.#t||{}),this}withConfig(e){let t=this.config();return new n(this.#e,Ye(te(te({},t),e),{stega:te(te({},t.stega||{}),typeof e?.stega=="boolean"?{enabled:e.stega}:e?.stega||{})}))}fetch(e,t,i){return PM(this,this.#e,this.#t.stega,e,t,i)}getDocument(e,t){if(t?.includeAllVersions===!0)return ra(this,this.#e,e,Ye(te({},t),{includeAllVersions:!0}));let i=te({signal:t?.signal,tag:t?.tag,releaseId:t?.releaseId},t&&"includeAllVersions"in t?{includeAllVersions:!1}:{});return ra(this,this.#e,e,i)}getDocuments(e,t){return OM(this,this.#e,e,t)}create(e,t){return $f(this,this.#e,e,"create",t)}createIfNotExists(e,t){return FM(this,this.#e,e,t)}createOrReplace(e,t){return kM(this,this.#e,e,t)}createVersion({document:e,publishedId:t,releaseId:i,baseId:r,ifBaseRevisionId:s},o){if(!e)return BM(this,this.#e,t,r,i,s,o);let a=jf("createVersion",{document:e,publishedId:t,releaseId:i}),c=Ye(te({},e),{_id:a}),l=t||ta(e._id);return UM(this,this.#e,c,l,o)}delete(e,t){return VM(this,this.#e,e,t)}discardVersion({releaseId:e,publishedId:t},i,r){let s=Wf(t,e);return HM(this,this.#e,s,i,r)}replaceVersion({document:e,publishedId:t,releaseId:i},r){let s=jf("replaceVersion",{document:e,publishedId:t,releaseId:i}),o=Ye(te({},e),{_id:s});return zM(this,this.#e,o,r)}unpublishVersion({releaseId:e,publishedId:t},i){let r=As(t,e);return GM(this,this.#e,r,t,i)}mutate(e,t){return WM(this,this.#e,e,t)}patch(e,t){return new Ns(e,t,this)}transaction(e){return new Hf(e,this)}action(e,t){return Rt(this,this.#e,e,t)}request(e){return tn(this,this.#e,e)}getUrl(e,t){return nv(this,e,t)}getDataUrl(e,t){return si(this,e,t)}},Qy=class n{assets;datasets;live;mediaLibrary;projects;users;agent;releases;observable;#t;#e;listen=KM;constructor(e,t=Fc){this.config(t),this.#e=e,this.assets=new zy(this,this.#e),this.datasets=new Wy(this,this.#e),this.live=new zf(this),this.mediaLibrary={video:new jy(this,this.#e)},this.projects=new qy(this,this.#e),this.users=new Jy(this,this.#e),this.agent={action:new Vy(this,this.#e)},this.releases=new Yy(this,this.#e),this.observable=new Ky(e,t)}clone(){return new n(this.#e,this.config())}config(e){if(e===void 0)return te({},this.#t);if(this.#t&&this.#t.allowReconfigure===!1)throw new Error("Existing client instance cannot be reconfigured - use `withConfig(newConfig)` to return a new client");return this.observable&&this.observable.config(e),this.#t=DM(e,this.#t||{}),this}withConfig(e){let t=this.config();return new n(this.#e,Ye(te(te({},t),e),{stega:te(te({},t.stega||{}),typeof e?.stega=="boolean"?{enabled:e.stega}:e?.stega||{})}))}fetch(e,t,i){return ze(PM(this,this.#e,this.#t.stega,e,t,i))}getDocument(e,t){if(t?.includeAllVersions===!0)return ze(ra(this,this.#e,e,Ye(te({},t),{includeAllVersions:!0})));let i=te({signal:t?.signal,tag:t?.tag,releaseId:t?.releaseId},t&&"includeAllVersions"in t?{includeAllVersions:!1}:{});return ze(ra(this,this.#e,e,i))}getDocuments(e,t){return ze(OM(this,this.#e,e,t))}create(e,t){return ze($f(this,this.#e,e,"create",t))}createIfNotExists(e,t){return ze(FM(this,this.#e,e,t))}createOrReplace(e,t){return ze(kM(this,this.#e,e,t))}createVersion({document:e,publishedId:t,releaseId:i,baseId:r,ifBaseRevisionId:s},o){if(!e)return ua(BM(this,this.#e,t,r,i,s,o));let a=jf("createVersion",{document:e,publishedId:t,releaseId:i}),c=Ye(te({},e),{_id:a}),l=t||ta(e._id);return ua(UM(this,this.#e,c,l,o))}delete(e,t){return ze(VM(this,this.#e,e,t))}discardVersion({releaseId:e,publishedId:t},i,r){let s=Wf(t,e);return ze(HM(this,this.#e,s,i,r))}replaceVersion({document:e,publishedId:t,releaseId:i},r){let s=jf("replaceVersion",{document:e,publishedId:t,releaseId:i}),o=Ye(te({},e),{_id:s});return ua(zM(this,this.#e,o,r))}unpublishVersion({releaseId:e,publishedId:t},i){let r=As(t,e);return ze(GM(this,this.#e,r,t,i))}mutate(e,t){return ze(WM(this,this.#e,e,t))}patch(e,t){return new zr(e,t,this)}transaction(e){return new Vf(e,this)}action(e,t){return ze(Rt(this,this.#e,e,t))}request(e){return ze(tn(this,this.#e,e))}dataRequest(e,t,i){return ze(Os(this,this.#e,e,t,i))}getUrl(e,t){return nv(this,e,t)}getDataUrl(e,t){return si(this,e,t)}};function ZL(n,e){return{requester:pM(n),createClient:t=>{let i=pM(n,{ignoreWarnings:t.ignoreWarnings});return new e((r,s)=>(s||i)(te({maxRedirects:0,maxRetries:t.maxRetries,retryDelay:t.retryDelay,lineage:t.lineage},r)),t)}}}function JL(n){return function(e){return oL(),n(e)}}var KL=[],eS=ZL(KL,Qy),zX=eS.requester,iv=eS.createClient,GX=JL(iv);var qf=class n{client;hasConfig=!1;constructor(){let e={projectId:"your-project-id",dataset:"production",useCdn:!0,apiVersion:"2023-05-03"};e.projectId!=="your-project-id"&&(this.client=iv(e),this.hasConfig=!0)}async fetchProjects(){if(!this.hasConfig)return console.warn("Sanity config missing, returning mock data."),this.getMockProjects();try{return await this.client.fetch(`*[_type == "project"]{
        title,
        description,
        tech,
        link
      }`)}catch(e){return console.error("Sanity fetch failed:",e),this.getMockProjects()}}getMockProjects(){return[{title:"al hadara",description:"A django backend meant to automate the inner workings of the hadara institute from enrolling into a course to getting a certificate",tech:["Django","postgres","django channels","redis","celery","docker"],link:"https://github.com/omarfarroukh/alhadara"},{title:"social media graphql",description:"my journy with something new. developed with graphql for the api layer and a hybrid cassandra/postgres data layer",tech:["Django","postgres","cassandra","redis","strawberry graphql","django channels","docker"],link:"https://github.com/omarfarroukh/socialmedia"},{title:"social media react",description:"a frontend reactjs implementation for the social media graphql backend with video call capability using webrtc",tech:["reactjs","apollo client","web rtc"],link:"https://github.com/omarfarroukh/socialmedia-react"},{title:"complaints management system",description:"an asp.net core 8 clean architecture complaints management system focused on non-functional requirements and applying aop principals",tech:["asp.net","entity framework","hangfire","signarR","postgres","redis","docker","firebase"],link:"https://github.com/omarfarroukh/complaints-management-system"},{title:"complaints management system frontend",description:"an angular spa for the complaints system with multiple dashboards for different user types",tech:["angular","nswag"],link:"https://github.com/omarfarroukh/cms-angular"},{title:"banking backend",description:"a banking asp.net backend focused on implementing design patterns and clean architecture",tech:["asp.net","entity framework","hangfire","signalR","mediatR","postgres","redis","docker","firebase"],link:"https://github.com/omarfarroukh/cms-angular"}]}static \u0275fac=function(t){return new(t||n)};static \u0275prov=It({token:n,factory:n.\u0275fac,providedIn:"root"})};function eF(n,e){if(n&1&&(pe(0,"p",13),Te(1),ve()),n&2){let t=e.$implicit;et(),Qt(t)}}function tF(n,e){if(n&1&&(pe(0,"div",2)(1,"div",3)(2,"div",4)(3,"div",5),Te(4,"\u{1FA9F}"),ve(),pe(5,"div",6)(6,"span",7),Te(7,"Omar"),ve(),pe(8,"span",8),Te(9,"Farroukh"),ve()()(),pe(10,"div",9),mi(11,"div",10),ve(),pe(12,"div",11),Mn(13,eF,2,1,"p",12),ve()()()),n&2){let t=sn();et(11),br("width",t.bootProgress,"%"),et(2),Vt("ngForOf",t.bootMessages)}}function nF(n,e){if(n&1){let t=_r();pe(0,"div",19),Jn("dblclick",function(){let r=Xn(t).$implicit,s=sn(2);return Yn(s.openWindow(r.id))})("click",function(){let r=Xn(t).$implicit,s=sn(2);return Yn(s.selectIcon(r.id))}),pe(1,"span",20),Te(2),ve(),pe(3,"span",21),Te(4),ve()()}if(n&2){let t=e.$implicit,i=e.index,r=sn(2);br("animation-delay",i*100,"ms"),qi("icon-appear",!r.isBooting)("selected",r.selectedIcon===t.id),et(2),Qt(t.icon),et(2),Qt(t.title)}}function iF(n,e){n&1&&(pe(0,"div",25)(1,"div",26)(2,"span",27),Te(3,"\u{1F464}"),ve(),pe(4,"div")(5,"h2",28),Te(6,"Omar Farroukh"),ve(),pe(7,"p",29),Te(8,"Full Stack Developer"),ve(),mi(9,"hr",30),pe(10,"p",31),Te(11," Passionate about building robust web applications with clean architecture. Experienced in Django, ASP.NET Core, Angular, and React. "),ve()()()())}function rF(n,e){n&1&&(pe(0,"div",25)(1,"div",32)(2,"div",33)(3,"h3",34),Te(4,"Frontend"),ve(),pe(5,"ul",35)(6,"li"),Te(7,"\u2713 Angular"),ve(),pe(8,"li"),Te(9,"\u2713 React"),ve(),pe(10,"li"),Te(11,"\u2713 Three.js"),ve(),pe(12,"li"),Te(13,"\u2713 Tailwind CSS"),ve()()(),pe(14,"div",33)(15,"h3",34),Te(16,"Backend"),ve(),pe(17,"ul",35)(18,"li"),Te(19,"\u2713 Django"),ve(),pe(20,"li"),Te(21,"\u2713 ASP.NET Core"),ve(),pe(22,"li"),Te(23,"\u2713 Node.js"),ve(),pe(24,"li"),Te(25,"\u2713 GraphQL"),ve()()(),pe(26,"div",33)(27,"h3",34),Te(28,"Databases"),ve(),pe(29,"ul",35)(30,"li"),Te(31,"\u2713 PostgreSQL"),ve(),pe(32,"li"),Te(33,"\u2713 Redis"),ve(),pe(34,"li"),Te(35,"\u2713 Cassandra"),ve()()(),pe(36,"div",33)(37,"h3",34),Te(38,"Tools"),ve(),pe(39,"ul",35)(40,"li"),Te(41,"\u2713 Docker"),ve(),pe(42,"li"),Te(43,"\u2713 Git"),ve(),pe(44,"li"),Te(45,"\u2713 Celery/Hangfire"),ve()()()()())}function sF(n,e){n&1&&(pe(0,"div",40),Te(1," Loading projects... "),ve())}function oF(n,e){if(n&1&&(pe(0,"span",50),Te(1),ve()),n&2){let t=e.$implicit;et(),Qt(t)}}function aF(n,e){n&1&&(pe(0,"div",51),Te(1,"View on GitHub \u2192"),ve())}function cF(n,e){if(n&1){let t=_r();pe(0,"div",41),Jn("click",function(){let r=Xn(t).$implicit,s=sn(4);return Yn(s.openProjectLink(r.link))}),pe(1,"div",42)(2,"span",43),Te(3,"\u{1F4C1}"),ve(),pe(4,"div",44)(5,"h3",45),Te(6),ve(),pe(7,"p",46),Te(8),ve(),pe(9,"div",47),Mn(10,oF,2,1,"span",48),ve(),Mn(11,aF,2,0,"div",49),ve()()()}if(n&2){let t=e.$implicit;et(6),Qt(t.title),et(2),Qt(t.description),et(2),Vt("ngForOf",t.tech),et(),Vt("ngIf",t.link)}}function lF(n,e){if(n&1&&(pe(0,"div",36),Mn(1,sF,2,0,"div",37),pe(2,"div",38),Mn(3,cF,12,4,"div",39),ve()()),n&2){let t=sn(3);et(),Vt("ngIf",t.projects.length===0),et(2),Vt("ngForOf",t.projects)}}function uF(n,e){n&1&&(pe(0,"div",25)(1,"h3",52),Te(2,"Get in Touch"),ve(),pe(3,"div",53)(4,"a",54)(5,"span",55),Te(6,"\u{1F419}"),ve(),pe(7,"span",56),Te(8,"GitHub"),ve()(),pe(9,"a",57)(10,"span",55),Te(11,"\u{1F4BC}"),ve(),pe(12,"span",56),Te(13,"LinkedIn"),ve()(),pe(14,"a",58)(15,"span",55),Te(16,"\u{1F4E7}"),ve(),pe(17,"span",56),Te(18,"Email"),ve()()()())}function dF(n,e){if(n&1){let t=_r();vu(0),pe(1,"app-win-window",22),Jn("onClose",function(r){Xn(t);let s=sn(2);return Yn(s.closeWindow(r))})("onMinimize",function(r){Xn(t);let s=sn(2);return Yn(s.minimizeWindow(r))})("onFocus",function(r){Xn(t);let s=sn(2);return Yn(s.focusWindow(r))}),Mn(2,iF,12,0,"div",23)(3,rF,46,0,"div",23)(4,lF,4,2,"div",24)(5,uF,19,0,"div",23),ve(),_u()}if(n&2){let t=e.$implicit;et(),Vt("title",t.title)("icon",t.icon)("x",t.x)("y",t.y)("width",t.width)("height",t.height)("zIndex",t.zIndex)("windowId",t.id)("isMinimized",t.isMinimized),et(),Vt("ngIf",t.type==="about"),et(),Vt("ngIf",t.type==="skills"),et(),Vt("ngIf",t.type==="projects"),et(),Vt("ngIf",t.type==="contact")}}function fF(n,e){if(n&1){let t=_r();pe(0,"div",14)(1,"div",15),Mn(2,nF,5,8,"div",16),ve(),Mn(3,dF,6,13,"ng-container",17),pe(4,"app-taskbar",18),Jn("onWindowClick",function(r){Xn(t);let s=sn();return Yn(s.onTaskbarWindowClick(r))}),ve()()}if(n&2){let t=sn();et(2),Vt("ngForOf",t.desktopIcons),et(),Vt("ngForOf",t.openWindows),et(),Vt("windows",t.taskbarWindows)("activeWindowId",t.activeWindowId)}}var Xf=class n{constructor(e,t,i){this.sanity=e;this.cdr=t;this.ngZone=i}windowComponents;isBooting=!0;bootProgress=0;bootMessages=[];desktopIcons=[{id:"about",title:"About Me",icon:"\u{1F464}"},{id:"projects",title:"My Projects",icon:"\u{1F4C1}"},{id:"skills",title:"Skills",icon:"\u{1F4BB}"},{id:"contact",title:"Contact",icon:"\u{1F4E7}"},{id:"recycle",title:"Recycle Bin",icon:"\u{1F5D1}\uFE0F"}];openWindows=[];projects=[];selectedIcon=null;activeWindowId="";nextZIndex=100;ngOnInit(){this.runBootSequence(),this.loadProjects()}async runBootSequence(){let e=[{msg:"Starting Windows 98...",progress:10},{msg:"Loading system files...",progress:25},{msg:"Initializing drivers...",progress:40},{msg:"Loading portfolio data...",progress:55},{msg:"Preparing desktop environment...",progress:70},{msg:"Loading user profile...",progress:85},{msg:"Welcome, Visitor!",progress:100}];for(let t of e)this.ngZone.run(()=>{this.bootMessages=[t.msg],this.bootProgress=t.progress,this.cdr.detectChanges()}),await this.delay(400+Math.random()*300);await this.delay(500),this.ngZone.run(()=>{this.isBooting=!1,this.cdr.detectChanges()})}delay(e){return new Promise(t=>setTimeout(t,e))}async loadProjects(){this.projects=await this.sanity.fetchProjects()}selectIcon(e){this.selectedIcon=e}openWindow(e){let t=this.openWindows.find(s=>s.id===e);if(t){t.isMinimized=!1,this.focusWindow(e);return}let i=this.desktopIcons.find(s=>s.id===e);if(!i)return;if(e==="recycle"){alert("The Recycle Bin is empty!");return}let r={id:e,title:i.title,icon:i.icon,type:e,x:80+this.openWindows.length*25,y:40+this.openWindows.length*25,width:e==="projects"?450:350,height:e==="projects"?350:280,zIndex:this.nextZIndex++,isMinimized:!1};this.openWindows.push(r),this.activeWindowId=e}closeWindow(e){this.openWindows=this.openWindows.filter(t=>t.id!==e),this.activeWindowId===e&&(this.activeWindowId=this.openWindows.length>0?this.openWindows[this.openWindows.length-1].id:"")}minimizeWindow(e){let t=this.openWindows.find(i=>i.id===e);t&&(t.isMinimized=!0)}focusWindow(e){let t=this.openWindows.find(i=>i.id===e);t&&(t.zIndex=this.nextZIndex++,t.isMinimized=!1,this.activeWindowId=e)}onTaskbarWindowClick(e){let t=this.openWindows.find(i=>i.id===e);t&&(t.isMinimized?(t.isMinimized=!1,this.focusWindow(e)):this.activeWindowId===e?t.isMinimized=!0:this.focusWindow(e))}get taskbarWindows(){return this.openWindows.map(e=>({id:e.id,title:e.title,icon:e.icon,isMinimized:e.isMinimized}))}openProjectLink(e){e&&window.open(e,"_blank")}static \u0275fac=function(t){return new(t||n)(En(qf),En(Ga),En(xn))};static \u0275cmp=pi({type:n,selectors:[["app-desktop"]],viewQuery:function(t,i){if(t&1&&ho(Nc,5),t&2){let r;po(r=mo())&&(i.windowComponents=r)}},decls:2,vars:2,consts:[["class","boot-screen fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]",4,"ngIf"],["class","desktop w-full h-full overflow-hidden relative select-none","style","background: #008080;",4,"ngIf"],[1,"boot-screen","fixed","inset-0","bg-black","flex","flex-col","items-center","justify-center","z-[9999]"],[1,"text-center"],[1,"mb-8"],[1,"text-6xl","mb-4"],[1,"text-white","text-3xl","font-bold","tracking-wider",2,"font-family","'Times New Roman', serif"],[1,"text-red-500"],[1,"text-green-500"],[1,"w-64","h-6","border-2","border-gray-600","bg-gray-900","p-1","mx-auto"],[1,"loading-bar","h-full","bg-blue-600"],[1,"mt-6","text-gray-400","font-mono","text-sm","h-20"],["class","animate-pulse",4,"ngFor","ngForOf"],[1,"animate-pulse"],[1,"desktop","w-full","h-full","overflow-hidden","relative","select-none",2,"background","#008080"],[1,"icons-container","p-4","flex","flex-col","gap-4","items-start"],["class","desktop-icon flex flex-col items-center gap-1 p-2 rounded cursor-pointer w-20",3,"animation-delay","icon-appear","selected","dblclick","click",4,"ngFor","ngForOf"],[4,"ngFor","ngForOf"],[3,"onWindowClick","windows","activeWindowId"],[1,"desktop-icon","flex","flex-col","items-center","gap-1","p-2","rounded","cursor-pointer","w-20",3,"dblclick","click"],[1,"text-4xl"],[1,"text-white","text-xs","text-center","leading-tight","drop-shadow-md"],[3,"onClose","onMinimize","onFocus","title","icon","x","y","width","height","zIndex","windowId","isMinimized"],["class","p-4 font-sans text-sm",4,"ngIf"],["class","p-2 font-sans text-sm h-full overflow-auto",4,"ngIf"],[1,"p-4","font-sans","text-sm"],[1,"flex","gap-4","items-start"],[1,"text-6xl"],[1,"text-xl","font-bold","mb-2"],[1,"text-gray-700","mb-2"],[1,"my-3"],[1,"text-gray-600","leading-relaxed"],[1,"grid","grid-cols-2","gap-4"],[1,"border-2","inset","p-2","bg-gray-50"],[1,"font-bold","mb-2","text-blue-800"],[1,"text-xs","space-y-1"],[1,"p-2","font-sans","text-sm","h-full","overflow-auto"],["class","p-4 text-center text-gray-500",4,"ngIf"],[1,"space-y-2"],["class","border-2 outset p-3 bg-gray-50 hover:bg-blue-50 cursor-pointer",3,"click",4,"ngFor","ngForOf"],[1,"p-4","text-center","text-gray-500"],[1,"border-2","outset","p-3","bg-gray-50","hover:bg-blue-50","cursor-pointer",3,"click"],[1,"flex","items-start","gap-2"],[1,"text-lg","flex-shrink-0"],[1,"flex-1","min-w-0"],[1,"font-bold","text-blue-800","text-sm","capitalize"],[1,"text-xs","text-gray-600","mt-1","leading-relaxed"],[1,"flex","flex-wrap","gap-1","mt-2"],["class","bg-blue-100 text-blue-800 px-1.5 py-0.5 text-[10px] rounded",4,"ngFor","ngForOf"],["class","mt-2 text-blue-600 text-xs underline",4,"ngIf"],[1,"bg-blue-100","text-blue-800","px-1.5","py-0.5","text-[10px]","rounded"],[1,"mt-2","text-blue-600","text-xs","underline"],[1,"font-bold","mb-4"],[1,"space-y-3"],["href","https://github.com/omarfarroukh","target","_blank",1,"flex","items-center","gap-3","p-2","border-2","outset","hover:bg-blue-50"],[1,"text-2xl"],[1,"text-blue-600","underline"],["href","https://linkedin.com/in/omarfarroukh","target","_blank",1,"flex","items-center","gap-3","p-2","border-2","outset","hover:bg-blue-50"],["href","mailto:omarfarroukh2002@gmail.com",1,"flex","items-center","gap-3","p-2","border-2","outset","hover:bg-blue-50"]],template:function(t,i){t&1&&Mn(0,tF,14,3,"div",0)(1,fF,5,4,"div",1),t&2&&(Vt("ngIf",i.isBooting),et(),Vt("ngIf",!i.isBooting))},dependencies:[Ri,go,$m,Nc,Df],styles:[".boot-screen[_ngcontent-%COMP%]{font-family:Segoe UI,Tahoma,sans-serif}.loading-bar[_ngcontent-%COMP%]{transition:width .3s ease;background:repeating-linear-gradient(90deg,#00a 0px 8px,#008 8px 10px)}.desktop-icon[_ngcontent-%COMP%]{transition:background .1s,transform .2s;opacity:0;animation:_ngcontent-%COMP%_iconAppear .3s ease forwards}.desktop-icon[_ngcontent-%COMP%]:hover{background:#ffffff1a}.desktop-icon.selected[_ngcontent-%COMP%]{background:#00008080}@keyframes _ngcontent-%COMP%_iconAppear{0%{opacity:0;transform:scale(.8) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}.inset[_ngcontent-%COMP%]{border-style:inset}.outset[_ngcontent-%COMP%]{border-style:outset}"]})};var hF=["container"],pF=["desktopWrapper"],Yf=class n{containerRef;desktopWrapperRef;scene;camera;renderer;cssRenderer;controls;monitorGroup;cssObject;rafId;constructor(){}ngAfterViewInit(){this.initThree(),this.createRoom(),this.createDesk(),this.createMonitor(),this.createKeyboard(),this.createMouse(),this.animate()}onResize(){this.onWindowResize()}initThree(){let e=this.containerRef.nativeElement.clientWidth,t=this.containerRef.nativeElement.clientHeight;this.scene=new hc,this.camera=new Zt(45,e/t,.1,1e3),this.camera.position.set(0,1.8,7),this.camera.lookAt(0,.5,0),this.renderer=new bf({antialias:!0}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xd,this.renderer.domElement.style.position="absolute",this.renderer.domElement.style.top="0",this.renderer.domElement.style.zIndex="1",this.containerRef.nativeElement.appendChild(this.renderer.domElement),this.cssRenderer=new wf,this.cssRenderer.setSize(e,t),this.cssRenderer.domElement.style.position="absolute",this.cssRenderer.domElement.style.top="0",this.cssRenderer.domElement.style.zIndex="2",this.cssRenderer.domElement.style.pointerEvents="none",this.containerRef.nativeElement.appendChild(this.cssRenderer.domElement),setTimeout(()=>{this.desktopWrapperRef?.nativeElement&&(this.desktopWrapperRef.nativeElement.style.pointerEvents="auto")},100),this.controls=new Cf(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.05,this.controls.enableZoom=!0,this.controls.enablePan=!1,this.controls.minDistance=2.5,this.controls.maxDistance=10,this.controls.target.set(0,.5,0),this.controls.maxPolarAngle=Math.PI/2.1,this.controls.minPolarAngle=Math.PI/6,this.controls.minAzimuthAngle=-Math.PI/2.5,this.controls.maxAzimuthAngle=Math.PI/2.5;let i=new xc(7368864,2);this.scene.add(i);let r=new vc(11193599,25);r.position.set(0,5,-8),r.target.position.set(0,0,0),r.angle=Math.PI/4,r.penumbra=.3,r.decay=1.5,r.distance=25,r.castShadow=!0,r.shadow.mapSize.width=1024,r.shadow.mapSize.height=1024,this.scene.add(r),this.scene.add(r.target);let s=new Go(16764074,2.5);s.position.set(-2,4,6),this.scene.add(s);let o=new Go(16772812,1.5);o.position.set(4,3,5),this.scene.add(o)}createRoom(){let e=new Ho,t=e.load("wall texture.jfif");t.wrapS=t.wrapT=_s,t.repeat.set(2,2);let i=e.load("floor texture.jfif");i.wrapS=i.wrapT=_s,i.repeat.set(4,4);let r=new cn({map:t,color:16777215,roughness:.9}),s=new ni(30,20),o=new $e(s,r);o.position.set(0,4,-1.8),o.receiveShadow=!0,this.scene.add(o);let a=new ni(30,20),c=new $e(a,r);c.rotation.y=Math.PI/2,c.position.set(-10,4,3),c.receiveShadow=!0,this.scene.add(c);let l=new $e(a,r);l.rotation.y=-Math.PI/2,l.position.set(10,4,3),l.receiveShadow=!0,this.scene.add(l);let u=new ni(30,30),d=new cn({map:i,color:16777215,roughness:.8}),f=new $e(u,d);f.rotation.x=-Math.PI/2,f.position.y=-2.75,f.receiveShadow=!0,this.scene.add(f);let h=new ei;h.position.set(0,3,-1.78),this.scene.add(h);let g=new cn({color:16777215}),y=6,m=4,p=new mn(y,.1,.1),E=new mn(.1,m,.1),S=new $e(p,g);S.position.y=m/2,h.add(S);let M=new $e(p,g);M.position.y=-m/2,h.add(M);let T=new $e(E,g);T.position.x=-y/2,h.add(T);let C=new $e(E,g);C.position.x=y/2,h.add(C);let D=new $e(E,g);h.add(D);let O=new $e(E,g);O.position.x=-y/4,h.add(O);let _=new $e(E,g);_.position.x=y/4,h.add(_);let b=new $e(p,g);h.add(b);let A=new ni(y,m),U=new Es({color:4403}),k=new $e(A,U);k.position.z=-.01,h.add(k);let j=new cn({color:8921634,side:ii,roughness:1}),W=new ni(2,4.5,5,20),z=W.attributes.position;for(let ct=0;ct<z.count;ct++){let q=z.getX(ct),J=z.getY(ct);z.setZ(ct,Math.sin(J*4)*.15)}let V=new $e(W,j);V.position.set(-y/2-.5,-.2,.2),h.add(V);let Z=new $e(W.clone(),j);Z.position.set(y/2+.5,-.2,.2),h.add(Z);let ue=new gc(.5,32),se=new cn({color:16777215}),fe=new $e(ue,se);fe.position.set(-6,4,-1.75),this.scene.add(fe);let He=new ni(1.5,2),Ue=new cn({color:13408614}),Mt=new $e(He,Ue);Mt.position.set(8,4,-1.75),this.scene.add(Mt)}createDesk(){let t=new Ho().load("desk texture.jfif"),i=new cn({map:t,color:16777215,roughness:.8}),r=new mn(5,.1,2.5),s=new $e(r,i);s.position.set(0,-1.2,0),s.receiveShadow=!0,this.scene.add(s);let o=new mn(.15,1.5,.15);[[-2.3,-2,-1.1],[2.3,-2,-1.1],[-2.3,-2,1.1],[2.3,-2,1.1]].forEach(c=>{let l=new $e(o,i);l.position.set(c[0],c[1],c[2]),l.castShadow=!0,this.scene.add(l)})}createMonitor(){this.monitorGroup=new ei,this.scene.add(this.monitorGroup);let e=.003,t=800*e,i=600*e,r=new cn({color:13947080,roughness:.7,metalness:.1}),s=.8,o=new mn(t+.4,i+.4,s),a=new $e(o,r);a.position.z=-s/2,a.castShadow=!0,this.monitorGroup.add(a);let c=new mn(t+.1,i+.1,.05),l=new cn({color:1710618}),u=new $e(c,l);u.position.z=.02,this.monitorGroup.add(u);let d=new Vo(.15,.2,.5,8),f=new $e(d,r);f.position.set(0,-i/2-.35,-.2),this.monitorGroup.add(f);let h=new Vo(.6,.7,.08,16),g=new $e(h,r);g.position.set(0,-i/2-.6,-.1),this.monitorGroup.add(g),this.cssObject=new Sf(this.desktopWrapperRef.nativeElement),this.cssObject.scale.set(e,e,e),this.cssObject.position.set(0,0,.05),this.monitorGroup.add(this.cssObject),this.monitorGroup.position.set(0,.5,-.3)}createKeyboard(){let e=new ei,t=new cn({color:13947080,roughness:.7}),i=new cn({color:16448250,roughness:.5}),r=new mn(1.4,.06,.5),s=new $e(r,t);e.add(s);let o=new mn(.08,.03,.08);for(let a=0;a<4;a++)for(let c=0;c<14;c++){let l=new $e(o,i);l.position.set(-.6+c*.09,.04,-.15+a*.11),e.add(l)}e.position.set(0,-1.1,.8),e.rotation.x=-.1,this.scene.add(e)}createMouse(){let e=new ei,t=new cn({color:13947080,roughness:.6}),i=new mc(.08,.12,4,8),r=new $e(i,t);r.rotation.x=Math.PI/2,r.rotation.z=Math.PI/2,r.scale.set(.8,.5,1),e.add(r),e.position.set(1,-1.12,.7),this.scene.add(e)}onWindowResize(){if(!this.containerRef)return;let e=this.containerRef.nativeElement.clientWidth,t=this.containerRef.nativeElement.clientHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.cssRenderer.setSize(e,t)}animate=()=>{this.rafId=requestAnimationFrame(this.animate),this.controls&&this.controls.update(),this.renderer.render(this.scene,this.camera),this.cssRenderer.render(this.scene,this.camera)};ngOnDestroy(){cancelAnimationFrame(this.rafId),this.controls&&this.controls.dispose()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=pi({type:n,selectors:[["app-experience"]],viewQuery:function(t,i){if(t&1&&ho(hF,5)(pF,5),t&2){let r;po(r=mo())&&(i.containerRef=r.first),po(r=mo())&&(i.desktopWrapperRef=r.first)}},hostBindings:function(t,i){t&1&&Jn("resize",function(){return i.onResize()},dm)},decls:5,vars:0,consts:[["container",""],["desktopWrapper",""],[1,"w-full","h-screen","overflow-hidden","relative"],[1,"bg-[#008080]","rounded-sm","overflow-hidden",2,"width","800px","height","600px","transform-origin","center center"]],template:function(t,i){t&1&&(pe(0,"div",2,0)(2,"div",3,1),mi(4,"app-desktop"),ve()())},dependencies:[Ri,Xf],styles:["[_nghost-%COMP%]{display:block}"]})};var Zf=class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=pi({type:n,selectors:[["app-root"]],decls:1,vars:0,template:function(t,i){t&1&&mi(0,"app-experience")},dependencies:[Yf],encapsulation:2})};tg(Zf,rb).catch(n=>console.error(n));
