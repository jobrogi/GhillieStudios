const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Reader-DVNnDFir.js","assets/Reader-BEHUn5zE.css"])))=>i.map(i=>d[i]);
(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))o(d);new MutationObserver(d=>{for(const g of d)if(g.type==="childList")for(const E of g.addedNodes)E.tagName==="LINK"&&E.rel==="modulepreload"&&o(E)}).observe(document,{childList:!0,subtree:!0});function f(d){const g={};return d.integrity&&(g.integrity=d.integrity),d.referrerPolicy&&(g.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?g.credentials="include":d.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function o(d){if(d.ep)return;d.ep=!0;const g=f(d);fetch(d.href,g)}})();var Co={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ld;function Zg(){if(Ld)return Ml;Ld=1;var u=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function f(o,d,g){var E=null;if(g!==void 0&&(E=""+g),d.key!==void 0&&(E=""+d.key),"key"in d){g={};for(var x in d)x!=="key"&&(g[x]=d[x])}else g=d;return d=g.ref,{$$typeof:u,type:o,key:E,ref:d!==void 0?d:null,props:g}}return Ml.Fragment=s,Ml.jsx=f,Ml.jsxs=f,Ml}var Hd;function Qg(){return Hd||(Hd=1,Co.exports=Zg()),Co.exports}var z=Qg(),xo={exports:{}},zl={},Ro={exports:{}},Do={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qd;function Kg(){return qd||(qd=1,function(u){function s(M,H){var P=M.length;M.push(H);e:for(;0<P;){var pe=P-1>>>1,p=M[pe];if(0<d(p,H))M[pe]=H,M[P]=p,P=pe;else break e}}function f(M){return M.length===0?null:M[0]}function o(M){if(M.length===0)return null;var H=M[0],P=M.pop();if(P!==H){M[0]=P;e:for(var pe=0,p=M.length,B=p>>>1;pe<B;){var q=2*(pe+1)-1,L=M[q],K=q+1,oe=M[K];if(0>d(L,P))K<p&&0>d(oe,L)?(M[pe]=oe,M[K]=P,pe=K):(M[pe]=L,M[q]=P,pe=q);else if(K<p&&0>d(oe,P))M[pe]=oe,M[K]=P,pe=K;else break e}}return H}function d(M,H){var P=M.sortIndex-H.sortIndex;return P!==0?P:M.id-H.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var g=performance;u.unstable_now=function(){return g.now()}}else{var E=Date,x=E.now();u.unstable_now=function(){return E.now()-x}}var v=[],h=[],R=1,U=null,_=3,Y=!1,G=!1,V=!1,Z=!1,j=typeof setTimeout=="function"?setTimeout:null,X=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function re(M){for(var H=f(h);H!==null;){if(H.callback===null)o(h);else if(H.startTime<=M)o(h),H.sortIndex=H.expirationTime,s(v,H);else break;H=f(h)}}function $(M){if(V=!1,re(M),!G)if(f(v)!==null)G=!0,Me||(Me=!0,Xe());else{var H=f(h);H!==null&&ke($,H.startTime-M)}}var Me=!1,Ce=-1,De=5,be=-1;function Fe(){return Z?!0:!(u.unstable_now()-be<De)}function dt(){if(Z=!1,Me){var M=u.unstable_now();be=M;var H=!0;try{e:{G=!1,V&&(V=!1,X(Ce),Ce=-1),Y=!0;var P=_;try{t:{for(re(M),U=f(v);U!==null&&!(U.expirationTime>M&&Fe());){var pe=U.callback;if(typeof pe=="function"){U.callback=null,_=U.priorityLevel;var p=pe(U.expirationTime<=M);if(M=u.unstable_now(),typeof p=="function"){U.callback=p,re(M),H=!0;break t}U===f(v)&&o(v),re(M)}else o(v);U=f(v)}if(U!==null)H=!0;else{var B=f(h);B!==null&&ke($,B.startTime-M),H=!1}}break e}finally{U=null,_=P,Y=!1}H=void 0}}finally{H?Xe():Me=!1}}}var Xe;if(typeof I=="function")Xe=function(){I(dt)};else if(typeof MessageChannel<"u"){var xn=new MessageChannel,Rn=xn.port2;xn.port1.onmessage=dt,Xe=function(){Rn.postMessage(null)}}else Xe=function(){j(dt,0)};function ke(M,H){Ce=j(function(){M(u.unstable_now())},H)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(M){M.callback=null},u.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):De=0<M?Math.floor(1e3/M):5},u.unstable_getCurrentPriorityLevel=function(){return _},u.unstable_next=function(M){switch(_){case 1:case 2:case 3:var H=3;break;default:H=_}var P=_;_=H;try{return M()}finally{_=P}},u.unstable_requestPaint=function(){Z=!0},u.unstable_runWithPriority=function(M,H){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var P=_;_=M;try{return H()}finally{_=P}},u.unstable_scheduleCallback=function(M,H,P){var pe=u.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?pe+P:pe):P=pe,M){case 1:var p=-1;break;case 2:p=250;break;case 5:p=1073741823;break;case 4:p=1e4;break;default:p=5e3}return p=P+p,M={id:R++,callback:H,priorityLevel:M,startTime:P,expirationTime:p,sortIndex:-1},P>pe?(M.sortIndex=P,s(h,M),f(v)===null&&M===f(h)&&(V?(X(Ce),Ce=-1):V=!0,ke($,P-pe))):(M.sortIndex=p,s(v,M),G||Y||(G=!0,Me||(Me=!0,Xe()))),M},u.unstable_shouldYield=Fe,u.unstable_wrapCallback=function(M){var H=_;return function(){var P=_;_=H;try{return M.apply(this,arguments)}finally{_=P}}}}(Do)),Do}var Yd;function Fg(){return Yd||(Yd=1,Ro.exports=Kg()),Ro.exports}var _o={exports:{}},te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vd;function Jg(){if(Vd)return te;Vd=1;var u=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),E=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),U=Symbol.iterator;function _(p){return p===null||typeof p!="object"?null:(p=U&&p[U]||p["@@iterator"],typeof p=="function"?p:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,V={};function Z(p,B,q){this.props=p,this.context=B,this.refs=V,this.updater=q||Y}Z.prototype.isReactComponent={},Z.prototype.setState=function(p,B){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,B,"setState")},Z.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function j(){}j.prototype=Z.prototype;function X(p,B,q){this.props=p,this.context=B,this.refs=V,this.updater=q||Y}var I=X.prototype=new j;I.constructor=X,G(I,Z.prototype),I.isPureReactComponent=!0;var re=Array.isArray,$={H:null,A:null,T:null,S:null,V:null},Me=Object.prototype.hasOwnProperty;function Ce(p,B,q,L,K,oe){return q=oe.ref,{$$typeof:u,type:p,key:B,ref:q!==void 0?q:null,props:oe}}function De(p,B){return Ce(p.type,B,void 0,void 0,void 0,p.props)}function be(p){return typeof p=="object"&&p!==null&&p.$$typeof===u}function Fe(p){var B={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(q){return B[q]})}var dt=/\/+/g;function Xe(p,B){return typeof p=="object"&&p!==null&&p.key!=null?Fe(""+p.key):B.toString(36)}function xn(){}function Rn(p){switch(p.status){case"fulfilled":return p.value;case"rejected":throw p.reason;default:switch(typeof p.status=="string"?p.then(xn,xn):(p.status="pending",p.then(function(B){p.status==="pending"&&(p.status="fulfilled",p.value=B)},function(B){p.status==="pending"&&(p.status="rejected",p.reason=B)})),p.status){case"fulfilled":return p.value;case"rejected":throw p.reason}}throw p}function ke(p,B,q,L,K){var oe=typeof p;(oe==="undefined"||oe==="boolean")&&(p=null);var ee=!1;if(p===null)ee=!0;else switch(oe){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(p.$$typeof){case u:case s:ee=!0;break;case R:return ee=p._init,ke(ee(p._payload),B,q,L,K)}}if(ee)return K=K(p),ee=L===""?"."+Xe(p,0):L,re(K)?(q="",ee!=null&&(q=ee.replace(dt,"$&/")+"/"),ke(K,B,q,"",function($t){return $t})):K!=null&&(be(K)&&(K=De(K,q+(K.key==null||p&&p.key===K.key?"":(""+K.key).replace(dt,"$&/")+"/")+ee)),B.push(K)),1;ee=0;var nt=L===""?".":L+":";if(re(p))for(var Se=0;Se<p.length;Se++)L=p[Se],oe=nt+Xe(L,Se),ee+=ke(L,B,q,oe,K);else if(Se=_(p),typeof Se=="function")for(p=Se.call(p),Se=0;!(L=p.next()).done;)L=L.value,oe=nt+Xe(L,Se++),ee+=ke(L,B,q,oe,K);else if(oe==="object"){if(typeof p.then=="function")return ke(Rn(p),B,q,L,K);throw B=String(p),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return ee}function M(p,B,q){if(p==null)return p;var L=[],K=0;return ke(p,L,"","",function(oe){return B.call(q,oe,K++)}),L}function H(p){if(p._status===-1){var B=p._result;B=B(),B.then(function(q){(p._status===0||p._status===-1)&&(p._status=1,p._result=q)},function(q){(p._status===0||p._status===-1)&&(p._status=2,p._result=q)}),p._status===-1&&(p._status=0,p._result=B)}if(p._status===1)return p._result.default;throw p._result}var P=typeof reportError=="function"?reportError:function(p){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof p=="object"&&p!==null&&typeof p.message=="string"?String(p.message):String(p),error:p});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",p);return}console.error(p)};function pe(){}return te.Children={map:M,forEach:function(p,B,q){M(p,function(){B.apply(this,arguments)},q)},count:function(p){var B=0;return M(p,function(){B++}),B},toArray:function(p){return M(p,function(B){return B})||[]},only:function(p){if(!be(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},te.Component=Z,te.Fragment=f,te.Profiler=d,te.PureComponent=X,te.StrictMode=o,te.Suspense=v,te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,te.__COMPILER_RUNTIME={__proto__:null,c:function(p){return $.H.useMemoCache(p)}},te.cache=function(p){return function(){return p.apply(null,arguments)}},te.cloneElement=function(p,B,q){if(p==null)throw Error("The argument must be a React element, but you passed "+p+".");var L=G({},p.props),K=p.key,oe=void 0;if(B!=null)for(ee in B.ref!==void 0&&(oe=void 0),B.key!==void 0&&(K=""+B.key),B)!Me.call(B,ee)||ee==="key"||ee==="__self"||ee==="__source"||ee==="ref"&&B.ref===void 0||(L[ee]=B[ee]);var ee=arguments.length-2;if(ee===1)L.children=q;else if(1<ee){for(var nt=Array(ee),Se=0;Se<ee;Se++)nt[Se]=arguments[Se+2];L.children=nt}return Ce(p.type,K,void 0,void 0,oe,L)},te.createContext=function(p){return p={$$typeof:E,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null},p.Provider=p,p.Consumer={$$typeof:g,_context:p},p},te.createElement=function(p,B,q){var L,K={},oe=null;if(B!=null)for(L in B.key!==void 0&&(oe=""+B.key),B)Me.call(B,L)&&L!=="key"&&L!=="__self"&&L!=="__source"&&(K[L]=B[L]);var ee=arguments.length-2;if(ee===1)K.children=q;else if(1<ee){for(var nt=Array(ee),Se=0;Se<ee;Se++)nt[Se]=arguments[Se+2];K.children=nt}if(p&&p.defaultProps)for(L in ee=p.defaultProps,ee)K[L]===void 0&&(K[L]=ee[L]);return Ce(p,oe,void 0,void 0,null,K)},te.createRef=function(){return{current:null}},te.forwardRef=function(p){return{$$typeof:x,render:p}},te.isValidElement=be,te.lazy=function(p){return{$$typeof:R,_payload:{_status:-1,_result:p},_init:H}},te.memo=function(p,B){return{$$typeof:h,type:p,compare:B===void 0?null:B}},te.startTransition=function(p){var B=$.T,q={};$.T=q;try{var L=p(),K=$.S;K!==null&&K(q,L),typeof L=="object"&&L!==null&&typeof L.then=="function"&&L.then(pe,P)}catch(oe){P(oe)}finally{$.T=B}},te.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},te.use=function(p){return $.H.use(p)},te.useActionState=function(p,B,q){return $.H.useActionState(p,B,q)},te.useCallback=function(p,B){return $.H.useCallback(p,B)},te.useContext=function(p){return $.H.useContext(p)},te.useDebugValue=function(){},te.useDeferredValue=function(p,B){return $.H.useDeferredValue(p,B)},te.useEffect=function(p,B,q){var L=$.H;if(typeof q=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return L.useEffect(p,B)},te.useId=function(){return $.H.useId()},te.useImperativeHandle=function(p,B,q){return $.H.useImperativeHandle(p,B,q)},te.useInsertionEffect=function(p,B){return $.H.useInsertionEffect(p,B)},te.useLayoutEffect=function(p,B){return $.H.useLayoutEffect(p,B)},te.useMemo=function(p,B){return $.H.useMemo(p,B)},te.useOptimistic=function(p,B){return $.H.useOptimistic(p,B)},te.useReducer=function(p,B,q){return $.H.useReducer(p,B,q)},te.useRef=function(p){return $.H.useRef(p)},te.useState=function(p){return $.H.useState(p)},te.useSyncExternalStore=function(p,B,q){return $.H.useSyncExternalStore(p,B,q)},te.useTransition=function(){return $.H.useTransition()},te.version="19.1.0",te}var Xd;function No(){return Xd||(Xd=1,_o.exports=Jg()),_o.exports}var wo={exports:{}},Ke={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kd;function Pg(){if(kd)return Ke;kd=1;var u=No();function s(v){var h="https://react.dev/errors/"+v;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)h+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+v+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var o={d:{f,r:function(){throw Error(s(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},d=Symbol.for("react.portal");function g(v,h,R){var U=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:U==null?null:""+U,children:v,containerInfo:h,implementation:R}}var E=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,h){if(v==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Ke.createPortal=function(v,h){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(s(299));return g(v,h,null,R)},Ke.flushSync=function(v){var h=E.T,R=o.p;try{if(E.T=null,o.p=2,v)return v()}finally{E.T=h,o.p=R,o.d.f()}},Ke.preconnect=function(v,h){typeof v=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,o.d.C(v,h))},Ke.prefetchDNS=function(v){typeof v=="string"&&o.d.D(v)},Ke.preinit=function(v,h){if(typeof v=="string"&&h&&typeof h.as=="string"){var R=h.as,U=x(R,h.crossOrigin),_=typeof h.integrity=="string"?h.integrity:void 0,Y=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;R==="style"?o.d.S(v,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:U,integrity:_,fetchPriority:Y}):R==="script"&&o.d.X(v,{crossOrigin:U,integrity:_,fetchPriority:Y,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ke.preinitModule=function(v,h){if(typeof v=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var R=x(h.as,h.crossOrigin);o.d.M(v,{crossOrigin:R,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&o.d.M(v)},Ke.preload=function(v,h){if(typeof v=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var R=h.as,U=x(R,h.crossOrigin);o.d.L(v,R,{crossOrigin:U,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ke.preloadModule=function(v,h){if(typeof v=="string")if(h){var R=x(h.as,h.crossOrigin);o.d.m(v,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:R,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else o.d.m(v)},Ke.requestFormReset=function(v){o.d.r(v)},Ke.unstable_batchedUpdates=function(v,h){return v(h)},Ke.useFormState=function(v,h,R){return E.H.useFormState(v,h,R)},Ke.useFormStatus=function(){return E.H.useHostTransitionStatus()},Ke.version="19.1.0",Ke}var Zd;function Wg(){if(Zd)return wo.exports;Zd=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(s){console.error(s)}}return u(),wo.exports=Pg(),wo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qd;function Ig(){if(Qd)return zl;Qd=1;var u=Fg(),s=No(),f=Wg();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function g(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function E(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(g(e)!==e)throw Error(o(188))}function v(e){var t=e.alternate;if(!t){if(t=g(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return x(l),e;if(i===a)return x(l),t;i=i.sibling}throw Error(o(188))}if(n.return!==a.return)n=l,a=i;else{for(var r=!1,c=l.child;c;){if(c===n){r=!0,n=l,a=i;break}if(c===a){r=!0,a=l,n=i;break}c=c.sibling}if(!r){for(c=i.child;c;){if(c===n){r=!0,n=i,a=l;break}if(c===a){r=!0,a=i,n=l;break}c=c.sibling}if(!r)throw Error(o(189))}}if(n.alternate!==a)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function h(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=h(e),t!==null)return t;e=e.sibling}return null}var R=Object.assign,U=Symbol.for("react.element"),_=Symbol.for("react.transitional.element"),Y=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),Z=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),X=Symbol.for("react.consumer"),I=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),Me=Symbol.for("react.suspense_list"),Ce=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),Fe=Symbol.for("react.memo_cache_sentinel"),dt=Symbol.iterator;function Xe(e){return e===null||typeof e!="object"?null:(e=dt&&e[dt]||e["@@iterator"],typeof e=="function"?e:null)}var xn=Symbol.for("react.client.reference");function Rn(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===xn?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case Z:return"Profiler";case V:return"StrictMode";case $:return"Suspense";case Me:return"SuspenseList";case be:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Y:return"Portal";case I:return(e.displayName||"Context")+".Provider";case X:return(e._context.displayName||"Context")+".Consumer";case re:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ce:return t=e.displayName||null,t!==null?t:Rn(e.type)||"Memo";case De:t=e._payload,e=e._init;try{return Rn(e(t))}catch{}}return null}var ke=Array.isArray,M=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},pe=[],p=-1;function B(e){return{current:e}}function q(e){0>p||(e.current=pe[p],pe[p]=null,p--)}function L(e,t){p++,pe[p]=e.current,e.current=t}var K=B(null),oe=B(null),ee=B(null),nt=B(null);function Se(e,t){switch(L(ee,t),L(oe,e),L(K,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dd(t),e=hd(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}q(K),L(K,e)}function $t(){q(K),q(oe),q(ee)}function ou(e){e.memoizedState!==null&&L(nt,e);var t=K.current,n=hd(t,e.type);t!==n&&(L(oe,e),L(K,n))}function ql(e){oe.current===e&&(q(K),q(oe)),nt.current===e&&(q(nt),xl._currentValue=P)}var cu=Object.prototype.hasOwnProperty,su=u.unstable_scheduleCallback,fu=u.unstable_cancelCallback,Th=u.unstable_shouldYield,Ch=u.unstable_requestPaint,_t=u.unstable_now,xh=u.unstable_getCurrentPriorityLevel,Zo=u.unstable_ImmediatePriority,Qo=u.unstable_UserBlockingPriority,Yl=u.unstable_NormalPriority,Rh=u.unstable_LowPriority,Ko=u.unstable_IdlePriority,Dh=u.log,_h=u.unstable_setDisableYieldValue,Oa=null,at=null;function en(e){if(typeof Dh=="function"&&_h(e),at&&typeof at.setStrictMode=="function")try{at.setStrictMode(Oa,e)}catch{}}var lt=Math.clz32?Math.clz32:zh,wh=Math.log,Mh=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(wh(e)/Mh|0)|0}var Vl=256,Xl=4194304;function Dn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function kl(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?l=Dn(a):(r&=c,r!==0?l=Dn(r):n||(n=c&~e,n!==0&&(l=Dn(n))))):(c=a&~i,c!==0?l=Dn(c):r!==0?l=Dn(r):n||(n=a&~e,n!==0&&(l=Dn(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function Na(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Uh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fo(){var e=Vl;return Vl<<=1,(Vl&4194048)===0&&(Vl=256),e}function Jo(){var e=Xl;return Xl<<=1,(Xl&62914560)===0&&(Xl=4194304),e}function du(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ba(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Oh(e,t,n,a,l,i){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,m=e.expirationTimes,A=e.hiddenUpdates;for(n=r&~n;0<n;){var w=31-lt(n),N=1<<w;c[w]=0,m[w]=-1;var T=A[w];if(T!==null)for(A[w]=null,w=0;w<T.length;w++){var C=T[w];C!==null&&(C.lane&=-536870913)}n&=~N}a!==0&&Po(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(r&~t))}function Po(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-lt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&4194090}function Wo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-lt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function hu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function mu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Io(){var e=H.p;return e!==0?e:(e=window.event,e===void 0?32:Ud(e.type))}function Nh(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var tn=Math.random().toString(36).slice(2),Ze="__reactFiber$"+tn,We="__reactProps$"+tn,Qn="__reactContainer$"+tn,gu="__reactEvents$"+tn,Bh="__reactListeners$"+tn,Gh="__reactHandles$"+tn,$o="__reactResources$"+tn,Ga="__reactMarker$"+tn;function pu(e){delete e[Ze],delete e[We],delete e[gu],delete e[Bh],delete e[Gh]}function Kn(e){var t=e[Ze];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qn]||n[Ze]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=yd(e);e!==null;){if(n=e[Ze])return n;e=yd(e)}return t}e=n,n=e.parentNode}return null}function Fn(e){if(e=e[Ze]||e[Qn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function ja(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function Jn(e){var t=e[$o];return t||(t=e[$o]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ge(e){e[Ga]=!0}var ec=new Set,tc={};function _n(e,t){Pn(e,t),Pn(e+"Capture",t)}function Pn(e,t){for(tc[e]=t,e=0;e<t.length;e++)ec.add(t[e])}var jh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),nc={},ac={};function Lh(e){return cu.call(ac,e)?!0:cu.call(nc,e)?!1:jh.test(e)?ac[e]=!0:(nc[e]=!0,!1)}function Zl(e,t,n){if(Lh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Ql(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Nt(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}var yu,lc;function Wn(e){if(yu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);yu=t&&t[1]||"",lc=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yu+e+lc}var vu=!1;function bu(e,t){if(!e||vu)return"";vu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var N=function(){throw Error()};if(Object.defineProperty(N.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(N,[])}catch(C){var T=C}Reflect.construct(e,[],N)}else{try{N.call()}catch(C){T=C}e.call(N.prototype)}}else{try{throw Error()}catch(C){T=C}(N=e())&&typeof N.catch=="function"&&N.catch(function(){})}}catch(C){if(C&&T&&typeof C.stack=="string")return[C.stack,T.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),r=i[0],c=i[1];if(r&&c){var m=r.split(`
`),A=c.split(`
`);for(l=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;l<A.length&&!A[l].includes("DetermineComponentFrameRoot");)l++;if(a===m.length||l===A.length)for(a=m.length-1,l=A.length-1;1<=a&&0<=l&&m[a]!==A[l];)l--;for(;1<=a&&0<=l;a--,l--)if(m[a]!==A[l]){if(a!==1||l!==1)do if(a--,l--,0>l||m[a]!==A[l]){var w=`
`+m[a].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=a&&0<=l);break}}}finally{vu=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Wn(n):""}function Hh(e){switch(e.tag){case 26:case 27:case 5:return Wn(e.type);case 16:return Wn("Lazy");case 13:return Wn("Suspense");case 19:return Wn("SuspenseList");case 0:case 15:return bu(e.type,!1);case 11:return bu(e.type.render,!1);case 1:return bu(e.type,!0);case 31:return Wn("Activity");default:return""}}function ic(e){try{var t="";do t+=Hh(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ht(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function uc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qh(e){var t=uc(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(r){a=""+r,i.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Kl(e){e._valueTracker||(e._valueTracker=qh(e))}function rc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=uc(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Fl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Yh=/[\n"\\]/g;function mt(e){return e.replace(Yh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Su(e,t,n,a,l,i,r,c){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ht(t)):e.value!==""+ht(t)&&(e.value=""+ht(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Eu(e,r,ht(t)):n!=null?Eu(e,r,ht(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+ht(c):e.removeAttribute("name")}function oc(e,t,n,a,l,i,r,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;n=n!=null?""+ht(n):"",t=t!=null?""+ht(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function Eu(e,t,n){t==="number"&&Fl(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function In(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+ht(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function cc(e,t,n){if(t!=null&&(t=""+ht(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ht(n):""}function sc(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(o(92));if(ke(a)){if(1<a.length)throw Error(o(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=ht(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a)}function $n(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Vh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fc(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Vh.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function dc(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&fc(e,l,a)}else for(var i in t)t.hasOwnProperty(i)&&fc(e,i,t[i])}function Au(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),kh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jl(e){return kh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Tu=null;function Cu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ea=null,ta=null;function hc(e){var t=Fn(e);if(t&&(e=t.stateNode)){var n=e[We]||null;e:switch(e=t.stateNode,t.type){case"input":if(Su(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+mt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[We]||null;if(!l)throw Error(o(90));Su(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&rc(a)}break e;case"textarea":cc(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&In(e,!!n.multiple,t,!1)}}}var xu=!1;function mc(e,t,n){if(xu)return e(t,n);xu=!0;try{var a=e(t);return a}finally{if(xu=!1,(ea!==null||ta!==null)&&(Ni(),ea&&(t=ea,e=ta,ta=ea=null,hc(t),e)))for(t=0;t<e.length;t++)hc(e[t])}}function La(e,t){var n=e.stateNode;if(n===null)return null;var a=n[We]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var Bt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ru=!1;if(Bt)try{var Ha={};Object.defineProperty(Ha,"passive",{get:function(){Ru=!0}}),window.addEventListener("test",Ha,Ha),window.removeEventListener("test",Ha,Ha)}catch{Ru=!1}var nn=null,Du=null,Pl=null;function gc(){if(Pl)return Pl;var e,t=Du,n=t.length,a,l="value"in nn?nn.value:nn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===l[i-a];a++);return Pl=l.slice(e,1<a?1-a:void 0)}function Wl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Il(){return!0}function pc(){return!1}function Ie(e){function t(n,a,l,i,r){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Il:pc,this.isPropagationStopped=pc,this}return R(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Il)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Il)},persist:function(){},isPersistent:Il}),t}var wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=Ie(wn),qa=R({},wn,{view:0,detail:0}),Zh=Ie(qa),_u,wu,Ya,ei=R({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ya&&(Ya&&e.type==="mousemove"?(_u=e.screenX-Ya.screenX,wu=e.screenY-Ya.screenY):wu=_u=0,Ya=e),_u)},movementY:function(e){return"movementY"in e?e.movementY:wu}}),yc=Ie(ei),Qh=R({},ei,{dataTransfer:0}),Kh=Ie(Qh),Fh=R({},qa,{relatedTarget:0}),Mu=Ie(Fh),Jh=R({},wn,{animationName:0,elapsedTime:0,pseudoElement:0}),Ph=Ie(Jh),Wh=R({},wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ih=Ie(Wh),$h=R({},wn,{data:0}),vc=Ie($h),em={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function am(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=nm[e])?!!t[e]:!1}function zu(){return am}var lm=R({},qa,{key:function(e){if(e.key){var t=em[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Wl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?tm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zu,charCode:function(e){return e.type==="keypress"?Wl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),im=Ie(lm),um=R({},ei,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bc=Ie(um),rm=R({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zu}),om=Ie(rm),cm=R({},wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sm=Ie(cm),fm=R({},ei,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dm=Ie(fm),hm=R({},wn,{newState:0,oldState:0}),mm=Ie(hm),gm=[9,13,27,32],Uu=Bt&&"CompositionEvent"in window,Va=null;Bt&&"documentMode"in document&&(Va=document.documentMode);var pm=Bt&&"TextEvent"in window&&!Va,Sc=Bt&&(!Uu||Va&&8<Va&&11>=Va),Ec=" ",Ac=!1;function Tc(e,t){switch(e){case"keyup":return gm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var na=!1;function ym(e,t){switch(e){case"compositionend":return Cc(t);case"keypress":return t.which!==32?null:(Ac=!0,Ec);case"textInput":return e=t.data,e===Ec&&Ac?null:e;default:return null}}function vm(e,t){if(na)return e==="compositionend"||!Uu&&Tc(e,t)?(e=gc(),Pl=Du=nn=null,na=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Sc&&t.locale!=="ko"?null:t.data;default:return null}}var bm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bm[e.type]:t==="textarea"}function Rc(e,t,n,a){ea?ta?ta.push(a):ta=[a]:ea=a,t=qi(t,"onChange"),0<t.length&&(n=new $l("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Xa=null,ka=null;function Sm(e){rd(e,0)}function ti(e){var t=ja(e);if(rc(t))return e}function Dc(e,t){if(e==="change")return t}var _c=!1;if(Bt){var Ou;if(Bt){var Nu="oninput"in document;if(!Nu){var wc=document.createElement("div");wc.setAttribute("oninput","return;"),Nu=typeof wc.oninput=="function"}Ou=Nu}else Ou=!1;_c=Ou&&(!document.documentMode||9<document.documentMode)}function Mc(){Xa&&(Xa.detachEvent("onpropertychange",zc),ka=Xa=null)}function zc(e){if(e.propertyName==="value"&&ti(ka)){var t=[];Rc(t,ka,e,Cu(e)),mc(Sm,t)}}function Em(e,t,n){e==="focusin"?(Mc(),Xa=t,ka=n,Xa.attachEvent("onpropertychange",zc)):e==="focusout"&&Mc()}function Am(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ti(ka)}function Tm(e,t){if(e==="click")return ti(t)}function Cm(e,t){if(e==="input"||e==="change")return ti(t)}function xm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var it=typeof Object.is=="function"?Object.is:xm;function Za(e,t){if(it(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!cu.call(t,l)||!it(e[l],t[l]))return!1}return!0}function Uc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Oc(e,t){var n=Uc(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Uc(n)}}function Nc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Fl(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fl(e.document)}return t}function Bu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Rm=Bt&&"documentMode"in document&&11>=document.documentMode,aa=null,Gu=null,Qa=null,ju=!1;function Gc(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ju||aa==null||aa!==Fl(a)||(a=aa,"selectionStart"in a&&Bu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Qa&&Za(Qa,a)||(Qa=a,a=qi(Gu,"onSelect"),0<a.length&&(t=new $l("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=aa)))}function Mn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var la={animationend:Mn("Animation","AnimationEnd"),animationiteration:Mn("Animation","AnimationIteration"),animationstart:Mn("Animation","AnimationStart"),transitionrun:Mn("Transition","TransitionRun"),transitionstart:Mn("Transition","TransitionStart"),transitioncancel:Mn("Transition","TransitionCancel"),transitionend:Mn("Transition","TransitionEnd")},Lu={},jc={};Bt&&(jc=document.createElement("div").style,"AnimationEvent"in window||(delete la.animationend.animation,delete la.animationiteration.animation,delete la.animationstart.animation),"TransitionEvent"in window||delete la.transitionend.transition);function zn(e){if(Lu[e])return Lu[e];if(!la[e])return e;var t=la[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in jc)return Lu[e]=t[n];return e}var Lc=zn("animationend"),Hc=zn("animationiteration"),qc=zn("animationstart"),Dm=zn("transitionrun"),_m=zn("transitionstart"),wm=zn("transitioncancel"),Yc=zn("transitionend"),Vc=new Map,Hu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hu.push("scrollEnd");function Tt(e,t){Vc.set(e,t),_n(t,[e])}var Xc=new WeakMap;function gt(e,t){if(typeof e=="object"&&e!==null){var n=Xc.get(e);return n!==void 0?n:(t={value:e,source:t,stack:ic(t)},Xc.set(e,t),t)}return{value:e,source:t,stack:ic(t)}}var pt=[],ia=0,qu=0;function ni(){for(var e=ia,t=qu=ia=0;t<e;){var n=pt[t];pt[t++]=null;var a=pt[t];pt[t++]=null;var l=pt[t];pt[t++]=null;var i=pt[t];if(pt[t++]=null,a!==null&&l!==null){var r=a.pending;r===null?l.next=l:(l.next=r.next,r.next=l),a.pending=l}i!==0&&kc(n,l,i)}}function ai(e,t,n,a){pt[ia++]=e,pt[ia++]=t,pt[ia++]=n,pt[ia++]=a,qu|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Yu(e,t,n,a){return ai(e,t,n,a),li(e)}function ua(e,t){return ai(e,null,null,t),li(e)}function kc(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-lt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function li(e){if(50<yl)throw yl=0,Kr=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ra={};function Mm(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,n,a){return new Mm(e,t,n,a)}function Vu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gt(e,t){var n=e.alternate;return n===null?(n=ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Zc(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ii(e,t,n,a,l,i){var r=0;if(a=e,typeof e=="function")Vu(e)&&(r=1);else if(typeof e=="string")r=Ug(e,n,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case be:return e=ut(31,n,t,l),e.elementType=be,e.lanes=i,e;case G:return Un(n.children,l,i,t);case V:r=8,l|=24;break;case Z:return e=ut(12,n,t,l|2),e.elementType=Z,e.lanes=i,e;case $:return e=ut(13,n,t,l),e.elementType=$,e.lanes=i,e;case Me:return e=ut(19,n,t,l),e.elementType=Me,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case j:case I:r=10;break e;case X:r=9;break e;case re:r=11;break e;case Ce:r=14;break e;case De:r=16,a=null;break e}r=29,n=Error(o(130,e===null?"null":typeof e,"")),a=null}return t=ut(r,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function Un(e,t,n,a){return e=ut(7,e,a,t),e.lanes=n,e}function Xu(e,t,n){return e=ut(6,e,null,t),e.lanes=n,e}function ku(e,t,n){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var oa=[],ca=0,ui=null,ri=0,yt=[],vt=0,On=null,jt=1,Lt="";function Nn(e,t){oa[ca++]=ri,oa[ca++]=ui,ui=e,ri=t}function Qc(e,t,n){yt[vt++]=jt,yt[vt++]=Lt,yt[vt++]=On,On=e;var a=jt;e=Lt;var l=32-lt(a)-1;a&=~(1<<l),n+=1;var i=32-lt(t)+l;if(30<i){var r=l-l%5;i=(a&(1<<r)-1).toString(32),a>>=r,l-=r,jt=1<<32-lt(t)+l|n<<l|a,Lt=i+e}else jt=1<<i|n<<l|a,Lt=e}function Zu(e){e.return!==null&&(Nn(e,1),Qc(e,1,0))}function Qu(e){for(;e===ui;)ui=oa[--ca],oa[ca]=null,ri=oa[--ca],oa[ca]=null;for(;e===On;)On=yt[--vt],yt[vt]=null,Lt=yt[--vt],yt[vt]=null,jt=yt[--vt],yt[vt]=null}var Je=null,xe=null,se=!1,Bn=null,wt=!1,Ku=Error(o(519));function Gn(e){var t=Error(o(418,""));throw Ja(gt(t,e)),Ku}function Kc(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Ze]=e,t[We]=a,n){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(n=0;n<bl.length;n++)ie(bl[n],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),oc(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0),Kl(t);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),sc(t,a.value,a.defaultValue,a.children),Kl(t)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||fd(t.textContent,n)?(a.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),a.onScroll!=null&&ie("scroll",t),a.onScrollEnd!=null&&ie("scrollend",t),a.onClick!=null&&(t.onclick=Yi),t=!0):t=!1,t||Gn(e)}function Fc(e){for(Je=e.return;Je;)switch(Je.tag){case 5:case 13:wt=!1;return;case 27:case 3:wt=!0;return;default:Je=Je.return}}function Ka(e){if(e!==Je)return!1;if(!se)return Fc(e),se=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||co(e.type,e.memoizedProps)),n=!n),n&&xe&&Gn(e),Fc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){xe=xt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}xe=null}}else t===27?(t=xe,bn(e.type)?(e=mo,mo=null,xe=e):xe=t):xe=Je?xt(e.stateNode.nextSibling):null;return!0}function Fa(){xe=Je=null,se=!1}function Jc(){var e=Bn;return e!==null&&(tt===null?tt=e:tt.push.apply(tt,e),Bn=null),e}function Ja(e){Bn===null?Bn=[e]:Bn.push(e)}var Fu=B(null),jn=null,Ht=null;function an(e,t,n){L(Fu,t._currentValue),t._currentValue=n}function qt(e){e._currentValue=Fu.current,q(Fu)}function Ju(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Pu(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var r=l.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=l;for(var m=0;m<t.length;m++)if(c.context===t[m]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Ju(i.return,n,e),a||(r=null);break e}i=c.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(o(341));r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),Ju(r,n,e),r=null}else r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===e){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function Pa(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(o(387));if(r=r.memoizedProps,r!==null){var c=l.type;it(l.pendingProps.value,r.value)||(e!==null?e.push(c):e=[c])}}else if(l===nt.current){if(r=l.alternate,r===null)throw Error(o(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(xl):e=[xl])}l=l.return}e!==null&&Pu(t,e,n,a),t.flags|=262144}function oi(e){for(e=e.firstContext;e!==null;){if(!it(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ln(e){jn=e,Ht=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qe(e){return Pc(jn,e)}function ci(e,t){return jn===null&&Ln(e),Pc(e,t)}function Pc(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ht===null){if(e===null)throw Error(o(308));Ht=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ht=Ht.next=t;return n}var zm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Um=u.unstable_scheduleCallback,Om=u.unstable_NormalPriority,Ne={$$typeof:I,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wu(){return{controller:new zm,data:new Map,refCount:0}}function Wa(e){e.refCount--,e.refCount===0&&Um(Om,function(){e.controller.abort()})}var Ia=null,Iu=0,sa=0,fa=null;function Nm(e,t){if(Ia===null){var n=Ia=[];Iu=0,sa=eo(),fa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Iu++,t.then(Wc,Wc),t}function Wc(){if(--Iu===0&&Ia!==null){fa!==null&&(fa.status="fulfilled");var e=Ia;Ia=null,sa=0,fa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Bm(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Ic=M.S;M.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Nm(e,t),Ic!==null&&Ic(e,t)};var Hn=B(null);function $u(){var e=Hn.current;return e!==null?e:ve.pooledCache}function si(e,t){t===null?L(Hn,Hn.current):L(Hn,t.pool)}function $c(){var e=$u();return e===null?null:{parent:Ne._currentValue,pool:e}}var $a=Error(o(460)),es=Error(o(474)),fi=Error(o(542)),er={then:function(){}};function ts(e){return e=e.status,e==="fulfilled"||e==="rejected"}function di(){}function ns(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(di,di),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ls(e),e;default:if(typeof t.status=="string")t.then(di,di);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ls(e),e}throw el=t,$a}}var el=null;function as(){if(el===null)throw Error(o(459));var e=el;return el=null,e}function ls(e){if(e===$a||e===fi)throw Error(o(483))}var ln=!1;function tr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function un(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function rn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(fe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=li(e),kc(e,null,n),t}return ai(e,a,t,n),li(e)}function tl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Wo(e,n)}}function ar(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=r:i=i.next=r,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var lr=!1;function nl(){if(lr){var e=fa;if(e!==null)throw e}}function al(e,t,n,a){lr=!1;var l=e.updateQueue;ln=!1;var i=l.firstBaseUpdate,r=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var m=c,A=m.next;m.next=null,r===null?i=A:r.next=A,r=m;var w=e.alternate;w!==null&&(w=w.updateQueue,c=w.lastBaseUpdate,c!==r&&(c===null?w.firstBaseUpdate=A:c.next=A,w.lastBaseUpdate=m))}if(i!==null){var N=l.baseState;r=0,w=A=m=null,c=i;do{var T=c.lane&-536870913,C=T!==c.lane;if(C?(ue&T)===T:(a&T)===T){T!==0&&T===sa&&(lr=!0),w!==null&&(w=w.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var W=e,F=c;T=t;var ge=n;switch(F.tag){case 1:if(W=F.payload,typeof W=="function"){N=W.call(ge,N,T);break e}N=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=F.payload,T=typeof W=="function"?W.call(ge,N,T):W,T==null)break e;N=R({},N,T);break e;case 2:ln=!0}}T=c.callback,T!==null&&(e.flags|=64,C&&(e.flags|=8192),C=l.callbacks,C===null?l.callbacks=[T]:C.push(T))}else C={lane:T,tag:c.tag,payload:c.payload,callback:c.callback,next:null},w===null?(A=w=C,m=N):w=w.next=C,r|=T;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;C=c,c=C.next,C.next=null,l.lastBaseUpdate=C,l.shared.pending=null}}while(!0);w===null&&(m=N),l.baseState=m,l.firstBaseUpdate=A,l.lastBaseUpdate=w,i===null&&(l.shared.lanes=0),gn|=r,e.lanes=r,e.memoizedState=N}}function is(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function us(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)is(n[e],t)}var da=B(null),hi=B(0);function rs(e,t){e=Kt,L(hi,e),L(da,t),Kt=e|t.baseLanes}function ir(){L(hi,Kt),L(da,da.current)}function ur(){Kt=hi.current,q(da),q(hi)}var on=0,ne=null,he=null,ze=null,mi=!1,ha=!1,qn=!1,gi=0,ll=0,ma=null,Gm=0;function _e(){throw Error(o(321))}function rr(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!it(e[n],t[n]))return!1;return!0}function or(e,t,n,a,l,i){return on=i,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?ks:Zs,qn=!1,i=n(a,l),qn=!1,ha&&(i=cs(t,n,a,l)),os(e),i}function os(e){M.H=Ei;var t=he!==null&&he.next!==null;if(on=0,ze=he=ne=null,mi=!1,ll=0,ma=null,t)throw Error(o(300));e===null||je||(e=e.dependencies,e!==null&&oi(e)&&(je=!0))}function cs(e,t,n,a){ne=e;var l=0;do{if(ha&&(ma=null),ll=0,ha=!1,25<=l)throw Error(o(301));if(l+=1,ze=he=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}M.H=Xm,i=t(n,a)}while(ha);return i}function jm(){var e=M.H,t=e.useState()[0];return t=typeof t.then=="function"?il(t):t,e=e.useState()[0],(he!==null?he.memoizedState:null)!==e&&(ne.flags|=1024),t}function cr(){var e=gi!==0;return gi=0,e}function sr(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function fr(e){if(mi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mi=!1}on=0,ze=he=ne=null,ha=!1,ll=gi=0,ma=null}function $e(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ne.memoizedState=ze=e:ze=ze.next=e,ze}function Ue(){if(he===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=he.next;var t=ze===null?ne.memoizedState:ze.next;if(t!==null)ze=t,he=e;else{if(e===null)throw ne.alternate===null?Error(o(467)):Error(o(310));he=e,e={memoizedState:he.memoizedState,baseState:he.baseState,baseQueue:he.baseQueue,queue:he.queue,next:null},ze===null?ne.memoizedState=ze=e:ze=ze.next=e}return ze}function dr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function il(e){var t=ll;return ll+=1,ma===null&&(ma=[]),e=ns(ma,e,t),t=ne,(ze===null?t.memoizedState:ze.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?ks:Zs),e}function pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return il(e);if(e.$$typeof===I)return Qe(e)}throw Error(o(438,String(e)))}function hr(e){var t=null,n=ne.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ne.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=dr(),ne.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Fe;return t.index++,n}function Yt(e,t){return typeof t=="function"?t(e):t}function yi(e){var t=Ue();return mr(t,he,e)}function mr(e,t,n){var a=e.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var r=l.next;l.next=i.next,i.next=r}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var c=r=null,m=null,A=t,w=!1;do{var N=A.lane&-536870913;if(N!==A.lane?(ue&N)===N:(on&N)===N){var T=A.revertLane;if(T===0)m!==null&&(m=m.next={lane:0,revertLane:0,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null}),N===sa&&(w=!0);else if((on&T)===T){A=A.next,T===sa&&(w=!0);continue}else N={lane:0,revertLane:A.revertLane,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},m===null?(c=m=N,r=i):m=m.next=N,ne.lanes|=T,gn|=T;N=A.action,qn&&n(i,N),i=A.hasEagerState?A.eagerState:n(i,N)}else T={lane:N,revertLane:A.revertLane,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null},m===null?(c=m=T,r=i):m=m.next=T,ne.lanes|=N,gn|=N;A=A.next}while(A!==null&&A!==t);if(m===null?r=i:m.next=c,!it(i,e.memoizedState)&&(je=!0,w&&(n=fa,n!==null)))throw n;e.memoizedState=i,e.baseState=r,e.baseQueue=m,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function gr(e){var t=Ue(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var r=l=l.next;do i=e(i,r.action),r=r.next;while(r!==l);it(i,t.memoizedState)||(je=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function ss(e,t,n){var a=ne,l=Ue(),i=se;if(i){if(n===void 0)throw Error(o(407));n=n()}else n=t();var r=!it((he||l).memoizedState,n);r&&(l.memoizedState=n,je=!0),l=l.queue;var c=hs.bind(null,a,l,e);if(ul(2048,8,c,[e]),l.getSnapshot!==t||r||ze!==null&&ze.memoizedState.tag&1){if(a.flags|=2048,ga(9,vi(),ds.bind(null,a,l,n,t),null),ve===null)throw Error(o(349));i||(on&124)!==0||fs(a,t,n)}return n}function fs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ne.updateQueue,t===null?(t=dr(),ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ds(e,t,n,a){t.value=n,t.getSnapshot=a,ms(t)&&gs(e)}function hs(e,t,n){return n(function(){ms(t)&&gs(e)})}function ms(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!it(e,n)}catch{return!0}}function gs(e){var t=ua(e,2);t!==null&&ft(t,e,2)}function pr(e){var t=$e();if(typeof e=="function"){var n=e;if(e=n(),qn){en(!0);try{n()}finally{en(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:e},t}function ps(e,t,n,a){return e.baseState=n,mr(e,he,typeof a=="function"?a:Yt)}function Lm(e,t,n,a,l){if(Si(e))throw Error(o(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};M.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,ys(t,i)):(i.next=n.next,t.pending=n.next=i)}}function ys(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=M.T,r={};M.T=r;try{var c=n(l,a),m=M.S;m!==null&&m(r,c),vs(e,t,c)}catch(A){yr(e,t,A)}finally{M.T=i}}else try{i=n(l,a),vs(e,t,i)}catch(A){yr(e,t,A)}}function vs(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){bs(e,t,a)},function(a){return yr(e,t,a)}):bs(e,t,n)}function bs(e,t,n){t.status="fulfilled",t.value=n,Ss(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ys(e,n)))}function yr(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Ss(t),t=t.next;while(t!==a)}e.action=null}function Ss(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Es(e,t){return t}function As(e,t){if(se){var n=ve.formState;if(n!==null){e:{var a=ne;if(se){if(xe){t:{for(var l=xe,i=wt;l.nodeType!==8;){if(!i){l=null;break t}if(l=xt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){xe=xt(l.nextSibling),a=l.data==="F!";break e}}Gn(a)}a=!1}a&&(t=n[0])}}return n=$e(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Es,lastRenderedState:t},n.queue=a,n=Ys.bind(null,ne,a),a.dispatch=n,a=pr(!1),i=Ar.bind(null,ne,!1,a.queue),a=$e(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=Lm.bind(null,ne,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Ts(e){var t=Ue();return Cs(t,he,e)}function Cs(e,t,n){if(t=mr(e,t,Es)[0],e=yi(Yt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=il(t)}catch(r){throw r===$a?fi:r}else a=t;t=Ue();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(ne.flags|=2048,ga(9,vi(),Hm.bind(null,l,n),null)),[a,i,e]}function Hm(e,t){e.action=t}function xs(e){var t=Ue(),n=he;if(n!==null)return Cs(t,n,e);Ue(),t=t.memoizedState,n=Ue();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ga(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ne.updateQueue,t===null&&(t=dr(),ne.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function vi(){return{destroy:void 0,resource:void 0}}function Rs(){return Ue().memoizedState}function bi(e,t,n,a){var l=$e();a=a===void 0?null:a,ne.flags|=e,l.memoizedState=ga(1|t,vi(),n,a)}function ul(e,t,n,a){var l=Ue();a=a===void 0?null:a;var i=l.memoizedState.inst;he!==null&&a!==null&&rr(a,he.memoizedState.deps)?l.memoizedState=ga(t,i,n,a):(ne.flags|=e,l.memoizedState=ga(1|t,i,n,a))}function Ds(e,t){bi(8390656,8,e,t)}function _s(e,t){ul(2048,8,e,t)}function ws(e,t){return ul(4,2,e,t)}function Ms(e,t){return ul(4,4,e,t)}function zs(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Us(e,t,n){n=n!=null?n.concat([e]):null,ul(4,4,zs.bind(null,t,e),n)}function vr(){}function Os(e,t){var n=Ue();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&rr(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Ns(e,t){var n=Ue();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&rr(t,a[1]))return a[0];if(a=e(),qn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a}function br(e,t,n){return n===void 0||(on&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=Lf(),ne.lanes|=e,gn|=e,n)}function Bs(e,t,n,a){return it(n,t)?n:da.current!==null?(e=br(e,n,a),it(e,t)||(je=!0),e):(on&42)===0?(je=!0,e.memoizedState=n):(e=Lf(),ne.lanes|=e,gn|=e,t)}function Gs(e,t,n,a,l){var i=H.p;H.p=i!==0&&8>i?i:8;var r=M.T,c={};M.T=c,Ar(e,!1,t,n);try{var m=l(),A=M.S;if(A!==null&&A(c,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=Bm(m,a);rl(e,t,w,st(e))}else rl(e,t,a,st(e))}catch(N){rl(e,t,{then:function(){},status:"rejected",reason:N},st())}finally{H.p=i,M.T=r}}function qm(){}function Sr(e,t,n,a){if(e.tag!==5)throw Error(o(476));var l=js(e).queue;Gs(e,l,t,P,n===null?qm:function(){return Ls(e),n(a)})}function js(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:P},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ls(e){var t=js(e).next.queue;rl(e,t,{},st())}function Er(){return Qe(xl)}function Hs(){return Ue().memoizedState}function qs(){return Ue().memoizedState}function Ym(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=st();e=un(n);var a=rn(t,e,n);a!==null&&(ft(a,t,n),tl(a,t,n)),t={cache:Wu()},e.payload=t;return}t=t.return}}function Vm(e,t,n){var a=st();n={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Si(e)?Vs(t,n):(n=Yu(e,t,n,a),n!==null&&(ft(n,e,a),Xs(n,t,a)))}function Ys(e,t,n){var a=st();rl(e,t,n,a)}function rl(e,t,n,a){var l={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Si(e))Vs(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var r=t.lastRenderedState,c=i(r,n);if(l.hasEagerState=!0,l.eagerState=c,it(c,r))return ai(e,t,l,0),ve===null&&ni(),!1}catch{}finally{}if(n=Yu(e,t,l,a),n!==null)return ft(n,e,a),Xs(n,t,a),!0}return!1}function Ar(e,t,n,a){if(a={lane:2,revertLane:eo(),action:a,hasEagerState:!1,eagerState:null,next:null},Si(e)){if(t)throw Error(o(479))}else t=Yu(e,n,a,2),t!==null&&ft(t,e,2)}function Si(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function Vs(e,t){ha=mi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Xs(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Wo(e,n)}}var Ei={readContext:Qe,use:pi,useCallback:_e,useContext:_e,useEffect:_e,useImperativeHandle:_e,useLayoutEffect:_e,useInsertionEffect:_e,useMemo:_e,useReducer:_e,useRef:_e,useState:_e,useDebugValue:_e,useDeferredValue:_e,useTransition:_e,useSyncExternalStore:_e,useId:_e,useHostTransitionStatus:_e,useFormState:_e,useActionState:_e,useOptimistic:_e,useMemoCache:_e,useCacheRefresh:_e},ks={readContext:Qe,use:pi,useCallback:function(e,t){return $e().memoizedState=[e,t===void 0?null:t],e},useContext:Qe,useEffect:Ds,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,bi(4194308,4,zs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return bi(4194308,4,e,t)},useInsertionEffect:function(e,t){bi(4,2,e,t)},useMemo:function(e,t){var n=$e();t=t===void 0?null:t;var a=e();if(qn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=$e();if(n!==void 0){var l=n(t);if(qn){en(!0);try{n(t)}finally{en(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Vm.bind(null,ne,e),[a.memoizedState,e]},useRef:function(e){var t=$e();return e={current:e},t.memoizedState=e},useState:function(e){e=pr(e);var t=e.queue,n=Ys.bind(null,ne,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vr,useDeferredValue:function(e,t){var n=$e();return br(n,e,t)},useTransition:function(){var e=pr(!1);return e=Gs.bind(null,ne,e.queue,!0,!1),$e().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ne,l=$e();if(se){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),ve===null)throw Error(o(349));(ue&124)!==0||fs(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Ds(hs.bind(null,a,i,e),[e]),a.flags|=2048,ga(9,vi(),ds.bind(null,a,i,n,t),null),n},useId:function(){var e=$e(),t=ve.identifierPrefix;if(se){var n=Lt,a=jt;n=(a&~(1<<32-lt(a)-1)).toString(32)+n,t="«"+t+"R"+n,n=gi++,0<n&&(t+="H"+n.toString(32)),t+="»"}else n=Gm++,t="«"+t+"r"+n.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Er,useFormState:As,useActionState:As,useOptimistic:function(e){var t=$e();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ar.bind(null,ne,!0,n),n.dispatch=t,[e,t]},useMemoCache:hr,useCacheRefresh:function(){return $e().memoizedState=Ym.bind(null,ne)}},Zs={readContext:Qe,use:pi,useCallback:Os,useContext:Qe,useEffect:_s,useImperativeHandle:Us,useInsertionEffect:ws,useLayoutEffect:Ms,useMemo:Ns,useReducer:yi,useRef:Rs,useState:function(){return yi(Yt)},useDebugValue:vr,useDeferredValue:function(e,t){var n=Ue();return Bs(n,he.memoizedState,e,t)},useTransition:function(){var e=yi(Yt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:il(e),t]},useSyncExternalStore:ss,useId:Hs,useHostTransitionStatus:Er,useFormState:Ts,useActionState:Ts,useOptimistic:function(e,t){var n=Ue();return ps(n,he,e,t)},useMemoCache:hr,useCacheRefresh:qs},Xm={readContext:Qe,use:pi,useCallback:Os,useContext:Qe,useEffect:_s,useImperativeHandle:Us,useInsertionEffect:ws,useLayoutEffect:Ms,useMemo:Ns,useReducer:gr,useRef:Rs,useState:function(){return gr(Yt)},useDebugValue:vr,useDeferredValue:function(e,t){var n=Ue();return he===null?br(n,e,t):Bs(n,he.memoizedState,e,t)},useTransition:function(){var e=gr(Yt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:il(e),t]},useSyncExternalStore:ss,useId:Hs,useHostTransitionStatus:Er,useFormState:xs,useActionState:xs,useOptimistic:function(e,t){var n=Ue();return he!==null?ps(n,he,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:hr,useCacheRefresh:qs},pa=null,ol=0;function Ai(e){var t=ol;return ol+=1,pa===null&&(pa=[]),ns(pa,e,t)}function cl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ti(e,t){throw t.$$typeof===U?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Qs(e){var t=e._init;return t(e._payload)}function Ks(e){function t(b,y){if(e){var S=b.deletions;S===null?(b.deletions=[y],b.flags|=16):S.push(y)}}function n(b,y){if(!e)return null;for(;y!==null;)t(b,y),y=y.sibling;return null}function a(b){for(var y=new Map;b!==null;)b.key!==null?y.set(b.key,b):y.set(b.index,b),b=b.sibling;return y}function l(b,y){return b=Gt(b,y),b.index=0,b.sibling=null,b}function i(b,y,S){return b.index=S,e?(S=b.alternate,S!==null?(S=S.index,S<y?(b.flags|=67108866,y):S):(b.flags|=67108866,y)):(b.flags|=1048576,y)}function r(b){return e&&b.alternate===null&&(b.flags|=67108866),b}function c(b,y,S,O){return y===null||y.tag!==6?(y=Xu(S,b.mode,O),y.return=b,y):(y=l(y,S),y.return=b,y)}function m(b,y,S,O){var k=S.type;return k===G?w(b,y,S.props.children,O,S.key):y!==null&&(y.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===De&&Qs(k)===y.type)?(y=l(y,S.props),cl(y,S),y.return=b,y):(y=ii(S.type,S.key,S.props,null,b.mode,O),cl(y,S),y.return=b,y)}function A(b,y,S,O){return y===null||y.tag!==4||y.stateNode.containerInfo!==S.containerInfo||y.stateNode.implementation!==S.implementation?(y=ku(S,b.mode,O),y.return=b,y):(y=l(y,S.children||[]),y.return=b,y)}function w(b,y,S,O,k){return y===null||y.tag!==7?(y=Un(S,b.mode,O,k),y.return=b,y):(y=l(y,S),y.return=b,y)}function N(b,y,S){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=Xu(""+y,b.mode,S),y.return=b,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _:return S=ii(y.type,y.key,y.props,null,b.mode,S),cl(S,y),S.return=b,S;case Y:return y=ku(y,b.mode,S),y.return=b,y;case De:var O=y._init;return y=O(y._payload),N(b,y,S)}if(ke(y)||Xe(y))return y=Un(y,b.mode,S,null),y.return=b,y;if(typeof y.then=="function")return N(b,Ai(y),S);if(y.$$typeof===I)return N(b,ci(b,y),S);Ti(b,y)}return null}function T(b,y,S,O){var k=y!==null?y.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return k!==null?null:c(b,y,""+S,O);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case _:return S.key===k?m(b,y,S,O):null;case Y:return S.key===k?A(b,y,S,O):null;case De:return k=S._init,S=k(S._payload),T(b,y,S,O)}if(ke(S)||Xe(S))return k!==null?null:w(b,y,S,O,null);if(typeof S.then=="function")return T(b,y,Ai(S),O);if(S.$$typeof===I)return T(b,y,ci(b,S),O);Ti(b,S)}return null}function C(b,y,S,O,k){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return b=b.get(S)||null,c(y,b,""+O,k);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case _:return b=b.get(O.key===null?S:O.key)||null,m(y,b,O,k);case Y:return b=b.get(O.key===null?S:O.key)||null,A(y,b,O,k);case De:var ae=O._init;return O=ae(O._payload),C(b,y,S,O,k)}if(ke(O)||Xe(O))return b=b.get(S)||null,w(y,b,O,k,null);if(typeof O.then=="function")return C(b,y,S,Ai(O),k);if(O.$$typeof===I)return C(b,y,S,ci(y,O),k);Ti(y,O)}return null}function W(b,y,S,O){for(var k=null,ae=null,Q=y,J=y=0,He=null;Q!==null&&J<S.length;J++){Q.index>J?(He=Q,Q=null):He=Q.sibling;var ce=T(b,Q,S[J],O);if(ce===null){Q===null&&(Q=He);break}e&&Q&&ce.alternate===null&&t(b,Q),y=i(ce,y,J),ae===null?k=ce:ae.sibling=ce,ae=ce,Q=He}if(J===S.length)return n(b,Q),se&&Nn(b,J),k;if(Q===null){for(;J<S.length;J++)Q=N(b,S[J],O),Q!==null&&(y=i(Q,y,J),ae===null?k=Q:ae.sibling=Q,ae=Q);return se&&Nn(b,J),k}for(Q=a(Q);J<S.length;J++)He=C(Q,b,J,S[J],O),He!==null&&(e&&He.alternate!==null&&Q.delete(He.key===null?J:He.key),y=i(He,y,J),ae===null?k=He:ae.sibling=He,ae=He);return e&&Q.forEach(function(Cn){return t(b,Cn)}),se&&Nn(b,J),k}function F(b,y,S,O){if(S==null)throw Error(o(151));for(var k=null,ae=null,Q=y,J=y=0,He=null,ce=S.next();Q!==null&&!ce.done;J++,ce=S.next()){Q.index>J?(He=Q,Q=null):He=Q.sibling;var Cn=T(b,Q,ce.value,O);if(Cn===null){Q===null&&(Q=He);break}e&&Q&&Cn.alternate===null&&t(b,Q),y=i(Cn,y,J),ae===null?k=Cn:ae.sibling=Cn,ae=Cn,Q=He}if(ce.done)return n(b,Q),se&&Nn(b,J),k;if(Q===null){for(;!ce.done;J++,ce=S.next())ce=N(b,ce.value,O),ce!==null&&(y=i(ce,y,J),ae===null?k=ce:ae.sibling=ce,ae=ce);return se&&Nn(b,J),k}for(Q=a(Q);!ce.done;J++,ce=S.next())ce=C(Q,b,J,ce.value,O),ce!==null&&(e&&ce.alternate!==null&&Q.delete(ce.key===null?J:ce.key),y=i(ce,y,J),ae===null?k=ce:ae.sibling=ce,ae=ce);return e&&Q.forEach(function(kg){return t(b,kg)}),se&&Nn(b,J),k}function ge(b,y,S,O){if(typeof S=="object"&&S!==null&&S.type===G&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case _:e:{for(var k=S.key;y!==null;){if(y.key===k){if(k=S.type,k===G){if(y.tag===7){n(b,y.sibling),O=l(y,S.props.children),O.return=b,b=O;break e}}else if(y.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===De&&Qs(k)===y.type){n(b,y.sibling),O=l(y,S.props),cl(O,S),O.return=b,b=O;break e}n(b,y);break}else t(b,y);y=y.sibling}S.type===G?(O=Un(S.props.children,b.mode,O,S.key),O.return=b,b=O):(O=ii(S.type,S.key,S.props,null,b.mode,O),cl(O,S),O.return=b,b=O)}return r(b);case Y:e:{for(k=S.key;y!==null;){if(y.key===k)if(y.tag===4&&y.stateNode.containerInfo===S.containerInfo&&y.stateNode.implementation===S.implementation){n(b,y.sibling),O=l(y,S.children||[]),O.return=b,b=O;break e}else{n(b,y);break}else t(b,y);y=y.sibling}O=ku(S,b.mode,O),O.return=b,b=O}return r(b);case De:return k=S._init,S=k(S._payload),ge(b,y,S,O)}if(ke(S))return W(b,y,S,O);if(Xe(S)){if(k=Xe(S),typeof k!="function")throw Error(o(150));return S=k.call(S),F(b,y,S,O)}if(typeof S.then=="function")return ge(b,y,Ai(S),O);if(S.$$typeof===I)return ge(b,y,ci(b,S),O);Ti(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,y!==null&&y.tag===6?(n(b,y.sibling),O=l(y,S),O.return=b,b=O):(n(b,y),O=Xu(S,b.mode,O),O.return=b,b=O),r(b)):n(b,y)}return function(b,y,S,O){try{ol=0;var k=ge(b,y,S,O);return pa=null,k}catch(Q){if(Q===$a||Q===fi)throw Q;var ae=ut(29,Q,null,b.mode);return ae.lanes=O,ae.return=b,ae}finally{}}}var ya=Ks(!0),Fs=Ks(!1),bt=B(null),Mt=null;function cn(e){var t=e.alternate;L(Be,Be.current&1),L(bt,e),Mt===null&&(t===null||da.current!==null||t.memoizedState!==null)&&(Mt=e)}function Js(e){if(e.tag===22){if(L(Be,Be.current),L(bt,e),Mt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Mt=e)}}else sn()}function sn(){L(Be,Be.current),L(bt,bt.current)}function Vt(e){q(bt),Mt===e&&(Mt=null),q(Be)}var Be=B(0);function Ci(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||ho(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Tr(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:R({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cr={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=st(),l=un(a);l.payload=t,n!=null&&(l.callback=n),t=rn(e,l,a),t!==null&&(ft(t,e,a),tl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=st(),l=un(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=rn(e,l,a),t!==null&&(ft(t,e,a),tl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=st(),a=un(n);a.tag=2,t!=null&&(a.callback=t),t=rn(e,a,n),t!==null&&(ft(t,e,n),tl(t,e,n))}};function Ps(e,t,n,a,l,i,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,r):t.prototype&&t.prototype.isPureReactComponent?!Za(n,a)||!Za(l,i):!0}function Ws(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Cr.enqueueReplaceState(t,t.state,null)}function Yn(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=R({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}var xi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Is(e){xi(e)}function $s(e){console.error(e)}function ef(e){xi(e)}function Ri(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function tf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function xr(e,t,n){return n=un(n),n.tag=3,n.payload={element:null},n.callback=function(){Ri(e,t)},n}function nf(e){return e=un(e),e.tag=3,e}function af(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){tf(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){tf(t,n,a),typeof l!="function"&&(pn===null?pn=new Set([this]):pn.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function km(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Pa(t,n,l,!0),n=bt.current,n!==null){switch(n.tag){case 13:return Mt===null?Jr():n.alternate===null&&Re===0&&(Re=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===er?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Wr(e,a,l)),!1;case 22:return n.flags|=65536,a===er?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Wr(e,a,l)),!1}throw Error(o(435,n.tag))}return Wr(e,a,l),Jr(),!1}if(se)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Ku&&(e=Error(o(422),{cause:a}),Ja(gt(e,n)))):(a!==Ku&&(t=Error(o(423),{cause:a}),Ja(gt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=gt(a,n),l=xr(e.stateNode,a,l),ar(e,l),Re!==4&&(Re=2)),!1;var i=Error(o(520),{cause:a});if(i=gt(i,n),pl===null?pl=[i]:pl.push(i),Re!==4&&(Re=2),t===null)return!0;a=gt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=xr(n.stateNode,a,e),ar(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(pn===null||!pn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=nf(l),af(l,e,n,a),ar(n,l),!1}n=n.return}while(n!==null);return!1}var lf=Error(o(461)),je=!1;function qe(e,t,n,a){t.child=e===null?Fs(t,null,n,a):ya(t,e.child,n,a)}function uf(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var r={};for(var c in a)c!=="ref"&&(r[c]=a[c])}else r=a;return Ln(t),a=or(e,t,n,r,i,l),c=cr(),e!==null&&!je?(sr(e,t,l),Xt(e,t,l)):(se&&c&&Zu(t),t.flags|=1,qe(e,t,a,l),t.child)}function rf(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!Vu(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,of(e,t,i,a,l)):(e=ii(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Or(e,l)){var r=i.memoizedProps;if(n=n.compare,n=n!==null?n:Za,n(r,a)&&e.ref===t.ref)return Xt(e,t,l)}return t.flags|=1,e=Gt(i,a),e.ref=t.ref,e.return=t,t.child=e}function of(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Za(i,a)&&e.ref===t.ref)if(je=!1,t.pendingProps=a=i,Or(e,l))(e.flags&131072)!==0&&(je=!0);else return t.lanes=e.lanes,Xt(e,t,l)}return Rr(e,t,n,a,l)}function cf(e,t,n){var a=t.pendingProps,l=a.children,i=e!==null?e.memoizedState:null;if(a.mode==="hidden"){if((t.flags&128)!==0){if(a=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;t.childLanes=i&~a}else t.childLanes=0,t.child=null;return sf(e,t,a,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&si(t,i!==null?i.cachePool:null),i!==null?rs(t,i):ir(),Js(t);else return t.lanes=t.childLanes=536870912,sf(e,t,i!==null?i.baseLanes|n:n,n)}else i!==null?(si(t,i.cachePool),rs(t,i),sn(),t.memoizedState=null):(e!==null&&si(t,null),ir(),sn());return qe(e,t,l,n),t.child}function sf(e,t,n,a){var l=$u();return l=l===null?null:{parent:Ne._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&si(t,null),ir(),Js(t),e!==null&&Pa(e,t,a,!0),null}function Di(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Rr(e,t,n,a,l){return Ln(t),n=or(e,t,n,a,void 0,l),a=cr(),e!==null&&!je?(sr(e,t,l),Xt(e,t,l)):(se&&a&&Zu(t),t.flags|=1,qe(e,t,n,l),t.child)}function ff(e,t,n,a,l,i){return Ln(t),t.updateQueue=null,n=cs(t,a,n,l),os(e),a=cr(),e!==null&&!je?(sr(e,t,i),Xt(e,t,i)):(se&&a&&Zu(t),t.flags|=1,qe(e,t,n,i),t.child)}function df(e,t,n,a,l){if(Ln(t),t.stateNode===null){var i=ra,r=n.contextType;typeof r=="object"&&r!==null&&(i=Qe(r)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Cr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},tr(t),r=n.contextType,i.context=typeof r=="object"&&r!==null?Qe(r):ra,i.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Tr(t,n,r,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(r=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&Cr.enqueueReplaceState(i,i.state,null),al(t,a,i,l),nl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,m=Yn(n,c);i.props=m;var A=i.context,w=n.contextType;r=ra,typeof w=="object"&&w!==null&&(r=Qe(w));var N=n.getDerivedStateFromProps;w=typeof N=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,w||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||A!==r)&&Ws(t,i,a,r),ln=!1;var T=t.memoizedState;i.state=T,al(t,a,i,l),nl(),A=t.memoizedState,c||T!==A||ln?(typeof N=="function"&&(Tr(t,n,N,a),A=t.memoizedState),(m=ln||Ps(t,n,m,a,T,A,r))?(w||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=A),i.props=a,i.state=A,i.context=r,a=m):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,nr(e,t),r=t.memoizedProps,w=Yn(n,r),i.props=w,N=t.pendingProps,T=i.context,A=n.contextType,m=ra,typeof A=="object"&&A!==null&&(m=Qe(A)),c=n.getDerivedStateFromProps,(A=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r!==N||T!==m)&&Ws(t,i,a,m),ln=!1,T=t.memoizedState,i.state=T,al(t,a,i,l),nl();var C=t.memoizedState;r!==N||T!==C||ln||e!==null&&e.dependencies!==null&&oi(e.dependencies)?(typeof c=="function"&&(Tr(t,n,c,a),C=t.memoizedState),(w=ln||Ps(t,n,w,a,T,C,m)||e!==null&&e.dependencies!==null&&oi(e.dependencies))?(A||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,C,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,C,m)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=C),i.props=a,i.state=C,i.context=m,a=w):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,Di(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=ya(t,e.child,null,l),t.child=ya(t,null,n,l)):qe(e,t,n,l),t.memoizedState=i.state,e=t.child):e=Xt(e,t,l),e}function hf(e,t,n,a){return Fa(),t.flags|=256,qe(e,t,n,a),t.child}var Dr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _r(e){return{baseLanes:e,cachePool:$c()}}function wr(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=St),e}function mf(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,r;if((r=i)||(r=e!==null&&e.memoizedState===null?!1:(Be.current&2)!==0),r&&(l=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(se){if(l?cn(t):sn(),se){var c=xe,m;if(m=c){e:{for(m=c,c=wt;m.nodeType!==8;){if(!c){c=null;break e}if(m=xt(m.nextSibling),m===null){c=null;break e}}c=m}c!==null?(t.memoizedState={dehydrated:c,treeContext:On!==null?{id:jt,overflow:Lt}:null,retryLane:536870912,hydrationErrors:null},m=ut(18,null,null,0),m.stateNode=c,m.return=t,t.child=m,Je=t,xe=null,m=!0):m=!1}m||Gn(t)}if(c=t.memoizedState,c!==null&&(c=c.dehydrated,c!==null))return ho(c)?t.lanes=32:t.lanes=536870912,null;Vt(t)}return c=a.children,a=a.fallback,l?(sn(),l=t.mode,c=_i({mode:"hidden",children:c},l),a=Un(a,l,n,null),c.return=t,a.return=t,c.sibling=a,t.child=c,l=t.child,l.memoizedState=_r(n),l.childLanes=wr(e,r,n),t.memoizedState=Dr,a):(cn(t),Mr(t,c))}if(m=e.memoizedState,m!==null&&(c=m.dehydrated,c!==null)){if(i)t.flags&256?(cn(t),t.flags&=-257,t=zr(e,t,n)):t.memoizedState!==null?(sn(),t.child=e.child,t.flags|=128,t=null):(sn(),l=a.fallback,c=t.mode,a=_i({mode:"visible",children:a.children},c),l=Un(l,c,n,null),l.flags|=2,a.return=t,l.return=t,a.sibling=l,t.child=a,ya(t,e.child,null,n),a=t.child,a.memoizedState=_r(n),a.childLanes=wr(e,r,n),t.memoizedState=Dr,t=l);else if(cn(t),ho(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var A=r.dgst;r=A,a=Error(o(419)),a.stack="",a.digest=r,Ja({value:a,source:null,stack:null}),t=zr(e,t,n)}else if(je||Pa(e,t,n,!1),r=(n&e.childLanes)!==0,je||r){if(r=ve,r!==null&&(a=n&-n,a=(a&42)!==0?1:hu(a),a=(a&(r.suspendedLanes|n))!==0?0:a,a!==0&&a!==m.retryLane))throw m.retryLane=a,ua(e,a),ft(r,e,a),lf;c.data==="$?"||Jr(),t=zr(e,t,n)}else c.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=m.treeContext,xe=xt(c.nextSibling),Je=t,se=!0,Bn=null,wt=!1,e!==null&&(yt[vt++]=jt,yt[vt++]=Lt,yt[vt++]=On,jt=e.id,Lt=e.overflow,On=t),t=Mr(t,a.children),t.flags|=4096);return t}return l?(sn(),l=a.fallback,c=t.mode,m=e.child,A=m.sibling,a=Gt(m,{mode:"hidden",children:a.children}),a.subtreeFlags=m.subtreeFlags&65011712,A!==null?l=Gt(A,l):(l=Un(l,c,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,a=l,l=t.child,c=e.child.memoizedState,c===null?c=_r(n):(m=c.cachePool,m!==null?(A=Ne._currentValue,m=m.parent!==A?{parent:A,pool:A}:m):m=$c(),c={baseLanes:c.baseLanes|n,cachePool:m}),l.memoizedState=c,l.childLanes=wr(e,r,n),t.memoizedState=Dr,a):(cn(t),n=e.child,e=n.sibling,n=Gt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Mr(e,t){return t=_i({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function _i(e,t){return e=ut(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function zr(e,t,n){return ya(t,e.child,null,n),e=Mr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Ju(e.return,t,n)}function Ur(e,t,n,a,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l)}function pf(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;if(qe(e,t,a.children,n),a=Be.current,(a&2)!==0)a=a&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gf(e,n,t);else if(e.tag===19)gf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}switch(L(Be,a),l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ci(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Ur(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ci(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Ur(t,!0,n,null,i);break;case"together":Ur(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Xt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),gn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Pa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Gt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Or(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&oi(e)))}function Zm(e,t,n){switch(t.tag){case 3:Se(t,t.stateNode.containerInfo),an(t,Ne,e.memoizedState.cache),Fa();break;case 27:case 5:ou(t);break;case 4:Se(t,t.stateNode.containerInfo);break;case 10:an(t,t.type,t.memoizedProps.value);break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(cn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?mf(e,t,n):(cn(t),e=Xt(e,t,n),e!==null?e.sibling:null);cn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(Pa(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return pf(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),L(Be,Be.current),a)break;return null;case 22:case 23:return t.lanes=0,cf(e,t,n);case 24:an(t,Ne,e.memoizedState.cache)}return Xt(e,t,n)}function yf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)je=!0;else{if(!Or(e,n)&&(t.flags&128)===0)return je=!1,Zm(e,t,n);je=(e.flags&131072)!==0}else je=!1,se&&(t.flags&1048576)!==0&&Qc(t,ri,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var a=t.elementType,l=a._init;if(a=l(a._payload),t.type=a,typeof a=="function")Vu(a)?(e=Yn(a,e),t.tag=1,t=df(null,t,a,e,n)):(t.tag=0,t=Rr(null,t,a,e,n));else{if(a!=null){if(l=a.$$typeof,l===re){t.tag=11,t=uf(null,t,a,e,n);break e}else if(l===Ce){t.tag=14,t=rf(null,t,a,e,n);break e}}throw t=Rn(a)||a,Error(o(306,t,""))}}return t;case 0:return Rr(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Yn(a,t.pendingProps),df(e,t,a,l,n);case 3:e:{if(Se(t,t.stateNode.containerInfo),e===null)throw Error(o(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,nr(e,t),al(t,a,null,n);var r=t.memoizedState;if(a=r.cache,an(t,Ne,a),a!==i.cache&&Pu(t,[Ne],n,!0),nl(),a=r.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=hf(e,t,a,n);break e}else if(a!==l){l=gt(Error(o(424)),t),Ja(l),t=hf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(xe=xt(e.firstChild),Je=t,se=!0,Bn=null,wt=!0,n=Fs(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Fa(),a===l){t=Xt(e,t,n);break e}qe(e,t,a,n)}t=t.child}return t;case 26:return Di(e,t),e===null?(n=Ed(t.type,null,t.pendingProps,null))?t.memoizedState=n:se||(n=t.type,e=t.pendingProps,a=Vi(ee.current).createElement(n),a[Ze]=t,a[We]=e,Ve(a,n,e),Ge(a),t.stateNode=a):t.memoizedState=Ed(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ou(t),e===null&&se&&(a=t.stateNode=vd(t.type,t.pendingProps,ee.current),Je=t,wt=!0,l=xe,bn(t.type)?(mo=l,xe=xt(a.firstChild)):xe=l),qe(e,t,t.pendingProps.children,n),Di(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&se&&((l=a=xe)&&(a=bg(a,t.type,t.pendingProps,wt),a!==null?(t.stateNode=a,Je=t,xe=xt(a.firstChild),wt=!1,l=!0):l=!1),l||Gn(t)),ou(t),l=t.type,i=t.pendingProps,r=e!==null?e.memoizedProps:null,a=i.children,co(l,i)?a=null:r!==null&&co(l,r)&&(t.flags|=32),t.memoizedState!==null&&(l=or(e,t,jm,null,null,n),xl._currentValue=l),Di(e,t),qe(e,t,a,n),t.child;case 6:return e===null&&se&&((e=n=xe)&&(n=Sg(n,t.pendingProps,wt),n!==null?(t.stateNode=n,Je=t,xe=null,e=!0):e=!1),e||Gn(t)),null;case 13:return mf(e,t,n);case 4:return Se(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ya(t,null,a,n):qe(e,t,a,n),t.child;case 11:return uf(e,t,t.type,t.pendingProps,n);case 7:return qe(e,t,t.pendingProps,n),t.child;case 8:return qe(e,t,t.pendingProps.children,n),t.child;case 12:return qe(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,an(t,t.type,a.value),qe(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,Ln(t),l=Qe(l),a=a(l),t.flags|=1,qe(e,t,a,n),t.child;case 14:return rf(e,t,t.type,t.pendingProps,n);case 15:return of(e,t,t.type,t.pendingProps,n);case 19:return pf(e,t,n);case 31:return a=t.pendingProps,n=t.mode,a={mode:a.mode,children:a.children},e===null?(n=_i(a,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=Gt(e.child,a),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return cf(e,t,n);case 24:return Ln(t),a=Qe(Ne),e===null?(l=$u(),l===null&&(l=ve,i=Wu(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},tr(t),an(t,Ne,l)):((e.lanes&n)!==0&&(nr(e,t),al(t,null,null,n),nl()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),an(t,Ne,a)):(a=i.cache,an(t,Ne,a),a!==l.cache&&Pu(t,[Ne],n,!0))),qe(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function kt(e){e.flags|=4}function vf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Rd(t)){if(t=bt.current,t!==null&&((ue&4194048)===ue?Mt!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Mt))throw el=er,es;e.flags|=8192}}function wi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Jo():536870912,e.lanes|=t,Ea|=t)}function sl(e,t){if(!se)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Qm(e,t,n){var a=t.pendingProps;switch(Qu(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Te(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),qt(Ne),$t(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ka(t)?kt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Jc())),Te(t),null;case 26:return n=t.memoizedState,e===null?(kt(t),n!==null?(Te(t),vf(t,n)):(Te(t),t.flags&=-16777217)):n?n!==e.memoizedState?(kt(t),Te(t),vf(t,n)):(Te(t),t.flags&=-16777217):(e.memoizedProps!==a&&kt(t),Te(t),t.flags&=-16777217),null;case 27:ql(t),n=ee.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==a&&kt(t);else{if(!a){if(t.stateNode===null)throw Error(o(166));return Te(t),null}e=K.current,Ka(t)?Kc(t):(e=vd(l,a,n),t.stateNode=e,kt(t))}return Te(t),null;case 5:if(ql(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&kt(t);else{if(!a){if(t.stateNode===null)throw Error(o(166));return Te(t),null}if(e=K.current,Ka(t))Kc(t);else{switch(l=Vi(ee.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?l.createElement(n,{is:a.is}):l.createElement(n)}}e[Ze]=t,e[We]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(Ve(e,n,a),n){case"button":case"input":case"select":case"textarea":e=!!a.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&kt(t)}}return Te(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&kt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(o(166));if(e=ee.current,Ka(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Je,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Ze]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||fd(e.nodeValue,n)),e||Gn(t)}else e=Vi(e).createTextNode(a),e[Ze]=t,t.stateNode=e}return Te(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ka(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(o(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(o(317));l[Ze]=t}else Fa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),l=!1}else l=Jc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Vt(t),t):(Vt(t),null)}if(Vt(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=a!==null,e=e!==null&&e.memoizedState!==null,n){a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool);var i=null;a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),wi(t,t.updateQueue),Te(t),null;case 4:return $t(),e===null&&lo(t.stateNode.containerInfo),Te(t),null;case 10:return qt(t.type),Te(t),null;case 19:if(q(Be),l=t.memoizedState,l===null)return Te(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)sl(l,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ci(e),i!==null){for(t.flags|=128,sl(l,!1),e=i.updateQueue,t.updateQueue=e,wi(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Zc(n,e),n=n.sibling;return L(Be,Be.current&1|2),t.child}e=e.sibling}l.tail!==null&&_t()>Ui&&(t.flags|=128,a=!0,sl(l,!1),t.lanes=4194304)}else{if(!a)if(e=Ci(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,wi(t,e),sl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!se)return Te(t),null}else 2*_t()-l.renderingStartTime>Ui&&n!==536870912&&(t.flags|=128,a=!0,sl(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=_t(),t.sibling=null,e=Be.current,L(Be,a?e&1|2:e&1),t):(Te(t),null);case 22:case 23:return Vt(t),ur(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),n=t.updateQueue,n!==null&&wi(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&q(Hn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qt(Ne),Te(t),null;case 25:return null;case 30:return null}throw Error(o(156,t.tag))}function Km(e,t){switch(Qu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qt(Ne),$t(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ql(t),null;case 13:if(Vt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));Fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return q(Be),null;case 4:return $t(),null;case 10:return qt(t.type),null;case 22:case 23:return Vt(t),ur(),e!==null&&q(Hn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qt(Ne),null;case 25:return null;default:return null}}function bf(e,t){switch(Qu(t),t.tag){case 3:qt(Ne),$t();break;case 26:case 27:case 5:ql(t);break;case 4:$t();break;case 13:Vt(t);break;case 19:q(Be);break;case 10:qt(t.type);break;case 22:case 23:Vt(t),ur(),e!==null&&q(Hn);break;case 24:qt(Ne)}}function fl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,r=n.inst;a=i(),r.destroy=a}n=n.next}while(n!==l)}}catch(c){ye(t,t.return,c)}}function fn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var r=a.inst,c=r.destroy;if(c!==void 0){r.destroy=void 0,l=t;var m=n,A=c;try{A()}catch(w){ye(l,m,w)}}}a=a.next}while(a!==i)}}catch(w){ye(t,t.return,w)}}function Sf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{us(t,n)}catch(a){ye(e,e.return,a)}}}function Ef(e,t,n){n.props=Yn(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){ye(e,t,a)}}function dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){ye(e,t,l)}}function zt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){ye(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){ye(e,t,l)}else n.current=null}function Af(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){ye(e,e.return,l)}}function Nr(e,t,n){try{var a=e.stateNode;mg(a,e.type,n,t),a[We]=t}catch(l){ye(e,e.return,l)}}function Tf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&bn(e.type)||e.tag===4}function Br(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Tf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&bn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gr(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Yi));else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Gr(e,t,n),e=e.sibling;e!==null;)Gr(e,t,n),e=e.sibling}function Mi(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Mi(e,t,n),e=e.sibling;e!==null;)Mi(e,t,n),e=e.sibling}function Cf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Ve(t,a,n),t[Ze]=e,t[We]=n}catch(i){ye(e,e.return,i)}}var Zt=!1,we=!1,jr=!1,xf=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Fm(e,t){if(e=e.containerInfo,ro=Fi,e=Bc(e),Bu(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var r=0,c=-1,m=-1,A=0,w=0,N=e,T=null;t:for(;;){for(var C;N!==n||l!==0&&N.nodeType!==3||(c=r+l),N!==i||a!==0&&N.nodeType!==3||(m=r+a),N.nodeType===3&&(r+=N.nodeValue.length),(C=N.firstChild)!==null;)T=N,N=C;for(;;){if(N===e)break t;if(T===n&&++A===l&&(c=r),T===i&&++w===a&&(m=r),(C=N.nextSibling)!==null)break;N=T,T=N.parentNode}N=C}n=c===-1||m===-1?null:{start:c,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(oo={focusedElem:e,selectionRange:n},Fi=!1,Le=t;Le!==null;)if(t=Le,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Le=e;else for(;Le!==null;){switch(t=Le,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,n=t,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var W=Yn(n.type,l,n.elementType===n.type);e=a.getSnapshotBeforeUpdate(W,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(F){ye(n,n.return,F)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)fo(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":fo(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=t.sibling,e!==null){e.return=t.return,Le=e;break}Le=t.return}}function Rf(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:dn(e,n),a&4&&fl(5,n);break;case 1:if(dn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ye(n,n.return,r)}else{var l=Yn(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ye(n,n.return,r)}}a&64&&Sf(n),a&512&&dl(n,n.return);break;case 3:if(dn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{us(e,t)}catch(r){ye(n,n.return,r)}}break;case 27:t===null&&a&4&&Cf(n);case 26:case 5:dn(e,n),t===null&&a&4&&Af(n),a&512&&dl(n,n.return);break;case 12:dn(e,n);break;case 13:dn(e,n),a&4&&wf(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ag.bind(null,n),Eg(e,n))));break;case 22:if(a=n.memoizedState!==null||Zt,!a){t=t!==null&&t.memoizedState!==null||we,l=Zt;var i=we;Zt=a,(we=t)&&!i?hn(e,n,(n.subtreeFlags&8772)!==0):dn(e,n),Zt=l,we=i}break;case 30:break;default:dn(e,n)}}function Df(e){var t=e.alternate;t!==null&&(e.alternate=null,Df(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&pu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ee=null,et=!1;function Qt(e,t,n){for(n=n.child;n!==null;)_f(e,t,n),n=n.sibling}function _f(e,t,n){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(Oa,n)}catch{}switch(n.tag){case 26:we||zt(n,t),Qt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:we||zt(n,t);var a=Ee,l=et;bn(n.type)&&(Ee=n.stateNode,et=!1),Qt(e,t,n),El(n.stateNode),Ee=a,et=l;break;case 5:we||zt(n,t);case 6:if(a=Ee,l=et,Ee=null,Qt(e,t,n),Ee=a,et=l,Ee!==null)if(et)try{(Ee.nodeType===9?Ee.body:Ee.nodeName==="HTML"?Ee.ownerDocument.body:Ee).removeChild(n.stateNode)}catch(i){ye(n,t,i)}else try{Ee.removeChild(n.stateNode)}catch(i){ye(n,t,i)}break;case 18:Ee!==null&&(et?(e=Ee,pd(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),wl(e)):pd(Ee,n.stateNode));break;case 4:a=Ee,l=et,Ee=n.stateNode.containerInfo,et=!0,Qt(e,t,n),Ee=a,et=l;break;case 0:case 11:case 14:case 15:we||fn(2,n,t),we||fn(4,n,t),Qt(e,t,n);break;case 1:we||(zt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Ef(n,t,a)),Qt(e,t,n);break;case 21:Qt(e,t,n);break;case 22:we=(a=we)||n.memoizedState!==null,Qt(e,t,n),we=a;break;default:Qt(e,t,n)}}function wf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wl(e)}catch(n){ye(t,t.return,n)}}function Jm(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new xf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new xf),t;default:throw Error(o(435,e.tag))}}function Lr(e,t){var n=Jm(e);t.forEach(function(a){var l=lg.bind(null,e,a);n.has(a)||(n.add(a),a.then(l,l))})}function rt(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=e,r=t,c=r;e:for(;c!==null;){switch(c.tag){case 27:if(bn(c.type)){Ee=c.stateNode,et=!1;break e}break;case 5:Ee=c.stateNode,et=!1;break e;case 3:case 4:Ee=c.stateNode.containerInfo,et=!0;break e}c=c.return}if(Ee===null)throw Error(o(160));_f(i,r,l),Ee=null,et=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Mf(t,e),t=t.sibling}var Ct=null;function Mf(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:rt(t,e),ot(e),a&4&&(fn(3,e,e.return),fl(3,e),fn(5,e,e.return));break;case 1:rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),a&64&&Zt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Ct;if(rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":i=l.getElementsByTagName("title")[0],(!i||i[Ga]||i[Ze]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"))),Ve(i,a,n),i[Ze]=e,Ge(i),a=i;break e;case"link":var r=Cd("link","href",l).get(a+(n.href||""));if(r){for(var c=0;c<r.length;c++)if(i=r[c],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(c,1);break t}}i=l.createElement(a),Ve(i,a,n),l.head.appendChild(i);break;case"meta":if(r=Cd("meta","content",l).get(a+(n.content||""))){for(c=0;c<r.length;c++)if(i=r[c],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(c,1);break t}}i=l.createElement(a),Ve(i,a,n),l.head.appendChild(i);break;default:throw Error(o(468,a))}i[Ze]=e,Ge(i),a=i}e.stateNode=a}else xd(l,e.type,e.stateNode);else e.stateNode=Td(l,a,e.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?xd(l,e.type,e.stateNode):Td(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Nr(e,e.memoizedProps,n.memoizedProps)}break;case 27:rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),n!==null&&a&4&&Nr(e,e.memoizedProps,n.memoizedProps);break;case 5:if(rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),e.flags&32){l=e.stateNode;try{$n(l,"")}catch(C){ye(e,e.return,C)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Nr(e,l,n!==null?n.memoizedProps:l)),a&1024&&(jr=!0);break;case 6:if(rt(t,e),ot(e),a&4){if(e.stateNode===null)throw Error(o(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(C){ye(e,e.return,C)}}break;case 3:if(Zi=null,l=Ct,Ct=Xi(t.containerInfo),rt(t,e),Ct=l,ot(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{wl(t.containerInfo)}catch(C){ye(e,e.return,C)}jr&&(jr=!1,zf(e));break;case 4:a=Ct,Ct=Xi(e.stateNode.containerInfo),rt(t,e),ot(e),Ct=a;break;case 12:rt(t,e),ot(e);break;case 13:rt(t,e),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(kr=_t()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Lr(e,a)));break;case 22:l=e.memoizedState!==null;var m=n!==null&&n.memoizedState!==null,A=Zt,w=we;if(Zt=A||l,we=w||m,rt(t,e),we=w,Zt=A,ot(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||m||Zt||we||Vn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){m=n=t;try{if(i=m.stateNode,l)r=i.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{c=m.stateNode;var N=m.memoizedProps.style,T=N!=null&&N.hasOwnProperty("display")?N.display:null;c.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(C){ye(m,m.return,C)}}}else if(t.tag===6){if(n===null){m=t;try{m.stateNode.nodeValue=l?"":m.memoizedProps}catch(C){ye(m,m.return,C)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Lr(e,n))));break;case 19:rt(t,e),ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Lr(e,a)));break;case 30:break;case 21:break;default:rt(t,e),ot(e)}}function ot(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Tf(a)){n=a;break}a=a.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var l=n.stateNode,i=Br(e);Mi(e,i,l);break;case 5:var r=n.stateNode;n.flags&32&&($n(r,""),n.flags&=-33);var c=Br(e);Mi(e,c,r);break;case 3:case 4:var m=n.stateNode.containerInfo,A=Br(e);Gr(e,A,m);break;default:throw Error(o(161))}}catch(w){ye(e,e.return,w)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function dn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Rf(e,t.alternate,t),t=t.sibling}function Vn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:fn(4,t,t.return),Vn(t);break;case 1:zt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Ef(t,t.return,n),Vn(t);break;case 27:El(t.stateNode);case 26:case 5:zt(t,t.return),Vn(t);break;case 22:t.memoizedState===null&&Vn(t);break;case 30:Vn(t);break;default:Vn(t)}e=e.sibling}}function hn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,r=i.flags;switch(i.tag){case 0:case 11:case 15:hn(l,i,n),fl(4,i);break;case 1:if(hn(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(A){ye(a,a.return,A)}if(a=i,l=a.updateQueue,l!==null){var c=a.stateNode;try{var m=l.shared.hiddenCallbacks;if(m!==null)for(l.shared.hiddenCallbacks=null,l=0;l<m.length;l++)is(m[l],c)}catch(A){ye(a,a.return,A)}}n&&r&64&&Sf(i),dl(i,i.return);break;case 27:Cf(i);case 26:case 5:hn(l,i,n),n&&a===null&&r&4&&Af(i),dl(i,i.return);break;case 12:hn(l,i,n);break;case 13:hn(l,i,n),n&&r&4&&wf(l,i);break;case 22:i.memoizedState===null&&hn(l,i,n),dl(i,i.return);break;case 30:break;default:hn(l,i,n)}t=t.sibling}}function Hr(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Wa(n))}function qr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wa(e))}function Ut(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Uf(e,t,n,a),t=t.sibling}function Uf(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Ut(e,t,n,a),l&2048&&fl(9,t);break;case 1:Ut(e,t,n,a);break;case 3:Ut(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wa(e)));break;case 12:if(l&2048){Ut(e,t,n,a),e=t.stateNode;try{var i=t.memoizedProps,r=i.id,c=i.onPostCommit;typeof c=="function"&&c(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(m){ye(t,t.return,m)}}else Ut(e,t,n,a);break;case 13:Ut(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?i._visibility&2?Ut(e,t,n,a):hl(e,t):i._visibility&2?Ut(e,t,n,a):(i._visibility|=2,va(e,t,n,a,(t.subtreeFlags&10256)!==0)),l&2048&&Hr(r,t);break;case 24:Ut(e,t,n,a),l&2048&&qr(t.alternate,t);break;default:Ut(e,t,n,a)}}function va(e,t,n,a,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,r=t,c=n,m=a,A=r.flags;switch(r.tag){case 0:case 11:case 15:va(i,r,c,m,l),fl(8,r);break;case 23:break;case 22:var w=r.stateNode;r.memoizedState!==null?w._visibility&2?va(i,r,c,m,l):hl(i,r):(w._visibility|=2,va(i,r,c,m,l)),l&&A&2048&&Hr(r.alternate,r);break;case 24:va(i,r,c,m,l),l&&A&2048&&qr(r.alternate,r);break;default:va(i,r,c,m,l)}t=t.sibling}}function hl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:hl(n,a),l&2048&&Hr(a.alternate,a);break;case 24:hl(n,a),l&2048&&qr(a.alternate,a);break;default:hl(n,a)}t=t.sibling}}var ml=8192;function ba(e){if(e.subtreeFlags&ml)for(e=e.child;e!==null;)Of(e),e=e.sibling}function Of(e){switch(e.tag){case 26:ba(e),e.flags&ml&&e.memoizedState!==null&&Ng(Ct,e.memoizedState,e.memoizedProps);break;case 5:ba(e);break;case 3:case 4:var t=Ct;Ct=Xi(e.stateNode.containerInfo),ba(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=ml,ml=16777216,ba(e),ml=t):ba(e));break;default:ba(e)}}function Nf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function gl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Le=a,Gf(a,e)}Nf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bf(e),e=e.sibling}function Bf(e){switch(e.tag){case 0:case 11:case 15:gl(e),e.flags&2048&&fn(9,e,e.return);break;case 3:gl(e);break;case 12:gl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,zi(e)):gl(e);break;default:gl(e)}}function zi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Le=a,Gf(a,e)}Nf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:fn(8,t,t.return),zi(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,zi(t));break;default:zi(t)}e=e.sibling}}function Gf(e,t){for(;Le!==null;){var n=Le;switch(n.tag){case 0:case 11:case 15:fn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wa(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Le=a;else e:for(n=e;Le!==null;){a=Le;var l=a.sibling,i=a.return;if(Df(a),a===n){Le=null;break e}if(l!==null){l.return=i,Le=l;break e}Le=i}}}var Pm={getCacheForType:function(e){var t=Qe(Ne),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Wm=typeof WeakMap=="function"?WeakMap:Map,fe=0,ve=null,le=null,ue=0,de=0,ct=null,mn=!1,Sa=!1,Yr=!1,Kt=0,Re=0,gn=0,Xn=0,Vr=0,St=0,Ea=0,pl=null,tt=null,Xr=!1,kr=0,Ui=1/0,Oi=null,pn=null,Ye=0,yn=null,Aa=null,Ta=0,Zr=0,Qr=null,jf=null,yl=0,Kr=null;function st(){if((fe&2)!==0&&ue!==0)return ue&-ue;if(M.T!==null){var e=sa;return e!==0?e:eo()}return Io()}function Lf(){St===0&&(St=(ue&536870912)===0||se?Fo():536870912);var e=bt.current;return e!==null&&(e.flags|=32),St}function ft(e,t,n){(e===ve&&(de===2||de===9)||e.cancelPendingCommit!==null)&&(Ca(e,0),vn(e,ue,St,!1)),Ba(e,n),((fe&2)===0||e!==ve)&&(e===ve&&((fe&2)===0&&(Xn|=n),Re===4&&vn(e,ue,St,!1)),Ot(e))}function Hf(e,t,n){if((fe&6)!==0)throw Error(o(327));var a=!n&&(t&124)===0&&(t&e.expiredLanes)===0||Na(e,t),l=a?eg(e,t):Pr(e,t,!0),i=a;do{if(l===0){Sa&&!a&&vn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!Im(n)){l=Pr(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var c=e;l=pl;var m=c.current.memoizedState.isDehydrated;if(m&&(Ca(c,r).flags|=256),r=Pr(c,r,!1),r!==2){if(Yr&&!m){c.errorRecoveryDisabledLanes|=i,Xn|=i,l=4;break e}i=tt,tt=l,i!==null&&(tt===null?tt=i:tt.push.apply(tt,i))}l=r}if(i=!1,l!==2)continue}}if(l===1){Ca(e,0),vn(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t)break;case 6:vn(a,t,St,!mn);break e;case 2:tt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(l=kr+300-_t(),10<l)){if(vn(a,t,St,!mn),kl(a,0,!0)!==0)break e;a.timeoutHandle=md(qf.bind(null,a,n,tt,Oi,Xr,t,St,Xn,Ea,mn,i,2,-0,0),l);break e}qf(a,n,tt,Oi,Xr,t,St,Xn,Ea,mn,i,0,-0,0)}}break}while(!0);Ot(e)}function qf(e,t,n,a,l,i,r,c,m,A,w,N,T,C){if(e.timeoutHandle=-1,N=t.subtreeFlags,(N&8192||(N&16785408)===16785408)&&(Cl={stylesheets:null,count:0,unsuspend:Og},Of(t),N=Bg(),N!==null)){e.cancelPendingCommit=N(Kf.bind(null,e,t,i,n,a,l,r,c,m,w,1,T,C)),vn(e,i,r,!A);return}Kf(e,t,i,n,a,l,r,c,m)}function Im(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!it(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vn(e,t,n,a){t&=~Vr,t&=~Xn,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-lt(l),r=1<<i;a[i]=-1,l&=~r}n!==0&&Po(e,n,t)}function Ni(){return(fe&6)===0?(vl(0),!1):!0}function Fr(){if(le!==null){if(de===0)var e=le.return;else e=le,Ht=jn=null,fr(e),pa=null,ol=0,e=le;for(;e!==null;)bf(e.alternate,e),e=e.return;le=null}}function Ca(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,pg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Fr(),ve=e,le=n=Gt(e.current,null),ue=t,de=0,ct=null,mn=!1,Sa=Na(e,t),Yr=!1,Ea=St=Vr=Xn=gn=Re=0,tt=pl=null,Xr=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-lt(a),i=1<<l;t|=e[l],a&=~i}return Kt=t,ni(),n}function Yf(e,t){ne=null,M.H=Ei,t===$a||t===fi?(t=as(),de=3):t===es?(t=as(),de=4):de=t===lf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ct=t,le===null&&(Re=1,Ri(e,gt(t,e.current)))}function Vf(){var e=M.H;return M.H=Ei,e===null?Ei:e}function Xf(){var e=M.A;return M.A=Pm,e}function Jr(){Re=4,mn||(ue&4194048)!==ue&&bt.current!==null||(Sa=!0),(gn&134217727)===0&&(Xn&134217727)===0||ve===null||vn(ve,ue,St,!1)}function Pr(e,t,n){var a=fe;fe|=2;var l=Vf(),i=Xf();(ve!==e||ue!==t)&&(Oi=null,Ca(e,t)),t=!1;var r=Re;e:do try{if(de!==0&&le!==null){var c=le,m=ct;switch(de){case 8:Fr(),r=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var A=de;if(de=0,ct=null,xa(e,c,m,A),n&&Sa){r=0;break e}break;default:A=de,de=0,ct=null,xa(e,c,m,A)}}$m(),r=Re;break}catch(w){Yf(e,w)}while(!0);return t&&e.shellSuspendCounter++,Ht=jn=null,fe=a,M.H=l,M.A=i,le===null&&(ve=null,ue=0,ni()),r}function $m(){for(;le!==null;)kf(le)}function eg(e,t){var n=fe;fe|=2;var a=Vf(),l=Xf();ve!==e||ue!==t?(Oi=null,Ui=_t()+500,Ca(e,t)):Sa=Na(e,t);e:do try{if(de!==0&&le!==null){t=le;var i=ct;t:switch(de){case 1:de=0,ct=null,xa(e,t,i,1);break;case 2:case 9:if(ts(i)){de=0,ct=null,Zf(t);break}t=function(){de!==2&&de!==9||ve!==e||(de=7),Ot(e)},i.then(t,t);break e;case 3:de=7;break e;case 4:de=5;break e;case 7:ts(i)?(de=0,ct=null,Zf(t)):(de=0,ct=null,xa(e,t,i,7));break;case 5:var r=null;switch(le.tag){case 26:r=le.memoizedState;case 5:case 27:var c=le;if(!r||Rd(r)){de=0,ct=null;var m=c.sibling;if(m!==null)le=m;else{var A=c.return;A!==null?(le=A,Bi(A)):le=null}break t}}de=0,ct=null,xa(e,t,i,5);break;case 6:de=0,ct=null,xa(e,t,i,6);break;case 8:Fr(),Re=6;break e;default:throw Error(o(462))}}tg();break}catch(w){Yf(e,w)}while(!0);return Ht=jn=null,M.H=a,M.A=l,fe=n,le!==null?0:(ve=null,ue=0,ni(),Re)}function tg(){for(;le!==null&&!Th();)kf(le)}function kf(e){var t=yf(e.alternate,e,Kt);e.memoizedProps=e.pendingProps,t===null?Bi(e):le=t}function Zf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ff(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=ff(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:fr(t);default:bf(n,t),t=le=Zc(t,Kt),t=yf(n,t,Kt)}e.memoizedProps=e.pendingProps,t===null?Bi(e):le=t}function xa(e,t,n,a){Ht=jn=null,fr(t),pa=null,ol=0;var l=t.return;try{if(km(e,l,t,n,ue)){Re=1,Ri(e,gt(n,e.current)),le=null;return}}catch(i){if(l!==null)throw le=l,i;Re=1,Ri(e,gt(n,e.current)),le=null;return}t.flags&32768?(se||a===1?e=!0:Sa||(ue&536870912)!==0?e=!1:(mn=e=!0,(a===2||a===9||a===3||a===6)&&(a=bt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Qf(t,e)):Bi(t)}function Bi(e){var t=e;do{if((t.flags&32768)!==0){Qf(t,mn);return}e=t.return;var n=Qm(t.alternate,t,Kt);if(n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);Re===0&&(Re=5)}function Qf(e,t){do{var n=Km(e.alternate,e);if(n!==null){n.flags&=32767,le=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=n}while(e!==null);Re=6,le=null}function Kf(e,t,n,a,l,i,r,c,m){e.cancelPendingCommit=null;do Gi();while(Ye!==0);if((fe&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));if(i=t.lanes|t.childLanes,i|=qu,Oh(e,n,i,r,c,m),e===ve&&(le=ve=null,ue=0),Aa=t,yn=e,Ta=n,Zr=i,Qr=l,jf=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ig(Yl,function(){return If(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=M.T,M.T=null,l=H.p,H.p=2,r=fe,fe|=4;try{Fm(e,t,n)}finally{fe=r,H.p=l,M.T=a}}Ye=1,Ff(),Jf(),Pf()}}function Ff(){if(Ye===1){Ye=0;var e=yn,t=Aa,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=M.T,M.T=null;var a=H.p;H.p=2;var l=fe;fe|=4;try{Mf(t,e);var i=oo,r=Bc(e.containerInfo),c=i.focusedElem,m=i.selectionRange;if(r!==c&&c&&c.ownerDocument&&Nc(c.ownerDocument.documentElement,c)){if(m!==null&&Bu(c)){var A=m.start,w=m.end;if(w===void 0&&(w=A),"selectionStart"in c)c.selectionStart=A,c.selectionEnd=Math.min(w,c.value.length);else{var N=c.ownerDocument||document,T=N&&N.defaultView||window;if(T.getSelection){var C=T.getSelection(),W=c.textContent.length,F=Math.min(m.start,W),ge=m.end===void 0?F:Math.min(m.end,W);!C.extend&&F>ge&&(r=ge,ge=F,F=r);var b=Oc(c,F),y=Oc(c,ge);if(b&&y&&(C.rangeCount!==1||C.anchorNode!==b.node||C.anchorOffset!==b.offset||C.focusNode!==y.node||C.focusOffset!==y.offset)){var S=N.createRange();S.setStart(b.node,b.offset),C.removeAllRanges(),F>ge?(C.addRange(S),C.extend(y.node,y.offset)):(S.setEnd(y.node,y.offset),C.addRange(S))}}}}for(N=[],C=c;C=C.parentNode;)C.nodeType===1&&N.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<N.length;c++){var O=N[c];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}Fi=!!ro,oo=ro=null}finally{fe=l,H.p=a,M.T=n}}e.current=t,Ye=2}}function Jf(){if(Ye===2){Ye=0;var e=yn,t=Aa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=M.T,M.T=null;var a=H.p;H.p=2;var l=fe;fe|=4;try{Rf(e,t.alternate,t)}finally{fe=l,H.p=a,M.T=n}}Ye=3}}function Pf(){if(Ye===4||Ye===3){Ye=0,Ch();var e=yn,t=Aa,n=Ta,a=jf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ye=5:(Ye=0,Aa=yn=null,Wf(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(pn=null),mu(n),t=t.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(Oa,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=M.T,l=H.p,H.p=2,M.T=null;try{for(var i=e.onRecoverableError,r=0;r<a.length;r++){var c=a[r];i(c.value,{componentStack:c.stack})}}finally{M.T=t,H.p=l}}(Ta&3)!==0&&Gi(),Ot(e),l=e.pendingLanes,(n&4194090)!==0&&(l&42)!==0?e===Kr?yl++:(yl=0,Kr=e):yl=0,vl(0)}}function Wf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Wa(t)))}function Gi(e){return Ff(),Jf(),Pf(),If()}function If(){if(Ye!==5)return!1;var e=yn,t=Zr;Zr=0;var n=mu(Ta),a=M.T,l=H.p;try{H.p=32>n?32:n,M.T=null,n=Qr,Qr=null;var i=yn,r=Ta;if(Ye=0,Aa=yn=null,Ta=0,(fe&6)!==0)throw Error(o(331));var c=fe;if(fe|=4,Bf(i.current),Uf(i,i.current,r,n),fe=c,vl(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(Oa,i)}catch{}return!0}finally{H.p=l,M.T=a,Wf(e,t)}}function $f(e,t,n){t=gt(n,t),t=xr(e.stateNode,t,2),e=rn(e,t,2),e!==null&&(Ba(e,2),Ot(e))}function ye(e,t,n){if(e.tag===3)$f(e,e,n);else for(;t!==null;){if(t.tag===3){$f(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(pn===null||!pn.has(a))){e=gt(n,e),n=nf(2),a=rn(t,n,2),a!==null&&(af(n,a,t,e),Ba(a,2),Ot(a));break}}t=t.return}}function Wr(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Wm;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Yr=!0,l.add(n),e=ng.bind(null,e,t,n),t.then(e,e))}function ng(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ve===e&&(ue&n)===n&&(Re===4||Re===3&&(ue&62914560)===ue&&300>_t()-kr?(fe&2)===0&&Ca(e,0):Vr|=n,Ea===ue&&(Ea=0)),Ot(e)}function ed(e,t){t===0&&(t=Jo()),e=ua(e,t),e!==null&&(Ba(e,t),Ot(e))}function ag(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ed(e,n)}function lg(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(t),ed(e,n)}function ig(e,t){return su(e,t)}var ji=null,Ra=null,Ir=!1,Li=!1,$r=!1,kn=0;function Ot(e){e!==Ra&&e.next===null&&(Ra===null?ji=Ra=e:Ra=Ra.next=e),Li=!0,Ir||(Ir=!0,rg())}function vl(e,t){if(!$r&&Li){$r=!0;do for(var n=!1,a=ji;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var r=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-lt(42|e)+1)-1,i&=l&~(r&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,ld(a,i))}else i=ue,i=kl(a,a===ve?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Na(a,i)||(n=!0,ld(a,i));a=a.next}while(n);$r=!1}}function ug(){td()}function td(){Li=Ir=!1;var e=0;kn!==0&&(gg()&&(e=kn),kn=0);for(var t=_t(),n=null,a=ji;a!==null;){var l=a.next,i=nd(a,t);i===0?(a.next=null,n===null?ji=l:n.next=l,l===null&&(Ra=n)):(n=a,(e!==0||(i&3)!==0)&&(Li=!0)),a=l}vl(e)}function nd(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var r=31-lt(i),c=1<<r,m=l[r];m===-1?((c&n)===0||(c&a)!==0)&&(l[r]=Uh(c,t)):m<=t&&(e.expiredLanes|=c),i&=~c}if(t=ve,n=ue,n=kl(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(de===2||de===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&fu(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Na(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&fu(a),mu(n)){case 2:case 8:n=Qo;break;case 32:n=Yl;break;case 268435456:n=Ko;break;default:n=Yl}return a=ad.bind(null,e),n=su(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&fu(a),e.callbackPriority=2,e.callbackNode=null,2}function ad(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gi()&&e.callbackNode!==n)return null;var a=ue;return a=kl(e,e===ve?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Hf(e,a,t),nd(e,_t()),e.callbackNode!=null&&e.callbackNode===n?ad.bind(null,e):null)}function ld(e,t){if(Gi())return null;Hf(e,t,!0)}function rg(){yg(function(){(fe&6)!==0?su(Zo,ug):td()})}function eo(){return kn===0&&(kn=Fo()),kn}function id(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Jl(""+e)}function ud(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function og(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=id((l[We]||null).action),r=a.submitter;r&&(t=(t=r[We]||null)?id(t.formAction):r.getAttribute("formAction"),t!==null&&(i=t,r=null));var c=new $l("action","action",null,a,l);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(kn!==0){var m=r?ud(l,r):new FormData(l);Sr(n,{pending:!0,data:m,method:l.method,action:i},null,m)}}else typeof i=="function"&&(c.preventDefault(),m=r?ud(l,r):new FormData(l),Sr(n,{pending:!0,data:m,method:l.method,action:i},i,m))},currentTarget:l}]})}}for(var to=0;to<Hu.length;to++){var no=Hu[to],cg=no.toLowerCase(),sg=no[0].toUpperCase()+no.slice(1);Tt(cg,"on"+sg)}Tt(Lc,"onAnimationEnd"),Tt(Hc,"onAnimationIteration"),Tt(qc,"onAnimationStart"),Tt("dblclick","onDoubleClick"),Tt("focusin","onFocus"),Tt("focusout","onBlur"),Tt(Dm,"onTransitionRun"),Tt(_m,"onTransitionStart"),Tt(wm,"onTransitionCancel"),Tt(Yc,"onTransitionEnd"),Pn("onMouseEnter",["mouseout","mouseover"]),Pn("onMouseLeave",["mouseout","mouseover"]),Pn("onPointerEnter",["pointerout","pointerover"]),Pn("onPointerLeave",["pointerout","pointerover"]),_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_n("onBeforeInput",["compositionend","keypress","textInput","paste"]),_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bl));function rd(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var r=a.length-1;0<=r;r--){var c=a[r],m=c.instance,A=c.currentTarget;if(c=c.listener,m!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=A;try{i(l)}catch(w){xi(w)}l.currentTarget=null,i=m}else for(r=0;r<a.length;r++){if(c=a[r],m=c.instance,A=c.currentTarget,c=c.listener,m!==i&&l.isPropagationStopped())break e;i=c,l.currentTarget=A;try{i(l)}catch(w){xi(w)}l.currentTarget=null,i=m}}}}function ie(e,t){var n=t[gu];n===void 0&&(n=t[gu]=new Set);var a=e+"__bubble";n.has(a)||(od(t,e,2,!1),n.add(a))}function ao(e,t,n){var a=0;t&&(a|=4),od(n,e,a,t)}var Hi="_reactListening"+Math.random().toString(36).slice(2);function lo(e){if(!e[Hi]){e[Hi]=!0,ec.forEach(function(n){n!=="selectionchange"&&(fg.has(n)||ao(n,!1,e),ao(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hi]||(t[Hi]=!0,ao("selectionchange",!1,t))}}function od(e,t,n,a){switch(Ud(t)){case 2:var l=Lg;break;case 8:l=Hg;break;default:l=bo}n=l.bind(null,t,n,e),l=void 0,!Ru||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function io(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var c=a.stateNode.containerInfo;if(c===l)break;if(r===4)for(r=a.return;r!==null;){var m=r.tag;if((m===3||m===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;c!==null;){if(r=Kn(c),r===null)return;if(m=r.tag,m===5||m===6||m===26||m===27){a=i=r;continue e}c=c.parentNode}}a=a.return}mc(function(){var A=i,w=Cu(n),N=[];e:{var T=Vc.get(e);if(T!==void 0){var C=$l,W=e;switch(e){case"keypress":if(Wl(n)===0)break e;case"keydown":case"keyup":C=im;break;case"focusin":W="focus",C=Mu;break;case"focusout":W="blur",C=Mu;break;case"beforeblur":case"afterblur":C=Mu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=yc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=Kh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=om;break;case Lc:case Hc:case qc:C=Ph;break;case Yc:C=sm;break;case"scroll":case"scrollend":C=Zh;break;case"wheel":C=dm;break;case"copy":case"cut":case"paste":C=Ih;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=bc;break;case"toggle":case"beforetoggle":C=mm}var F=(t&4)!==0,ge=!F&&(e==="scroll"||e==="scrollend"),b=F?T!==null?T+"Capture":null:T;F=[];for(var y=A,S;y!==null;){var O=y;if(S=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||S===null||b===null||(O=La(y,b),O!=null&&F.push(Sl(y,O,S))),ge)break;y=y.return}0<F.length&&(T=new C(T,W,null,n,w),N.push({event:T,listeners:F}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",T&&n!==Tu&&(W=n.relatedTarget||n.fromElement)&&(Kn(W)||W[Qn]))break e;if((C||T)&&(T=w.window===w?w:(T=w.ownerDocument)?T.defaultView||T.parentWindow:window,C?(W=n.relatedTarget||n.toElement,C=A,W=W?Kn(W):null,W!==null&&(ge=g(W),F=W.tag,W!==ge||F!==5&&F!==27&&F!==6)&&(W=null)):(C=null,W=A),C!==W)){if(F=yc,O="onMouseLeave",b="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(F=bc,O="onPointerLeave",b="onPointerEnter",y="pointer"),ge=C==null?T:ja(C),S=W==null?T:ja(W),T=new F(O,y+"leave",C,n,w),T.target=ge,T.relatedTarget=S,O=null,Kn(w)===A&&(F=new F(b,y+"enter",W,n,w),F.target=S,F.relatedTarget=ge,O=F),ge=O,C&&W)t:{for(F=C,b=W,y=0,S=F;S;S=Da(S))y++;for(S=0,O=b;O;O=Da(O))S++;for(;0<y-S;)F=Da(F),y--;for(;0<S-y;)b=Da(b),S--;for(;y--;){if(F===b||b!==null&&F===b.alternate)break t;F=Da(F),b=Da(b)}F=null}else F=null;C!==null&&cd(N,T,C,F,!1),W!==null&&ge!==null&&cd(N,ge,W,F,!0)}}e:{if(T=A?ja(A):window,C=T.nodeName&&T.nodeName.toLowerCase(),C==="select"||C==="input"&&T.type==="file")var k=Dc;else if(xc(T))if(_c)k=Cm;else{k=Am;var ae=Em}else C=T.nodeName,!C||C.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?A&&Au(A.elementType)&&(k=Dc):k=Tm;if(k&&(k=k(e,A))){Rc(N,k,n,w);break e}ae&&ae(e,T,A),e==="focusout"&&A&&T.type==="number"&&A.memoizedProps.value!=null&&Eu(T,"number",T.value)}switch(ae=A?ja(A):window,e){case"focusin":(xc(ae)||ae.contentEditable==="true")&&(aa=ae,Gu=A,Qa=null);break;case"focusout":Qa=Gu=aa=null;break;case"mousedown":ju=!0;break;case"contextmenu":case"mouseup":case"dragend":ju=!1,Gc(N,n,w);break;case"selectionchange":if(Rm)break;case"keydown":case"keyup":Gc(N,n,w)}var Q;if(Uu)e:{switch(e){case"compositionstart":var J="onCompositionStart";break e;case"compositionend":J="onCompositionEnd";break e;case"compositionupdate":J="onCompositionUpdate";break e}J=void 0}else na?Tc(e,n)&&(J="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(J="onCompositionStart");J&&(Sc&&n.locale!=="ko"&&(na||J!=="onCompositionStart"?J==="onCompositionEnd"&&na&&(Q=gc()):(nn=w,Du="value"in nn?nn.value:nn.textContent,na=!0)),ae=qi(A,J),0<ae.length&&(J=new vc(J,e,null,n,w),N.push({event:J,listeners:ae}),Q?J.data=Q:(Q=Cc(n),Q!==null&&(J.data=Q)))),(Q=pm?ym(e,n):vm(e,n))&&(J=qi(A,"onBeforeInput"),0<J.length&&(ae=new vc("onBeforeInput","beforeinput",null,n,w),N.push({event:ae,listeners:J}),ae.data=Q)),og(N,e,A,n,w)}rd(N,t)})}function Sl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qi(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=La(e,n),l!=null&&a.unshift(Sl(e,l,i)),l=La(e,t),l!=null&&a.push(Sl(e,l,i))),e.tag===3)return a;e=e.return}return[]}function Da(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function cd(e,t,n,a,l){for(var i=t._reactName,r=[];n!==null&&n!==a;){var c=n,m=c.alternate,A=c.stateNode;if(c=c.tag,m!==null&&m===a)break;c!==5&&c!==26&&c!==27||A===null||(m=A,l?(A=La(n,i),A!=null&&r.unshift(Sl(n,A,m))):l||(A=La(n,i),A!=null&&r.push(Sl(n,A,m)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var dg=/\r\n?/g,hg=/\u0000|\uFFFD/g;function sd(e){return(typeof e=="string"?e:""+e).replace(dg,`
`).replace(hg,"")}function fd(e,t){return t=sd(t),sd(e)===t}function Yi(){}function me(e,t,n,a,l,i){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||$n(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&$n(e,""+a);break;case"className":Ql(e,"class",a);break;case"tabIndex":Ql(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ql(e,n,a);break;case"style":dc(e,a,i);break;case"data":if(t!=="object"){Ql(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Jl(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&me(e,t,"name",l.name,l,null),me(e,t,"formEncType",l.formEncType,l,null),me(e,t,"formMethod",l.formMethod,l,null),me(e,t,"formTarget",l.formTarget,l,null)):(me(e,t,"encType",l.encType,l,null),me(e,t,"method",l.method,l,null),me(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Jl(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Yi);break;case"onScroll":a!=null&&ie("scroll",e);break;case"onScrollEnd":a!=null&&ie("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Jl(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Zl(e,"popover",a);break;case"xlinkActuate":Nt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Nt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Nt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Nt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Nt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Nt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Nt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Nt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Nt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Zl(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Xh.get(n)||n,Zl(e,n,a))}}function uo(e,t,n,a,l,i){switch(n){case"style":dc(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof a=="string"?$n(e,a):(typeof a=="number"||typeof a=="bigint")&&$n(e,""+a);break;case"onScroll":a!=null&&ie("scroll",e);break;case"onScrollEnd":a!=null&&ie("scrollend",e);break;case"onClick":a!=null&&(e.onclick=Yi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!tc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),i=e[We]||null,i=i!=null?i[n]:null,typeof i=="function"&&e.removeEventListener(t,i,l),typeof a=="function")){typeof i!="function"&&i!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Zl(e,n,a)}}}function Ve(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var r=n[i];if(r!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:me(e,t,i,r,n,null)}}l&&me(e,t,"srcSet",n.srcSet,n,null),a&&me(e,t,"src",n.src,n,null);return;case"input":ie("invalid",e);var c=i=r=l=null,m=null,A=null;for(a in n)if(n.hasOwnProperty(a)){var w=n[a];if(w!=null)switch(a){case"name":l=w;break;case"type":r=w;break;case"checked":m=w;break;case"defaultChecked":A=w;break;case"value":i=w;break;case"defaultValue":c=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(o(137,t));break;default:me(e,t,a,w,n,null)}}oc(e,i,c,m,A,r,l,!1),Kl(e);return;case"select":ie("invalid",e),a=r=i=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":r=c;break;case"multiple":a=c;default:me(e,t,l,c,n,null)}t=i,n=r,e.multiple=!!a,t!=null?In(e,!!a,t,!1):n!=null&&In(e,!!a,n,!0);return;case"textarea":ie("invalid",e),i=l=a=null;for(r in n)if(n.hasOwnProperty(r)&&(c=n[r],c!=null))switch(r){case"value":a=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(o(91));break;default:me(e,t,r,c,n,null)}sc(e,a,l,i),Kl(e);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(a=n[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:me(e,t,m,a,n,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(a=0;a<bl.length;a++)ie(bl[a],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(A in n)if(n.hasOwnProperty(A)&&(a=n[A],a!=null))switch(A){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:me(e,t,A,a,n,null)}return;default:if(Au(t)){for(w in n)n.hasOwnProperty(w)&&(a=n[w],a!==void 0&&uo(e,t,w,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&me(e,t,c,a,n,null))}function mg(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,r=null,c=null,m=null,A=null,w=null;for(C in n){var N=n[C];if(n.hasOwnProperty(C)&&N!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":m=N;default:a.hasOwnProperty(C)||me(e,t,C,null,a,N)}}for(var T in a){var C=a[T];if(N=n[T],a.hasOwnProperty(T)&&(C!=null||N!=null))switch(T){case"type":i=C;break;case"name":l=C;break;case"checked":A=C;break;case"defaultChecked":w=C;break;case"value":r=C;break;case"defaultValue":c=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(o(137,t));break;default:C!==N&&me(e,t,T,C,a,N)}}Su(e,r,c,m,A,w,i,l);return;case"select":C=r=c=T=null;for(i in n)if(m=n[i],n.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":C=m;default:a.hasOwnProperty(i)||me(e,t,i,null,a,m)}for(l in a)if(i=a[l],m=n[l],a.hasOwnProperty(l)&&(i!=null||m!=null))switch(l){case"value":T=i;break;case"defaultValue":c=i;break;case"multiple":r=i;default:i!==m&&me(e,t,l,i,a,m)}t=c,n=r,a=C,T!=null?In(e,!!n,T,!1):!!a!=!!n&&(t!=null?In(e,!!n,t,!0):In(e,!!n,n?[]:"",!1));return;case"textarea":C=T=null;for(c in n)if(l=n[c],n.hasOwnProperty(c)&&l!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:me(e,t,c,null,a,l)}for(r in a)if(l=a[r],i=n[r],a.hasOwnProperty(r)&&(l!=null||i!=null))switch(r){case"value":T=l;break;case"defaultValue":C=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(o(91));break;default:l!==i&&me(e,t,r,l,a,i)}cc(e,T,C);return;case"option":for(var W in n)if(T=n[W],n.hasOwnProperty(W)&&T!=null&&!a.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:me(e,t,W,null,a,T)}for(m in a)if(T=a[m],C=n[m],a.hasOwnProperty(m)&&T!==C&&(T!=null||C!=null))switch(m){case"selected":e.selected=T&&typeof T!="function"&&typeof T!="symbol";break;default:me(e,t,m,T,a,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var F in n)T=n[F],n.hasOwnProperty(F)&&T!=null&&!a.hasOwnProperty(F)&&me(e,t,F,null,a,T);for(A in a)if(T=a[A],C=n[A],a.hasOwnProperty(A)&&T!==C&&(T!=null||C!=null))switch(A){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(o(137,t));break;default:me(e,t,A,T,a,C)}return;default:if(Au(t)){for(var ge in n)T=n[ge],n.hasOwnProperty(ge)&&T!==void 0&&!a.hasOwnProperty(ge)&&uo(e,t,ge,void 0,a,T);for(w in a)T=a[w],C=n[w],!a.hasOwnProperty(w)||T===C||T===void 0&&C===void 0||uo(e,t,w,T,a,C);return}}for(var b in n)T=n[b],n.hasOwnProperty(b)&&T!=null&&!a.hasOwnProperty(b)&&me(e,t,b,null,a,T);for(N in a)T=a[N],C=n[N],!a.hasOwnProperty(N)||T===C||T==null&&C==null||me(e,t,N,T,a,C)}var ro=null,oo=null;function Vi(e){return e.nodeType===9?e:e.ownerDocument}function dd(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hd(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function co(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var so=null;function gg(){var e=window.event;return e&&e.type==="popstate"?e===so?!1:(so=e,!0):(so=null,!1)}var md=typeof setTimeout=="function"?setTimeout:void 0,pg=typeof clearTimeout=="function"?clearTimeout:void 0,gd=typeof Promise=="function"?Promise:void 0,yg=typeof queueMicrotask=="function"?queueMicrotask:typeof gd<"u"?function(e){return gd.resolve(null).then(e).catch(vg)}:md;function vg(e){setTimeout(function(){throw e})}function bn(e){return e==="head"}function pd(e,t){var n=t,a=0,l=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(0<a&&8>a){n=a;var r=e.ownerDocument;if(n&1&&El(r.documentElement),n&2&&El(r.body),n&4)for(n=r.head,El(n),r=n.firstChild;r;){var c=r.nextSibling,m=r.nodeName;r[Ga]||m==="SCRIPT"||m==="STYLE"||m==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=c}}if(l===0){e.removeChild(i),wl(t);return}l--}else n==="$"||n==="$?"||n==="$!"?l++:a=n.charCodeAt(0)-48;else a=0;n=i}while(n);wl(t)}function fo(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":fo(n),pu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function bg(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ga])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=xt(e.nextSibling),e===null)break}return null}function Sg(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=xt(e.nextSibling),e===null))return null;return e}function ho(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Eg(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var mo=null;function yd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function vd(e,t,n){switch(t=Vi(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function El(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);pu(e)}var Et=new Map,bd=new Set;function Xi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ft=H.d;H.d={f:Ag,r:Tg,D:Cg,C:xg,L:Rg,m:Dg,X:wg,S:_g,M:Mg};function Ag(){var e=Ft.f(),t=Ni();return e||t}function Tg(e){var t=Fn(e);t!==null&&t.tag===5&&t.type==="form"?Ls(t):Ft.r(e)}var _a=typeof document>"u"?null:document;function Sd(e,t,n){var a=_a;if(a&&typeof t=="string"&&t){var l=mt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),bd.has(l)||(bd.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Ve(t,"link",e),Ge(t),a.head.appendChild(t)))}}function Cg(e){Ft.D(e),Sd("dns-prefetch",e,null)}function xg(e,t){Ft.C(e,t),Sd("preconnect",e,t)}function Rg(e,t,n){Ft.L(e,t,n);var a=_a;if(a&&e&&t){var l='link[rel="preload"][as="'+mt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+mt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+mt(n.imageSizes)+'"]')):l+='[href="'+mt(e)+'"]';var i=l;switch(t){case"style":i=wa(e);break;case"script":i=Ma(e)}Et.has(i)||(e=R({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Et.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(Al(i))||t==="script"&&a.querySelector(Tl(i))||(t=a.createElement("link"),Ve(t,"link",e),Ge(t),a.head.appendChild(t)))}}function Dg(e,t){Ft.m(e,t);var n=_a;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+mt(a)+'"][href="'+mt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ma(e)}if(!Et.has(i)&&(e=R({rel:"modulepreload",href:e},t),Et.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Tl(i)))return}a=n.createElement("link"),Ve(a,"link",e),Ge(a),n.head.appendChild(a)}}}function _g(e,t,n){Ft.S(e,t,n);var a=_a;if(a&&e){var l=Jn(a).hoistableStyles,i=wa(e);t=t||"default";var r=l.get(i);if(!r){var c={loading:0,preload:null};if(r=a.querySelector(Al(i)))c.loading=5;else{e=R({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Et.get(i))&&go(e,n);var m=r=a.createElement("link");Ge(m),Ve(m,"link",e),m._p=new Promise(function(A,w){m.onload=A,m.onerror=w}),m.addEventListener("load",function(){c.loading|=1}),m.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ki(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:c},l.set(i,r)}}}function wg(e,t){Ft.X(e,t);var n=_a;if(n&&e){var a=Jn(n).hoistableScripts,l=Ma(e),i=a.get(l);i||(i=n.querySelector(Tl(l)),i||(e=R({src:e,async:!0},t),(t=Et.get(l))&&po(e,t),i=n.createElement("script"),Ge(i),Ve(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Mg(e,t){Ft.M(e,t);var n=_a;if(n&&e){var a=Jn(n).hoistableScripts,l=Ma(e),i=a.get(l);i||(i=n.querySelector(Tl(l)),i||(e=R({src:e,async:!0,type:"module"},t),(t=Et.get(l))&&po(e,t),i=n.createElement("script"),Ge(i),Ve(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Ed(e,t,n,a){var l=(l=ee.current)?Xi(l):null;if(!l)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=wa(n.href),n=Jn(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=wa(n.href);var i=Jn(l).hoistableStyles,r=i.get(e);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,r),(i=l.querySelector(Al(e)))&&!i._p&&(r.instance=i,r.state.loading=5),Et.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Et.set(e,n),i||zg(l,e,n,r.state))),t&&a===null)throw Error(o(528,""));return r}if(t&&a!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ma(n),n=Jn(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function wa(e){return'href="'+mt(e)+'"'}function Al(e){return'link[rel="stylesheet"]['+e+"]"}function Ad(e){return R({},e,{"data-precedence":e.precedence,precedence:null})}function zg(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),Ve(t,"link",n),Ge(t),e.head.appendChild(t))}function Ma(e){return'[src="'+mt(e)+'"]'}function Tl(e){return"script[async]"+e}function Td(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+mt(n.href)+'"]');if(a)return t.instance=a,Ge(a),a;var l=R({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ge(a),Ve(a,"style",l),ki(a,n.precedence,e),t.instance=a;case"stylesheet":l=wa(n.href);var i=e.querySelector(Al(l));if(i)return t.state.loading|=4,t.instance=i,Ge(i),i;a=Ad(n),(l=Et.get(l))&&go(a,l),i=(e.ownerDocument||e).createElement("link"),Ge(i);var r=i;return r._p=new Promise(function(c,m){r.onload=c,r.onerror=m}),Ve(i,"link",a),t.state.loading|=4,ki(i,n.precedence,e),t.instance=i;case"script":return i=Ma(n.src),(l=e.querySelector(Tl(i)))?(t.instance=l,Ge(l),l):(a=n,(l=Et.get(i))&&(a=R({},n),po(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Ge(l),Ve(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,ki(a,n.precedence,e));return t.instance}function ki(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,r=0;r<a.length;r++){var c=a[r];if(c.dataset.precedence===t)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function go(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function po(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Zi=null;function Cd(e,t,n){if(Zi===null){var a=new Map,l=Zi=new Map;l.set(n,a)}else l=Zi,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Ga]||i[Ze]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(t)||"";r=e+r;var c=a.get(r);c?c.push(i):a.set(r,[i])}}return a}function xd(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Ug(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Rd(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Cl=null;function Og(){}function Ng(e,t,n){if(Cl===null)throw Error(o(475));var a=Cl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=wa(n.href),i=e.querySelector(Al(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Qi.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=i,Ge(i);return}i=e.ownerDocument||e,n=Ad(n),(l=Et.get(l))&&go(n,l),i=i.createElement("link"),Ge(i);var r=i;r._p=new Promise(function(c,m){r.onload=c,r.onerror=m}),Ve(i,"link",n),t.instance=i}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Qi.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}function Bg(){if(Cl===null)throw Error(o(475));var e=Cl;return e.stylesheets&&e.count===0&&yo(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&yo(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Qi(){if(this.count--,this.count===0){if(this.stylesheets)yo(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ki=null;function yo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ki=new Map,t.forEach(Gg,e),Ki=null,Qi.call(e))}function Gg(e,t){if(!(t.state.loading&4)){var n=Ki.get(e);if(n)var a=n.get(null);else{n=new Map,Ki.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var r=l[i];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}l=t.instance,r=l.getAttribute("data-precedence"),i=n.get(r)||a,i===a&&n.set(null,l),n.set(r,l),this.count++,a=Qi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var xl={$$typeof:I,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function jg(e,t,n,a,l,i,r,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=du(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=du(0),this.hiddenUpdates=du(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function Dd(e,t,n,a,l,i,r,c,m,A,w,N){return e=new jg(e,t,n,r,c,m,A,N),t=1,i===!0&&(t|=24),i=ut(3,null,null,t),e.current=i,i.stateNode=e,t=Wu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},tr(i),e}function _d(e){return e?(e=ra,e):ra}function wd(e,t,n,a,l,i){l=_d(l),a.context===null?a.context=l:a.pendingContext=l,a=un(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=rn(e,a,t),n!==null&&(ft(n,e,t),tl(n,e,t))}function Md(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function vo(e,t){Md(e,t),(e=e.alternate)&&Md(e,t)}function zd(e){if(e.tag===13){var t=ua(e,67108864);t!==null&&ft(t,e,67108864),vo(e,67108864)}}var Fi=!0;function Lg(e,t,n,a){var l=M.T;M.T=null;var i=H.p;try{H.p=2,bo(e,t,n,a)}finally{H.p=i,M.T=l}}function Hg(e,t,n,a){var l=M.T;M.T=null;var i=H.p;try{H.p=8,bo(e,t,n,a)}finally{H.p=i,M.T=l}}function bo(e,t,n,a){if(Fi){var l=So(a);if(l===null)io(e,t,a,Ji,n),Od(e,a);else if(Yg(l,e,t,n,a))a.stopPropagation();else if(Od(e,a),t&4&&-1<qg.indexOf(e)){for(;l!==null;){var i=Fn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=Dn(i.pendingLanes);if(r!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;r;){var m=1<<31-lt(r);c.entanglements[1]|=m,r&=~m}Ot(i),(fe&6)===0&&(Ui=_t()+500,vl(0))}}break;case 13:c=ua(i,2),c!==null&&ft(c,i,2),Ni(),vo(i,2)}if(i=So(a),i===null&&io(e,t,a,Ji,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else io(e,t,a,null,n)}}function So(e){return e=Cu(e),Eo(e)}var Ji=null;function Eo(e){if(Ji=null,e=Kn(e),e!==null){var t=g(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=E(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ji=e,null}function Ud(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(xh()){case Zo:return 2;case Qo:return 8;case Yl:case Rh:return 32;case Ko:return 268435456;default:return 32}default:return 32}}var Ao=!1,Sn=null,En=null,An=null,Rl=new Map,Dl=new Map,Tn=[],qg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Od(e,t){switch(e){case"focusin":case"focusout":Sn=null;break;case"dragenter":case"dragleave":En=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":Rl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dl.delete(t.pointerId)}}function _l(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Fn(t),t!==null&&zd(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Yg(e,t,n,a,l){switch(t){case"focusin":return Sn=_l(Sn,e,t,n,a,l),!0;case"dragenter":return En=_l(En,e,t,n,a,l),!0;case"mouseover":return An=_l(An,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return Rl.set(i,_l(Rl.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Dl.set(i,_l(Dl.get(i)||null,e,t,n,a,l)),!0}return!1}function Nd(e){var t=Kn(e.target);if(t!==null){var n=g(t);if(n!==null){if(t=n.tag,t===13){if(t=E(n),t!==null){e.blockedOn=t,Nh(e.priority,function(){if(n.tag===13){var a=st();a=hu(a);var l=ua(n,a);l!==null&&ft(l,n,a),vo(n,a)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=So(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Tu=a,n.target.dispatchEvent(a),Tu=null}else return t=Fn(n),t!==null&&zd(t),e.blockedOn=n,!1;t.shift()}return!0}function Bd(e,t,n){Pi(e)&&n.delete(t)}function Vg(){Ao=!1,Sn!==null&&Pi(Sn)&&(Sn=null),En!==null&&Pi(En)&&(En=null),An!==null&&Pi(An)&&(An=null),Rl.forEach(Bd),Dl.forEach(Bd)}function Wi(e,t){e.blockedOn===t&&(e.blockedOn=null,Ao||(Ao=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Vg)))}var Ii=null;function Gd(e){Ii!==e&&(Ii=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){Ii===e&&(Ii=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Eo(a||n)===null)continue;break}var i=Fn(n);i!==null&&(e.splice(t,3),t-=3,Sr(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function wl(e){function t(m){return Wi(m,e)}Sn!==null&&Wi(Sn,e),En!==null&&Wi(En,e),An!==null&&Wi(An,e),Rl.forEach(t),Dl.forEach(t);for(var n=0;n<Tn.length;n++){var a=Tn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Tn.length&&(n=Tn[0],n.blockedOn===null);)Nd(n),n.blockedOn===null&&Tn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],r=l[We]||null;if(typeof i=="function")r||Gd(n);else if(r){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,r=i[We]||null)c=r.formAction;else if(Eo(l)!==null)continue}else c=r.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),Gd(n)}}}function To(e){this._internalRoot=e}$i.prototype.render=To.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,a=st();wd(n,a,e,t,null,null)},$i.prototype.unmount=To.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;wd(e.current,2,null,e,null,null),Ni(),t[Qn]=null}};function $i(e){this._internalRoot=e}$i.prototype.unstable_scheduleHydration=function(e){if(e){var t=Io();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Tn.length&&t!==0&&t<Tn[n].priority;n++);Tn.splice(n,0,e),n===0&&Nd(e)}};var jd=s.version;if(jd!=="19.1.0")throw Error(o(527,jd,"19.1.0"));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=v(t),e=e!==null?h(e):null,e=e===null?null:e.stateNode,e};var Xg={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!eu.isDisabled&&eu.supportsFiber)try{Oa=eu.inject(Xg),at=eu}catch{}}return zl.createRoot=function(e,t){if(!d(e))throw Error(o(299));var n=!1,a="",l=Is,i=$s,r=ef,c=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(c=t.unstable_transitionCallbacks)),t=Dd(e,1,!1,null,null,n,a,l,i,r,c,null),e[Qn]=t.current,lo(e),new To(t)},zl.hydrateRoot=function(e,t,n){if(!d(e))throw Error(o(299));var a=!1,l="",i=Is,r=$s,c=ef,m=null,A=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(m=n.unstable_transitionCallbacks),n.formState!==void 0&&(A=n.formState)),t=Dd(e,1,!0,t,n??null,a,l,i,r,c,m,A),t.context=_d(null),n=t.current,a=st(),a=hu(a),l=un(a),l.callback=null,rn(n,l,a),n=a,t.current.lanes=n,Ba(t,n),Ot(t),e[Qn]=t.current,lo(e),new $i(t)},zl.version="19.1.0",zl}var Kd;function $g(){if(Kd)return xo.exports;Kd=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(s){console.error(s)}}return u(),xo.exports=Ig(),xo.exports}var ep=$g(),D=No(),Ul={},Fd;function tp(){if(Fd)return Ul;Fd=1,Object.defineProperty(Ul,"__esModule",{value:!0}),Ul.parse=E,Ul.serialize=h;const u=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,s=/^[\u0021-\u003A\u003C-\u007E]*$/,f=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,o=/^[\u0020-\u003A\u003D-\u007E]*$/,d=Object.prototype.toString,g=(()=>{const _=function(){};return _.prototype=Object.create(null),_})();function E(_,Y){const G=new g,V=_.length;if(V<2)return G;const Z=(Y==null?void 0:Y.decode)||R;let j=0;do{const X=_.indexOf("=",j);if(X===-1)break;const I=_.indexOf(";",j),re=I===-1?V:I;if(X>re){j=_.lastIndexOf(";",X-1)+1;continue}const $=x(_,j,X),Me=v(_,X,$),Ce=_.slice($,Me);if(G[Ce]===void 0){let De=x(_,X+1,re),be=v(_,re,De);const Fe=Z(_.slice(De,be));G[Ce]=Fe}j=re+1}while(j<V);return G}function x(_,Y,G){do{const V=_.charCodeAt(Y);if(V!==32&&V!==9)return Y}while(++Y<G);return G}function v(_,Y,G){for(;Y>G;){const V=_.charCodeAt(--Y);if(V!==32&&V!==9)return Y+1}return G}function h(_,Y,G){const V=(G==null?void 0:G.encode)||encodeURIComponent;if(!u.test(_))throw new TypeError(`argument name is invalid: ${_}`);const Z=V(Y);if(!s.test(Z))throw new TypeError(`argument val is invalid: ${Y}`);let j=_+"="+Z;if(!G)return j;if(G.maxAge!==void 0){if(!Number.isInteger(G.maxAge))throw new TypeError(`option maxAge is invalid: ${G.maxAge}`);j+="; Max-Age="+G.maxAge}if(G.domain){if(!f.test(G.domain))throw new TypeError(`option domain is invalid: ${G.domain}`);j+="; Domain="+G.domain}if(G.path){if(!o.test(G.path))throw new TypeError(`option path is invalid: ${G.path}`);j+="; Path="+G.path}if(G.expires){if(!U(G.expires)||!Number.isFinite(G.expires.valueOf()))throw new TypeError(`option expires is invalid: ${G.expires}`);j+="; Expires="+G.expires.toUTCString()}if(G.httpOnly&&(j+="; HttpOnly"),G.secure&&(j+="; Secure"),G.partitioned&&(j+="; Partitioned"),G.priority)switch(typeof G.priority=="string"?G.priority.toLowerCase():void 0){case"low":j+="; Priority=Low";break;case"medium":j+="; Priority=Medium";break;case"high":j+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${G.priority}`)}if(G.sameSite)switch(typeof G.sameSite=="string"?G.sameSite.toLowerCase():G.sameSite){case!0:case"strict":j+="; SameSite=Strict";break;case"lax":j+="; SameSite=Lax";break;case"none":j+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${G.sameSite}`)}return j}function R(_){if(_.indexOf("%")===-1)return _;try{return decodeURIComponent(_)}catch{return _}}function U(_){return d.call(_)==="[object Date]"}return Ul}tp();var Jd="popstate";function np(u={}){function s(d,g){let{pathname:E="/",search:x="",hash:v=""}=Zn(d.location.hash.substring(1));return!E.startsWith("/")&&!E.startsWith(".")&&(E="/"+E),Uo("",{pathname:E,search:x,hash:v},g.state&&g.state.usr||null,g.state&&g.state.key||"default")}function f(d,g){let E=d.document.querySelector("base"),x="";if(E&&E.getAttribute("href")){let v=d.location.href,h=v.indexOf("#");x=h===-1?v:v.slice(0,h)}return x+"#"+(typeof g=="string"?g:Nl(g))}function o(d,g){At(d.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(g)})`)}return lp(s,f,o,u)}function Ae(u,s){if(u===!1||u===null||typeof u>"u")throw new Error(s)}function At(u,s){if(!u){typeof console<"u"&&console.warn(s);try{throw new Error(s)}catch{}}}function ap(){return Math.random().toString(36).substring(2,10)}function Pd(u,s){return{usr:u.state,key:u.key,idx:s}}function Uo(u,s,f=null,o){return{pathname:typeof u=="string"?u:u.pathname,search:"",hash:"",...typeof s=="string"?Zn(s):s,state:f,key:s&&s.key||o||ap()}}function Nl({pathname:u="/",search:s="",hash:f=""}){return s&&s!=="?"&&(u+=s.charAt(0)==="?"?s:"?"+s),f&&f!=="#"&&(u+=f.charAt(0)==="#"?f:"#"+f),u}function Zn(u){let s={};if(u){let f=u.indexOf("#");f>=0&&(s.hash=u.substring(f),u=u.substring(0,f));let o=u.indexOf("?");o>=0&&(s.search=u.substring(o),u=u.substring(0,o)),u&&(s.pathname=u)}return s}function lp(u,s,f,o={}){let{window:d=document.defaultView,v5Compat:g=!1}=o,E=d.history,x="POP",v=null,h=R();h==null&&(h=0,E.replaceState({...E.state,idx:h},""));function R(){return(E.state||{idx:null}).idx}function U(){x="POP";let Z=R(),j=Z==null?null:Z-h;h=Z,v&&v({action:x,location:V.location,delta:j})}function _(Z,j){x="PUSH";let X=Uo(V.location,Z,j);f&&f(X,Z),h=R()+1;let I=Pd(X,h),re=V.createHref(X);try{E.pushState(I,"",re)}catch($){if($ instanceof DOMException&&$.name==="DataCloneError")throw $;d.location.assign(re)}g&&v&&v({action:x,location:V.location,delta:1})}function Y(Z,j){x="REPLACE";let X=Uo(V.location,Z,j);f&&f(X,Z),h=R();let I=Pd(X,h),re=V.createHref(X);E.replaceState(I,"",re),g&&v&&v({action:x,location:V.location,delta:0})}function G(Z){return ip(Z)}let V={get action(){return x},get location(){return u(d,E)},listen(Z){if(v)throw new Error("A history only accepts one active listener");return d.addEventListener(Jd,U),v=Z,()=>{d.removeEventListener(Jd,U),v=null}},createHref(Z){return s(d,Z)},createURL:G,encodeLocation(Z){let j=G(Z);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:_,replace:Y,go(Z){return E.go(Z)}};return V}function ip(u,s=!1){let f="http://localhost";typeof window<"u"&&(f=window.location.origin!=="null"?window.location.origin:window.location.href),Ae(f,"No window.location.(origin|href) available to create URL");let o=typeof u=="string"?u:Nl(u);return o=o.replace(/ $/,"%20"),!s&&o.startsWith("//")&&(o=f+o),new URL(o,f)}function lh(u,s,f="/"){return up(u,s,f,!1)}function up(u,s,f,o){let d=typeof s=="string"?Zn(s):s,g=Wt(d.pathname||"/",f);if(g==null)return null;let E=ih(u);rp(E);let x=null;for(let v=0;x==null&&v<E.length;++v){let h=vp(g);x=pp(E[v],h,o)}return x}function ih(u,s=[],f=[],o=""){let d=(g,E,x)=>{let v={relativePath:x===void 0?g.path||"":x,caseSensitive:g.caseSensitive===!0,childrenIndex:E,route:g};v.relativePath.startsWith("/")&&(Ae(v.relativePath.startsWith(o),`Absolute route path "${v.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(o.length));let h=Pt([o,v.relativePath]),R=f.concat(v);g.children&&g.children.length>0&&(Ae(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${h}".`),ih(g.children,s,R,h)),!(g.path==null&&!g.index)&&s.push({path:h,score:mp(h,g.index),routesMeta:R})};return u.forEach((g,E)=>{var x;if(g.path===""||!((x=g.path)!=null&&x.includes("?")))d(g,E);else for(let v of uh(g.path))d(g,E,v)}),s}function uh(u){let s=u.split("/");if(s.length===0)return[];let[f,...o]=s,d=f.endsWith("?"),g=f.replace(/\?$/,"");if(o.length===0)return d?[g,""]:[g];let E=uh(o.join("/")),x=[];return x.push(...E.map(v=>v===""?g:[g,v].join("/"))),d&&x.push(...E),x.map(v=>u.startsWith("/")&&v===""?"/":v)}function rp(u){u.sort((s,f)=>s.score!==f.score?f.score-s.score:gp(s.routesMeta.map(o=>o.childrenIndex),f.routesMeta.map(o=>o.childrenIndex)))}var op=/^:[\w-]+$/,cp=3,sp=2,fp=1,dp=10,hp=-2,Wd=u=>u==="*";function mp(u,s){let f=u.split("/"),o=f.length;return f.some(Wd)&&(o+=hp),s&&(o+=sp),f.filter(d=>!Wd(d)).reduce((d,g)=>d+(op.test(g)?cp:g===""?fp:dp),o)}function gp(u,s){return u.length===s.length&&u.slice(0,-1).every((o,d)=>o===s[d])?u[u.length-1]-s[s.length-1]:0}function pp(u,s,f=!1){let{routesMeta:o}=u,d={},g="/",E=[];for(let x=0;x<o.length;++x){let v=o[x],h=x===o.length-1,R=g==="/"?s:s.slice(g.length)||"/",U=lu({path:v.relativePath,caseSensitive:v.caseSensitive,end:h},R),_=v.route;if(!U&&h&&f&&!o[o.length-1].route.index&&(U=lu({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},R)),!U)return null;Object.assign(d,U.params),E.push({params:d,pathname:Pt([g,U.pathname]),pathnameBase:Ap(Pt([g,U.pathnameBase])),route:_}),U.pathnameBase!=="/"&&(g=Pt([g,U.pathnameBase]))}return E}function lu(u,s){typeof u=="string"&&(u={path:u,caseSensitive:!1,end:!0});let[f,o]=yp(u.path,u.caseSensitive,u.end),d=s.match(f);if(!d)return null;let g=d[0],E=g.replace(/(.)\/+$/,"$1"),x=d.slice(1);return{params:o.reduce((h,{paramName:R,isOptional:U},_)=>{if(R==="*"){let G=x[_]||"";E=g.slice(0,g.length-G.length).replace(/(.)\/+$/,"$1")}const Y=x[_];return U&&!Y?h[R]=void 0:h[R]=(Y||"").replace(/%2F/g,"/"),h},{}),pathname:g,pathnameBase:E,pattern:u}}function yp(u,s=!1,f=!0){At(u==="*"||!u.endsWith("*")||u.endsWith("/*"),`Route path "${u}" will be treated as if it were "${u.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/,"/*")}".`);let o=[],d="^"+u.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(E,x,v)=>(o.push({paramName:x,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return u.endsWith("*")?(o.push({paramName:"*"}),d+=u==="*"||u==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):f?d+="\\/*$":u!==""&&u!=="/"&&(d+="(?:(?=\\/|$))"),[new RegExp(d,s?void 0:"i"),o]}function vp(u){try{return u.split("/").map(s=>decodeURIComponent(s).replace(/\//g,"%2F")).join("/")}catch(s){return At(!1,`The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${s}).`),u}}function Wt(u,s){if(s==="/")return u;if(!u.toLowerCase().startsWith(s.toLowerCase()))return null;let f=s.endsWith("/")?s.length-1:s.length,o=u.charAt(f);return o&&o!=="/"?null:u.slice(f)||"/"}function bp(u,s="/"){let{pathname:f,search:o="",hash:d=""}=typeof u=="string"?Zn(u):u;return{pathname:f?f.startsWith("/")?f:Sp(f,s):s,search:Tp(o),hash:Cp(d)}}function Sp(u,s){let f=s.replace(/\/+$/,"").split("/");return u.split("/").forEach(d=>{d===".."?f.length>1&&f.pop():d!=="."&&f.push(d)}),f.length>1?f.join("/"):"/"}function Mo(u,s,f,o){return`Cannot include a '${u}' character in a manually specified \`to.${s}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${f}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ep(u){return u.filter((s,f)=>f===0||s.route.path&&s.route.path.length>0)}function Bo(u){let s=Ep(u);return s.map((f,o)=>o===s.length-1?f.pathname:f.pathnameBase)}function Go(u,s,f,o=!1){let d;typeof u=="string"?d=Zn(u):(d={...u},Ae(!d.pathname||!d.pathname.includes("?"),Mo("?","pathname","search",d)),Ae(!d.pathname||!d.pathname.includes("#"),Mo("#","pathname","hash",d)),Ae(!d.search||!d.search.includes("#"),Mo("#","search","hash",d)));let g=u===""||d.pathname==="",E=g?"/":d.pathname,x;if(E==null)x=f;else{let U=s.length-1;if(!o&&E.startsWith("..")){let _=E.split("/");for(;_[0]==="..";)_.shift(),U-=1;d.pathname=_.join("/")}x=U>=0?s[U]:"/"}let v=bp(d,x),h=E&&E!=="/"&&E.endsWith("/"),R=(g||E===".")&&f.endsWith("/");return!v.pathname.endsWith("/")&&(h||R)&&(v.pathname+="/"),v}var Pt=u=>u.join("/").replace(/\/\/+/g,"/"),Ap=u=>u.replace(/\/+$/,"").replace(/^\/*/,"/"),Tp=u=>!u||u==="?"?"":u.startsWith("?")?u:"?"+u,Cp=u=>!u||u==="#"?"":u.startsWith("#")?u:"#"+u;function xp(u){return u!=null&&typeof u.status=="number"&&typeof u.statusText=="string"&&typeof u.internal=="boolean"&&"data"in u}var rh=["POST","PUT","PATCH","DELETE"];new Set(rh);var Rp=["GET",...rh];new Set(Rp);var za=D.createContext(null);za.displayName="DataRouter";var uu=D.createContext(null);uu.displayName="DataRouterState";var oh=D.createContext({isTransitioning:!1});oh.displayName="ViewTransition";var Dp=D.createContext(new Map);Dp.displayName="Fetchers";var _p=D.createContext(null);_p.displayName="Await";var Rt=D.createContext(null);Rt.displayName="Navigation";var Gl=D.createContext(null);Gl.displayName="Location";var Dt=D.createContext({outlet:null,matches:[],isDataRoute:!1});Dt.displayName="Route";var jo=D.createContext(null);jo.displayName="RouteError";function wp(u,{relative:s}={}){Ae(Ua(),"useHref() may be used only in the context of a <Router> component.");let{basename:f,navigator:o}=D.useContext(Rt),{hash:d,pathname:g,search:E}=jl(u,{relative:s}),x=g;return f!=="/"&&(x=g==="/"?f:Pt([f,g])),o.createHref({pathname:x,search:E,hash:d})}function Ua(){return D.useContext(Gl)!=null}function It(){return Ae(Ua(),"useLocation() may be used only in the context of a <Router> component."),D.useContext(Gl).location}var ch="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function sh(u){D.useContext(Rt).static||D.useLayoutEffect(u)}function fh(){let{isDataRoute:u}=D.useContext(Dt);return u?Xp():Mp()}function Mp(){Ae(Ua(),"useNavigate() may be used only in the context of a <Router> component.");let u=D.useContext(za),{basename:s,navigator:f}=D.useContext(Rt),{matches:o}=D.useContext(Dt),{pathname:d}=It(),g=JSON.stringify(Bo(o)),E=D.useRef(!1);return sh(()=>{E.current=!0}),D.useCallback((v,h={})=>{if(At(E.current,ch),!E.current)return;if(typeof v=="number"){f.go(v);return}let R=Go(v,JSON.parse(g),d,h.relative==="path");u==null&&s!=="/"&&(R.pathname=R.pathname==="/"?s:Pt([s,R.pathname])),(h.replace?f.replace:f.push)(R,h.state,h)},[s,f,g,d,u])}D.createContext(null);function zp(){let{matches:u}=D.useContext(Dt),s=u[u.length-1];return s?s.params:{}}function jl(u,{relative:s}={}){let{matches:f}=D.useContext(Dt),{pathname:o}=It(),d=JSON.stringify(Bo(f));return D.useMemo(()=>Go(u,JSON.parse(d),o,s==="path"),[u,d,o,s])}function Up(u,s){return dh(u,s)}function dh(u,s,f,o){var j;Ae(Ua(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:d}=D.useContext(Rt),{matches:g}=D.useContext(Dt),E=g[g.length-1],x=E?E.params:{},v=E?E.pathname:"/",h=E?E.pathnameBase:"/",R=E&&E.route;{let X=R&&R.path||"";hh(v,!R||X.endsWith("*")||X.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${X}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${X}"> to <Route path="${X==="/"?"*":`${X}/*`}">.`)}let U=It(),_;if(s){let X=typeof s=="string"?Zn(s):s;Ae(h==="/"||((j=X.pathname)==null?void 0:j.startsWith(h)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${X.pathname}" was given in the \`location\` prop.`),_=X}else _=U;let Y=_.pathname||"/",G=Y;if(h!=="/"){let X=h.replace(/^\//,"").split("/");G="/"+Y.replace(/^\//,"").split("/").slice(X.length).join("/")}let V=lh(u,{pathname:G});At(R||V!=null,`No routes matched location "${_.pathname}${_.search}${_.hash}" `),At(V==null||V[V.length-1].route.element!==void 0||V[V.length-1].route.Component!==void 0||V[V.length-1].route.lazy!==void 0,`Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let Z=jp(V&&V.map(X=>Object.assign({},X,{params:Object.assign({},x,X.params),pathname:Pt([h,d.encodeLocation?d.encodeLocation(X.pathname).pathname:X.pathname]),pathnameBase:X.pathnameBase==="/"?h:Pt([h,d.encodeLocation?d.encodeLocation(X.pathnameBase).pathname:X.pathnameBase])})),g,f,o);return s&&Z?D.createElement(Gl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",..._},navigationType:"POP"}},Z):Z}function Op(){let u=Vp(),s=xp(u)?`${u.status} ${u.statusText}`:u instanceof Error?u.message:JSON.stringify(u),f=u instanceof Error?u.stack:null,o="rgba(200,200,200, 0.5)",d={padding:"0.5rem",backgroundColor:o},g={padding:"2px 4px",backgroundColor:o},E=null;return console.error("Error handled by React Router default ErrorBoundary:",u),E=D.createElement(D.Fragment,null,D.createElement("p",null,"💿 Hey developer 👋"),D.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",D.createElement("code",{style:g},"ErrorBoundary")," or"," ",D.createElement("code",{style:g},"errorElement")," prop on your route.")),D.createElement(D.Fragment,null,D.createElement("h2",null,"Unexpected Application Error!"),D.createElement("h3",{style:{fontStyle:"italic"}},s),f?D.createElement("pre",{style:d},f):null,E)}var Np=D.createElement(Op,null),Bp=class extends D.Component{constructor(u){super(u),this.state={location:u.location,revalidation:u.revalidation,error:u.error}}static getDerivedStateFromError(u){return{error:u}}static getDerivedStateFromProps(u,s){return s.location!==u.location||s.revalidation!=="idle"&&u.revalidation==="idle"?{error:u.error,location:u.location,revalidation:u.revalidation}:{error:u.error!==void 0?u.error:s.error,location:s.location,revalidation:u.revalidation||s.revalidation}}componentDidCatch(u,s){console.error("React Router caught the following error during render",u,s)}render(){return this.state.error!==void 0?D.createElement(Dt.Provider,{value:this.props.routeContext},D.createElement(jo.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Gp({routeContext:u,match:s,children:f}){let o=D.useContext(za);return o&&o.static&&o.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=s.route.id),D.createElement(Dt.Provider,{value:u},f)}function jp(u,s=[],f=null,o=null){if(u==null){if(!f)return null;if(f.errors)u=f.matches;else if(s.length===0&&!f.initialized&&f.matches.length>0)u=f.matches;else return null}let d=u,g=f==null?void 0:f.errors;if(g!=null){let v=d.findIndex(h=>h.route.id&&(g==null?void 0:g[h.route.id])!==void 0);Ae(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`),d=d.slice(0,Math.min(d.length,v+1))}let E=!1,x=-1;if(f)for(let v=0;v<d.length;v++){let h=d[v];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(x=v),h.route.id){let{loaderData:R,errors:U}=f,_=h.route.loader&&!R.hasOwnProperty(h.route.id)&&(!U||U[h.route.id]===void 0);if(h.route.lazy||_){E=!0,x>=0?d=d.slice(0,x+1):d=[d[0]];break}}}return d.reduceRight((v,h,R)=>{let U,_=!1,Y=null,G=null;f&&(U=g&&h.route.id?g[h.route.id]:void 0,Y=h.route.errorElement||Np,E&&(x<0&&R===0?(hh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),_=!0,G=null):x===R&&(_=!0,G=h.route.hydrateFallbackElement||null)));let V=s.concat(d.slice(0,R+1)),Z=()=>{let j;return U?j=Y:_?j=G:h.route.Component?j=D.createElement(h.route.Component,null):h.route.element?j=h.route.element:j=v,D.createElement(Gp,{match:h,routeContext:{outlet:v,matches:V,isDataRoute:f!=null},children:j})};return f&&(h.route.ErrorBoundary||h.route.errorElement||R===0)?D.createElement(Bp,{location:f.location,revalidation:f.revalidation,component:Y,error:U,children:Z(),routeContext:{outlet:null,matches:V,isDataRoute:!0}}):Z()},null)}function Lo(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Lp(u){let s=D.useContext(za);return Ae(s,Lo(u)),s}function Hp(u){let s=D.useContext(uu);return Ae(s,Lo(u)),s}function qp(u){let s=D.useContext(Dt);return Ae(s,Lo(u)),s}function Ho(u){let s=qp(u),f=s.matches[s.matches.length-1];return Ae(f.route.id,`${u} can only be used on routes that contain a unique "id"`),f.route.id}function Yp(){return Ho("useRouteId")}function Vp(){var o;let u=D.useContext(jo),s=Hp("useRouteError"),f=Ho("useRouteError");return u!==void 0?u:(o=s.errors)==null?void 0:o[f]}function Xp(){let{router:u}=Lp("useNavigate"),s=Ho("useNavigate"),f=D.useRef(!1);return sh(()=>{f.current=!0}),D.useCallback(async(d,g={})=>{At(f.current,ch),f.current&&(typeof d=="number"?u.navigate(d):await u.navigate(d,{fromRouteId:s,...g}))},[u,s])}var Id={};function hh(u,s,f){!s&&!Id[u]&&(Id[u]=!0,At(!1,f))}D.memo(kp);function kp({routes:u,future:s,state:f}){return dh(u,void 0,f,s)}function Wv({to:u,replace:s,state:f,relative:o}){Ae(Ua(),"<Navigate> may be used only in the context of a <Router> component.");let{static:d}=D.useContext(Rt);At(!d,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:g}=D.useContext(Dt),{pathname:E}=It(),x=fh(),v=Go(u,Bo(g),E,o==="path"),h=JSON.stringify(v);return D.useEffect(()=>{x(JSON.parse(h),{replace:s,state:f,relative:o})},[x,h,o,s,f]),null}function Jt(u){Ae(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Zp({basename:u="/",children:s=null,location:f,navigationType:o="POP",navigator:d,static:g=!1}){Ae(!Ua(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let E=u.replace(/^\/*/,"/"),x=D.useMemo(()=>({basename:E,navigator:d,static:g,future:{}}),[E,d,g]);typeof f=="string"&&(f=Zn(f));let{pathname:v="/",search:h="",hash:R="",state:U=null,key:_="default"}=f,Y=D.useMemo(()=>{let G=Wt(v,E);return G==null?null:{location:{pathname:G,search:h,hash:R,state:U,key:_},navigationType:o}},[E,v,h,R,U,_,o]);return At(Y!=null,`<Router basename="${E}"> is not able to match the URL "${v}${h}${R}" because it does not start with the basename, so the <Router> won't render anything.`),Y==null?null:D.createElement(Rt.Provider,{value:x},D.createElement(Gl.Provider,{children:s,value:Y}))}function Qp({children:u,location:s}){return Up(Oo(u),s)}function Oo(u,s=[]){let f=[];return D.Children.forEach(u,(o,d)=>{if(!D.isValidElement(o))return;let g=[...s,d];if(o.type===D.Fragment){f.push.apply(f,Oo(o.props.children,g));return}Ae(o.type===Jt,`[${typeof o.type=="string"?o.type:o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ae(!o.props.index||!o.props.children,"An index route cannot have child routes.");let E={id:o.props.id||g.join("-"),caseSensitive:o.props.caseSensitive,element:o.props.element,Component:o.props.Component,index:o.props.index,path:o.props.path,loader:o.props.loader,action:o.props.action,hydrateFallbackElement:o.props.hydrateFallbackElement,HydrateFallback:o.props.HydrateFallback,errorElement:o.props.errorElement,ErrorBoundary:o.props.ErrorBoundary,hasErrorBoundary:o.props.hasErrorBoundary===!0||o.props.ErrorBoundary!=null||o.props.errorElement!=null,shouldRevalidate:o.props.shouldRevalidate,handle:o.props.handle,lazy:o.props.lazy};o.props.children&&(E.children=Oo(o.props.children,g)),f.push(E)}),f}var nu="get",au="application/x-www-form-urlencoded";function ru(u){return u!=null&&typeof u.tagName=="string"}function Kp(u){return ru(u)&&u.tagName.toLowerCase()==="button"}function Fp(u){return ru(u)&&u.tagName.toLowerCase()==="form"}function Jp(u){return ru(u)&&u.tagName.toLowerCase()==="input"}function Pp(u){return!!(u.metaKey||u.altKey||u.ctrlKey||u.shiftKey)}function Wp(u,s){return u.button===0&&(!s||s==="_self")&&!Pp(u)}var tu=null;function Ip(){if(tu===null)try{new FormData(document.createElement("form"),0),tu=!1}catch{tu=!0}return tu}var $p=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function zo(u){return u!=null&&!$p.has(u)?(At(!1,`"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${au}"`),null):u}function ey(u,s){let f,o,d,g,E;if(Fp(u)){let x=u.getAttribute("action");o=x?Wt(x,s):null,f=u.getAttribute("method")||nu,d=zo(u.getAttribute("enctype"))||au,g=new FormData(u)}else if(Kp(u)||Jp(u)&&(u.type==="submit"||u.type==="image")){let x=u.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=u.getAttribute("formaction")||x.getAttribute("action");if(o=v?Wt(v,s):null,f=u.getAttribute("formmethod")||x.getAttribute("method")||nu,d=zo(u.getAttribute("formenctype"))||zo(x.getAttribute("enctype"))||au,g=new FormData(x,u),!Ip()){let{name:h,type:R,value:U}=u;if(R==="image"){let _=h?`${h}.`:"";g.append(`${_}x`,"0"),g.append(`${_}y`,"0")}else h&&g.append(h,U)}}else{if(ru(u))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');f=nu,o=null,d=au,E=u}return g&&d==="text/plain"&&(E=g,g=void 0),{action:o,method:f.toLowerCase(),encType:d,formData:g,body:E}}function qo(u,s){if(u===!1||u===null||typeof u>"u")throw new Error(s)}async function ty(u,s){if(u.id in s)return s[u.id];try{let f=await import(u.module);return s[u.id]=f,f}catch(f){return console.error(`Error loading route module \`${u.module}\`, reloading page...`),console.error(f),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function ny(u){return u==null?!1:u.href==null?u.rel==="preload"&&typeof u.imageSrcSet=="string"&&typeof u.imageSizes=="string":typeof u.rel=="string"&&typeof u.href=="string"}async function ay(u,s,f){let o=await Promise.all(u.map(async d=>{let g=s.routes[d.route.id];if(g){let E=await ty(g,f);return E.links?E.links():[]}return[]}));return ry(o.flat(1).filter(ny).filter(d=>d.rel==="stylesheet"||d.rel==="preload").map(d=>d.rel==="stylesheet"?{...d,rel:"prefetch",as:"style"}:{...d,rel:"prefetch"}))}function $d(u,s,f,o,d,g){let E=(v,h)=>f[h]?v.route.id!==f[h].route.id:!0,x=(v,h)=>{var R;return f[h].pathname!==v.pathname||((R=f[h].route.path)==null?void 0:R.endsWith("*"))&&f[h].params["*"]!==v.params["*"]};return g==="assets"?s.filter((v,h)=>E(v,h)||x(v,h)):g==="data"?s.filter((v,h)=>{var U;let R=o.routes[v.route.id];if(!R||!R.hasLoader)return!1;if(E(v,h)||x(v,h))return!0;if(v.route.shouldRevalidate){let _=v.route.shouldRevalidate({currentUrl:new URL(d.pathname+d.search+d.hash,window.origin),currentParams:((U=f[0])==null?void 0:U.params)||{},nextUrl:new URL(u,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof _=="boolean")return _}return!0}):[]}function ly(u,s,{includeHydrateFallback:f}={}){return iy(u.map(o=>{let d=s.routes[o.route.id];if(!d)return[];let g=[d.module];return d.clientActionModule&&(g=g.concat(d.clientActionModule)),d.clientLoaderModule&&(g=g.concat(d.clientLoaderModule)),f&&d.hydrateFallbackModule&&(g=g.concat(d.hydrateFallbackModule)),d.imports&&(g=g.concat(d.imports)),g}).flat(1))}function iy(u){return[...new Set(u)]}function uy(u){let s={},f=Object.keys(u).sort();for(let o of f)s[o]=u[o];return s}function ry(u,s){let f=new Set;return new Set(s),u.reduce((o,d)=>{let g=JSON.stringify(uy(d));return f.has(g)||(f.add(g),o.push({key:g,link:d})),o},[])}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var oy=new Set([100,101,204,205]);function cy(u,s){let f=typeof u=="string"?new URL(u,typeof window>"u"?"server://singlefetch/":window.location.origin):u;return f.pathname==="/"?f.pathname="_root.data":s&&Wt(f.pathname,s)==="/"?f.pathname=`${s.replace(/\/$/,"")}/_root.data`:f.pathname=`${f.pathname.replace(/\/$/,"")}.data`,f}function mh(){let u=D.useContext(za);return qo(u,"You must render this element inside a <DataRouterContext.Provider> element"),u}function sy(){let u=D.useContext(uu);return qo(u,"You must render this element inside a <DataRouterStateContext.Provider> element"),u}var Yo=D.createContext(void 0);Yo.displayName="FrameworkContext";function gh(){let u=D.useContext(Yo);return qo(u,"You must render this element inside a <HydratedRouter> element"),u}function fy(u,s){let f=D.useContext(Yo),[o,d]=D.useState(!1),[g,E]=D.useState(!1),{onFocus:x,onBlur:v,onMouseEnter:h,onMouseLeave:R,onTouchStart:U}=s,_=D.useRef(null);D.useEffect(()=>{if(u==="render"&&E(!0),u==="viewport"){let V=j=>{j.forEach(X=>{E(X.isIntersecting)})},Z=new IntersectionObserver(V,{threshold:.5});return _.current&&Z.observe(_.current),()=>{Z.disconnect()}}},[u]),D.useEffect(()=>{if(o){let V=setTimeout(()=>{E(!0)},100);return()=>{clearTimeout(V)}}},[o]);let Y=()=>{d(!0)},G=()=>{d(!1),E(!1)};return f?u!=="intent"?[g,_,{}]:[g,_,{onFocus:Ol(x,Y),onBlur:Ol(v,G),onMouseEnter:Ol(h,Y),onMouseLeave:Ol(R,G),onTouchStart:Ol(U,Y)}]:[!1,_,{}]}function Ol(u,s){return f=>{u&&u(f),f.defaultPrevented||s(f)}}function dy({page:u,...s}){let{router:f}=mh(),o=D.useMemo(()=>lh(f.routes,u,f.basename),[f.routes,u,f.basename]);return o?D.createElement(my,{page:u,matches:o,...s}):null}function hy(u){let{manifest:s,routeModules:f}=gh(),[o,d]=D.useState([]);return D.useEffect(()=>{let g=!1;return ay(u,s,f).then(E=>{g||d(E)}),()=>{g=!0}},[u,s,f]),o}function my({page:u,matches:s,...f}){let o=It(),{manifest:d,routeModules:g}=gh(),{basename:E}=mh(),{loaderData:x,matches:v}=sy(),h=D.useMemo(()=>$d(u,s,v,d,o,"data"),[u,s,v,d,o]),R=D.useMemo(()=>$d(u,s,v,d,o,"assets"),[u,s,v,d,o]),U=D.useMemo(()=>{if(u===o.pathname+o.search+o.hash)return[];let G=new Set,V=!1;if(s.forEach(j=>{var I;let X=d.routes[j.route.id];!X||!X.hasLoader||(!h.some(re=>re.route.id===j.route.id)&&j.route.id in x&&((I=g[j.route.id])!=null&&I.shouldRevalidate)||X.hasClientLoader?V=!0:G.add(j.route.id))}),G.size===0)return[];let Z=cy(u,E);return V&&G.size>0&&Z.searchParams.set("_routes",s.filter(j=>G.has(j.route.id)).map(j=>j.route.id).join(",")),[Z.pathname+Z.search]},[E,x,o,d,h,s,u,g]),_=D.useMemo(()=>ly(R,d),[R,d]),Y=hy(R);return D.createElement(D.Fragment,null,U.map(G=>D.createElement("link",{key:G,rel:"prefetch",as:"fetch",href:G,...f})),_.map(G=>D.createElement("link",{key:G,rel:"modulepreload",href:G,...f})),Y.map(({key:G,link:V})=>D.createElement("link",{key:G,...V})))}function gy(...u){return s=>{u.forEach(f=>{typeof f=="function"?f(s):f!=null&&(f.current=s)})}}var ph=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{ph&&(window.__reactRouterVersion="7.6.2")}catch{}function py({basename:u,children:s,window:f}){let o=D.useRef();o.current==null&&(o.current=np({window:f,v5Compat:!0}));let d=o.current,[g,E]=D.useState({action:d.action,location:d.location}),x=D.useCallback(v=>{D.startTransition(()=>E(v))},[E]);return D.useLayoutEffect(()=>d.listen(x),[d,x]),D.createElement(Zp,{basename:u,children:s,location:g.location,navigationType:g.action,navigator:d})}var yh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Pe=D.forwardRef(function({onClick:s,discover:f="render",prefetch:o="none",relative:d,reloadDocument:g,replace:E,state:x,target:v,to:h,preventScrollReset:R,viewTransition:U,..._},Y){let{basename:G}=D.useContext(Rt),V=typeof h=="string"&&yh.test(h),Z,j=!1;if(typeof h=="string"&&V&&(Z=h,ph))try{let be=new URL(window.location.href),Fe=h.startsWith("//")?new URL(be.protocol+h):new URL(h),dt=Wt(Fe.pathname,G);Fe.origin===be.origin&&dt!=null?h=dt+Fe.search+Fe.hash:j=!0}catch{At(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let X=wp(h,{relative:d}),[I,re,$]=fy(o,_),Me=by(h,{replace:E,state:x,target:v,preventScrollReset:R,relative:d,viewTransition:U});function Ce(be){s&&s(be),be.defaultPrevented||Me(be)}let De=D.createElement("a",{..._,...$,href:Z||X,onClick:j||g?s:Ce,ref:gy(Y,re),target:v,"data-discover":!V&&f==="render"?"true":void 0});return I&&!V?D.createElement(D.Fragment,null,De,D.createElement(dy,{page:X})):De});Pe.displayName="Link";var vh=D.forwardRef(function({"aria-current":s="page",caseSensitive:f=!1,className:o="",end:d=!1,style:g,to:E,viewTransition:x,children:v,...h},R){let U=jl(E,{relative:h.relative}),_=It(),Y=D.useContext(uu),{navigator:G,basename:V}=D.useContext(Rt),Z=Y!=null&&Cy(U)&&x===!0,j=G.encodeLocation?G.encodeLocation(U).pathname:U.pathname,X=_.pathname,I=Y&&Y.navigation&&Y.navigation.location?Y.navigation.location.pathname:null;f||(X=X.toLowerCase(),I=I?I.toLowerCase():null,j=j.toLowerCase()),I&&V&&(I=Wt(I,V)||I);const re=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let $=X===j||!d&&X.startsWith(j)&&X.charAt(re)==="/",Me=I!=null&&(I===j||!d&&I.startsWith(j)&&I.charAt(j.length)==="/"),Ce={isActive:$,isPending:Me,isTransitioning:Z},De=$?s:void 0,be;typeof o=="function"?be=o(Ce):be=[o,$?"active":null,Me?"pending":null,Z?"transitioning":null].filter(Boolean).join(" ");let Fe=typeof g=="function"?g(Ce):g;return D.createElement(Pe,{...h,"aria-current":De,className:be,ref:R,style:Fe,to:E,viewTransition:x},typeof v=="function"?v(Ce):v)});vh.displayName="NavLink";var yy=D.forwardRef(({discover:u="render",fetcherKey:s,navigate:f,reloadDocument:o,replace:d,state:g,method:E=nu,action:x,onSubmit:v,relative:h,preventScrollReset:R,viewTransition:U,..._},Y)=>{let G=Ay(),V=Ty(x,{relative:h}),Z=E.toLowerCase()==="get"?"get":"post",j=typeof x=="string"&&yh.test(x),X=I=>{if(v&&v(I),I.defaultPrevented)return;I.preventDefault();let re=I.nativeEvent.submitter,$=(re==null?void 0:re.getAttribute("formmethod"))||E;G(re||I.currentTarget,{fetcherKey:s,method:$,navigate:f,replace:d,state:g,relative:h,preventScrollReset:R,viewTransition:U})};return D.createElement("form",{ref:Y,method:Z,action:V,onSubmit:o?v:X,..._,"data-discover":!j&&u==="render"?"true":void 0})});yy.displayName="Form";function vy(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function bh(u){let s=D.useContext(za);return Ae(s,vy(u)),s}function by(u,{target:s,replace:f,state:o,preventScrollReset:d,relative:g,viewTransition:E}={}){let x=fh(),v=It(),h=jl(u,{relative:g});return D.useCallback(R=>{if(Wp(R,s)){R.preventDefault();let U=f!==void 0?f:Nl(v)===Nl(h);x(u,{replace:U,state:o,preventScrollReset:d,relative:g,viewTransition:E})}},[v,x,h,f,o,s,u,d,g,E])}var Sy=0,Ey=()=>`__${String(++Sy)}__`;function Ay(){let{router:u}=bh("useSubmit"),{basename:s}=D.useContext(Rt),f=Yp();return D.useCallback(async(o,d={})=>{let{action:g,method:E,encType:x,formData:v,body:h}=ey(o,s);if(d.navigate===!1){let R=d.fetcherKey||Ey();await u.fetch(R,f,d.action||g,{preventScrollReset:d.preventScrollReset,formData:v,body:h,formMethod:d.method||E,formEncType:d.encType||x,flushSync:d.flushSync})}else await u.navigate(d.action||g,{preventScrollReset:d.preventScrollReset,formData:v,body:h,formMethod:d.method||E,formEncType:d.encType||x,replace:d.replace,state:d.state,fromRouteId:f,flushSync:d.flushSync,viewTransition:d.viewTransition})},[u,s,f])}function Ty(u,{relative:s}={}){let{basename:f}=D.useContext(Rt),o=D.useContext(Dt);Ae(o,"useFormAction must be used inside a RouteContext");let[d]=o.matches.slice(-1),g={...jl(u||".",{relative:s})},E=It();if(u==null){g.search=E.search;let x=new URLSearchParams(g.search),v=x.getAll("index");if(v.some(R=>R==="")){x.delete("index"),v.filter(U=>U).forEach(U=>x.append("index",U));let R=x.toString();g.search=R?`?${R}`:""}}return(!u||u===".")&&d.route.index&&(g.search=g.search?g.search.replace(/^\?/,"?index&"):"?index"),f!=="/"&&(g.pathname=g.pathname==="/"?f:Pt([f,g.pathname])),Nl(g)}function Cy(u,s={}){let f=D.useContext(oh);Ae(f!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:o}=bh("useViewTransitionState"),d=jl(u,{relative:s.relative});if(!f.isTransitioning)return!1;let g=Wt(f.currentLocation.pathname,o)||f.currentLocation.pathname,E=Wt(f.nextLocation.pathname,o)||f.nextLocation.pathname;return lu(d.pathname,E)!=null||lu(d.pathname,g)!=null}[...oy];const xy="modulepreload",Ry=function(u){return"/GhillieStudios/"+u},eh={},Dy=function(s,f,o){let d=Promise.resolve();if(f&&f.length>0){let E=function(h){return Promise.all(h.map(R=>Promise.resolve(R).then(U=>({status:"fulfilled",value:U}),U=>({status:"rejected",reason:U}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),v=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=E(f.map(h=>{if(h=Ry(h),h in eh)return;eh[h]=!0;const R=h.endsWith(".css"),U=R?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${U}`))return;const _=document.createElement("link");if(_.rel=R?"stylesheet":xy,R||(_.as="script"),_.crossOrigin="",_.href=h,v&&_.setAttribute("nonce",v),document.head.appendChild(_),R)return new Promise((Y,G)=>{_.addEventListener("load",Y),_.addEventListener("error",()=>G(new Error(`Unable to preload CSS for ${h}`)))})}))}function g(E){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=E,window.dispatchEvent(x),!x.defaultPrevented)throw E}return d.then(E=>{for(const x of E||[])x.status==="rejected"&&g(x.reason);return s().catch(g)})};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),wy=u=>u.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,f,o)=>o?o.toUpperCase():f.toLowerCase()),th=u=>{const s=wy(u);return s.charAt(0).toUpperCase()+s.slice(1)},Sh=(...u)=>u.filter((s,f,o)=>!!s&&s.trim()!==""&&o.indexOf(s)===f).join(" ").trim(),My=u=>{for(const s in u)if(s.startsWith("aria-")||s==="role"||s==="title")return!0};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=D.forwardRef(({color:u="currentColor",size:s=24,strokeWidth:f=2,absoluteStrokeWidth:o,className:d="",children:g,iconNode:E,...x},v)=>D.createElement("svg",{ref:v,...zy,width:s,height:s,stroke:u,strokeWidth:o?Number(f)*24/Number(s):f,className:Sh("lucide",d),...!g&&!My(x)&&{"aria-hidden":"true"},...x},[...E.map(([h,R])=>D.createElement(h,R)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=(u,s)=>{const f=D.forwardRef(({className:o,...d},g)=>D.createElement(Uy,{ref:g,iconNode:s,className:Sh(`lucide-${_y(th(u))}`,`lucide-${u}`,o),...d}));return f.displayName=th(u),f};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Vo=Oe("arrow-right",Oy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Ll=Oe("arrow-up-right",Ny);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Xo=Oe("book-open",By);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],jy=Oe("boxes",Gy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]],Hy=Oe("bug",Ly);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Yy=Oe("camera",qy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Xy=Oe("grid-3x3",Vy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]],Zy=Oe("hand",ky);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],Ky=Oe("headphones",Qy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Jy=Oe("history",Fy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Wy=Oe("layers",Py);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=[["path",{d:"m12 15 4 4",key:"lnac28"}],["path",{d:"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z",key:"nlhkjb"}],["path",{d:"m5 8 4 4",key:"j6kj7e"}]],$y=Oe("magnet",Iy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],tv=Oe("mail",ev);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],av=Oe("menu",nv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=[["path",{d:"M5 3v16h16",key:"1mqmf9"}],["path",{d:"m5 19 6-6",key:"jh6hbb"}],["path",{d:"m2 6 3-3 3 3",key:"tkyvxa"}],["path",{d:"m18 16 3 3-3 3",key:"1d4glt"}]],iv=Oe("move-3d",lv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]],rv=Oe("scan-line",uv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],cv=Oe("search",ov);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]],fv=Oe("type",sv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],hv=Oe("waves",dv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],gv=Oe("x",mv),pv=`# AutoSnapEditor Plugin – Changelog\r
\r
This document outlines all major changes and additions to the AutoSnapEditor plugin.

## [1.0.2] – Bug Fixes + Plugin Standardizations\r
\r
#### Updates\r
\r
- Updated to a more detailed version of the docs.\r
- Fixed bug where if you try to change the editor mode manually the settings will update accordingly.\r
- Changed Plugin name from AutoSnap - Editor to AutoSnapEditor.\r
- Changed all \`AutoSnap\` References to \`AutoSnapEditor\` with the exception of hidden classes.\r
- Updated listing fab page.\r
- Depreciated overview page.\r
- Added Icon to Edit Mode AutoSnapEditor.\r
- Added Plugin Icon.\r
- Fixed bug where you keep getting the \`SnapDistanceSlider is null\` log unless the settings menu is open.

## [1.0.1] – Documentation Standardization\r
\r
#### Updates\r
\r
- Updated docs to a standardized template

## [1.0.0] – Initial Release\r
\r
#### Features\r
\r
- Editor-only snapping plugin designed for level designers and modular asset placement\r
- Toggle snapping for individual axes (X, Y, Z) with hotkeys\r
- Adjustable snap distance using mouse wheel\r
- Visual feedback with optional grid overlay\r
- Debug logging system for snap state visibility\r
- Minimalistic, low-overhead C++ logic with full Blueprint compatibility\r
- Works independently of Unreal Engine’s native grid snapping system\r
- No external dependencies\r
\r
#### Included Components\r
\r
- \`AutoSnapEditorModule\` – Core module that manages plugin startup, menu integration, and global toggles\r
- \`UAutoSnapEditorSettings\` – Project-wide configuration accessible via Project Settings\r
- \`FAutoSnapEditorManager\` – Internal logic for snapping, input handling, and hotkey routing\r
- Grid material and mesh – Optional visuals for runtime feedback\r
- Editor keybindings:\r
\r
  - \`Shift + G\` – Toggle snapping globally\r
  - \`Shift + X/Y/Z\` – Toggle snapping per axis\r
  - \`Shift + Mouse Wheel\` – Adjust snap distance\r
  - \`Shift + D\` – Toggle debug logs\r
`,yv=`# AutoSnapEditor Plugin\r
\r
AutoSnapEditor is a lightweight Unreal Engine 5 plugin that enhances your level design workflow with hotkey-based snapping controls. It allows precise modular asset placement while dragging actors in the editor without touching Unreal’s built-in grid snapping. This plugin is meant to make it easier for you to snap objects via hotkey controls. It is a pure editor plugin and is meant to

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   > Visit the installation guide docs to find out how to install any plugin!\r
   > [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Navigate to \`Editor Preferences > AutoSnapEditor\`.\r
   - Configure any global settings such as snap size, axis toggles, or debug feedback.\r
\r
3. **Using the Plugin**\r
\r
   - Use \`Shift + G\` to toggle snapping.\r
   - Modify snap distance with \`Shift + Mouse Wheel\`.\r
   - Use additional hotkeys (\`Shift + X/Y/Z\`) to toggle individual axes.\r
   - Use \`Shift + D\` to toggle Debug Logging\r
   - Use the settings panel to adjust behavior, visuals, and logs.\r
\r
> Note: The only two ways to get rid of the grid is by either 1. Disabling AutoSnapEditor or 2. Toggling the \`Toggle Grid\` Setting within the AutoSnapEditor Settings Panel.\r
\r
![Grid Note](/GhillieStudios/Docs/DocsImages/AutoSnapEditor_Note1.png)\r
\r
> Note: If both \`Toggle Grid\` and \`Enable AutoSnapEditor\` Are both checked true then you will have the grid pop up no matter what axis is enabled and disabled.\r
> For example if \`Snap X\` is toggled false and \`Snap Y\` and \`Snap Z\` are both toggled true then still ALL axis of the grid will show up. The only difference is that the Axis X will NOT be snappable.\r
\r
> Note: Hotkeys are customizable with one caveot. You cannot control the \`Shift\` aspect of any of the hotkeys. This means whatever you set the hotkey to, will automatically and unchangably be paried with the \`Shift\` Key.\r
\r
<div>\r
  <img src="/GhillieStudios/Docs/DocsImages/AutoSnapEditor_Note2.png"\r
       alt="UE5 Texture Compression Settings"\r
       width="600"\r
       style="margin-top: 1rem;" />\r
</div>

## Features Overview\r
\r
| Feature                   | Description                                             |\r
| ------------------------- | ------------------------------------------------------- |\r
| Snap actors automatically | Custom snapping logic independent of UE’s grid snapping |\r
| Hotkey Axis Toggles       | Quickly toggle X, Y, Z snapping with hotkeys            |\r
| Dynamic Snap Control      | Increase/decrease snap size on the fly via mouse wheel  |\r
| Visual Feedback Grid      | Optional grid overlay helps visualize snap distances    |\r
| Debug Logging             | View real-time logs to track snap behavior              |\r
| Lightweight & Efficient   | Minimal overhead, fully Blueprint-compatible            |

## Included Files\r
\r
| File/Folder Path                     | Description                                 |\r
| ------------------------------------ | ------------------------------------------- |\r
| \`/Plugins/AutoSnapEditor/\`           | Root directory of the plugin.               |\r
| \`/Plugins/AutoSnapEditor/Source/\`    | C++ source files.                           |\r
| \`/Plugins/AutoSnapEditor/Content/\`   | Minimal content and optional grid materials |\r
| \`/Plugins/AutoSnapEditor/Resources/\` | Editor icons and panel configuration        |

## Settings Overview\r
\r
| Setting Name          | Location                            | Description                               |\r
| --------------------- | ----------------------------------- | ----------------------------------------- |\r
| \`bEnableSnapping\`     | Editor Preferences > AutoSnapEditor | Toggle plugin snapping globally           |\r
| \`SnapStepSize\`        | Editor Preferences > AutoSnapEditor | Controls snap increment distance          |\r
| \`bShowGridOverlay\`    | Editor Preferences > AutoSnapEditor | Shows/hides visual snap grid              |\r
| \`bEnableDebugLogging\` | Editor Preferences > AutoSnapEditor | Outputs snap-related logs to the console  |\r
| \`bSnapAxisX/Y/Z\`      | Runtime (Hotkey toggle)             | Enables/disables snapping along each axis |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |

## Notes\r
\r
- Make sure to **disable Unreal’s built-in grid snapping** to avoid movement conflicts.\r
- All snap hotkeys use the \`Shift\` modifier (e.g., \`Shift + X\`, \`Shift + D\`, etc.).\r
- Restart the Unreal Editor after enabling the plugin.\r
`,vv=`# AutoSnap – Editor Plugin\r
\r
AutoSnap – Editor is a lightweight snapping plugin designed to speed up modular level design workflows inside the Unreal Engine editor. With intuitive hotkeys and dynamic axis toggles, it allows you to snap actors with precision while dragging — no reliance on UE’s native grid system required.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Key Highlights\r
\r
- **Axis-Based Snapping**: Snap actors along X, Y, or Z individually\r
- **Dynamic Snap Step**: Increase or decrease snap size using the mouse wheel\r
- **Toggle System**: Enable/disable snapping and debug logs with hotkeys\r
- **Editor-Only**: Does not affect runtime builds or logic\r
- **Grid Overlay**: Optional visual feedback for grid alignment\r
- **Blueprint-Ready**: Cleanly integrates with UE5’s editor systems\r
- **Minimal Setup**: Plug and play — no configuration required\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Included Components\r
\r
- \`AutoSnapEditorModule\` – Handles plugin lifecycle and menu integration\r
- \`FAutoSnapEditorManager\` – Manages snapping state, hotkey input, and logic\r
- \`UAutoSnapEditorSettings\` – Configuration panel for setting snap step, axis toggles, and more\r
- Editor Input Mappings:\r
  - \`Shift + G\` – Toggle global snapping\r
  - \`Shift + X/Y/Z\` – Toggle snapping per axis\r
  - \`Shift + Mouse Wheel\` – Increase/decrease snap size\r
  - \`Shift + D\` – Toggle debug logging\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Why Choose AutoSnap – Editor?\r
\r
Designed for modular workflows, AutoSnap gives you full snapping control without the limitations or quirks of Unreal’s native grid logic. Perfect for architectural prototyping, blockouts, or precise placement of assets in top-down or grid-based projects.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Requirements\r
\r
- Unreal Engine 5.3 or newer\r
- Installed and enabled via the Fab Marketplace or project Plugins folder\r
`,bv=`# AutoSnapRuntime Changelog\r
\r
Track all major updates and improvements to the AutoSnapRuntime plugin.

## [1.0.5] – QoL + Bug Fixes\r
\r
#### Updates\r
\r
- Added a editor navigation button that will automatically navigate to the AutoSnapRuntime Plugin folder. (No more searching around for it!) Please see docs for more info!\r
- Added a Editor module to the plugin. This was needed for the editor navigation button.\r
- Adjusted .uplugin values.\r
- Adjusted Gizmo + Made Gizmo Materials Two sided (So you can see the Gizmo Planes from behind)\r
- Added New Setting \`Default Grid Plane\` Which allows you to select a default fallback grid plane.\r
- Fixed Setting \`Debug Mouse Trace\` (type bool). Will now show persistent Line traces on clicks. It will also Log useful information about the trace in the console log.\r
- Fixed a bug that allows you to select another selectable object while trying to select a gizmo actor handle.\r
- Fixed a bug that wont let you select gizmo components if they are within a dragable actor object.\r
  - Added a two Trace System to solve this problem. Also Updated traces to use Multi Sphere tracing rather than a single line trace. One Trace searches for Gizmo and the other searches for the actors.\r
- Added zooming to the camera controller.\r
- Depreciated \`Flip Flop\` Blueprint Events in \`ARuntimeGizmoActor\` class.\r
- Updated \`L_ExampleLevel\` Map

## [1.0.4] – QoL + Added Settings & Bonus Features\r
\r
#### Updates\r
\r
- Added New Setting \`Enable Gizmo Align with Camera\` Which will rotate the Gizmo at 90 Degree Steps based off the Camera's Rotation.\r
- Added New Settings \`Snap Actor on Select\` Which will snap the actor to the closest grid point on select. This gets rid of the Axis Colored Dashed Lines Bug (If bool is selected)\r
- Fixed Input Mapping Context Bug that flip flops the Horizontal and Vertical Movement inputs.\r
- Fixed The Camera Actor not being able to move through objects its looking at. Camera now uses \`Set Actor Location\` instead of \`Add Movement Input\` Nodes. Gravity is also disabled.\r
- Added Rotation Inputs to the Camera to show that the Gizmo Rotation works\r
- Made Horizontal and Vertical Movement inputs Relative to the Spring Arms World Rotation.\r
- \`Grid Visualizer\` is now fully dynamic based off the \`Gizmo\` Class' Orientation Whether \`Enable Gizmo Align with Camera\` is true or not.\r
- Fixed L_ExampleLevel to show simple setup of the \`AutoSnapController\`\r
- Temporarily Depreciated Arrow Hover Logic (Revamping this system)\r
- Added Logo to Plugin

## [1.0.3] – Bug Fixes + Feature Adding\r
\r
#### Updates\r
\r
- Added if you click off while having an actor selected then the grid and gizmo will hide itself\r
- Made it so AutoSnapControllerComponent will not work on anything other than a parent class of type Character. Before doing this would crash the engine.\r
- Added a example map for devs to see how everything works together\r
- Added a very basic camera movement character system to the example map.\r
- Updated Fab Product page to show actual Docs page on new webiste

## [1.0.2] – Documentation Standardization\r
\r
### Updates\r
\r
- Updated docs to a standardized template

## [1.0.1] – Hotfixes + Bugs\r
\r
#### Updates\r
\r
- Fixed Content folders not generating\r
- Fixed \`AutoSnapControllerComponent\` crashing engine if it is added to anything other than a character class.\r
\r
## [1.0.0] – Initial Release\r
\r
#### Features\r
\r
- Runtime snapping system using \`AutoSnapControllerComponent\`\r
- World-aligned grid with dynamic actor-following behavior\r
- Drag-and-drop movement along X, Y, Z axes\r
- Plane snapping (XY, XZ, YZ) supported for top-down and 3D workflows\r
- Adjustable grid size via exposed Blueprint variable\r
- Grid material with crosshair indicators and visual plane\r
- Actor filtering using tags (optional)\r
- Easy integration via Blueprint-only workflow\r
- Default Blueprint assets automatically loaded if none are provided\r
- Designed for Unreal Engine Enhanced Input\r
- Fully compatible with packaged builds\r
\r
#### Modular Components\r
\r
- \`ARuntimeGizmoActor\`: Handles snapping and visual drag logic\r
- \`AGridVisualizerActor\`: Projects world-space grid visuals\r
- \`UAutoSnapControllerComponent\`: Drop-in component for player/controller\r
`,Sv=`# AutoSnap – Runtime\r
\r
AutoSnap – Runtime brings powerful, grid-based snapping and transform controls to runtime actors in your Unreal Engine project. Designed for user-generated content workflows, in-game editors, or simulation-style building systems, this plugin gives developers precise, hotkey-controlled actor manipulation and snapping without needing the editor.\r
\r
> Built for Unreal Engine 5.3+  \r
> Runtime-Only | Blueprint Compatible | No External Dependencies

#### Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
#### Install the Plugin\r
\r
- [Installation Guide](/docs/md/Docs---Installation)\r
\r
#### Initial Setup\r
\r
- Enable the plugin under **Edit > Plugins > AutoSnap – Runtime**, then restart the editor.\r
- Add the \`AutoSnapControllerComponent\` to your \`Player Character Blueprint\`.\r
\r
#### Getting to plugin content\r
\r
Recently we just added an easier way to access our content. These are the steps to getting to our content after this new update!\r
Step 1: After installing AutoSnapRuntime go to the main editor then at the toolbar at the top go to \`Window -> Open AutoSnapRuntime Contents\`\r
<img src="/GhillieStudios/Docs/DocsImages/UE5Editor_Window.png"
       alt="AutoSnapRuntime Navigation" \r
       width="600" \r
       style="margin-top: 1rem;" />\r
\r
Step 2: Pressing that button will open the content drawer where the AutoSnapRuntime Plugin content lies!\r
<img src="/GhillieStudios/Docs/DocsImages/UE5Editor_Content.png"
       alt="Unreal Engine Content Drawer" \r
       width="600" \r
       style="margin-top: 1rem;" />\r
\r
#### Using the Plugin\r
\r
The \`AutoSnapControllerComponent\` is designed **exclusively for Character classes**.  \r
If you add it to any other type of actor (such as a Pawn or custom AActor), the component will **automatically disable itself** at runtime to prevent errors or crashes.\r
\r
When placed on a valid Character Blueprint, the component will:\r
\r
- Spawn the gizmo and grid automatically at runtime\r
- Handle all Enhanced Input bindings and grid-snapping logic\r
- Automatically assign default plugin Blueprint assets if none are specified\r
\r
By default, all asset and input references in the component’s **Details Panel** are left blank.  \r
If they remain blank at runtime, the system will **automatically load default versions** of the following:\r
\r
- **Grid Visualizer Class**: \`BP_GridVisualizer\`\r
- **Runtime Gizmo Class**: \`BP_Gizmo\`\r
- **Input Mapping Context**: \`IMC_AutoSnap\`\r
- **Select Action**: \`IA_LeftClick\`\r
\r
This means you **don’t need to create or assign your own assets** unless you want to customize behavior or visuals.  \r
The plugin will still work out of the box with no extra setup.\r
\r
**Optional:**  \r
To limit snapping to specific actors, enable **“Require Actor Tag”** in the Details panel and set the tag to:  \r
\`SnapSelectable\`

#### Features Overview\r
\r
| Feature                   | Description                                                                  |\r
| ------------------------- | ---------------------------------------------------------------------------- |\r
| Grid-Snapped Movement     | Move actors in world space using snap intervals                              |\r
| Runtime Gizmo             | Drag actors with X/Y/Z arrows and XY/XZ/YZ plane handles                     |\r
| Gizmo Rotation Logic      | Gizmo automatically aligns to the camera or actor rotation based on settings |\r
| Dynamic Grid              | Grid follows the currently selected actor                                    |\r
| Adjustable Snap Size      | Customize grid unit size in the Details panel                                |\r
| Tag-Based Selection       | Limit interaction to tagged actors                                           |\r
| Blueprint Friendly        | Works entirely via Blueprint, no C++ knowledge required                      |\r
| Hover Highlighting        | Optional visual feedback when mouse hovers over gizmo elements               |\r
| Input Mapping Integration | Uses Enhanced Input actions with default bindings included                   |\r
| Built-In Camera Character | Includes a ready-to-use camera character Blueprint for testing               |\r
| Example Showcase Level    | Example map included to demonstrate full system functionality                |\r
| Defaults Fallback         | Plugin auto-assigns defaults at runtime if nothing is configured             |

#### Included Files\r
\r
| File/Folder Path                                                  | Description                                            |\r
| ----------------------------------------------------------------- | ------------------------------------------------------ |\r
| \`[ProjectRoot]/Engine/Plugins/AutoSnapRuntime/Content/BPs/\`       | Blueprint classes like \`BP_Gizmo\`, \`BP_GridVisualizer\` |\r
| \`[ProjectRoot]/Engine/Plugins/AutoSnapRuntime/Content/Input/\`     | Input assets such as \`IMC_AutoSnap\`, \`IA_LeftClick\`    |\r
| \`[ProjectRoot]/Engine/Plugins/AutoSnapRuntime/Content/Maps/\`      | Demo or debug maps related to runtime snapping         |\r
| \`[ProjectRoot]/Engine/Plugins/AutoSnapRuntime/Content/Materials/\` | Materials used by gizmos or visual helpers             |\r
| \`[ProjectRoot]/Engine/Plugins/AutoSnapRuntime/Content/SM/\`        | Static meshes for gizmos or grid visuals               |\r
| \`[ProjectRoot]/Engine/Plugins/AutoSnapRuntime/Components/\`        | C++ class \`AutoSnapControllerComponent\` and core logic |

#### Settings Overview\r
\r
| Setting Name              | Location                              | Description                                                       |\r
| ------------------------- | ------------------------------------- | ----------------------------------------------------------------- |\r
| \`bEnableRuntimeSnap\`      | AutoSnapControllerComponent (Details) | Enables snapping behavior during runtime.                         |\r
| \`bGizmoAlignWithCamera\`   | AutoSnapControllerComponent (Details) | Determines whether the gizmo aligns with the camera rotation.     |\r
| \`GizmoSnapTolerance\`      | AutoSnapControllerComponent (Details) | Distance tolerance when snapping to grid or surfaces.             |\r
| \`bSnapOnSelect\`           | AutoSnapControllerComponent (Details) | Automatically snaps the actor to the grid when selected.          |\r
| \`TraceDistance\`           | AutoSnapControllerComponent (Details) | Distance for the mouse trace used to detect snap targets.         |\r
| \`bDebugMouseTrace\`        | AutoSnapControllerComponent (Details) | Enables debug visualization for the mouse trace.                  |\r
| \`HoveredActor\`            | AutoSnapControllerComponent (Details) | The actor currently hovered by the trace. Read-only.              |\r
| \`GridSize\`                | AutoSnapControllerComponent (Details) | World space grid size used for snapping.                          |\r
| \`RuntimeGizmoClass\`       | AutoSnapControllerComponent (Details) | Gizmo actor class used to represent selected object manipulation. |\r
| \`GizmoOffset\`             | AutoSnapControllerComponent (Details) | Positional offset applied to the runtime gizmo.                   |\r
| \`GizmoScale\`              | AutoSnapControllerComponent (Details) | Uniform scale applied to the runtime gizmo actor.                 |\r
| \`GridVisualizerClass\`     | AutoSnapControllerComponent (Details) | Visual class used to represent the snapping grid at runtime.      |\r
| \`Default Grid Plane \`     | AutoSnapControllerComponent (Details) | Sets a default fallback plane + initial grid plane                |\r
| \`AxisColors\`              | AutoSnapControllerComponent (Details) | Optional color overrides for visualizing each axis.               |\r
| \`InputMapping\`            | AutoSnapControllerComponent (Details) | Mapping context defining the input schema for snapping logic.     |\r
| \`SelectAction\`            | AutoSnapControllerComponent (Details) | Input action used to trigger selection or interaction.            |\r
| \`bUseActorTagRequirement\` | AutoSnapControllerComponent (Details) | Restricts selection to actors that have a specific tag.           |\r
| \`RequiredActorTags\`       | AutoSnapControllerComponent (Details) | Array of actor tags required for an actor to be selectable.       |

#### Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |

#### Notes\r
\r
- Actors must have their **Mobility** set to **Moveable** in the Details panel to support runtime snapping.\r
- Hover feedback requires an optional trace channel named \`Gizmo\` (see below).\r
- Default Blueprint classes are auto-assigned if you leave them empty.\r
- All inputs are Enhanced Input–based. You can override them with your own actions or contexts.\r
\r
#### Optional Trace Channel for Hover FX\r
\r
To enable hover color feedback on gizmo parts:\r
\r
1. Go to **Edit > Project Settings > Collision**\r
2. Add a new Trace Channel:\r
   - **Name**: \`Gizmo\`\r
   - **Default Response**: \`Block\`\r
\r
Then update the collision preset in \`BP_Gizmo\` to block the \`Gizmo\` channel.\r
`,Ev=`# AutoSnap – Runtime\r
\r
Grid-snapping and transform gizmo for players — **no editor**, all runtime.\r
\r
Designed for sandbox builders, UGC editors, simulation tools, and more, this plugin enables intuitive actor selection, dragging, and snapping at runtime — with full Blueprint integration and zero C++ required.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Core Features\r
\r
- **Grid-Snapped Movement**: Snap along world axes using adjustable grid size\r
- **Drag-Based Gizmo**: Precise movement in X, Y, Z, or work on planes\r
- **Runtime Grid System**: Grid follows the selected actor dynamically\r
- **Customizable Settings**: Configurable grid size and snap values\r
- **Actor Filtering**: Only specified tagged actors can be snapped\r
- **Blueprint-Only Integration**: Easy setup without C++ knowledge\r
- **Runtime-Only**: Designed to function entirely during gameplay (no editor dependencies)\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Dependency\r
\r
- Unreal Engine **Enhanced Input** plugin (auto-enabled via \`.uplugin\` file)\r
\r
If it's not enabled, go to:\r
Edit → Plugins → Search “Enhanced Input” → Enable → Restart the editor\r
`,Av=`# Frequently asked questions

## Can I still buy the original plugins?

The original catalog has been retired. Its documentation reflects earlier releases. We no longer maintain these plugins or test them against new versions of Unreal Engine.

## Where can I find a past purchase?

Check the Fab library for the Epic account you used to buy the plugin. For account and purchase issues, [contact Fab support](https://support.fab.com/).

## Why is there no folder in the Content Browser?

Check **Edit → Plugins** and restart the editor after enabling the plugin. In Content Browser settings, enable **Show Plugin Content**. Code-only libraries may expose Blueprint nodes without adding any assets.

## Can I upgrade my project?

Keep a copy of the working project and its plugin builds. Check each dependency before converting a copy to another engine version. A version listed in an archived guide reflects the information available at release.

## Where can I report a documentation error?

[Contact the studio](/support) with the guide URL and the section that needs attention.\r
`,Tv=`# Debug Function Library – Runtime Debug Toolkit\r
\r
A powerful utility plugin providing 15+ Blueprint nodes to help developers debug gameplay systems, visualize trace results, and log categorized messages during development. Designed for fast iteration and clean project structure.

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Enable the plugin under **Edit > Plugins > Debug Function Library**, then restart the editor.\r
\r
3. **Using the Plugin**\r
\r
   - Open any Blueprint (e.g. Actor, Component, or Utility).\r
   - Right-click in the Event Graph and search under \`Debug → Advanced\`.\r
   - Use nodes like \`PrintDebug\`, \`DrawDebugPath\`, or \`LogDebugToFile\`.\r
   - Categories can be enabled/disabled at runtime using \`SetDebugCategoryEnabled\`.

## Features Overview\r
\r
| Feature Category      | Description                                                              |\r
| --------------------- | ------------------------------------------------------------------------ |\r
| Visual Debug Tools    | Draw arrows, shapes, paths, and 3D text directly in the game world       |\r
| Logging + Messaging   | Print tagged logs to screen, log to file, or track debug message history |\r
| Trace + Actor Helpers | Trace lines with feedback, inspect actor/component data at runtime       |\r
| Filterable Categories | Enable/disable debug categories in-game or via code                      |\r
| Runtime File Logging  | Save debug output to \`Saved/Logs\` with timestamps                        |

## Included Files\r
\r
| File/Folder Path                               | Description                                |\r
| ---------------------------------------------- | ------------------------------------------ |\r
| \`/Plugins/DebugFunctionLibrary/Source/\`        | C++ source for all Blueprint-exposed nodes |\r
| \`/Plugins/DebugFunctionLibrary/Blueprints/\`    | Example Blueprints (if included)           |\r
| \`/Plugins/DebugFunctionLibrary/Documentation/\` | Internal documentation and help content    |

## Settings Overview\r
\r
| Setting Name              | Location                       | Description                                                  |\r
| ------------------------- | ------------------------------ | ------------------------------------------------------------ |\r
| \`SetDebugCategoryEnabled\` | Runtime (Blueprint or Console) | Enables or disables specific debug categories                |\r
| \`LogDebugToFile\`          | Runtime (Blueprint)            | Logs messages to \`.txt\` files inside \`Saved/Logs/\` directory |\r
| \`ClearAllDebugLines\`      | Runtime (Blueprint)            | Clears all debug shapes and visuals from the world           |\r
| \`GetRecentDebugMessages\`  | Runtime (Blueprint)            | Retrieves all logs stored in the debug system’s buffer       |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported                |\r
| --------------------- | ------------------------ |\r
| 5.3                   | ✅                       |\r
| 5.4                   | ✅                       |\r
| 5.5                   | ✅                       |\r
| 5.6+                  | ⚠️ Not officially tested |

## Notes\r
\r
- Most nodes are Blueprint-only and require no C++ knowledge.\r
- All logs written with \`LogDebugToFile\` include timestamps and category names.\r
- Debug visuals can be toggled or cleared entirely at runtime.\r
- Use \`SetDebugCategoryEnabled("YourCategory", false)\` to disable a specific group of logs or visuals during testing.\r
`,Cv=`# FastNoiseLite – Function Library\r
\r
A lightweight, Blueprint-exposed wrapper for the FastNoiseLite noise generation library in Unreal Engine 5.4+.  \r
This plugin allows you to generate procedural 2D and 3D noise, apply domain warping, and configure noise behavior using simple, Blueprint-friendly structs.

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Enable the plugin under **Edit > Plugins > FastNoiseLite Function Library**, then restart the editor.\r
\r
3. **Using the Plugin**\r
\r
   - Open any Blueprint (e.g. Actor, Function Library, Generator).\r
   - Right-click in the Event Graph and search for functions in the **FastNoiseLite Function Library** category.\r
   - Use nodes like \`Sample2D\`, \`Sample3D\`, \`DomainWarp2D\`, or \`DomainWarp3D\`.\r
   - Configure the noise using the \`FFastNoiseLiteConfig\` struct, which exposes all key parameters (Seed, Frequency, Noise Type, Fractal settings, etc.).

## Features Overview\r
\r
| Feature Category      | Description                                                    |\r
| --------------------- | -------------------------------------------------------------- |\r
| Blueprint-Callable    | All noise sampling functions exposed to Blueprints             |\r
| 2D & 3D Sampling      | Supports both \`Sample2D\` and \`Sample3D\` noise evaluation       |\r
| Domain Warping        | Includes \`DomainWarp2D\` and \`DomainWarp3D\` for distortion      |\r
| Customizable Config   | Single struct (\`FFastNoiseLiteConfig\`) controls all parameters |\r
| FastNoiseLite Backend | Uses native FastNoiseLite for performance and versatility      |

## Included Files\r
\r
| File/Folder Path                                       | Description                                          |\r
| ------------------------------------------------------ | ---------------------------------------------------- |\r
| \`/Plugins/FastNoiseLiteFunctionLibrary/Source/\`        | C++ wrapper logic, enum converters, and BP functions |\r
| \`/Plugins/FastNoiseLiteFunctionLibrary/ThirdParty/\`    | Unmodified FastNoiseLite source                      |\r
| \`/Plugins/FastNoiseLiteFunctionLibrary/Resources/\`     | Icon or metadata (if any)                            |\r
| \`/Plugins/FastNoiseLiteFunctionLibrary/Documentation/\` | Optional Markdown documentation                      |

## Settings Overview\r
\r
| Setting Name     | Location                    | Description                                                   |\r
| ---------------- | --------------------------- | ------------------------------------------------------------- |\r
| \`Seed\`           | FFastNoiseLiteConfig        | Determines noise repeatability and randomness                 |\r
| \`NoiseType\`      | FFastNoiseLiteConfig (enum) | Choose from OpenSimplex2, Perlin, Cellular, etc.              |\r
| \`FractalType\`    | FFastNoiseLiteConfig (enum) | Enable fractal patterns like FBm or Ridged                    |\r
| \`Frequency\`      | FFastNoiseLiteConfig        | Controls the scale of the noise                               |\r
| \`DomainWarpType\` | FFastNoiseLiteConfig (enum) | Defines the warp algorithm used                               |\r
| \`bUseDomainWarp\` | (Optional future flag)      | Apply domain warping conditionally if supported in Blueprints |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |

## Notes\r
\r
- All functions are grouped under the **FastNoiseLite Function Library** category in Blueprint.\r
- The \`FFastNoiseLiteConfig\` struct provides a full parameter set that mirrors FastNoiseLite's native API.\r
- This plugin **does not modify** FastNoiseLite in any way — it only wraps it for Blueprint exposure.\r
- FastNoiseLite is licensed under the MIT License and is included unmodified in the plugin’s \`/ThirdParty/FastNoiseLite/\` folder.\r
- Ghillie Studios claims ownership only over the wrapper layer and related Blueprint bindings.\r
`,xv=`# Name Generator Pro – Runtime Name Generation for Unreal Engine\r
\r
A lightweight and extensible name generation plugin for Unreal Engine 5.3+.\r
Designed for game developers who want fast, Blueprint-accessible random name generation with support for structured prefixes, cores, and suffixes across custom categories like Human, Fantasy, Orc, Robot, and more.

#### Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Enable the plugin under **Edit > Plugins > Name Generator Pro**, then restart the editor.\r
\r
3. **Using the Plugin**\r
\r
   - Open any Blueprint (e.g. Character, Controller, Utility).\r
   - Right-click in the Event Graph and search for functions in the **NameGenPro** category.\r
   - Use nodes like \`GenerateName\`, \`GetAvailableNameCategories\`, or \`AddCustomNameCategory\`.

#### Functions Overview\r
\r
| Function Name                                                | Description                                                                |\r
| ------------------------------------------------------------ | -------------------------------------------------------------------------- |\r
| \`GenerateName(Category)\`                                     | Generates a random name using Prefix + Core + Suffix logic for a category. |\r
| \`GenerateSeededName(Category, Seed)\`                         | Returns a deterministic name based on the provided seed.                   |\r
| \`GenerateNameBatch(Category, Count)\`                         | Returns an array of randomly generated names from a category.              |\r
| \`GetAvailableNameCategories()\`                               | Returns a list of all loaded name categories.                              |\r
| \`IsValidNameCategory(Category)\`                              | Returns \`true\` if the specified category exists and contains valid parts.  |\r
| \`AddCustomNameCategory(Category, Prefixes, Cores, Suffixes)\` | Creates or replaces a full name category.                                  |\r
| \`AddPrefixToCategory(Category, Prefix)\`                      | Adds a single prefix to the specified category.                            |\r
| \`AddCoreSyllableToCategory(Category, Core)\`                  | Adds a single core syllable to the category.                               |\r
| \`AddSuffixToCategory(Category, Suffix)\`                      | Adds a single suffix to the specified category.                            |\r
| \`RemovePrefixFromCategory(Category, Prefix)\`                 | Removes a prefix from the specified category.                              |\r
| \`RemoveCoreSyllableFromCategory(Category, Core)\`             | Removes a core syllable from the category.                                 |\r
| \`RemoveSuffixFromCategory(Category, Suffix)\`                 | Removes a suffix from the specified category.                              |\r
| \`RemoveNameCategory(Category)\`                               | Deletes the entire category from the name system.                          |\r
| \`ResetAllNameCategoriesToDefaults()\`                         | Clears all changes and restores the original built-in categories.          |\r
| \`GenerateNameFromRandomCategory()\`                           | Randomly Generates a name from a random category. Great for Arrays.        |

#### Categories\r
\r
| Category             | Description                                                      | Total Names |\r
| -------------------- | ---------------------------------------------------------------- | ----------- |\r
| **HumanModern**      | Realistic modern names with single-word cores only.              | 506         |\r
| **HumanTraditional** | Classic English-style names using common prefixes and suffixes.  | 2,000       |\r
| **RobotDroid**       | Droid/robot-style codes with letter-number combinations.         | 9,984       |\r
| **Fantasy**          | Mythical and magical names combining rich syllables and endings. | 14,079      |\r
| **Orcish**           | Harsh, guttural names suited for tribal orc characters.          | 567         |\r
| **Dwarven**          | Stout and rugged names with traditional dwarven structure.       | 567         |\r
| **Elven**            | Elegant and melodic names using flowing Elvish-style syllables.  | 567         |

<blockquote>\r
  Tip: You can expand any of these categories or create entirely new ones by\r
  adding Prefixes, Core Syllables, or Suffixes using the Blueprint functions\r
  listed above, such as AddPrefixToCategory, AddCoreSyllableToCategory, or\r
  AddCustomNameCategory.\r
</blockquote>

#### BP Example Content:\r
\r
Here we loop through an array of Text Render components and set the texts according to our randomly generated names!

![Blueprint example of NameGenPro](/GhillieStudios/Docs/DocsImages/BlueprintNameGenProExample.png)\r
\r
<div style="margin-top: 1rem;"></div>\r
Here We Use the new <div className="font-bold">\r
  GenerateNameFromRandomCategory\r
</div> to loop through the text and randomly pull names from each and every\r
category!\r
\r
![Blueprint example of NameGenPro](/GhillieStudios/Docs/DocsImages/BlueprintNameGenProExample2.png)\r
\r
<div style="margin-top: 1rem;"></div>\r
Here is an example of the names that can be generated. Some are procedural which\r
means it can lead to some funky results! But There are plenty of realistic names\r
in the pack! These are a VERY small fraction of the actual amount of names!\r
\r
![Blueprint example of NameGenPro](/GhillieStudios/Docs/DocsImages/BlueprintNameGenProResults.png)\r
\r
#### Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |\r
`,Rv=`# Trace Function Library – Advanced Tracing Plugin\r
\r
A streamlined plugin offering a complete set of Blueprint-callable trace and sweep functions tailored for FPS, third-person, and RTS games in Unreal Engine 5.4+.  \r
This library removes boilerplate tracing logic and adds debug-friendly, flexible alternatives to standard line, sweep, and visibility checks.

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Enable the plugin under **Edit > Plugins > Trace Function Library**, then restart the editor.\r
\r
3. **Using the Plugin**\r
\r
   - Open any Blueprint (e.g. Character, Controller, Utility).\r
   - Right-click in the Event Graph and search for functions in the **Trace Function Library** category.\r
   - Use nodes like \`TraceFromCameraByType\`, \`SweepFromActorShape\`, or \`ConeTraceMulti\`.\r
   - Toggle \`bDrawDebug\` on nodes to enable debug visuals for tracing and collision checks.

## Features Overview\r
\r
| Feature Category     | Description                                                         |\r
| -------------------- | ------------------------------------------------------------------- |\r
| Blueprint-Callable   | All functions are exposed to Blueprints for fast prototyping        |\r
| Camera Trace Support | Includes FPS, Third-Person, and RTS style trace modes               |\r
| Shape Tracing        | Supports line, sphere, cone, and sweep-based traces                 |\r
| Debug Visualization  | Draw lines, shapes, and impact points to aid development            |\r
| Utility Functions    | Includes ground detection, socket tracing, and deprojection helpers |

## Included Files\r
\r
| File/Folder Path                               | Description                                          |\r
| ---------------------------------------------- | ---------------------------------------------------- |\r
| \`/Plugins/TraceFunctionLibrary/Source/\`        | C++ trace logic, enums, and Blueprint function nodes |\r
| \`/Plugins/TraceFunctionLibrary/Blueprints/\`    | Example nodes (if included)                          |\r
| \`/Plugins/TraceFunctionLibrary/Documentation/\` | Optional Markdown documentation or usage notes       |

## Settings Overview\r
\r
| Setting Name       | Location              | Description                                           |\r
| ------------------ | --------------------- | ----------------------------------------------------- |\r
| \`bDrawDebug\`       | Per node input        | Enables line, shape, or impact point drawing          |\r
| \`TraceColor\`       | Per node input        | Color for lines when no hit is detected               |\r
| \`HitColor\`         | Per node input        | Color used at hit location (impact point)             |\r
| \`DebugDuration\`    | Per node input        | Duration for which the debug visual remains on-screen |\r
| \`ECameraTraceType\` | Function input (enum) | Trace mode: \`FPS\`, \`ThirdPerson\`, or \`RTS\`            |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |

## Notes\r
\r
- All functions are available under the **Trace Function Library** category in Blueprint.\r
- The \`ECameraTraceType\` enum allows different tracing behavior depending on your game type:\r
  - \`FPS\` → Trace forward from the player’s camera.\r
  - \`ThirdPerson\` → Trace from the player’s mesh location forward.\r
  - \`RTS\` → Deprojects the mouse cursor to determine trace direction.\r
- Use \`DrawDebugTraceShape\` for visualizing the results of any trace or sweep during gameplay.\r
`,Dv=`# GlideCam – Changelog\r
\r
This document outlines all major changes and additions to the GlideCam plugin.

## [1.0.2] – Documentation Standardization\r
\r
#### QoL Updates\r
\r
- Updated Plugin Example Map\r
- Fixed Rotation (Not Snapping Rotation Just Regular Rotation)\r
- Adjusted Plugin Content To (Project Root -> Plugins -> Ghillie Studios -> GlideCam)\r
- Updated Product page with changelogs + New Links to new docs website.\r
- Updated Uplugin File to correct Docs website

## [1.0.1] – Documentation Standardization\r
\r
#### Updates\r
\r
- Updated docs to a standardized template

## [1.0.0] – Initial Release\r
\r
#### Features\r
\r
- Lightweight RTS-style camera system built entirely in Blueprints\r
- Smooth movement with spring arm and glide-style acceleration\r
- Zooming via scroll wheel\r
- Optional camera rotation using dedicated keys\r
- Adjustable speed for pan, zoom, and rotation via exposed Blueprint parameters\r
- Built-in support for Enhanced Input (UE 5.3+)\r
- Minimal setup: drop-in components with no additional configuration required\r
- Works with both click-to-move and strategy camera layouts\r
- Fully extendable in Blueprints\r
\r
#### Included Blueprints\r
\r
- \`BP_GlideCamPawn\` – Main camera pawn with spring arm and camera component\r
- \`BP_GlideCamController\` – Controller class with Enhanced Input mapping and logic\r
- \`BP_GlideCamSettings\` – Optional data asset to centralize camera settings\r
- \`IMC_GlideCam\` – Input Mapping Context with camera input bindings\r
- \`IA_Zoom\`, \`IA_Pan\`, \`IA_Rotate\`, etc. – Input actions for camera control\r
- \`BP_GlideCamDemo\` – Basic playable scene for testing and demonstration\r
`,_v=`# GlideCam – Lite RTS Camera System\r
\r
GlideCam – Lite is a modular Blueprint-based RTS camera system featuring smooth glide movement, zooming, and panning via enhanced input. It’s designed for strategy-style games and quick integration, with full support for UE5.3+ and out-of-the-box Fab Marketplace installation.

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - In Unreal Engine, go to \`Edit → Plugins\`, search for **GlideCam**, and enable the plugin.\r
   - Restart the engine when prompted.\r
\r
3. **Using the Plugin**\r
\r
   - Option 1: In **World Settings**, set \`GameMode Override\` to \`BP_PlayerCharacterGamemode\`.\r
   - Option 2: Manually add \`BP_GlideCamPawn\` to your level and assign \`IMC_GlideCamControls\` to your input setup.\r
   - All plugin content is located at:  \r
     \`/All/EngineData/Plugins/GlideCam\`

## Features Overview\r
\r
| Feature                | Description                                                     |\r
| ---------------------- | --------------------------------------------------------------- |\r
| Glide Movement         | Smooth camera transitions with acceleration and drag            |\r
| Zoom + Rotate + Reset  | Scroll-based zoom, Q/E rotation, and reset orientation with \`R\` |\r
| RTS Drag Panning       | Right-mouse drag to pan across the map                          |\r
| Enhanced Input Support | Uses Input Mapping Context and Input Actions                    |\r
| Blueprint-Only System  | No C++ required — everything editable in Blueprint              |\r
| Easy Customization     | All behavior settings exposed via variables                     |

## Included Files\r
\r
| File/Folder Path                | Description                                        |\r
| ------------------------------- | -------------------------------------------------- |\r
| \`/Plugins/GlideCam/Blueprints/\` | \`BP_GlideCamPawn\`, \`BP_PlayerCharacterGamemode\`    |\r
| \`/Plugins/GlideCam/Input/\`      | \`IMC_GlideCamControls\`, \`IA_Move\`, \`IA_Zoom\`, etc. |\r
| \`/Plugins/GlideCam/Resources/\`  | Icons and thumbnails (if applicable)               |

## Settings Overview\r
\r
| Setting Name           | Location                        | Description                                              |\r
| ---------------------- | ------------------------------- | -------------------------------------------------------- |\r
| \`ZoomStrength\`         | BP_GlideCamPawn (Details panel) | Controls scroll wheel zoom sensitivity                   |\r
| \`RotationSpeed\`        | BP_GlideCamPawn                 | Speed of camera rotation using Q/E                       |\r
| \`bEnableDragPan\`       | BP_GlideCamPawn                 | Enables/disables RTS-style right-click drag panning      |\r
| \`IMC_GlideCamControls\` | Input Mapping Context           | Enhanced Input setup for movement, zoom, rotate, etc.    |\r
| \`IA_*\`                 | Input Actions                   | Mapped actions like \`IA_Zoom\`, \`IA_Move\`, \`IA_Pan\`, etc. |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported                |\r
| --------------------- | ------------------------ |\r
| 5.3                   | ✅                       |\r
| 5.4                   | ✅                       |\r
| 5.5                   | ✅                       |\r
| 5.6+                  | ⚠️ Not officially tested |

## Notes\r
\r
- ⚠️ This plugin requires the **Enhanced Input** plugin to be enabled in your project.\r
- If you prefer to migrate assets into \`/Game/\`, you may do so manually or use included utilities.\r
- All default controls are editable via the \`IMC_GlideCamControls\` mapping context.\r
\r
### Default Controls\r
\r
| Action               | Input               |\r
| -------------------- | ------------------- |\r
| Move Camera          | W / A / S / D       |\r
| Rotate Camera        | Q (left), E (right) |\r
| Reset Orientation    | R                   |\r
| Zoom                 | Mouse Scroll Wheel  |\r
| Drag Pan (RTS-style) | Right Mouse Drag    |\r
`,wv=`# GlideCam – Lightweight RTS Camera Plugin\r
\r
GlideCam is a streamlined RTS-style camera system designed for strategy and simulation games. Built entirely in Blueprints, it delivers smooth, responsive camera movement with minimal setup — perfect for prototyping, indie projects, or any game requiring intuitive top-down navigation.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Key Highlights\r
\r
- **RTS-Style Controls**: Pan, zoom, and rotate with smooth glide-based transitions\r
- **Edge Scrolling**: Optional mouse edge panning with customizable thresholds\r
- **Zoom Control**: Scroll to zoom with clamped min/max FOV values\r
- **Speed Parameters**: Fully adjustable pan, zoom, and rotation speeds\r
- **Blueprint-Only**: No C++ required — every feature is exposed in Blueprints\r
- **Enhanced Input Support**: Ready-to-use Input Mapping Context and Input Actions\r
- **Plug and Play**: Works out of the box in UE 5.3+ with no dependencies\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Included Components\r
\r
- \`BP_GlideCamPawn\` – Spring Arm-based pawn that handles camera behavior\r
- \`BP_GlideCamController\` – Controller class for routing input and toggling features\r
- \`BP_GlideCamSettings\` – Optional settings asset to centralize camera tuning\r
- \`IMC_GlideCam\` – Input Mapping Context for Enhanced Input setup\r
- \`IA_Zoom\`, \`IA_Pan\`, \`IA_Rotate\`, etc. – Preconfigured input actions\r
- \`BP_GlideCamDemo\` – Example scene with GlideCam set up and ready to play\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Why Choose GlideCam?\r
\r
GlideCam is perfect for teams or solo developers looking for a clean, modular camera system without complexity. If you need fast setup, smooth motion, and full Blueprint control, this camera delivers the essentials with performance and flexibility in mind.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Requirements\r
\r
- Unreal Engine 5.3 or newer\r
- Enhanced Input plugin enabled\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
---\r
\r
For installation steps, changelogs, and more, check the full documentation or explore the plugin folder included with the package.\r
`,Mv=`# Installation Guide\r
\r
Use this guide for plugins already in your Fab library. Check that your engine version matches the build you own before opening your project.
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Step 1: Open the Epic Games Launcher\r
\r
After purchasing a Ghillie Studios product:\r
\r
1. Launch the **Epic Games Launcher**.\r
2. In the top navigation bar, click on **Library**.\r
   <img src="/GhillieStudios/Docs/DocsImages/EpicLauncher_Library.png"
        alt="Epic Games Launcher Library View" \r
        width="600" \r
        style="margin-top: 1rem;" />\r
\r
## Step 2: Locate the Fab Product\r
\r
Scroll down to the bottom of the Library tab to find the **Fab Library** section.  \r
Use the search bar to locate your purchased plugin or asset.\r
\r
## Step 3: Install to Engine or Project\r
\r
Depending on the product type, you’ll see one of two options:\r
\r
- **Install to Engine** –  \r
  This installs the plugin for _all_ projects using the selected engine version. Choose your desired version and click **Install**.\r
\r
- **Add to Project** –  \r
  If prompted, select the specific project you want to add the content to and click **Add**.\r
\r
## Step 4: Enable the Plugin (if applicable)\r
\r
If the product is a plugin:\r
\r
1. Open your Unreal Engine project (must match the engine version you installed the plugin to).\r
2. Go to \`Edit > Plugins\`.\r
3. Search for the plugin by name (e.g., “RTSCamPro” or “AutoSnap – Runtime”).\r
4. Enable it by checking the box.\r
5. Restart the editor when prompted.\r
\r
## File Location\r
\r
Once installed, plugin files will be located at:\r
\r
\`[EngineInstallDirectory]/Engine/Plugins/[PluginName]/\`\r
`,zv=`# Modular Interactions – Changelog\r
\r
This document outlines major updates and improvements for the Modular Interactions plugin.

## [1.0.2] – Bug Fixes + 5.6\r
\r
#### Updates\r
\r
- Added 5.6 Support\r
- Fixed Map problems\r
- Fixed Third Person Character Problems\r
- Updated Docs

## [1.0.1] – Documentation Standardization\r
\r
#### Updates\r
\r
- Updated docs to a standardized template

## [1.0.0] – Initial Release\r
\r
#### Features\r
\r
- Modular base actor with fully dynamic interaction setup\r
- Supports interaction prompts:\r
  - Press to Interact\r
  - Hold to Interact (progress bar)\r
  - Tooltip-style text\r
  - Icon-based or UMG-based prompts\r
- Enum-driven behavior system:\r
  - **Custom Event**: Fire your own Blueprint logic\r
  - **Widget Action**: Show/hide a widget actor\r
  - **Toggle Actor**: Toggle visibility or state of any target actor\r
- Detail panel automatically hides irrelevant properties based on selected Action Type\r
- Animation Montage support for triggering animations during interactions\r
- Single widget actor spawned and reused dynamically\r
- Native Enhanced Input support with rebinding\r
- Works with C++ and Blueprint projects\r
- Clean struct-based configuration (\`FTypeSettings\`, \`FWidgetActionSettings\`, etc.)\r
\r
#### Components Included\r
\r
- \`AInteractableActorBase\` – Parent class with all logic\r
- \`AInteractionWidgetActor\` – Child actor that displays 3D UI prompts\r
- \`IInteractableInterface\` – Exposes core interaction events for advanced extensibility\r
- \`UInteractionUtils\` – Static utility library for reusable interaction logic\r
`,Uv=`# Modular Interactions Plugin\r
\r
Modular Interactions is a flexible, Blueprint-compatible plugin for Unreal Engine 5 designed to simplify actor interactions using configurable widgets, timeline-based logic, and relay systems. It supports full UI customization, interaction routing, and animation playback with zero C++ required.

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Enable the plugin under **Edit > Plugins > Modular Interactions**, then restart the editor.\r
\r
3. **Using the Plugin**\r
\r
   - Add \`BP_InteractionHandlerComponent\` to your player character.\r
   - Use \`AInteractableActorBase\` for interactive objects or \`AInteractionRelayActor\` to trigger others remotely.\r
   - Choose a \`WidgetType\` and \`ActionType\` per actor and assign optional widgets, icons, and toggle targets.\r
\r
## Using Plugin Content\r
\r
1. **Navigate to Plugin Content**\r
\r
- Navigate to \`All->Engine->Plugins->Modular Interactions Content\`\r
\r
1. **Explore and use content**\r
\r
- Check out the Showcase Level in \`Levels->L_Basic\` To see the interactions map.\r
- Make sure \`BP_ThirdPersonGamemode\` is the Gamemode override. (Preferably the one that ships with the plugin!)\r
- Find the Third Person Character BP Shipped with plugin in \`BPs->ThirdPerson->Blueprints\`\r
- **NOTE** The Third Person Character shipped with the game is NOT needed to showcase. If you want to use your character please just add the \`BP_InteractionHandlerComponent\` to your main character class! Feel free to delete Plugins Third Person BPs if you do not need it!

## Features Overview\r
\r
| Feature                      | Description                                                                |\r
| ---------------------------- | -------------------------------------------------------------------------- |\r
| Modular Actor Base           | All interactables inherit from a common base with dynamic behavior support |\r
| Relay System                 | Remotely trigger other actors with relay components                        |\r
| Enum-Driven Routing          | Customize logic with \`EWidgetType\` and \`EActionType\` enums                 |\r
| Widget Preview System        | See widgets live in the editor via child actor previews                    |\r
| Animation Support            | Manually trigger interaction animations                                    |\r
| Enhanced Input Integration   | Fully compatible with UE5's Enhanced Input system                          |\r
| Timeline Movement            | Reusable built-in timeline actions (move/rotate/etc.)                      |\r
| Custom Widget Support        | Assign your own UMG classes to interactables                               |\r
| Blueprint-Only Compatibility | Full setup and customization available without C++                         |

## Included Files\r
\r
| File/Folder Path                                                 | Description                                          |\r
| ---------------------------------------------------------------- | ---------------------------------------------------- |\r
| \`[ProjectRoot]Engine/Plugins/ModularInteractions/Source/\`        | All core logic and components                        |\r
| \`[ProjectRoot]Engine/Plugins/ModularInteractions/Blueprints/\`    | \`InteractableActorBase\`, \`InteractionRelayActor\`, UI |\r
| \`[ProjectRoot]Engine/Plugins/ModularInteractions/Input/\`         | Input Action and Context assets                      |\r
| \`[ProjectRoot]Engine/Plugins/ModularInteractions/EditorWidgets/\` | Optional preview utilities                           |

## Settings Overview\r
\r
| Setting Name             | Location              | Description                                              |\r
| ------------------------ | --------------------- | -------------------------------------------------------- |\r
| \`bUseBuiltInAction\`      | InteractableActorBase | Enables logic routing (WidgetAction, ToggleActor, etc.)  |\r
| \`ActionType\`             | InteractableActorBase | Chooses behavior: Toggle, Open Widget, Custom Event      |\r
| \`bUseAnimation\`          | InteractableActorBase | Enables triggering a montage animation                   |\r
| \`WidgetType\`             | InteractableActorBase | Visual widget style: Tooltip, Radial, Icon, or Custom    |\r
| \`CustomWidgetClass\`      | InteractableActorBase | Replaces built-in widgets when \`WidgetType == Custom\`    |\r
| \`WidgetOffset\` / \`Scale\` | InteractableActorBase | Adjusts widget transform in world space                  |\r
| \`TargetActorToToggle\`    | InteractableActorBase | Sets which actor is affected by ToggleActor logic        |\r
| \`WidgetToOpen\`           | InteractableActorBase | Assigns UMG widget when ActionType is WidgetAction       |\r
| \`TooltipText\` / \`Icon\`   | InteractableActorBase | Text/Icon customization for Tooltip/IconPrompt types     |\r
| \`TargetActors\`           | InteractionRelayActor | Actors to activate remotely                              |\r
| \`AttachmentMode\`         | InteractionRelayActor | How the relay follows or snaps to other actors           |\r
| \`bTriggerAllTargets\`     | InteractionRelayActor | Toggles whether to call all targets or just one by index |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |

## Notes\r
\r
- Create interactables by subclassing \`InteractableActorBase\`.\r
- Use enums like \`EWidgetType\` and \`EActionType\` to control visual and logic behavior.\r
- Relay actors (\`InteractionRelayActor\`) forward interaction logic to one or more interactables.\r
- All interaction events (Montage start, complete, widget logic) must be handled in Blueprint.\r
- Timeline-style actions such as moving or rotating actors can be triggered directly with built-in logic.\r
\r
### Animation Events (Manually Implemented)\r
\r
| Event Name           | Triggered When     | Purpose                          |\r
| -------------------- | ------------------ | -------------------------------- |\r
| Play Montage Request | Interaction Begins | Starts animation playback        |\r
| Montage Playing      | Montage Starts     | For input lock or feedback logic |\r
| Montage Completed    | Montage Ends       | Finalize state (e.g., open door) |\r
`,Ov=`# Modular Interactions\r
\r
A modular, Blueprint-first interaction system for Unreal Engine—featuring dynamic widget prompts, timeline-driven actions, and clean logic built on Enhanced Input.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Key Features\r
\r
- **Modular Actor Architecture**: Base class architecture for plug-and-play setup\r
- **Contextual Prompts**: Supports press, hold, tooltips, icons, or custom UMG widget prompts\r
- **Enhanced Input Integration**: Differentiates tap vs hold with full rebinding support\r
- **Built‑in Behaviors**: Includes widget toggle, actor visibility, and more\r
- **Conditional Settings**: Intuitive Details panel that adapts to chosen behavior type\r
- **Animation Support**: Optional trigger for animation montages on interaction\r
- **Extensibility**: Core is accessible via Blueprint and C++, creating flexible development options\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Ideal Use Cases\r
\r
- Solo or team-driven VR/3D/2D experiences\r
- Puzzle or adventure games requiring varied interactions\r
- Simulations needing clean, reusable interaction logic\r
- UI-heavy scenes where contextual prompt clarity is essential\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Requirements\r
\r
- Unreal Engine 5.x\r
- **Enhanced Input** plugin (automatic activation via \`.uplugin\`)\r
`,Nv=`# RTSCamPro – Changelog

## [1.0.1] – Documentation Standardization\r
\r
#### Updates\r
\r
- Updated docs to a standardized template

## [1.0.0] – Initial Release\r
\r
#### Base Features\r
\r
- Fully Blueprint-based RTS-style camera controller\r
- Supports panning, zooming, rotation, and tilt\r
- Edge scrolling with customizable bounds\r
- Camera state hotkeys (save/load)\r
- Modular function library for camera logic\r
- Enhanced Input ready with rebind support\r
- Multiplayer compatible\r
- Clean sample map with commented setup\r
\r
#### Structure\r
\r
- \`RTSCamProPawn\`\r
- \`RTSCamProPlayerController\`\r
- \`URTSCameraMovementLibrary\`\r
- Input Action mappings\r
- Demo map and UI helpers\r
\r
#### Notes\r
\r
- Built for Unreal Engine 5.3+\r
- Tested in UE 5.4\r
- Compatible with packaged builds and multiplayer\r
\r
#### Upcoming Feature Changes\r
\r
- Disable Bounds by default\r
- Add an option to disable loading last saved camera position on \`begin play\`\r
- Add Optional UX label based on the tag features\r
`,Bv=`# RTSCamPro – Premium RTS Camera System\r
\r
RTSCamPro is a modular, high-performance RTS-style camera system designed for Unreal Engine 5. It combines a C++ backend for maximum performance with Blueprint classes for easy customization. Ideal for RTS, city builders, sims, and tactical games.

## Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
1. **Install the Plugin**\r
\r
   - [Installation Guide](/docs/md/Docs---Installation)\r
\r
2. **Initial Setup**\r
\r
   - Enable the plugin under **Edit > Plugins > RTSCamPro**, then restart the editor.\r
   - Set your GameMode override to \`BP_RTSCameraGamemode\`, or drag \`BP_RTSCamera\` into your level manually.\r
\r
3. **Using the Plugin**\r
\r
   - The system is pre-wired with Enhanced Input and save/load support.\r
   - Modify movement, tilt, zoom, FOV, or input logic using the Details panel or Blueprint overrides.

## Features Overview\r
\r
| Feature                    | Description                                                          |\r
| -------------------------- | -------------------------------------------------------------------- |\r
| Pan / Zoom / Tilt / Rotate | Full camera movement control in 3D space                             |\r
| GlideCam Movement          | Smoothed interpolation for cinematic camera movement                 |\r
| Enhanced Input Support     | Fully integrated with UE5's Enhanced Input system                    |\r
| Edge Scrolling             | Mouse edge scrolling with customizable zone thickness                |\r
| World Bounds               | Prevent camera from leaving the playable area                        |\r
| Save + Load System         | Hotkey-based camera position saving (1–7) and restore support        |\r
| Zoom to Cursor             | Zoom centers on mouse-over world point                               |\r
| Rotation Clamping          | Prevent excessive rotation or tilting                                |\r
| Multiplayer Compatible     | Client-side camera control works with replicated games               |\r
| Blueprint Extendable       | All core classes exposed via Blueprint for customization             |\r
| Rebindable Inputs          | Input actions are easy to extend or replace                          |\r
| Settings Asset             | Global camera behavior defined through a central settings data asset |\r
| FOV Control                | Dynamically adjustable field of view with limits                     |\r
| Clean Project Structure    | Organized folders, comments, and no unused assets                    |\r
| Game Ready                 | Drop-in functionality with minimal setup required                    |

## Included Files\r
\r
| File/Folder Path                 | Description                          |\r
| -------------------------------- | ------------------------------------ |\r
| \`/Plugins/RTSCamPro/Blueprints/\` | All core camera actors and GameModes |\r
| \`/Plugins/RTSCamPro/Input/\`      | Enhanced Input Mapping & Actions     |\r
| \`/Plugins/RTSCamPro/UI/\`         | Minimal UI assets (if any)           |\r
| \`/Plugins/RTSCamPro/SaveSystem/\` | Save/Load Blueprint assets           |\r
| \`/Plugins/RTSCamPro/Demo/\`       | Optional sample map or setup         |

## Settings Overview\r
\r
| Setting Name             | Location (BP_RTSCamera) | Description                                         |\r
| ------------------------ | ----------------------- | --------------------------------------------------- |\r
| Pan Speed / Damping      | RTS Settings Category   | Controls base pan speed and interpolation smoothing |\r
| Zoom Speed / Damping     | RTS Settings Category   | Scroll speed and easing on zoom                     |\r
| Rotation Speed / Damping | RTS Settings Category   | Smooth camera turning with easing                   |\r
| Tilt Speed / Damping     | RTS Settings Category   | Up/down pitch motion controls                       |\r
| Min/Max Zoom             | RTS Settings Category   | Zoom distance limits                                |\r
| Min/Max Tilt             | RTS Settings Category   | Prevents extreme up/down camera pitch               |\r
| Adaptive Rotate on Zoom  | RTS Settings Category   | Optional auto-rotate logic while zooming            |\r
| FOV Settings             | RTS Settings Category   | Adjustable FOV, smoothing, min/max ranges           |\r
| Camera Bounds            | RTS Settings Category   | World bounds in X/Y and whether bounds are enforced |\r
| Edge Panning             | RTS Settings Category   | Enables edge scroll and configures trigger zone     |\r
| Autosave Settings        | RTS Settings Category   | Time between saves and whether autosave is active   |

## Engine Compatibility\r
\r
| Unreal Engine Version | Supported                |\r
| --------------------- | ------------------------ |\r
| 5.3                   | ✅                       |\r
| 5.4                   | ✅                       |\r
| 5.5                   | ✅                       |\r
| 5.6+                  | ⚠️ Not officially tested |

## Notes\r
\r
- Camera save slots (1–7) can be saved/restored with the included input actions.\r
- All movement types support damping and smoothing via exposed Blueprint variables.\r
- Default GameMode (\`BP_RTSCameraGamemode\`) loads input, camera, and save logic automatically.\r
- Supports multiplayer safely by handling camera logic client-side only.\r
- Fully customizable — extend any Blueprint or override Enhanced Input bindings to match your game style.\r
\r
### Blueprint Classes\r
\r
- \`BP_RTSCamera\`: The camera actor with Spring Arm & Camera.\r
- \`BP_RTSCameraController\`: Handles input and movement logic.\r
- \`BP_RTSCameraGamemode\`: Allows developers to easily use the plugin.\r
\r
### Input Actions (Enhanced Input)\r
\r
| Action Name          | Description                                    |\r
| -------------------- | ---------------------------------------------- |\r
| \`IA_Pan\`             | Moves the camera using analog or WASD input    |\r
| \`IA_Zoom\`            | Scroll wheel or button-based zooming           |\r
| \`IA_Tilt\`            | Adjusts camera pitch (up/down tilt)            |\r
| \`IA_Rotate_Left\`     | Rotates camera left (yaw)                      |\r
| \`IA_Rotate_Right\`    | Rotates camera right (yaw)                     |\r
| \`IA_FOV\`             | Adjusts FOV dynamically if enabled             |\r
| \`IA_ResetCamera\`     | Resets camera to default position and FOV      |\r
| \`IA_SpeedToggle\`     | Toggles between camera speed presets           |\r
| \`IA_SlowModifier\`    | Temporarily slows camera motion while held     |\r
| \`IA_Alt\`             | Alternate mode toggle (customizable)           |\r
| \`IA_DoubleTap_Left\`  | Double-tap action for left movement            |\r
| \`IA_DoubleTap_Right\` | Double-tap action for right movement           |\r
| \`IA_Horizontal\`      | Legacy pan (horizontal) — replaced by \`IA_Pan\` |\r
| \`IA_Vertical\`        | Legacy pan (vertical) — replaced by \`IA_Pan\`   |\r
| \`IA_Number1–7\`       | Load saved camera positions (1–7)              |\r
| \`IA_SavePosition\`    | Save current transform to slot                 |\r
| \`IA_LoadPosition\`    | Load from slot to active camera                |\r
`,Gv=`# RTSCamPro – Premium RTS Camera Plugin\r
\r
Bring smooth, professional-grade camera controls to your strategy or simulation game with **RTSCamPro**, a fully modular and Blueprint-driven plugin built for Unreal Engine 5. Whether you’re building a city builder, top-down tactics game, or full-scale RTS, this camera system offers polished functionality with zero C++ required.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Key Highlights\r
\r
- **RTS-Style Controls**: Pan, zoom, rotate, and tilt with smooth interpolation and boundary locking.\r
- **Edge Scrolling**: Enable screen-edge panning with adjustable bounds and speed.\r
- **Camera Position Saving**: Save and recall up to 7 camera states with hotkeys or logic calls.\r
- **Fully Customizable**: Adjust movement speed, zoom limits, FOV, and smoothing directly from Blueprints.\r
- **Modular Structure**: Use only the pieces you need — everything is broken out into clean components.\r
- **Enhanced Input Ready**: Plug-and-play Enhanced Input mappings, with support for rebinding.\r
- **Multiplayer Support**: Designed with replication-aware logic out of the box.\r
- **No C++ Needed**: 100% Blueprint, ideal for designers and Blueprint-focused developers.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Included Components\r
\r
- \`RTSCamProPawn\` – A SpringArm-driven camera pawn with zoom, tilt, and FOV support\r
- \`RTSCamProPlayerController\` – Handles Enhanced Input and camera state hotkeys\r
- \`URTSCameraMovementLibrary\` – Function library for panning, scrolling, and smooth transitions\r
- Sample Map – Demonstrates a functional RTS setup with all features connected\r
- Preconfigured Input Mapping Context & Actions\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Why Choose RTSCamPro?\r
\r
RTSCamPro isn’t just a starting point — it’s a **production-ready solution**. With multiplayer safety, modular architecture, and extensive customization built in, this system can serve as the foundation for your entire camera workflow. It’s designed to scale with your game and evolve with your needs.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Requirements\r
\r
- Unreal Engine 5.3 or newer\r
- Enhanced Input plugin enabled\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
---\r
\r
For installation instructions, changelogs, and setup walkthroughs, check the full documentation in the plugin folder or visit the official docs page.\r
`,jv=`Changelog\r
\r
# TextureAtlasBuilder Changelog\r
\r
Track all major updates and improvements to the TextureAtlasBuilder plugin.

## [1.0.0] – Initial Release\r
\r
#### Features\r
\r
- Automatically combines multiple 16x16 textures into a single optimized texture atlas.\r
\r
- Auto-maps each tile with indexed UVs and supports runtime or editor-time queries.\r
\r
- Editor-safe updates and rebuilds using raw FColor pixel data.\r
\r
- Built-in tile filtering by resolution and path — no extra setup needed.\r
\r
- Folder-scanning system uses the Asset Registry to gather source textures.\r
\r
- Lightweight and minimal — no engine overrides or rendering hacks.\r
\r
#### Modular Components\r
\r
| Component                             | Description                                                                                                                 |\r
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |\r
| \`UAtlasBuilder\`                       | Editor-only DataAsset class responsible for scanning folders, filtering textures, building the atlas, and storing metadata. |\r
| \`BuildTextureAtlas()\`                 | Core logic that generates a \`UTexture2D\` using raw pixel data from source textures.                                         |\r
| \`GetTileUVBounds(int32 TileIndex)\`    | Retrieves precise UV bounds for any packed tile at runtime or in editor tools.                                              |\r
| \`FindTileIndexByName(FName TileName)\` | Allows fast lookup of tile index based on asset name.                                                                       |\r
`,Lv=`# Texture Atlas Builder\r
\r
Texture Atlas Builder provides a streamlined way to pack multiple textures into a single texture atlas for efficient material usage. Ideal for voxel games, tile-based environments, and procedural generation systems, this plugin lets you batch and index 16x16 textures automatically — no manual packing required.\r
\r
> Built for Unreal Engine 5.3+  \r
> Editor-Only | Blueprint Compatible | No External Dependencies

#### Getting Started\r
\r
Follow these steps to get up and running quickly:\r
\r
#### Install the Plugin\r
\r
- [Installation Guide](/docs/md/Docs---Installation)\r
\r
#### Finding the Tool\r
\r
1. Ensure Plugin is fully installed and editor has been restarted\r
2. In the Main Unreal Engine 5 Editor, Go to the top Toolbar. \`Window-> Open TextureAtlasBuilder\`\r
   <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureAtlasBuilderWindow.png"
            alt="Epic Games Launcher Library View" \r
            width="600" \r
            style="margin-top: 1rem;" />\r
3. The window should automatically populate.\r
   <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureAtlasBuilder.png"
               alt="Epic Games Launcher Library View" \r
               width="600" \r
               style="margin-top: 1rem;" />\r
\r
#### Building an Atlas\r
\r
Once the Atlas Builder asset is set up:\r
\r
1. Press the **Build Atlas** button.\r
2. A new texture asset will be generated.\r
3. You can now query UV bounds and tile indices via Blueprint or C++.

<div style="border-left: 5px solid #ff0000; padding: 1rem; margin-top: 1rem;">\r
  <strong>⚠️ Important:</strong> Before building an atlas, make sure that:\r
  <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">\r
    <li>All source textures exactly match the selected <strong>Tile Size</strong>.</li>\r
    <li>Each texture uses a compatible compression setting, such as <code>UserInterface2D (RGBA)</code>.</li>\r
    <li>The <strong>Mip Gen Settings</strong> for each texture are set to <code>NoMipmaps</code>.</li>\r
  </ul>\r
  This ensures the final atlas builds correctly without corruption, color mismatches, or transparency issues.\r
  Below is what the settings look like if you open up the texture.\r
  <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureCompressionSettings.png"
       alt="UE5 Texture Compression Settings" \r
       width="600" \r
       style="margin-top: 1rem;" />\r
 <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureAtlasMipMapsSettings.png"
       alt="UE5 Texture Compression Settings" \r
       width="600" \r
       style="margin-top: 1rem;" />\r
</div>

#### Features Overview\r
\r
| Feature              | Description                                                                     |\r
| -------------------- | ------------------------------------------------------------------------------- |\r
| Auto Texture Packing | Automatically scans folders and packs Custom sized textures into a single atlas |\r
| Tile Indexing System | Each tile receives a consistent index used for UV lookup or tile reference      |\r
| Resolution Filtering | Only compatible texture sizes are included, avoiding mismatched assets          |\r
| Raw Pixel Access     | Atlas is built using \`FColor\` pixel data and supports precise pixel control     |\r
| Editor-Only Workflow | Designed to run during editor sessions only, avoiding runtime cost              |\r
| UV Lookup Functions  | Easily get UV bounds or tile index by name or index                             |\r
| Minimal Footprint    | No rendering hacks, no runtime hooks, no heavy asset dependencies               |

#### Included Files\r
\r
| File/Folder Path                                  | Description                                                                  |\r
| ------------------------------------------------- | ---------------------------------------------------------------------------- |\r
| \`TextureAtlasBuilder/Source/AtlasBuilder/\`        | Responsible for creating and managing TextureAtlas's                         |\r
| \`TextureAtlasBuilder/Source/TextureAtlasBuilder/\` | Responsible for displaying window tool and communicating with \`AtlasBuilder\` |

#### Settings Overview\r
\r
| Setting Name            | Location                | Description                                                             |\r
| ----------------------- | ----------------------- | ----------------------------------------------------------------------- |\r
| \`InputFolderPath\`       | UAtlasBuilder (Details) | Folder path to scan for source textures                                 |\r
| \`OutputTextureName\`     | UAtlasBuilder (Details) | Name of the generated atlas texture                                     |\r
| \`TileSize\`              | UAtlasBuilder (Details) | Size in pixels of each individual tile (defaults to 16x16)              |\r
| \`BuildAtlas()\`          | UAtlasBuilder           | Function to scan the folder, pack tiles, and generate the final texture |\r
| \`GetTileUVBounds()\`     | UAtlasBuilder           | Returns UV bounds for a tile index                                      |\r
| \`FindTileIndexByName()\` | UAtlasBuilder           | Returns the index of a tile based on texture name                       |\r
| \`AtlasTexture\`          | UAtlasBuilder           | The resulting packed UTexture2D after atlas build                       |

#### Engine Compatibility\r
\r
| Unreal Engine Version | Supported |\r
| --------------------- | --------- |\r
| 5.3                   | ✅        |\r
| 5.4                   | ✅        |\r
| 5.5                   | ✅        |\r
| 5.6+                  | ✅        |

#### Notes\r
\r
- Only textures that are square and match the configured \`TileSize\` are included in the atlas.\r
- Rebuilding the atlas will overwrite the existing \`AtlasTexture\` asset with updated content Unless you change the texture name beforehand.\r
- For dynamic texture use in-game, export the UV bounds and tile indices for use in your systems.\r
`,Hv=`# Texture Atlas Builder\r
\r
Batch tile packing and UV lookup for devs — **no manual editing**, all automatic.\r
\r
Built for voxel games, tile-based systems, and procedural environments, this plugin generates optimized texture atlases by scanning folders and combining same-sized textures into a single material-ready output — complete with UV lookup functions and editor-safe rebuilds.\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Core Features\r
\r
- **Auto Atlas Generation**: Scan folders and pack 16x16 (or custom-sized) textures into a single atlas\r
- **Tile Indexing System**: Assigns each tile a consistent index for lookup and UV sampling\r
- **Pixel-Perfect Packing**: Atlas built from raw \`FColor\` data for exact visual fidelity\r
- **Editor-Only Workflow**: Designed to build atlases during editor time, never runtime\r
- **Blueprint Access**: Query tile UV bounds or tile index by name in Blueprints\r
- **No External Dependencies**: Fully native and lightweight — no third-party systems\r
- **Material Integration Ready**: Works seamlessly with materials that use UV tiling logic\r
\r
<div style="margin-top: 1rem;"></div>\r
\r
## Dependency\r
\r
- No additional dependencies.  \r
  This plugin works fully inside the editor and requires only core Unreal Engine features.\r
`,qv=[["AutoSnapRuntime","AutoSnap Runtime","Gameplay",$y,"Snap actors to a grid and constrain movement along selected axes during play."],["AutoSnapEditor","AutoSnap Editor","Editor",Xy,"Align actors in the level editor with configurable snapping rules."],["RTSCamPro","RTSCamPro","Cameras",Yy,"Pan, zoom and save camera positions in top-down strategy games.","5.3–5.5"],["ModularInteractions","Modular Interactions","Gameplay",Zy,"Connect interactive actors to prompts, menus and player input."],["TextureAtlasBuilder","Texture Atlas Builder","Editor",Wy,"Combine individual textures into an atlas inside the editor."],["GlideCam","GlideCam Lite","Cameras",iv,"Add smooth movement and zoom to a Blueprint strategy camera.","5.3–5.5"],["NameGeneratorPro","Name Generator Pro","Libraries",fv,"Generate names from custom sets of prefixes, roots and suffixes."],["DebugFunctionLibrary","Debug Function Library","Libraries",Hy,"Display runtime debug information from Blueprints.","5.3–5.5"],["TraceFunctionLibrary","Trace Function Library","Libraries",rv,"Run line traces and shape sweeps from Blueprint nodes.","5.4–5.6"],["FastNoiseLiteFunctionLibrary","FastNoiseLite Function Library","Libraries",hv,"Sample 2D and 3D procedural noise in Blueprints.","5.4–5.6"]].map(([u,s,f,o,d,g="5.3–5.6"])=>({id:u,name:s,category:f,Icon:o,summary:d,engine:g,retired:!0,thumbnail:["AutoSnapRuntime","RTSCamPro","ModularInteractions"].includes(u)?"/GhillieStudios/ProjectShowcase/"+u+".png":null})),Yv=[],Bl=[...Yv,...qv],Vv=Object.assign({"./guides/AutoSnapEditor/AutoSnapEditor---Changelog.md":pv,"./guides/AutoSnapEditor/AutoSnapEditor---Docs.md":yv,"./guides/AutoSnapEditor/AutoSnapEditor---Overview.md":vv,"./guides/AutoSnapRuntime/AutoSnapRuntime---Changelog.md":bv,"./guides/AutoSnapRuntime/AutoSnapRuntime---Docs.md":Sv,"./guides/AutoSnapRuntime/AutoSnapRuntime---Overview.md":Ev,"./guides/FAQ.md":Av,"./guides/FunctionLibraries/DebugFunctionLibrary---Docs.md":Tv,"./guides/FunctionLibraries/FastNoiseLiteFunctionLibrary---Docs.md":Cv,"./guides/FunctionLibraries/NameGeneratorPro---Docs.md":xv,"./guides/FunctionLibraries/TraceFunctionLibrary---Docs.md":Rv,"./guides/GlideCam/GlideCam---Changelog.md":Dv,"./guides/GlideCam/GlideCam---Docs.md":_v,"./guides/GlideCam/GlideCam---Overview.md":wv,"./guides/Installation.md":Mv,"./guides/ModularInteractions/ModularInteractions---Changelog.md":zv,"./guides/ModularInteractions/ModularInteractions---Docs.md":Uv,"./guides/ModularInteractions/ModularInteractions---Overview.md":Ov,"./guides/RTSCamPro/RTSCamPro---Changelog.md":Nv,"./guides/RTSCamPro/RTSCamPro---Docs.md":Bv,"./guides/RTSCamPro/RTSCamPro---Overview.md":Gv,"./guides/TextureAtlasBuilder/TextureAtlasBuilder---Changelog.md":jv,"./guides/TextureAtlasBuilder/TextureAtlasBuilder---Docs.md":Lv,"./guides/TextureAtlasBuilder/TextureAtlasBuilder---Overview.md":Hv}),ko=Object.entries(Vv).map(([u,s])=>{const f=u.slice(9,-3),[o,d]=f.split("/").pop().split("---"),g=Bl.find(v=>v.id===o),E=g?g.name+" · "+(d==="Docs"?"Guide":d):o==="FAQ"?o:"Installation",x=f.includes("/")?f.replace("/","---"):"Docs---"+f;return{slug:x,body:s,plugin:g,kind:d,title:E,url:"/docs/md/"+x}}),nh=(u,s="Docs")=>ko.find(f=>f.plugin===u&&f.kind===s),ah=D.lazy(()=>Dy(()=>import("./Reader-DVNnDFir.js"),__vite__mapDeps([0,1]))),iu={"/":"Home","/plugins":"Plugins","/docs":"Documentation","/changelogs":"Changelogs","/about":"About"};function Eh(){return z.jsxs(Pe,{className:"brand",to:"/",children:[z.jsx("img",{width:"36",height:"40",src:"/GhillieStudios/StudioLogo.png",alt:""}),"Ghillie Studios"]})}function Xv(){const[u,s]=D.useState(!1);return z.jsx("header",{onKeyDown:f=>{f.key==="Escape"&&s(!1)},children:z.jsxs("div",{className:"wrap bar",onClick:f=>{f.target.closest("a")&&s(!1)},children:[z.jsx(Eh,{}),z.jsx("nav",{className:u?"open":"",children:Object.entries(iu).map(([f,o])=>z.jsx(vh,{to:f,children:o},f))}),z.jsxs(Pe,{className:"btn small",to:"/support",children:["Get support ",z.jsx(Ll,{})]}),z.jsx("button",{className:"menu","aria-expanded":u,"aria-label":"Toggle navigation",onClick:()=>s(!u),children:u?z.jsx(gv,{}):z.jsx(av,{})})]})})}const kv=[["/docs",Xo,"Documentation","Setup guides and technical references for each plugin."],["/changelogs",Jy,"Changelogs","Browse release notes and fixes by plugin version."],["/support",Ky,"Support","Contact the studio or report an issue with a guide."]];function Zv(){return z.jsxs(z.Fragment,{children:[z.jsx("section",{className:"hero",children:z.jsxs("div",{className:"wrap stage",children:[z.jsx("img",{className:"art",alt:"",fetchPriority:"high",src:"/GhillieStudios/ridgeline.webp"}),z.jsxs("div",{className:"copy",children:[z.jsx("h1",{children:"Ghillie Studios"}),z.jsx("p",{children:"Editor tools, Blueprint libraries and gameplay systems for Unreal Engine 5 developers."}),z.jsxs("div",{className:"actions",children:[z.jsxs(Pe,{to:"/plugins",className:"btn primary",children:["Explore plugins ",z.jsx(Vo,{})]}),z.jsxs(Pe,{to:"/docs",className:"btn",children:[z.jsx(Xo,{})," Documentation"]})]})]})]})}),z.jsx("section",{className:"resources",children:z.jsx("div",{className:"wrap",children:z.jsx("div",{className:"grid",children:kv.map(([u,s,f,o])=>z.jsxs(Pe,{className:"resource",to:u,children:[D.createElement(s),z.jsxs("div",{children:[z.jsx(Ll,{className:"corner"}),z.jsx("h3",{children:f}),z.jsx("p",{children:o})]})]},u))})})})]})}function Hl({title:u,lead:s,children:f}){return z.jsxs("section",{className:"wrap page",children:[z.jsx("div",{className:"tag",children:"Ghillie Studios"}),z.jsx("h1",{children:u}),z.jsx("p",{className:"lead",children:s}),f]})}function Qv({query:u,setQuery:s,options:f,filter:o,setFilter:d,label:g}){return z.jsxs("div",{className:"filters",children:[z.jsxs("label",{children:[z.jsx(cv,{}),z.jsx("input",{type:"search",placeholder:"Search "+g,"aria-label":"Search "+g,value:u,onChange:E=>s(E.target.value)})]}),z.jsx("select",{"aria-label":"Filter results",value:o,onChange:E=>d(E.target.value),children:f.map(E=>z.jsx("option",{children:E},E))})]})}function Kv({type:u}){const[s,f]=D.useState(""),[o,d]=D.useState("All"),g=u==="/plugins",E=u==="/changelogs",x=g?Bl:ko.filter(U=>E?U.kind==="Changelog":U.kind!=="Changelog"),v=U=>{var _;return g?U.category:((_=U.plugin)==null?void 0:_.name)||"Getting started"},h=x.filter(U=>(o==="All"||v(U)===o)&&[U.name,U.title,U.summary,U.body,U.engine,v(U)].join(" ").toLowerCase().includes(s.trim().toLowerCase())),R=g?Bl.every(U=>U.retired)?"Our original plugins are retired. Explore the archive for existing projects while we work on new releases.":"Explore the plugin catalog and archived releases.":E?"Select a plugin to review changes by version.":"Search setup instructions, plugin guides and technical references.";return z.jsxs(Hl,{title:iu[u],lead:R,children:[z.jsx(Qv,{query:s,setQuery:f,filter:o,setFilter:d,label:iu[u].toLowerCase(),options:["All",...new Set(x.map(v))]}),!h.length&&z.jsx("p",{role:"status",children:"No matches. Try another search or filter."}),g?z.jsx("div",{className:"grid",children:h.map(U=>z.jsxs(Pe,{className:"card",to:"/plugins/"+U.id,children:[U.retired||!U.thumbnail?z.jsx(U.Icon,{}):z.jsx("img",{src:U.thumbnail,alt:""}),z.jsx(Ll,{className:"corner"}),z.jsx("h3",{children:U.name}),z.jsx("p",{children:U.summary}),z.jsxs("small",{children:[U.retired?"Archived · ":"","UE ",U.engine]})]},U.id))}):z.jsx("div",{className:"rows",children:h.map(U=>{var _;return z.jsxs(Pe,{to:U.url,children:[z.jsx(Xo,{}),U.title,((_=U.plugin)==null?void 0:_.retired)&&z.jsx("small",{children:"Archived"}),z.jsx(Vo,{})]},U.slug)})})]})}function Fv(){var f,o;const{id:u}=zp(),s=Bl.find(d=>d.id===u);return s?z.jsxs(Hl,{title:s.name,lead:s.summary,children:[z.jsxs("p",{children:[s.category," · UE ",s.engine]}),s.retired?z.jsx("p",{className:"notice",children:"Retired plugin. The engine versions shown reflect past releases. Updates and technical support have ended."}):z.jsxs("a",{className:"btn primary",href:s.fab,children:["View on Fab ",z.jsx(Ll,{})]}),s.thumbnail&&z.jsx("img",{className:"preview",src:s.thumbnail,alt:s.name+" original plugin artwork"}),(f=s.features)==null?void 0:f.map(d=>z.jsx("p",{children:d},d)),(o=s.screenshots)==null?void 0:o.map(d=>z.jsx("img",{src:d.src,alt:d.alt},d.src)),z.jsx("div",{className:"actions",children:["Docs","Overview","Changelog"].map(d=>nh(s,d)&&z.jsxs(Pe,{className:"btn",to:nh(s,d).url,children:[d==="Docs"?"Read guide":d,z.jsx(Vo,{})]},d))})]}):z.jsx(Ah,{})}function Jv(){return z.jsxs(Hl,{title:"Support",lead:"For studio inquiries, documentation corrections or bug reports, email Ghillie Studios.",children:[z.jsxs("div",{className:"actions",children:[z.jsxs("a",{className:"btn primary",href:"mailto:jobrogi@gmail.com",children:[z.jsx(tv,{}),"jobrogi@gmail.com"]}),z.jsxs("a",{className:"btn",href:"mailto:jobrogi@gmail.com?subject=Plugin%20bug%20report&body=Plugin%20and%20version%3A%20%0AEngine%20version%3A%20%0APlatform%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AActual%20result%3A%20",children:["Report a bug ",z.jsx(Ll,{})]})]}),z.jsx("h2",{children:"What to include"}),z.jsx("p",{children:"Include your plugin build, engine version, platform and the steps that led to the issue. Remove private information from logs before sharing them."}),z.jsx("h2",{children:"Retired plugins"}),z.jsx("p",{children:"Updates and technical support have ended for archived releases. The original guides remain available for existing projects."}),z.jsx(Pe,{className:"inline",to:"/docs",children:"Browse documentation →"})]})}function Ah(){return z.jsx(Hl,{title:"Page not found",children:z.jsx(Pe,{to:"/",className:"btn",children:"Back home"})})}function Pv(){const{pathname:u}=It();return D.useEffect(()=>{var f,o;window.scrollTo(0,0);const s=iu[u]||((f=ko.find(d=>d.url===u))==null?void 0:f.title)||((o=Bl.find(d=>u==="/plugins/"+d.id))==null?void 0:o.name)||(u==="/support"?"Support":"Documentation");document.title=u==="/"?"Ghillie Studios | Unreal Engine Plugins":s+" | Ghillie Studios"},[u]),z.jsxs(z.Fragment,{children:[z.jsx(Xv,{}),z.jsx("main",{children:z.jsx(D.Suspense,{fallback:z.jsx("p",{className:"wrap",children:"Loading guide…"}),children:z.jsxs(Qp,{children:[z.jsx(Jt,{path:"/",element:z.jsx(Zv,{})}),["/plugins","/docs","/changelogs"].map(s=>z.jsx(Jt,{path:s,element:z.jsx(Kv,{type:s},s)},s)),z.jsx(Jt,{path:"/plugins/:id",element:z.jsx(Fv,{})}),z.jsx(Jt,{path:"/docs/md/:slug",element:z.jsx(ah,{},u)}),z.jsx(Jt,{path:"/docs/:slug",element:z.jsx(ah,{},u)}),z.jsx(Jt,{path:"/support",element:z.jsx(Jv,{})}),z.jsx(Jt,{path:"/about",element:z.jsxs(Hl,{title:"About Ghillie Studios",lead:"Ghillie Studios is an independent Unreal Engine plugin publisher. We turn the tools we build for our own projects into reusable systems for other developers.",children:[z.jsx("h2",{children:"What we build"}),z.jsx("p",{children:"Our work spans editor tools, Blueprint libraries and gameplay systems. A recurring problem often gives us the starting point, like keeping objects aligned during play or saving camera positions in a strategy game."}),z.jsxs(Pe,{className:"btn",to:"/plugins",children:[z.jsx(jy,{})," Explore plugins"]})]})}),z.jsx(Jt,{path:"*",element:z.jsx(Ah,{})})]})})}),z.jsx("footer",{children:z.jsxs("div",{className:"wrap bar",children:[z.jsx(Eh,{}),z.jsxs("small",{children:["© ",new Date().getFullYear()," Ghillie Studios"]}),z.jsx(Pe,{to:"/about",children:"About"}),z.jsx(Pe,{to:"/support",children:"Support"})]})})]})}ep.createRoot(document.getElementById("root")).render(z.jsx(py,{children:z.jsx(Pv,{})}));export{Pe as L,Wv as N,ko as g,z as j,D as r,zp as u};
