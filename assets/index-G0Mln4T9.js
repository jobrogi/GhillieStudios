const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Reader-Bfe_EX_t.js","assets/Reader-BEHUn5zE.css"])))=>i.map(i=>d[i]);
(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))o(d);new MutationObserver(d=>{for(const g of d)if(g.type==="childList")for(const A of g.addedNodes)A.tagName==="LINK"&&A.rel==="modulepreload"&&o(A)}).observe(document,{childList:!0,subtree:!0});function f(d){const g={};return d.integrity&&(g.integrity=d.integrity),d.referrerPolicy&&(g.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?g.credentials="include":d.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function o(d){if(d.ep)return;d.ep=!0;const g=f(d);fetch(d.href,g)}})();var xo={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ld;function Qg(){if(Ld)return Ml;Ld=1;var u=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function f(o,d,g){var A=null;if(g!==void 0&&(A=""+g),d.key!==void 0&&(A=""+d.key),"key"in d){g={};for(var x in d)x!=="key"&&(g[x]=d[x])}else g=d;return d=g.ref,{$$typeof:u,type:o,key:A,ref:d!==void 0?d:null,props:g}}return Ml.Fragment=c,Ml.jsx=f,Ml.jsxs=f,Ml}var Hd;function Kg(){return Hd||(Hd=1,xo.exports=Qg()),xo.exports}var U=Kg(),Ro={exports:{}},zl={},Do={exports:{}},_o={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qd;function Fg(){return qd||(qd=1,function(u){function c(M,q){var P=M.length;M.push(q);e:for(;0<P;){var pe=P-1>>>1,p=M[pe];if(0<d(p,q))M[pe]=q,M[P]=p,P=pe;else break e}}function f(M){return M.length===0?null:M[0]}function o(M){if(M.length===0)return null;var q=M[0],P=M.pop();if(P!==q){M[0]=P;e:for(var pe=0,p=M.length,B=p>>>1;pe<B;){var Y=2*(pe+1)-1,H=M[Y],K=Y+1,oe=M[K];if(0>d(H,P))K<p&&0>d(oe,H)?(M[pe]=oe,M[K]=P,pe=K):(M[pe]=H,M[Y]=P,pe=Y);else if(K<p&&0>d(oe,P))M[pe]=oe,M[K]=P,pe=K;else break e}}return q}function d(M,q){var P=M.sortIndex-q.sortIndex;return P!==0?P:M.id-q.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var g=performance;u.unstable_now=function(){return g.now()}}else{var A=Date,x=A.now();u.unstable_now=function(){return A.now()-x}}var v=[],h=[],R=1,O=null,D=3,j=!1,G=!1,V=!1,Z=!1,L=typeof setTimeout=="function"?setTimeout:null,X=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function re(M){for(var q=f(h);q!==null;){if(q.callback===null)o(h);else if(q.startTime<=M)o(h),q.sortIndex=q.expirationTime,c(v,q);else break;q=f(h)}}function $(M){if(V=!1,re(M),!G)if(f(v)!==null)G=!0,Me||(Me=!0,Xe());else{var q=f(h);q!==null&&ke($,q.startTime-M)}}var Me=!1,Ce=-1,De=5,be=-1;function Fe(){return Z?!0:!(u.unstable_now()-be<De)}function dt(){if(Z=!1,Me){var M=u.unstable_now();be=M;var q=!0;try{e:{G=!1,V&&(V=!1,X(Ce),Ce=-1),j=!0;var P=D;try{t:{for(re(M),O=f(v);O!==null&&!(O.expirationTime>M&&Fe());){var pe=O.callback;if(typeof pe=="function"){O.callback=null,D=O.priorityLevel;var p=pe(O.expirationTime<=M);if(M=u.unstable_now(),typeof p=="function"){O.callback=p,re(M),q=!0;break t}O===f(v)&&o(v),re(M)}else o(v);O=f(v)}if(O!==null)q=!0;else{var B=f(h);B!==null&&ke($,B.startTime-M),q=!1}}break e}finally{O=null,D=P,j=!1}q=void 0}}finally{q?Xe():Me=!1}}}var Xe;if(typeof I=="function")Xe=function(){I(dt)};else if(typeof MessageChannel<"u"){var xn=new MessageChannel,Rn=xn.port2;xn.port1.onmessage=dt,Xe=function(){Rn.postMessage(null)}}else Xe=function(){L(dt,0)};function ke(M,q){Ce=L(function(){M(u.unstable_now())},q)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(M){M.callback=null},u.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):De=0<M?Math.floor(1e3/M):5},u.unstable_getCurrentPriorityLevel=function(){return D},u.unstable_next=function(M){switch(D){case 1:case 2:case 3:var q=3;break;default:q=D}var P=D;D=q;try{return M()}finally{D=P}},u.unstable_requestPaint=function(){Z=!0},u.unstable_runWithPriority=function(M,q){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var P=D;D=M;try{return q()}finally{D=P}},u.unstable_scheduleCallback=function(M,q,P){var pe=u.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?pe+P:pe):P=pe,M){case 1:var p=-1;break;case 2:p=250;break;case 5:p=1073741823;break;case 4:p=1e4;break;default:p=5e3}return p=P+p,M={id:R++,callback:q,priorityLevel:M,startTime:P,expirationTime:p,sortIndex:-1},P>pe?(M.sortIndex=P,c(h,M),f(v)===null&&M===f(h)&&(V?(X(Ce),Ce=-1):V=!0,ke($,P-pe))):(M.sortIndex=p,c(v,M),G||j||(G=!0,Me||(Me=!0,Xe()))),M},u.unstable_shouldYield=Fe,u.unstable_wrapCallback=function(M){var q=D;return function(){var P=D;D=q;try{return M.apply(this,arguments)}finally{D=P}}}}(_o)),_o}var Yd;function Jg(){return Yd||(Yd=1,Do.exports=Fg()),Do.exports}var wo={exports:{}},te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vd;function Pg(){if(Vd)return te;Vd=1;var u=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),A=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),O=Symbol.iterator;function D(p){return p===null||typeof p!="object"?null:(p=O&&p[O]||p["@@iterator"],typeof p=="function"?p:null)}var j={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,V={};function Z(p,B,Y){this.props=p,this.context=B,this.refs=V,this.updater=Y||j}Z.prototype.isReactComponent={},Z.prototype.setState=function(p,B){if(typeof p!="object"&&typeof p!="function"&&p!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,p,B,"setState")},Z.prototype.forceUpdate=function(p){this.updater.enqueueForceUpdate(this,p,"forceUpdate")};function L(){}L.prototype=Z.prototype;function X(p,B,Y){this.props=p,this.context=B,this.refs=V,this.updater=Y||j}var I=X.prototype=new L;I.constructor=X,G(I,Z.prototype),I.isPureReactComponent=!0;var re=Array.isArray,$={H:null,A:null,T:null,S:null,V:null},Me=Object.prototype.hasOwnProperty;function Ce(p,B,Y,H,K,oe){return Y=oe.ref,{$$typeof:u,type:p,key:B,ref:Y!==void 0?Y:null,props:oe}}function De(p,B){return Ce(p.type,B,void 0,void 0,void 0,p.props)}function be(p){return typeof p=="object"&&p!==null&&p.$$typeof===u}function Fe(p){var B={"=":"=0",":":"=2"};return"$"+p.replace(/[=:]/g,function(Y){return B[Y]})}var dt=/\/+/g;function Xe(p,B){return typeof p=="object"&&p!==null&&p.key!=null?Fe(""+p.key):B.toString(36)}function xn(){}function Rn(p){switch(p.status){case"fulfilled":return p.value;case"rejected":throw p.reason;default:switch(typeof p.status=="string"?p.then(xn,xn):(p.status="pending",p.then(function(B){p.status==="pending"&&(p.status="fulfilled",p.value=B)},function(B){p.status==="pending"&&(p.status="rejected",p.reason=B)})),p.status){case"fulfilled":return p.value;case"rejected":throw p.reason}}throw p}function ke(p,B,Y,H,K){var oe=typeof p;(oe==="undefined"||oe==="boolean")&&(p=null);var ee=!1;if(p===null)ee=!0;else switch(oe){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(p.$$typeof){case u:case c:ee=!0;break;case R:return ee=p._init,ke(ee(p._payload),B,Y,H,K)}}if(ee)return K=K(p),ee=H===""?"."+Xe(p,0):H,re(K)?(Y="",ee!=null&&(Y=ee.replace(dt,"$&/")+"/"),ke(K,B,Y,"",function($t){return $t})):K!=null&&(be(K)&&(K=De(K,Y+(K.key==null||p&&p.key===K.key?"":(""+K.key).replace(dt,"$&/")+"/")+ee)),B.push(K)),1;ee=0;var nt=H===""?".":H+":";if(re(p))for(var Se=0;Se<p.length;Se++)H=p[Se],oe=nt+Xe(H,Se),ee+=ke(H,B,Y,oe,K);else if(Se=D(p),typeof Se=="function")for(p=Se.call(p),Se=0;!(H=p.next()).done;)H=H.value,oe=nt+Xe(H,Se++),ee+=ke(H,B,Y,oe,K);else if(oe==="object"){if(typeof p.then=="function")return ke(Rn(p),B,Y,H,K);throw B=String(p),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.")}return ee}function M(p,B,Y){if(p==null)return p;var H=[],K=0;return ke(p,H,"","",function(oe){return B.call(Y,oe,K++)}),H}function q(p){if(p._status===-1){var B=p._result;B=B(),B.then(function(Y){(p._status===0||p._status===-1)&&(p._status=1,p._result=Y)},function(Y){(p._status===0||p._status===-1)&&(p._status=2,p._result=Y)}),p._status===-1&&(p._status=0,p._result=B)}if(p._status===1)return p._result.default;throw p._result}var P=typeof reportError=="function"?reportError:function(p){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var B=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof p=="object"&&p!==null&&typeof p.message=="string"?String(p.message):String(p),error:p});if(!window.dispatchEvent(B))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",p);return}console.error(p)};function pe(){}return te.Children={map:M,forEach:function(p,B,Y){M(p,function(){B.apply(this,arguments)},Y)},count:function(p){var B=0;return M(p,function(){B++}),B},toArray:function(p){return M(p,function(B){return B})||[]},only:function(p){if(!be(p))throw Error("React.Children.only expected to receive a single React element child.");return p}},te.Component=Z,te.Fragment=f,te.Profiler=d,te.PureComponent=X,te.StrictMode=o,te.Suspense=v,te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,te.__COMPILER_RUNTIME={__proto__:null,c:function(p){return $.H.useMemoCache(p)}},te.cache=function(p){return function(){return p.apply(null,arguments)}},te.cloneElement=function(p,B,Y){if(p==null)throw Error("The argument must be a React element, but you passed "+p+".");var H=G({},p.props),K=p.key,oe=void 0;if(B!=null)for(ee in B.ref!==void 0&&(oe=void 0),B.key!==void 0&&(K=""+B.key),B)!Me.call(B,ee)||ee==="key"||ee==="__self"||ee==="__source"||ee==="ref"&&B.ref===void 0||(H[ee]=B[ee]);var ee=arguments.length-2;if(ee===1)H.children=Y;else if(1<ee){for(var nt=Array(ee),Se=0;Se<ee;Se++)nt[Se]=arguments[Se+2];H.children=nt}return Ce(p.type,K,void 0,void 0,oe,H)},te.createContext=function(p){return p={$$typeof:A,_currentValue:p,_currentValue2:p,_threadCount:0,Provider:null,Consumer:null},p.Provider=p,p.Consumer={$$typeof:g,_context:p},p},te.createElement=function(p,B,Y){var H,K={},oe=null;if(B!=null)for(H in B.key!==void 0&&(oe=""+B.key),B)Me.call(B,H)&&H!=="key"&&H!=="__self"&&H!=="__source"&&(K[H]=B[H]);var ee=arguments.length-2;if(ee===1)K.children=Y;else if(1<ee){for(var nt=Array(ee),Se=0;Se<ee;Se++)nt[Se]=arguments[Se+2];K.children=nt}if(p&&p.defaultProps)for(H in ee=p.defaultProps,ee)K[H]===void 0&&(K[H]=ee[H]);return Ce(p,oe,void 0,void 0,null,K)},te.createRef=function(){return{current:null}},te.forwardRef=function(p){return{$$typeof:x,render:p}},te.isValidElement=be,te.lazy=function(p){return{$$typeof:R,_payload:{_status:-1,_result:p},_init:q}},te.memo=function(p,B){return{$$typeof:h,type:p,compare:B===void 0?null:B}},te.startTransition=function(p){var B=$.T,Y={};$.T=Y;try{var H=p(),K=$.S;K!==null&&K(Y,H),typeof H=="object"&&H!==null&&typeof H.then=="function"&&H.then(pe,P)}catch(oe){P(oe)}finally{$.T=B}},te.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},te.use=function(p){return $.H.use(p)},te.useActionState=function(p,B,Y){return $.H.useActionState(p,B,Y)},te.useCallback=function(p,B){return $.H.useCallback(p,B)},te.useContext=function(p){return $.H.useContext(p)},te.useDebugValue=function(){},te.useDeferredValue=function(p,B){return $.H.useDeferredValue(p,B)},te.useEffect=function(p,B,Y){var H=$.H;if(typeof Y=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return H.useEffect(p,B)},te.useId=function(){return $.H.useId()},te.useImperativeHandle=function(p,B,Y){return $.H.useImperativeHandle(p,B,Y)},te.useInsertionEffect=function(p,B){return $.H.useInsertionEffect(p,B)},te.useLayoutEffect=function(p,B){return $.H.useLayoutEffect(p,B)},te.useMemo=function(p,B){return $.H.useMemo(p,B)},te.useOptimistic=function(p,B){return $.H.useOptimistic(p,B)},te.useReducer=function(p,B,Y){return $.H.useReducer(p,B,Y)},te.useRef=function(p){return $.H.useRef(p)},te.useState=function(p){return $.H.useState(p)},te.useSyncExternalStore=function(p,B,Y){return $.H.useSyncExternalStore(p,B,Y)},te.useTransition=function(){return $.H.useTransition()},te.version="19.1.0",te}var Xd;function Go(){return Xd||(Xd=1,wo.exports=Pg()),wo.exports}var Mo={exports:{}},Ke={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kd;function Wg(){if(kd)return Ke;kd=1;var u=Go();function c(v){var h="https://react.dev/errors/"+v;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)h+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+v+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var o={d:{f,r:function(){throw Error(c(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},d=Symbol.for("react.portal");function g(v,h,R){var O=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:O==null?null:""+O,children:v,containerInfo:h,implementation:R}}var A=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,h){if(v==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Ke.createPortal=function(v,h){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(c(299));return g(v,h,null,R)},Ke.flushSync=function(v){var h=A.T,R=o.p;try{if(A.T=null,o.p=2,v)return v()}finally{A.T=h,o.p=R,o.d.f()}},Ke.preconnect=function(v,h){typeof v=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,o.d.C(v,h))},Ke.prefetchDNS=function(v){typeof v=="string"&&o.d.D(v)},Ke.preinit=function(v,h){if(typeof v=="string"&&h&&typeof h.as=="string"){var R=h.as,O=x(R,h.crossOrigin),D=typeof h.integrity=="string"?h.integrity:void 0,j=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;R==="style"?o.d.S(v,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:O,integrity:D,fetchPriority:j}):R==="script"&&o.d.X(v,{crossOrigin:O,integrity:D,fetchPriority:j,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ke.preinitModule=function(v,h){if(typeof v=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var R=x(h.as,h.crossOrigin);o.d.M(v,{crossOrigin:R,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&o.d.M(v)},Ke.preload=function(v,h){if(typeof v=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var R=h.as,O=x(R,h.crossOrigin);o.d.L(v,R,{crossOrigin:O,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ke.preloadModule=function(v,h){if(typeof v=="string")if(h){var R=x(h.as,h.crossOrigin);o.d.m(v,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:R,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else o.d.m(v)},Ke.requestFormReset=function(v){o.d.r(v)},Ke.unstable_batchedUpdates=function(v,h){return v(h)},Ke.useFormState=function(v,h,R){return A.H.useFormState(v,h,R)},Ke.useFormStatus=function(){return A.H.useHostTransitionStatus()},Ke.version="19.1.0",Ke}var Zd;function Ig(){if(Zd)return Mo.exports;Zd=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(c){console.error(c)}}return u(),Mo.exports=Wg(),Mo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qd;function $g(){if(Qd)return zl;Qd=1;var u=Jg(),c=Go(),f=Ig();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function g(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function A(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(g(e)!==e)throw Error(o(188))}function v(e){var t=e.alternate;if(!t){if(t=g(e),t===null)throw Error(o(188));return t!==e?null:e}for(var n=e,a=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return x(l),e;if(i===a)return x(l),t;i=i.sibling}throw Error(o(188))}if(n.return!==a.return)n=l,a=i;else{for(var r=!1,s=l.child;s;){if(s===n){r=!0,n=l,a=i;break}if(s===a){r=!0,a=l,n=i;break}s=s.sibling}if(!r){for(s=i.child;s;){if(s===n){r=!0,n=i,a=l;break}if(s===a){r=!0,a=i,n=l;break}s=s.sibling}if(!r)throw Error(o(189))}}if(n.alternate!==a)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function h(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=h(e),t!==null)return t;e=e.sibling}return null}var R=Object.assign,O=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),j=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),Z=Symbol.for("react.profiler"),L=Symbol.for("react.provider"),X=Symbol.for("react.consumer"),I=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),Me=Symbol.for("react.suspense_list"),Ce=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),be=Symbol.for("react.activity"),Fe=Symbol.for("react.memo_cache_sentinel"),dt=Symbol.iterator;function Xe(e){return e===null||typeof e!="object"?null:(e=dt&&e[dt]||e["@@iterator"],typeof e=="function"?e:null)}var xn=Symbol.for("react.client.reference");function Rn(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===xn?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case Z:return"Profiler";case V:return"StrictMode";case $:return"Suspense";case Me:return"SuspenseList";case be:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case j:return"Portal";case I:return(e.displayName||"Context")+".Provider";case X:return(e._context.displayName||"Context")+".Consumer";case re:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ce:return t=e.displayName||null,t!==null?t:Rn(e.type)||"Memo";case De:t=e._payload,e=e._init;try{return Rn(e(t))}catch{}}return null}var ke=Array.isArray,M=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},pe=[],p=-1;function B(e){return{current:e}}function Y(e){0>p||(e.current=pe[p],pe[p]=null,p--)}function H(e,t){p++,pe[p]=e.current,e.current=t}var K=B(null),oe=B(null),ee=B(null),nt=B(null);function Se(e,t){switch(H(ee,t),H(oe,e),H(K,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dd(t),e=hd(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Y(K),H(K,e)}function $t(){Y(K),Y(oe),Y(ee)}function su(e){e.memoizedState!==null&&H(nt,e);var t=K.current,n=hd(t,e.type);t!==n&&(H(oe,e),H(K,n))}function Ll(e){oe.current===e&&(Y(K),Y(oe)),nt.current===e&&(Y(nt),xl._currentValue=P)}var cu=Object.prototype.hasOwnProperty,fu=u.unstable_scheduleCallback,du=u.unstable_cancelCallback,Ch=u.unstable_shouldYield,xh=u.unstable_requestPaint,_t=u.unstable_now,Rh=u.unstable_getCurrentPriorityLevel,Zo=u.unstable_ImmediatePriority,Qo=u.unstable_UserBlockingPriority,Hl=u.unstable_NormalPriority,Dh=u.unstable_LowPriority,Ko=u.unstable_IdlePriority,_h=u.log,wh=u.unstable_setDisableYieldValue,Oa=null,at=null;function en(e){if(typeof _h=="function"&&wh(e),at&&typeof at.setStrictMode=="function")try{at.setStrictMode(Oa,e)}catch{}}var lt=Math.clz32?Math.clz32:Uh,Mh=Math.log,zh=Math.LN2;function Uh(e){return e>>>=0,e===0?32:31-(Mh(e)/zh|0)|0}var ql=256,Yl=4194304;function Dn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Vl(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var s=a&134217727;return s!==0?(a=s&~i,a!==0?l=Dn(a):(r&=s,r!==0?l=Dn(r):n||(n=s&~e,n!==0&&(l=Dn(n))))):(s=a&~i,s!==0?l=Dn(s):r!==0?l=Dn(r):n||(n=a&~e,n!==0&&(l=Dn(n)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:l}function Na(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Oh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fo(){var e=ql;return ql<<=1,(ql&4194048)===0&&(ql=256),e}function Jo(){var e=Yl;return Yl<<=1,(Yl&62914560)===0&&(Yl=4194304),e}function hu(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ba(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nh(e,t,n,a,l,i){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,m=e.expirationTimes,E=e.hiddenUpdates;for(n=r&~n;0<n;){var w=31-lt(n),N=1<<w;s[w]=0,m[w]=-1;var T=E[w];if(T!==null)for(E[w]=null,w=0;w<T.length;w++){var C=T[w];C!==null&&(C.lane&=-536870913)}n&=~N}a!==0&&Po(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(r&~t))}function Po(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-lt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&4194090}function Wo(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-lt(n),l=1<<a;l&t|e[a]&t&&(e[a]|=t),n&=~l}}function mu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Io(){var e=q.p;return e!==0?e:(e=window.event,e===void 0?32:Ud(e.type))}function Bh(e,t){var n=q.p;try{return q.p=e,t()}finally{q.p=n}}var tn=Math.random().toString(36).slice(2),Ze="__reactFiber$"+tn,We="__reactProps$"+tn,Qn="__reactContainer$"+tn,pu="__reactEvents$"+tn,Gh="__reactListeners$"+tn,jh="__reactHandles$"+tn,$o="__reactResources$"+tn,Ga="__reactMarker$"+tn;function yu(e){delete e[Ze],delete e[We],delete e[pu],delete e[Gh],delete e[jh]}function Kn(e){var t=e[Ze];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qn]||n[Ze]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=yd(e);e!==null;){if(n=e[Ze])return n;e=yd(e)}return t}e=n,n=e.parentNode}return null}function Fn(e){if(e=e[Ze]||e[Qn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function ja(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function Jn(e){var t=e[$o];return t||(t=e[$o]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Be(e){e[Ga]=!0}var es=new Set,ts={};function _n(e,t){Pn(e,t),Pn(e+"Capture",t)}function Pn(e,t){for(ts[e]=t,e=0;e<t.length;e++)es.add(t[e])}var Lh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ns={},as={};function Hh(e){return cu.call(as,e)?!0:cu.call(ns,e)?!1:Lh.test(e)?as[e]=!0:(ns[e]=!0,!1)}function Xl(e,t,n){if(Hh(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function kl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Bt(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}var vu,ls;function Wn(e){if(vu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);vu=t&&t[1]||"",ls=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vu+e+ls}var bu=!1;function Su(e,t){if(!e||bu)return"";bu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var N=function(){throw Error()};if(Object.defineProperty(N.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(N,[])}catch(C){var T=C}Reflect.construct(e,[],N)}else{try{N.call()}catch(C){T=C}e.call(N.prototype)}}else{try{throw Error()}catch(C){T=C}(N=e())&&typeof N.catch=="function"&&N.catch(function(){})}}catch(C){if(C&&T&&typeof C.stack=="string")return[C.stack,T.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),r=i[0],s=i[1];if(r&&s){var m=r.split(`
`),E=s.split(`
`);for(l=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;l<E.length&&!E[l].includes("DetermineComponentFrameRoot");)l++;if(a===m.length||l===E.length)for(a=m.length-1,l=E.length-1;1<=a&&0<=l&&m[a]!==E[l];)l--;for(;1<=a&&0<=l;a--,l--)if(m[a]!==E[l]){if(a!==1||l!==1)do if(a--,l--,0>l||m[a]!==E[l]){var w=`
`+m[a].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=a&&0<=l);break}}}finally{bu=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Wn(n):""}function qh(e){switch(e.tag){case 26:case 27:case 5:return Wn(e.type);case 16:return Wn("Lazy");case 13:return Wn("Suspense");case 19:return Wn("SuspenseList");case 0:case 15:return Su(e.type,!1);case 11:return Su(e.type.render,!1);case 1:return Su(e.type,!0);case 31:return Wn("Activity");default:return""}}function is(e){try{var t="";do t+=qh(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ht(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function us(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Yh(e){var t=us(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(r){a=""+r,i.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zl(e){e._valueTracker||(e._valueTracker=Yh(e))}function rs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=us(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Ql(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Vh=/[\n"\\]/g;function mt(e){return e.replace(Vh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Au(e,t,n,a,l,i,r,s){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ht(t)):e.value!==""+ht(t)&&(e.value=""+ht(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Eu(e,r,ht(t)):n!=null?Eu(e,r,ht(n)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+ht(s):e.removeAttribute("name")}function os(e,t,n,a,l,i,r,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;n=n!=null?""+ht(n):"",t=t!=null?""+ht(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=s?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function Eu(e,t,n){t==="number"&&Ql(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function In(e,t,n,a){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&a&&(e[n].defaultSelected=!0)}else{for(n=""+ht(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ss(e,t,n){if(t!=null&&(t=""+ht(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ht(n):""}function cs(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(o(92));if(ke(a)){if(1<a.length)throw Error(o(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=ht(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a)}function $n(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Xh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fs(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Xh.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function ds(e,t,n){if(t!=null&&typeof t!="object")throw Error(o(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var l in t)a=t[l],t.hasOwnProperty(l)&&n[l]!==a&&fs(e,l,a)}else for(var i in t)t.hasOwnProperty(i)&&fs(e,i,t[i])}function Tu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Zh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Kl(e){return Zh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Cu=null;function xu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ea=null,ta=null;function hs(e){var t=Fn(e);if(t&&(e=t.stateNode)){var n=e[We]||null;e:switch(e=t.stateNode,t.type){case"input":if(Au(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+mt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var l=a[We]||null;if(!l)throw Error(o(90));Au(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&rs(a)}break e;case"textarea":ss(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&In(e,!!n.multiple,t,!1)}}}var Ru=!1;function ms(e,t,n){if(Ru)return e(t,n);Ru=!0;try{var a=e(t);return a}finally{if(Ru=!1,(ea!==null||ta!==null)&&(Ui(),ea&&(t=ea,e=ta,ta=ea=null,hs(t),e)))for(t=0;t<e.length;t++)hs(e[t])}}function La(e,t){var n=e.stateNode;if(n===null)return null;var a=n[We]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(o(231,t,typeof n));return n}var Gt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Du=!1;if(Gt)try{var Ha={};Object.defineProperty(Ha,"passive",{get:function(){Du=!0}}),window.addEventListener("test",Ha,Ha),window.removeEventListener("test",Ha,Ha)}catch{Du=!1}var nn=null,_u=null,Fl=null;function gs(){if(Fl)return Fl;var e,t=_u,n=t.length,a,l="value"in nn?nn.value:nn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===l[i-a];a++);return Fl=l.slice(e,1<a?1-a:void 0)}function Jl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pl(){return!0}function ps(){return!1}function Ie(e){function t(n,a,l,i,r){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Pl:ps,this.isPropagationStopped=ps,this}return R(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),t}var wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=Ie(wn),qa=R({},wn,{view:0,detail:0}),Qh=Ie(qa),wu,Mu,Ya,Il=R({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ya&&(Ya&&e.type==="mousemove"?(wu=e.screenX-Ya.screenX,Mu=e.screenY-Ya.screenY):Mu=wu=0,Ya=e),wu)},movementY:function(e){return"movementY"in e?e.movementY:Mu}}),ys=Ie(Il),Kh=R({},Il,{dataTransfer:0}),Fh=Ie(Kh),Jh=R({},qa,{relatedTarget:0}),zu=Ie(Jh),Ph=R({},wn,{animationName:0,elapsedTime:0,pseudoElement:0}),Wh=Ie(Ph),Ih=R({},wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),$h=Ie(Ih),em=R({},wn,{data:0}),vs=Ie(em),tm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},am={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=am[e])?!!t[e]:!1}function Uu(){return lm}var im=R({},qa,{key:function(e){if(e.key){var t=tm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Jl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uu,charCode:function(e){return e.type==="keypress"?Jl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),um=Ie(im),rm=R({},Il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bs=Ie(rm),om=R({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uu}),sm=Ie(om),cm=R({},wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),fm=Ie(cm),dm=R({},Il,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hm=Ie(dm),mm=R({},wn,{newState:0,oldState:0}),gm=Ie(mm),pm=[9,13,27,32],Ou=Gt&&"CompositionEvent"in window,Va=null;Gt&&"documentMode"in document&&(Va=document.documentMode);var ym=Gt&&"TextEvent"in window&&!Va,Ss=Gt&&(!Ou||Va&&8<Va&&11>=Va),As=" ",Es=!1;function Ts(e,t){switch(e){case"keyup":return pm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var na=!1;function vm(e,t){switch(e){case"compositionend":return Cs(t);case"keypress":return t.which!==32?null:(Es=!0,As);case"textInput":return e=t.data,e===As&&Es?null:e;default:return null}}function bm(e,t){if(na)return e==="compositionend"||!Ou&&Ts(e,t)?(e=gs(),Fl=_u=nn=null,na=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ss&&t.locale!=="ko"?null:t.data;default:return null}}var Sm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Sm[e.type]:t==="textarea"}function Rs(e,t,n,a){ea?ta?ta.push(a):ta=[a]:ea=a,t=Li(t,"onChange"),0<t.length&&(n=new Wl("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Xa=null,ka=null;function Am(e){rd(e,0)}function $l(e){var t=ja(e);if(rs(t))return e}function Ds(e,t){if(e==="change")return t}var _s=!1;if(Gt){var Nu;if(Gt){var Bu="oninput"in document;if(!Bu){var ws=document.createElement("div");ws.setAttribute("oninput","return;"),Bu=typeof ws.oninput=="function"}Nu=Bu}else Nu=!1;_s=Nu&&(!document.documentMode||9<document.documentMode)}function Ms(){Xa&&(Xa.detachEvent("onpropertychange",zs),ka=Xa=null)}function zs(e){if(e.propertyName==="value"&&$l(ka)){var t=[];Rs(t,ka,e,xu(e)),ms(Am,t)}}function Em(e,t,n){e==="focusin"?(Ms(),Xa=t,ka=n,Xa.attachEvent("onpropertychange",zs)):e==="focusout"&&Ms()}function Tm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $l(ka)}function Cm(e,t){if(e==="click")return $l(t)}function xm(e,t){if(e==="input"||e==="change")return $l(t)}function Rm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var it=typeof Object.is=="function"?Object.is:Rm;function Za(e,t){if(it(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!cu.call(t,l)||!it(e[l],t[l]))return!1}return!0}function Us(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Os(e,t){var n=Us(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Us(n)}}function Ns(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ns(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ql(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ql(e.document)}return t}function Gu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Dm=Gt&&"documentMode"in document&&11>=document.documentMode,aa=null,ju=null,Qa=null,Lu=!1;function Gs(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Lu||aa==null||aa!==Ql(a)||(a=aa,"selectionStart"in a&&Gu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Qa&&Za(Qa,a)||(Qa=a,a=Li(ju,"onSelect"),0<a.length&&(t=new Wl("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=aa)))}function Mn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var la={animationend:Mn("Animation","AnimationEnd"),animationiteration:Mn("Animation","AnimationIteration"),animationstart:Mn("Animation","AnimationStart"),transitionrun:Mn("Transition","TransitionRun"),transitionstart:Mn("Transition","TransitionStart"),transitioncancel:Mn("Transition","TransitionCancel"),transitionend:Mn("Transition","TransitionEnd")},Hu={},js={};Gt&&(js=document.createElement("div").style,"AnimationEvent"in window||(delete la.animationend.animation,delete la.animationiteration.animation,delete la.animationstart.animation),"TransitionEvent"in window||delete la.transitionend.transition);function zn(e){if(Hu[e])return Hu[e];if(!la[e])return e;var t=la[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in js)return Hu[e]=t[n];return e}var Ls=zn("animationend"),Hs=zn("animationiteration"),qs=zn("animationstart"),_m=zn("transitionrun"),wm=zn("transitionstart"),Mm=zn("transitioncancel"),Ys=zn("transitionend"),Vs=new Map,qu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qu.push("scrollEnd");function Tt(e,t){Vs.set(e,t),_n(t,[e])}var Xs=new WeakMap;function gt(e,t){if(typeof e=="object"&&e!==null){var n=Xs.get(e);return n!==void 0?n:(t={value:e,source:t,stack:is(t)},Xs.set(e,t),t)}return{value:e,source:t,stack:is(t)}}var pt=[],ia=0,Yu=0;function ei(){for(var e=ia,t=Yu=ia=0;t<e;){var n=pt[t];pt[t++]=null;var a=pt[t];pt[t++]=null;var l=pt[t];pt[t++]=null;var i=pt[t];if(pt[t++]=null,a!==null&&l!==null){var r=a.pending;r===null?l.next=l:(l.next=r.next,r.next=l),a.pending=l}i!==0&&ks(n,l,i)}}function ti(e,t,n,a){pt[ia++]=e,pt[ia++]=t,pt[ia++]=n,pt[ia++]=a,Yu|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Vu(e,t,n,a){return ti(e,t,n,a),ni(e)}function ua(e,t){return ti(e,null,null,t),ni(e)}function ks(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var l=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-lt(n),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[t]:a.push(t),t.lane=n|536870912),i):null}function ni(e){if(50<yl)throw yl=0,Fr=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ra={};function zm(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,n,a){return new zm(e,t,n,a)}function Xu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function jt(e,t){var n=e.alternate;return n===null?(n=ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Zs(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ai(e,t,n,a,l,i){var r=0;if(a=e,typeof e=="function")Xu(e)&&(r=1);else if(typeof e=="string")r=Og(e,n,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case be:return e=ut(31,n,t,l),e.elementType=be,e.lanes=i,e;case G:return Un(n.children,l,i,t);case V:r=8,l|=24;break;case Z:return e=ut(12,n,t,l|2),e.elementType=Z,e.lanes=i,e;case $:return e=ut(13,n,t,l),e.elementType=$,e.lanes=i,e;case Me:return e=ut(19,n,t,l),e.elementType=Me,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case L:case I:r=10;break e;case X:r=9;break e;case re:r=11;break e;case Ce:r=14;break e;case De:r=16,a=null;break e}r=29,n=Error(o(130,e===null?"null":typeof e,"")),a=null}return t=ut(r,n,t,l),t.elementType=e,t.type=a,t.lanes=i,t}function Un(e,t,n,a){return e=ut(7,e,a,t),e.lanes=n,e}function ku(e,t,n){return e=ut(6,e,null,t),e.lanes=n,e}function Zu(e,t,n){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var oa=[],sa=0,li=null,ii=0,yt=[],vt=0,On=null,Lt=1,Ht="";function Nn(e,t){oa[sa++]=ii,oa[sa++]=li,li=e,ii=t}function Qs(e,t,n){yt[vt++]=Lt,yt[vt++]=Ht,yt[vt++]=On,On=e;var a=Lt;e=Ht;var l=32-lt(a)-1;a&=~(1<<l),n+=1;var i=32-lt(t)+l;if(30<i){var r=l-l%5;i=(a&(1<<r)-1).toString(32),a>>=r,l-=r,Lt=1<<32-lt(t)+l|n<<l|a,Ht=i+e}else Lt=1<<i|n<<l|a,Ht=e}function Qu(e){e.return!==null&&(Nn(e,1),Qs(e,1,0))}function Ku(e){for(;e===li;)li=oa[--sa],oa[sa]=null,ii=oa[--sa],oa[sa]=null;for(;e===On;)On=yt[--vt],yt[vt]=null,Ht=yt[--vt],yt[vt]=null,Lt=yt[--vt],yt[vt]=null}var Je=null,xe=null,ce=!1,Bn=null,wt=!1,Fu=Error(o(519));function Gn(e){var t=Error(o(418,""));throw Ja(gt(t,e)),Fu}function Ks(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Ze]=e,t[We]=a,n){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(n=0;n<bl.length;n++)ie(bl[n],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),os(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0),Zl(t);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),cs(t,a.value,a.defaultValue,a.children),Zl(t)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||fd(t.textContent,n)?(a.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),a.onScroll!=null&&ie("scroll",t),a.onScrollEnd!=null&&ie("scrollend",t),a.onClick!=null&&(t.onclick=Hi),t=!0):t=!1,t||Gn(e)}function Fs(e){for(Je=e.return;Je;)switch(Je.tag){case 5:case 13:wt=!1;return;case 27:case 3:wt=!0;return;default:Je=Je.return}}function Ka(e){if(e!==Je)return!1;if(!ce)return Fs(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||co(e.type,e.memoizedProps)),n=!n),n&&xe&&Gn(e),Fs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){xe=xt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}xe=null}}else t===27?(t=xe,bn(e.type)?(e=go,go=null,xe=e):xe=t):xe=Je?xt(e.stateNode.nextSibling):null;return!0}function Fa(){xe=Je=null,ce=!1}function Js(){var e=Bn;return e!==null&&(tt===null?tt=e:tt.push.apply(tt,e),Bn=null),e}function Ja(e){Bn===null?Bn=[e]:Bn.push(e)}var Ju=B(null),jn=null,qt=null;function an(e,t,n){H(Ju,t._currentValue),t._currentValue=n}function Yt(e){e._currentValue=Ju.current,Y(Ju)}function Pu(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Wu(e,t,n,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var r=l.child;i=i.firstContext;e:for(;i!==null;){var s=i;i=l;for(var m=0;m<t.length;m++)if(s.context===t[m]){i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Pu(i.return,n,e),a||(r=null);break e}i=s.next}}else if(l.tag===18){if(r=l.return,r===null)throw Error(o(341));r.lanes|=n,i=r.alternate,i!==null&&(i.lanes|=n),Pu(r,n,e),r=null}else r=l.child;if(r!==null)r.return=l;else for(r=l;r!==null;){if(r===e){r=null;break}if(l=r.sibling,l!==null){l.return=r.return,r=l;break}r=r.return}l=r}}function Pa(e,t,n,a){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var r=l.alternate;if(r===null)throw Error(o(387));if(r=r.memoizedProps,r!==null){var s=l.type;it(l.pendingProps.value,r.value)||(e!==null?e.push(s):e=[s])}}else if(l===nt.current){if(r=l.alternate,r===null)throw Error(o(387));r.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(xl):e=[xl])}l=l.return}e!==null&&Wu(t,e,n,a),t.flags|=262144}function ui(e){for(e=e.firstContext;e!==null;){if(!it(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ln(e){jn=e,qt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qe(e){return Ps(jn,e)}function ri(e,t){return jn===null&&Ln(e),Ps(e,t)}function Ps(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},qt===null){if(e===null)throw Error(o(308));qt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else qt=qt.next=t;return n}var Um=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Om=u.unstable_scheduleCallback,Nm=u.unstable_NormalPriority,Oe={$$typeof:I,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Iu(){return{controller:new Um,data:new Map,refCount:0}}function Wa(e){e.refCount--,e.refCount===0&&Om(Nm,function(){e.controller.abort()})}var Ia=null,$u=0,ca=0,fa=null;function Bm(e,t){if(Ia===null){var n=Ia=[];$u=0,ca=to(),fa={status:"pending",value:void 0,then:function(a){n.push(a)}}}return $u++,t.then(Ws,Ws),t}function Ws(){if(--$u===0&&Ia!==null){fa!==null&&(fa.status="fulfilled");var e=Ia;Ia=null,ca=0,fa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Gm(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var l=0;l<n.length;l++)(0,n[l])(t)},function(l){for(a.status="rejected",a.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),a}var Is=M.S;M.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Bm(e,t),Is!==null&&Is(e,t)};var Hn=B(null);function er(){var e=Hn.current;return e!==null?e:ve.pooledCache}function oi(e,t){t===null?H(Hn,Hn.current):H(Hn,t.pool)}function $s(){var e=er();return e===null?null:{parent:Oe._currentValue,pool:e}}var $a=Error(o(460)),ec=Error(o(474)),si=Error(o(542)),tr={then:function(){}};function tc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ci(){}function nc(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ci,ci),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,lc(e),e;default:if(typeof t.status=="string")t.then(ci,ci);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=a}},function(a){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,lc(e),e}throw el=t,$a}}var el=null;function ac(){if(el===null)throw Error(o(459));var e=el;return el=null,e}function lc(e){if(e===$a||e===si)throw Error(o(483))}var ln=!1;function nr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ar(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function un(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function rn(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(fe&2)!==0){var l=a.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),a.pending=t,t=ni(e),ks(e,null,n),t}return ti(e,a,t,n),ni(e)}function tl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Wo(e,n)}}function lr(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=r:i=i.next=r,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ir=!1;function nl(){if(ir){var e=fa;if(e!==null)throw e}}function al(e,t,n,a){ir=!1;var l=e.updateQueue;ln=!1;var i=l.firstBaseUpdate,r=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var m=s,E=m.next;m.next=null,r===null?i=E:r.next=E,r=m;var w=e.alternate;w!==null&&(w=w.updateQueue,s=w.lastBaseUpdate,s!==r&&(s===null?w.firstBaseUpdate=E:s.next=E,w.lastBaseUpdate=m))}if(i!==null){var N=l.baseState;r=0,w=E=m=null,s=i;do{var T=s.lane&-536870913,C=T!==s.lane;if(C?(ue&T)===T:(a&T)===T){T!==0&&T===ca&&(ir=!0),w!==null&&(w=w.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var W=e,F=s;T=t;var ge=n;switch(F.tag){case 1:if(W=F.payload,typeof W=="function"){N=W.call(ge,N,T);break e}N=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=F.payload,T=typeof W=="function"?W.call(ge,N,T):W,T==null)break e;N=R({},N,T);break e;case 2:ln=!0}}T=s.callback,T!==null&&(e.flags|=64,C&&(e.flags|=8192),C=l.callbacks,C===null?l.callbacks=[T]:C.push(T))}else C={lane:T,tag:s.tag,payload:s.payload,callback:s.callback,next:null},w===null?(E=w=C,m=N):w=w.next=C,r|=T;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;C=s,s=C.next,C.next=null,l.lastBaseUpdate=C,l.shared.pending=null}}while(!0);w===null&&(m=N),l.baseState=m,l.firstBaseUpdate=E,l.lastBaseUpdate=w,i===null&&(l.shared.lanes=0),gn|=r,e.lanes=r,e.memoizedState=N}}function ic(e,t){if(typeof e!="function")throw Error(o(191,e));e.call(t)}function uc(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ic(n[e],t)}var da=B(null),fi=B(0);function rc(e,t){e=Ft,H(fi,e),H(da,t),Ft=e|t.baseLanes}function ur(){H(fi,Ft),H(da,da.current)}function rr(){Ft=fi.current,Y(da),Y(fi)}var on=0,ne=null,he=null,ze=null,di=!1,ha=!1,qn=!1,hi=0,ll=0,ma=null,jm=0;function _e(){throw Error(o(321))}function or(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!it(e[n],t[n]))return!1;return!0}function sr(e,t,n,a,l,i){return on=i,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?kc:Zc,qn=!1,i=n(a,l),qn=!1,ha&&(i=sc(t,n,a,l)),oc(e),i}function oc(e){M.H=bi;var t=he!==null&&he.next!==null;if(on=0,ze=he=ne=null,di=!1,ll=0,ma=null,t)throw Error(o(300));e===null||Ge||(e=e.dependencies,e!==null&&ui(e)&&(Ge=!0))}function sc(e,t,n,a){ne=e;var l=0;do{if(ha&&(ma=null),ll=0,ha=!1,25<=l)throw Error(o(301));if(l+=1,ze=he=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}M.H=km,i=t(n,a)}while(ha);return i}function Lm(){var e=M.H,t=e.useState()[0];return t=typeof t.then=="function"?il(t):t,e=e.useState()[0],(he!==null?he.memoizedState:null)!==e&&(ne.flags|=1024),t}function cr(){var e=hi!==0;return hi=0,e}function fr(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function dr(e){if(di){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}di=!1}on=0,ze=he=ne=null,ha=!1,ll=hi=0,ma=null}function $e(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ne.memoizedState=ze=e:ze=ze.next=e,ze}function Ue(){if(he===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=he.next;var t=ze===null?ne.memoizedState:ze.next;if(t!==null)ze=t,he=e;else{if(e===null)throw ne.alternate===null?Error(o(467)):Error(o(310));he=e,e={memoizedState:he.memoizedState,baseState:he.baseState,baseQueue:he.baseQueue,queue:he.queue,next:null},ze===null?ne.memoizedState=ze=e:ze=ze.next=e}return ze}function hr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function il(e){var t=ll;return ll+=1,ma===null&&(ma=[]),e=nc(ma,e,t),t=ne,(ze===null?t.memoizedState:ze.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?kc:Zc),e}function mi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return il(e);if(e.$$typeof===I)return Qe(e)}throw Error(o(438,String(e)))}function mr(e){var t=null,n=ne.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ne.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=hr(),ne.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Fe;return t.index++,n}function Vt(e,t){return typeof t=="function"?t(e):t}function gi(e){var t=Ue();return gr(t,he,e)}function gr(e,t,n){var a=e.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var r=l.next;l.next=i.next,i.next=r}t.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var s=r=null,m=null,E=t,w=!1;do{var N=E.lane&-536870913;if(N!==E.lane?(ue&N)===N:(on&N)===N){var T=E.revertLane;if(T===0)m!==null&&(m=m.next={lane:0,revertLane:0,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),N===ca&&(w=!0);else if((on&T)===T){E=E.next,T===ca&&(w=!0);continue}else N={lane:0,revertLane:E.revertLane,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},m===null?(s=m=N,r=i):m=m.next=N,ne.lanes|=T,gn|=T;N=E.action,qn&&n(i,N),i=E.hasEagerState?E.eagerState:n(i,N)}else T={lane:N,revertLane:E.revertLane,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},m===null?(s=m=T,r=i):m=m.next=T,ne.lanes|=N,gn|=N;E=E.next}while(E!==null&&E!==t);if(m===null?r=i:m.next=s,!it(i,e.memoizedState)&&(Ge=!0,w&&(n=fa,n!==null)))throw n;e.memoizedState=i,e.baseState=r,e.baseQueue=m,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function pr(e){var t=Ue(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var a=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var r=l=l.next;do i=e(i,r.action),r=r.next;while(r!==l);it(i,t.memoizedState)||(Ge=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function cc(e,t,n){var a=ne,l=Ue(),i=ce;if(i){if(n===void 0)throw Error(o(407));n=n()}else n=t();var r=!it((he||l).memoizedState,n);r&&(l.memoizedState=n,Ge=!0),l=l.queue;var s=hc.bind(null,a,l,e);if(ul(2048,8,s,[e]),l.getSnapshot!==t||r||ze!==null&&ze.memoizedState.tag&1){if(a.flags|=2048,ga(9,pi(),dc.bind(null,a,l,n,t),null),ve===null)throw Error(o(349));i||(on&124)!==0||fc(a,t,n)}return n}function fc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ne.updateQueue,t===null?(t=hr(),ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function dc(e,t,n,a){t.value=n,t.getSnapshot=a,mc(t)&&gc(e)}function hc(e,t,n){return n(function(){mc(t)&&gc(e)})}function mc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!it(e,n)}catch{return!0}}function gc(e){var t=ua(e,2);t!==null&&ft(t,e,2)}function yr(e){var t=$e();if(typeof e=="function"){var n=e;if(e=n(),qn){en(!0);try{n()}finally{en(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:e},t}function pc(e,t,n,a){return e.baseState=n,gr(e,he,typeof a=="function"?a:Vt)}function Hm(e,t,n,a,l){if(vi(e))throw Error(o(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};M.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,yc(t,i)):(i.next=n.next,t.pending=n.next=i)}}function yc(e,t){var n=t.action,a=t.payload,l=e.state;if(t.isTransition){var i=M.T,r={};M.T=r;try{var s=n(l,a),m=M.S;m!==null&&m(r,s),vc(e,t,s)}catch(E){vr(e,t,E)}finally{M.T=i}}else try{i=n(l,a),vc(e,t,i)}catch(E){vr(e,t,E)}}function vc(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){bc(e,t,a)},function(a){return vr(e,t,a)}):bc(e,t,n)}function bc(e,t,n){t.status="fulfilled",t.value=n,Sc(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,yc(e,n)))}function vr(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Sc(t),t=t.next;while(t!==a)}e.action=null}function Sc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ac(e,t){return t}function Ec(e,t){if(ce){var n=ve.formState;if(n!==null){e:{var a=ne;if(ce){if(xe){t:{for(var l=xe,i=wt;l.nodeType!==8;){if(!i){l=null;break t}if(l=xt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){xe=xt(l.nextSibling),a=l.data==="F!";break e}}Gn(a)}a=!1}a&&(t=n[0])}}return n=$e(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ac,lastRenderedState:t},n.queue=a,n=Yc.bind(null,ne,a),a.dispatch=n,a=yr(!1),i=Tr.bind(null,ne,!1,a.queue),a=$e(),l={state:t,dispatch:null,action:e,pending:null},a.queue=l,n=Hm.bind(null,ne,l,i,n),l.dispatch=n,a.memoizedState=e,[t,n,!1]}function Tc(e){var t=Ue();return Cc(t,he,e)}function Cc(e,t,n){if(t=gr(e,t,Ac)[0],e=gi(Vt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=il(t)}catch(r){throw r===$a?si:r}else a=t;t=Ue();var l=t.queue,i=l.dispatch;return n!==t.memoizedState&&(ne.flags|=2048,ga(9,pi(),qm.bind(null,l,n),null)),[a,i,e]}function qm(e,t){e.action=t}function xc(e){var t=Ue(),n=he;if(n!==null)return Cc(t,n,e);Ue(),t=t.memoizedState,n=Ue();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ga(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ne.updateQueue,t===null&&(t=hr(),ne.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function pi(){return{destroy:void 0,resource:void 0}}function Rc(){return Ue().memoizedState}function yi(e,t,n,a){var l=$e();a=a===void 0?null:a,ne.flags|=e,l.memoizedState=ga(1|t,pi(),n,a)}function ul(e,t,n,a){var l=Ue();a=a===void 0?null:a;var i=l.memoizedState.inst;he!==null&&a!==null&&or(a,he.memoizedState.deps)?l.memoizedState=ga(t,i,n,a):(ne.flags|=e,l.memoizedState=ga(1|t,i,n,a))}function Dc(e,t){yi(8390656,8,e,t)}function _c(e,t){ul(2048,8,e,t)}function wc(e,t){return ul(4,2,e,t)}function Mc(e,t){return ul(4,4,e,t)}function zc(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Uc(e,t,n){n=n!=null?n.concat([e]):null,ul(4,4,zc.bind(null,t,e),n)}function br(){}function Oc(e,t){var n=Ue();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&or(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Nc(e,t){var n=Ue();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&or(t,a[1]))return a[0];if(a=e(),qn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a}function Sr(e,t,n){return n===void 0||(on&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=Lf(),ne.lanes|=e,gn|=e,n)}function Bc(e,t,n,a){return it(n,t)?n:da.current!==null?(e=Sr(e,n,a),it(e,t)||(Ge=!0),e):(on&42)===0?(Ge=!0,e.memoizedState=n):(e=Lf(),ne.lanes|=e,gn|=e,t)}function Gc(e,t,n,a,l){var i=q.p;q.p=i!==0&&8>i?i:8;var r=M.T,s={};M.T=s,Tr(e,!1,t,n);try{var m=l(),E=M.S;if(E!==null&&E(s,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=Gm(m,a);rl(e,t,w,ct(e))}else rl(e,t,a,ct(e))}catch(N){rl(e,t,{then:function(){},status:"rejected",reason:N},ct())}finally{q.p=i,M.T=r}}function Ym(){}function Ar(e,t,n,a){if(e.tag!==5)throw Error(o(476));var l=jc(e).queue;Gc(e,l,t,P,n===null?Ym:function(){return Lc(e),n(a)})}function jc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:P},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Lc(e){var t=jc(e).next.queue;rl(e,t,{},ct())}function Er(){return Qe(xl)}function Hc(){return Ue().memoizedState}function qc(){return Ue().memoizedState}function Vm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ct();e=un(n);var a=rn(t,e,n);a!==null&&(ft(a,t,n),tl(a,t,n)),t={cache:Iu()},e.payload=t;return}t=t.return}}function Xm(e,t,n){var a=ct();n={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},vi(e)?Vc(t,n):(n=Vu(e,t,n,a),n!==null&&(ft(n,e,a),Xc(n,t,a)))}function Yc(e,t,n){var a=ct();rl(e,t,n,a)}function rl(e,t,n,a){var l={lane:a,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(vi(e))Vc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var r=t.lastRenderedState,s=i(r,n);if(l.hasEagerState=!0,l.eagerState=s,it(s,r))return ti(e,t,l,0),ve===null&&ei(),!1}catch{}finally{}if(n=Vu(e,t,l,a),n!==null)return ft(n,e,a),Xc(n,t,a),!0}return!1}function Tr(e,t,n,a){if(a={lane:2,revertLane:to(),action:a,hasEagerState:!1,eagerState:null,next:null},vi(e)){if(t)throw Error(o(479))}else t=Vu(e,n,a,2),t!==null&&ft(t,e,2)}function vi(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function Vc(e,t){ha=di=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Xc(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Wo(e,n)}}var bi={readContext:Qe,use:mi,useCallback:_e,useContext:_e,useEffect:_e,useImperativeHandle:_e,useLayoutEffect:_e,useInsertionEffect:_e,useMemo:_e,useReducer:_e,useRef:_e,useState:_e,useDebugValue:_e,useDeferredValue:_e,useTransition:_e,useSyncExternalStore:_e,useId:_e,useHostTransitionStatus:_e,useFormState:_e,useActionState:_e,useOptimistic:_e,useMemoCache:_e,useCacheRefresh:_e},kc={readContext:Qe,use:mi,useCallback:function(e,t){return $e().memoizedState=[e,t===void 0?null:t],e},useContext:Qe,useEffect:Dc,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,yi(4194308,4,zc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return yi(4194308,4,e,t)},useInsertionEffect:function(e,t){yi(4,2,e,t)},useMemo:function(e,t){var n=$e();t=t===void 0?null:t;var a=e();if(qn){en(!0);try{e()}finally{en(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=$e();if(n!==void 0){var l=n(t);if(qn){en(!0);try{n(t)}finally{en(!1)}}}else l=t;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=Xm.bind(null,ne,e),[a.memoizedState,e]},useRef:function(e){var t=$e();return e={current:e},t.memoizedState=e},useState:function(e){e=yr(e);var t=e.queue,n=Yc.bind(null,ne,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:br,useDeferredValue:function(e,t){var n=$e();return Sr(n,e,t)},useTransition:function(){var e=yr(!1);return e=Gc.bind(null,ne,e.queue,!0,!1),$e().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ne,l=$e();if(ce){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),ve===null)throw Error(o(349));(ue&124)!==0||fc(a,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Dc(hc.bind(null,a,i,e),[e]),a.flags|=2048,ga(9,pi(),dc.bind(null,a,i,n,t),null),n},useId:function(){var e=$e(),t=ve.identifierPrefix;if(ce){var n=Ht,a=Lt;n=(a&~(1<<32-lt(a)-1)).toString(32)+n,t="«"+t+"R"+n,n=hi++,0<n&&(t+="H"+n.toString(32)),t+="»"}else n=jm++,t="«"+t+"r"+n.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Er,useFormState:Ec,useActionState:Ec,useOptimistic:function(e){var t=$e();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Tr.bind(null,ne,!0,n),n.dispatch=t,[e,t]},useMemoCache:mr,useCacheRefresh:function(){return $e().memoizedState=Vm.bind(null,ne)}},Zc={readContext:Qe,use:mi,useCallback:Oc,useContext:Qe,useEffect:_c,useImperativeHandle:Uc,useInsertionEffect:wc,useLayoutEffect:Mc,useMemo:Nc,useReducer:gi,useRef:Rc,useState:function(){return gi(Vt)},useDebugValue:br,useDeferredValue:function(e,t){var n=Ue();return Bc(n,he.memoizedState,e,t)},useTransition:function(){var e=gi(Vt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:il(e),t]},useSyncExternalStore:cc,useId:Hc,useHostTransitionStatus:Er,useFormState:Tc,useActionState:Tc,useOptimistic:function(e,t){var n=Ue();return pc(n,he,e,t)},useMemoCache:mr,useCacheRefresh:qc},km={readContext:Qe,use:mi,useCallback:Oc,useContext:Qe,useEffect:_c,useImperativeHandle:Uc,useInsertionEffect:wc,useLayoutEffect:Mc,useMemo:Nc,useReducer:pr,useRef:Rc,useState:function(){return pr(Vt)},useDebugValue:br,useDeferredValue:function(e,t){var n=Ue();return he===null?Sr(n,e,t):Bc(n,he.memoizedState,e,t)},useTransition:function(){var e=pr(Vt)[0],t=Ue().memoizedState;return[typeof e=="boolean"?e:il(e),t]},useSyncExternalStore:cc,useId:Hc,useHostTransitionStatus:Er,useFormState:xc,useActionState:xc,useOptimistic:function(e,t){var n=Ue();return he!==null?pc(n,he,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:mr,useCacheRefresh:qc},pa=null,ol=0;function Si(e){var t=ol;return ol+=1,pa===null&&(pa=[]),nc(pa,e,t)}function sl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ai(e,t){throw t.$$typeof===O?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Qc(e){var t=e._init;return t(e._payload)}function Kc(e){function t(b,y){if(e){var S=b.deletions;S===null?(b.deletions=[y],b.flags|=16):S.push(y)}}function n(b,y){if(!e)return null;for(;y!==null;)t(b,y),y=y.sibling;return null}function a(b){for(var y=new Map;b!==null;)b.key!==null?y.set(b.key,b):y.set(b.index,b),b=b.sibling;return y}function l(b,y){return b=jt(b,y),b.index=0,b.sibling=null,b}function i(b,y,S){return b.index=S,e?(S=b.alternate,S!==null?(S=S.index,S<y?(b.flags|=67108866,y):S):(b.flags|=67108866,y)):(b.flags|=1048576,y)}function r(b){return e&&b.alternate===null&&(b.flags|=67108866),b}function s(b,y,S,z){return y===null||y.tag!==6?(y=ku(S,b.mode,z),y.return=b,y):(y=l(y,S),y.return=b,y)}function m(b,y,S,z){var k=S.type;return k===G?w(b,y,S.props.children,z,S.key):y!==null&&(y.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===De&&Qc(k)===y.type)?(y=l(y,S.props),sl(y,S),y.return=b,y):(y=ai(S.type,S.key,S.props,null,b.mode,z),sl(y,S),y.return=b,y)}function E(b,y,S,z){return y===null||y.tag!==4||y.stateNode.containerInfo!==S.containerInfo||y.stateNode.implementation!==S.implementation?(y=Zu(S,b.mode,z),y.return=b,y):(y=l(y,S.children||[]),y.return=b,y)}function w(b,y,S,z,k){return y===null||y.tag!==7?(y=Un(S,b.mode,z,k),y.return=b,y):(y=l(y,S),y.return=b,y)}function N(b,y,S){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=ku(""+y,b.mode,S),y.return=b,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case D:return S=ai(y.type,y.key,y.props,null,b.mode,S),sl(S,y),S.return=b,S;case j:return y=Zu(y,b.mode,S),y.return=b,y;case De:var z=y._init;return y=z(y._payload),N(b,y,S)}if(ke(y)||Xe(y))return y=Un(y,b.mode,S,null),y.return=b,y;if(typeof y.then=="function")return N(b,Si(y),S);if(y.$$typeof===I)return N(b,ri(b,y),S);Ai(b,y)}return null}function T(b,y,S,z){var k=y!==null?y.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return k!==null?null:s(b,y,""+S,z);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case D:return S.key===k?m(b,y,S,z):null;case j:return S.key===k?E(b,y,S,z):null;case De:return k=S._init,S=k(S._payload),T(b,y,S,z)}if(ke(S)||Xe(S))return k!==null?null:w(b,y,S,z,null);if(typeof S.then=="function")return T(b,y,Si(S),z);if(S.$$typeof===I)return T(b,y,ri(b,S),z);Ai(b,S)}return null}function C(b,y,S,z,k){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return b=b.get(S)||null,s(y,b,""+z,k);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case D:return b=b.get(z.key===null?S:z.key)||null,m(y,b,z,k);case j:return b=b.get(z.key===null?S:z.key)||null,E(y,b,z,k);case De:var ae=z._init;return z=ae(z._payload),C(b,y,S,z,k)}if(ke(z)||Xe(z))return b=b.get(S)||null,w(y,b,z,k,null);if(typeof z.then=="function")return C(b,y,S,Si(z),k);if(z.$$typeof===I)return C(b,y,S,ri(y,z),k);Ai(y,z)}return null}function W(b,y,S,z){for(var k=null,ae=null,Q=y,J=y=0,Le=null;Q!==null&&J<S.length;J++){Q.index>J?(Le=Q,Q=null):Le=Q.sibling;var se=T(b,Q,S[J],z);if(se===null){Q===null&&(Q=Le);break}e&&Q&&se.alternate===null&&t(b,Q),y=i(se,y,J),ae===null?k=se:ae.sibling=se,ae=se,Q=Le}if(J===S.length)return n(b,Q),ce&&Nn(b,J),k;if(Q===null){for(;J<S.length;J++)Q=N(b,S[J],z),Q!==null&&(y=i(Q,y,J),ae===null?k=Q:ae.sibling=Q,ae=Q);return ce&&Nn(b,J),k}for(Q=a(Q);J<S.length;J++)Le=C(Q,b,J,S[J],z),Le!==null&&(e&&Le.alternate!==null&&Q.delete(Le.key===null?J:Le.key),y=i(Le,y,J),ae===null?k=Le:ae.sibling=Le,ae=Le);return e&&Q.forEach(function(Cn){return t(b,Cn)}),ce&&Nn(b,J),k}function F(b,y,S,z){if(S==null)throw Error(o(151));for(var k=null,ae=null,Q=y,J=y=0,Le=null,se=S.next();Q!==null&&!se.done;J++,se=S.next()){Q.index>J?(Le=Q,Q=null):Le=Q.sibling;var Cn=T(b,Q,se.value,z);if(Cn===null){Q===null&&(Q=Le);break}e&&Q&&Cn.alternate===null&&t(b,Q),y=i(Cn,y,J),ae===null?k=Cn:ae.sibling=Cn,ae=Cn,Q=Le}if(se.done)return n(b,Q),ce&&Nn(b,J),k;if(Q===null){for(;!se.done;J++,se=S.next())se=N(b,se.value,z),se!==null&&(y=i(se,y,J),ae===null?k=se:ae.sibling=se,ae=se);return ce&&Nn(b,J),k}for(Q=a(Q);!se.done;J++,se=S.next())se=C(Q,b,J,se.value,z),se!==null&&(e&&se.alternate!==null&&Q.delete(se.key===null?J:se.key),y=i(se,y,J),ae===null?k=se:ae.sibling=se,ae=se);return e&&Q.forEach(function(Zg){return t(b,Zg)}),ce&&Nn(b,J),k}function ge(b,y,S,z){if(typeof S=="object"&&S!==null&&S.type===G&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case D:e:{for(var k=S.key;y!==null;){if(y.key===k){if(k=S.type,k===G){if(y.tag===7){n(b,y.sibling),z=l(y,S.props.children),z.return=b,b=z;break e}}else if(y.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===De&&Qc(k)===y.type){n(b,y.sibling),z=l(y,S.props),sl(z,S),z.return=b,b=z;break e}n(b,y);break}else t(b,y);y=y.sibling}S.type===G?(z=Un(S.props.children,b.mode,z,S.key),z.return=b,b=z):(z=ai(S.type,S.key,S.props,null,b.mode,z),sl(z,S),z.return=b,b=z)}return r(b);case j:e:{for(k=S.key;y!==null;){if(y.key===k)if(y.tag===4&&y.stateNode.containerInfo===S.containerInfo&&y.stateNode.implementation===S.implementation){n(b,y.sibling),z=l(y,S.children||[]),z.return=b,b=z;break e}else{n(b,y);break}else t(b,y);y=y.sibling}z=Zu(S,b.mode,z),z.return=b,b=z}return r(b);case De:return k=S._init,S=k(S._payload),ge(b,y,S,z)}if(ke(S))return W(b,y,S,z);if(Xe(S)){if(k=Xe(S),typeof k!="function")throw Error(o(150));return S=k.call(S),F(b,y,S,z)}if(typeof S.then=="function")return ge(b,y,Si(S),z);if(S.$$typeof===I)return ge(b,y,ri(b,S),z);Ai(b,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,y!==null&&y.tag===6?(n(b,y.sibling),z=l(y,S),z.return=b,b=z):(n(b,y),z=ku(S,b.mode,z),z.return=b,b=z),r(b)):n(b,y)}return function(b,y,S,z){try{ol=0;var k=ge(b,y,S,z);return pa=null,k}catch(Q){if(Q===$a||Q===si)throw Q;var ae=ut(29,Q,null,b.mode);return ae.lanes=z,ae.return=b,ae}finally{}}}var ya=Kc(!0),Fc=Kc(!1),bt=B(null),Mt=null;function sn(e){var t=e.alternate;H(Ne,Ne.current&1),H(bt,e),Mt===null&&(t===null||da.current!==null||t.memoizedState!==null)&&(Mt=e)}function Jc(e){if(e.tag===22){if(H(Ne,Ne.current),H(bt,e),Mt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Mt=e)}}else cn()}function cn(){H(Ne,Ne.current),H(bt,bt.current)}function Xt(e){Y(bt),Mt===e&&(Mt=null),Y(Ne)}var Ne=B(0);function Ei(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||mo(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Cr(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:R({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xr={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=ct(),l=un(a);l.payload=t,n!=null&&(l.callback=n),t=rn(e,l,a),t!==null&&(ft(t,e,a),tl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=ct(),l=un(a);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=rn(e,l,a),t!==null&&(ft(t,e,a),tl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ct(),a=un(n);a.tag=2,t!=null&&(a.callback=t),t=rn(e,a,n),t!==null&&(ft(t,e,n),tl(t,e,n))}};function Pc(e,t,n,a,l,i,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,r):t.prototype&&t.prototype.isPureReactComponent?!Za(n,a)||!Za(l,i):!0}function Wc(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&xr.enqueueReplaceState(t,t.state,null)}function Yn(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=R({},n));for(var l in e)n[l]===void 0&&(n[l]=e[l])}return n}var Ti=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ic(e){Ti(e)}function $c(e){console.error(e)}function ef(e){Ti(e)}function Ci(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function tf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Rr(e,t,n){return n=un(n),n.tag=3,n.payload={element:null},n.callback=function(){Ci(e,t)},n}function nf(e){return e=un(e),e.tag=3,e}function af(e,t,n,a){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){tf(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){tf(t,n,a),typeof l!="function"&&(pn===null?pn=new Set([this]):pn.add(this));var s=a.stack;this.componentDidCatch(a.value,{componentStack:s!==null?s:""})})}function Zm(e,t,n,a,l){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Pa(t,n,l,!0),n=bt.current,n!==null){switch(n.tag){case 13:return Mt===null?Pr():n.alternate===null&&Re===0&&(Re=3),n.flags&=-257,n.flags|=65536,n.lanes=l,a===tr?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Ir(e,a,l)),!1;case 22:return n.flags|=65536,a===tr?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Ir(e,a,l)),!1}throw Error(o(435,n.tag))}return Ir(e,a,l),Pr(),!1}if(ce)return t=bt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,a!==Fu&&(e=Error(o(422),{cause:a}),Ja(gt(e,n)))):(a!==Fu&&(t=Error(o(423),{cause:a}),Ja(gt(t,n))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=gt(a,n),l=Rr(e.stateNode,a,l),lr(e,l),Re!==4&&(Re=2)),!1;var i=Error(o(520),{cause:a});if(i=gt(i,n),pl===null?pl=[i]:pl.push(i),Re!==4&&(Re=2),t===null)return!0;a=gt(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=l&-l,n.lanes|=e,e=Rr(n.stateNode,a,e),lr(n,e),!1;case 1:if(t=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(pn===null||!pn.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=nf(l),af(l,e,n,a),lr(n,l),!1}n=n.return}while(n!==null);return!1}var lf=Error(o(461)),Ge=!1;function qe(e,t,n,a){t.child=e===null?Fc(t,null,n,a):ya(t,e.child,n,a)}function uf(e,t,n,a,l){n=n.render;var i=t.ref;if("ref"in a){var r={};for(var s in a)s!=="ref"&&(r[s]=a[s])}else r=a;return Ln(t),a=sr(e,t,n,r,i,l),s=cr(),e!==null&&!Ge?(fr(e,t,l),kt(e,t,l)):(ce&&s&&Qu(t),t.flags|=1,qe(e,t,a,l),t.child)}function rf(e,t,n,a,l){if(e===null){var i=n.type;return typeof i=="function"&&!Xu(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,of(e,t,i,a,l)):(e=ai(n.type,null,a,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Nr(e,l)){var r=i.memoizedProps;if(n=n.compare,n=n!==null?n:Za,n(r,a)&&e.ref===t.ref)return kt(e,t,l)}return t.flags|=1,e=jt(i,a),e.ref=t.ref,e.return=t,t.child=e}function of(e,t,n,a,l){if(e!==null){var i=e.memoizedProps;if(Za(i,a)&&e.ref===t.ref)if(Ge=!1,t.pendingProps=a=i,Nr(e,l))(e.flags&131072)!==0&&(Ge=!0);else return t.lanes=e.lanes,kt(e,t,l)}return Dr(e,t,n,a,l)}function sf(e,t,n){var a=t.pendingProps,l=a.children,i=e!==null?e.memoizedState:null;if(a.mode==="hidden"){if((t.flags&128)!==0){if(a=i!==null?i.baseLanes|n:n,e!==null){for(l=t.child=e.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;t.childLanes=i&~a}else t.childLanes=0,t.child=null;return cf(e,t,a,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&oi(t,i!==null?i.cachePool:null),i!==null?rc(t,i):ur(),Jc(t);else return t.lanes=t.childLanes=536870912,cf(e,t,i!==null?i.baseLanes|n:n,n)}else i!==null?(oi(t,i.cachePool),rc(t,i),cn(),t.memoizedState=null):(e!==null&&oi(t,null),ur(),cn());return qe(e,t,l,n),t.child}function cf(e,t,n,a){var l=er();return l=l===null?null:{parent:Oe._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&oi(t,null),ur(),Jc(t),e!==null&&Pa(e,t,a,!0),null}function xi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Dr(e,t,n,a,l){return Ln(t),n=sr(e,t,n,a,void 0,l),a=cr(),e!==null&&!Ge?(fr(e,t,l),kt(e,t,l)):(ce&&a&&Qu(t),t.flags|=1,qe(e,t,n,l),t.child)}function ff(e,t,n,a,l,i){return Ln(t),t.updateQueue=null,n=sc(t,a,n,l),oc(e),a=cr(),e!==null&&!Ge?(fr(e,t,i),kt(e,t,i)):(ce&&a&&Qu(t),t.flags|=1,qe(e,t,n,i),t.child)}function df(e,t,n,a,l){if(Ln(t),t.stateNode===null){var i=ra,r=n.contextType;typeof r=="object"&&r!==null&&(i=Qe(r)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=xr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},nr(t),r=n.contextType,i.context=typeof r=="object"&&r!==null?Qe(r):ra,i.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Cr(t,n,r,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(r=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&xr.enqueueReplaceState(i,i.state,null),al(t,a,i,l),nl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var s=t.memoizedProps,m=Yn(n,s);i.props=m;var E=i.context,w=n.contextType;r=ra,typeof w=="object"&&w!==null&&(r=Qe(w));var N=n.getDerivedStateFromProps;w=typeof N=="function"||typeof i.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,w||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s||E!==r)&&Wc(t,i,a,r),ln=!1;var T=t.memoizedState;i.state=T,al(t,a,i,l),nl(),E=t.memoizedState,s||T!==E||ln?(typeof N=="function"&&(Cr(t,n,N,a),E=t.memoizedState),(m=ln||Pc(t,n,m,a,T,E,r))?(w||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=E),i.props=a,i.state=E,i.context=r,a=m):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,ar(e,t),r=t.memoizedProps,w=Yn(n,r),i.props=w,N=t.pendingProps,T=i.context,E=n.contextType,m=ra,typeof E=="object"&&E!==null&&(m=Qe(E)),s=n.getDerivedStateFromProps,(E=typeof s=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r!==N||T!==m)&&Wc(t,i,a,m),ln=!1,T=t.memoizedState,i.state=T,al(t,a,i,l),nl();var C=t.memoizedState;r!==N||T!==C||ln||e!==null&&e.dependencies!==null&&ui(e.dependencies)?(typeof s=="function"&&(Cr(t,n,s,a),C=t.memoizedState),(w=ln||Pc(t,n,w,a,T,C,m)||e!==null&&e.dependencies!==null&&ui(e.dependencies))?(E||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,C,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,C,m)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=C),i.props=a,i.state=C,i.context=m,a=w):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,xi(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=ya(t,e.child,null,l),t.child=ya(t,null,n,l)):qe(e,t,n,l),t.memoizedState=i.state,e=t.child):e=kt(e,t,l),e}function hf(e,t,n,a){return Fa(),t.flags|=256,qe(e,t,n,a),t.child}var _r={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wr(e){return{baseLanes:e,cachePool:$s()}}function Mr(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=St),e}function mf(e,t,n){var a=t.pendingProps,l=!1,i=(t.flags&128)!==0,r;if((r=i)||(r=e!==null&&e.memoizedState===null?!1:(Ne.current&2)!==0),r&&(l=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(l?sn(t):cn(),ce){var s=xe,m;if(m=s){e:{for(m=s,s=wt;m.nodeType!==8;){if(!s){s=null;break e}if(m=xt(m.nextSibling),m===null){s=null;break e}}s=m}s!==null?(t.memoizedState={dehydrated:s,treeContext:On!==null?{id:Lt,overflow:Ht}:null,retryLane:536870912,hydrationErrors:null},m=ut(18,null,null,0),m.stateNode=s,m.return=t,t.child=m,Je=t,xe=null,m=!0):m=!1}m||Gn(t)}if(s=t.memoizedState,s!==null&&(s=s.dehydrated,s!==null))return mo(s)?t.lanes=32:t.lanes=536870912,null;Xt(t)}return s=a.children,a=a.fallback,l?(cn(),l=t.mode,s=Ri({mode:"hidden",children:s},l),a=Un(a,l,n,null),s.return=t,a.return=t,s.sibling=a,t.child=s,l=t.child,l.memoizedState=wr(n),l.childLanes=Mr(e,r,n),t.memoizedState=_r,a):(sn(t),zr(t,s))}if(m=e.memoizedState,m!==null&&(s=m.dehydrated,s!==null)){if(i)t.flags&256?(sn(t),t.flags&=-257,t=Ur(e,t,n)):t.memoizedState!==null?(cn(),t.child=e.child,t.flags|=128,t=null):(cn(),l=a.fallback,s=t.mode,a=Ri({mode:"visible",children:a.children},s),l=Un(l,s,n,null),l.flags|=2,a.return=t,l.return=t,a.sibling=l,t.child=a,ya(t,e.child,null,n),a=t.child,a.memoizedState=wr(n),a.childLanes=Mr(e,r,n),t.memoizedState=_r,t=l);else if(sn(t),mo(s)){if(r=s.nextSibling&&s.nextSibling.dataset,r)var E=r.dgst;r=E,a=Error(o(419)),a.stack="",a.digest=r,Ja({value:a,source:null,stack:null}),t=Ur(e,t,n)}else if(Ge||Pa(e,t,n,!1),r=(n&e.childLanes)!==0,Ge||r){if(r=ve,r!==null&&(a=n&-n,a=(a&42)!==0?1:mu(a),a=(a&(r.suspendedLanes|n))!==0?0:a,a!==0&&a!==m.retryLane))throw m.retryLane=a,ua(e,a),ft(r,e,a),lf;s.data==="$?"||Pr(),t=Ur(e,t,n)}else s.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=m.treeContext,xe=xt(s.nextSibling),Je=t,ce=!0,Bn=null,wt=!1,e!==null&&(yt[vt++]=Lt,yt[vt++]=Ht,yt[vt++]=On,Lt=e.id,Ht=e.overflow,On=t),t=zr(t,a.children),t.flags|=4096);return t}return l?(cn(),l=a.fallback,s=t.mode,m=e.child,E=m.sibling,a=jt(m,{mode:"hidden",children:a.children}),a.subtreeFlags=m.subtreeFlags&65011712,E!==null?l=jt(E,l):(l=Un(l,s,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,a=l,l=t.child,s=e.child.memoizedState,s===null?s=wr(n):(m=s.cachePool,m!==null?(E=Oe._currentValue,m=m.parent!==E?{parent:E,pool:E}:m):m=$s(),s={baseLanes:s.baseLanes|n,cachePool:m}),l.memoizedState=s,l.childLanes=Mr(e,r,n),t.memoizedState=_r,a):(sn(t),n=e.child,e=n.sibling,n=jt(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function zr(e,t){return t=Ri({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ri(e,t){return e=ut(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Ur(e,t,n){return ya(t,e.child,null,n),e=zr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Pu(e.return,t,n)}function Or(e,t,n,a,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=n,i.tailMode=l)}function pf(e,t,n){var a=t.pendingProps,l=a.revealOrder,i=a.tail;if(qe(e,t,a.children,n),a=Ne.current,(a&2)!==0)a=a&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gf(e,n,t);else if(e.tag===19)gf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}switch(H(Ne,a),l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ei(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Or(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ei(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Or(t,!0,n,null,i);break;case"together":Or(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function kt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),gn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Pa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=jt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=jt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ui(e)))}function Qm(e,t,n){switch(t.tag){case 3:Se(t,t.stateNode.containerInfo),an(t,Oe,e.memoizedState.cache),Fa();break;case 27:case 5:su(t);break;case 4:Se(t,t.stateNode.containerInfo);break;case 10:an(t,t.type,t.memoizedProps.value);break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(sn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?mf(e,t,n):(sn(t),e=kt(e,t,n),e!==null?e.sibling:null);sn(t);break;case 19:var l=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(Pa(e,t,n,!1),a=(n&t.childLanes)!==0),l){if(a)return pf(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),H(Ne,Ne.current),a)break;return null;case 22:case 23:return t.lanes=0,sf(e,t,n);case 24:an(t,Oe,e.memoizedState.cache)}return kt(e,t,n)}function yf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ge=!0;else{if(!Nr(e,n)&&(t.flags&128)===0)return Ge=!1,Qm(e,t,n);Ge=(e.flags&131072)!==0}else Ge=!1,ce&&(t.flags&1048576)!==0&&Qs(t,ii,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var a=t.elementType,l=a._init;if(a=l(a._payload),t.type=a,typeof a=="function")Xu(a)?(e=Yn(a,e),t.tag=1,t=df(null,t,a,e,n)):(t.tag=0,t=Dr(null,t,a,e,n));else{if(a!=null){if(l=a.$$typeof,l===re){t.tag=11,t=uf(null,t,a,e,n);break e}else if(l===Ce){t.tag=14,t=rf(null,t,a,e,n);break e}}throw t=Rn(a)||a,Error(o(306,t,""))}}return t;case 0:return Dr(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,l=Yn(a,t.pendingProps),df(e,t,a,l,n);case 3:e:{if(Se(t,t.stateNode.containerInfo),e===null)throw Error(o(387));a=t.pendingProps;var i=t.memoizedState;l=i.element,ar(e,t),al(t,a,null,n);var r=t.memoizedState;if(a=r.cache,an(t,Oe,a),a!==i.cache&&Wu(t,[Oe],n,!0),nl(),a=r.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=hf(e,t,a,n);break e}else if(a!==l){l=gt(Error(o(424)),t),Ja(l),t=hf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(xe=xt(e.firstChild),Je=t,ce=!0,Bn=null,wt=!0,n=Fc(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Fa(),a===l){t=kt(e,t,n);break e}qe(e,t,a,n)}t=t.child}return t;case 26:return xi(e,t),e===null?(n=Ad(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(n=t.type,e=t.pendingProps,a=qi(ee.current).createElement(n),a[Ze]=t,a[We]=e,Ve(a,n,e),Be(a),t.stateNode=a):t.memoizedState=Ad(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return su(t),e===null&&ce&&(a=t.stateNode=vd(t.type,t.pendingProps,ee.current),Je=t,wt=!0,l=xe,bn(t.type)?(go=l,xe=xt(a.firstChild)):xe=l),qe(e,t,t.pendingProps.children,n),xi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((l=a=xe)&&(a=Sg(a,t.type,t.pendingProps,wt),a!==null?(t.stateNode=a,Je=t,xe=xt(a.firstChild),wt=!1,l=!0):l=!1),l||Gn(t)),su(t),l=t.type,i=t.pendingProps,r=e!==null?e.memoizedProps:null,a=i.children,co(l,i)?a=null:r!==null&&co(l,r)&&(t.flags|=32),t.memoizedState!==null&&(l=sr(e,t,Lm,null,null,n),xl._currentValue=l),xi(e,t),qe(e,t,a,n),t.child;case 6:return e===null&&ce&&((e=n=xe)&&(n=Ag(n,t.pendingProps,wt),n!==null?(t.stateNode=n,Je=t,xe=null,e=!0):e=!1),e||Gn(t)),null;case 13:return mf(e,t,n);case 4:return Se(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ya(t,null,a,n):qe(e,t,a,n),t.child;case 11:return uf(e,t,t.type,t.pendingProps,n);case 7:return qe(e,t,t.pendingProps,n),t.child;case 8:return qe(e,t,t.pendingProps.children,n),t.child;case 12:return qe(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,an(t,t.type,a.value),qe(e,t,a.children,n),t.child;case 9:return l=t.type._context,a=t.pendingProps.children,Ln(t),l=Qe(l),a=a(l),t.flags|=1,qe(e,t,a,n),t.child;case 14:return rf(e,t,t.type,t.pendingProps,n);case 15:return of(e,t,t.type,t.pendingProps,n);case 19:return pf(e,t,n);case 31:return a=t.pendingProps,n=t.mode,a={mode:a.mode,children:a.children},e===null?(n=Ri(a,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=jt(e.child,a),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return sf(e,t,n);case 24:return Ln(t),a=Qe(Oe),e===null?(l=er(),l===null&&(l=ve,i=Iu(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),t.memoizedState={parent:a,cache:l},nr(t),an(t,Oe,l)):((e.lanes&n)!==0&&(ar(e,t),al(t,null,null,n),nl()),l=e.memoizedState,i=t.memoizedState,l.parent!==a?(l={parent:a,cache:a},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),an(t,Oe,a)):(a=i.cache,an(t,Oe,a),a!==l.cache&&Wu(t,[Oe],n,!0))),qe(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Zt(e){e.flags|=4}function vf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Rd(t)){if(t=bt.current,t!==null&&((ue&4194048)===ue?Mt!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Mt))throw el=tr,ec;e.flags|=8192}}function Di(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Jo():536870912,e.lanes|=t,Aa|=t)}function cl(e,t){if(!ce)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags&65011712,a|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Km(e,t,n){var a=t.pendingProps;switch(Ku(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Te(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Yt(Oe),$t(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ka(t)?Zt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Js())),Te(t),null;case 26:return n=t.memoizedState,e===null?(Zt(t),n!==null?(Te(t),vf(t,n)):(Te(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Zt(t),Te(t),vf(t,n)):(Te(t),t.flags&=-16777217):(e.memoizedProps!==a&&Zt(t),Te(t),t.flags&=-16777217),null;case 27:Ll(t),n=ee.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(!a){if(t.stateNode===null)throw Error(o(166));return Te(t),null}e=K.current,Ka(t)?Ks(t):(e=vd(l,a,n),t.stateNode=e,Zt(t))}return Te(t),null;case 5:if(Ll(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(!a){if(t.stateNode===null)throw Error(o(166));return Te(t),null}if(e=K.current,Ka(t))Ks(t);else{switch(l=qi(ee.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?l.createElement(n,{is:a.is}):l.createElement(n)}}e[Ze]=t,e[We]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(Ve(e,n,a),n){case"button":case"input":case"select":case"textarea":e=!!a.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Zt(t)}}return Te(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Zt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(o(166));if(e=ee.current,Ka(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,l=Je,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[Ze]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||fd(e.nodeValue,n)),e||Gn(t)}else e=qi(e).createTextNode(a),e[Ze]=t,t.stateNode=e}return Te(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ka(t),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(o(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(o(317));l[Ze]=t}else Fa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),l=!1}else l=Js(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(Xt(t),t):(Xt(t),null)}if(Xt(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=a!==null,e=e!==null&&e.memoizedState!==null,n){a=t.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool);var i=null;a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Di(t,t.updateQueue),Te(t),null;case 4:return $t(),e===null&&io(t.stateNode.containerInfo),Te(t),null;case 10:return Yt(t.type),Te(t),null;case 19:if(Y(Ne),l=t.memoizedState,l===null)return Te(t),null;if(a=(t.flags&128)!==0,i=l.rendering,i===null)if(a)cl(l,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Ei(e),i!==null){for(t.flags|=128,cl(l,!1),e=i.updateQueue,t.updateQueue=e,Di(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Zs(n,e),n=n.sibling;return H(Ne,Ne.current&1|2),t.child}e=e.sibling}l.tail!==null&&_t()>Mi&&(t.flags|=128,a=!0,cl(l,!1),t.lanes=4194304)}else{if(!a)if(e=Ei(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Di(t,e),cl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!ce)return Te(t),null}else 2*_t()-l.renderingStartTime>Mi&&n!==536870912&&(t.flags|=128,a=!0,cl(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=_t(),t.sibling=null,e=Ne.current,H(Ne,a?e&1|2:e&1),t):(Te(t),null);case 22:case 23:return Xt(t),rr(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),n=t.updateQueue,n!==null&&Di(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Y(Hn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Yt(Oe),Te(t),null;case 25:return null;case 30:return null}throw Error(o(156,t.tag))}function Fm(e,t){switch(Ku(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yt(Oe),$t(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ll(t),null;case 13:if(Xt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));Fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Y(Ne),null;case 4:return $t(),null;case 10:return Yt(t.type),null;case 22:case 23:return Xt(t),rr(),e!==null&&Y(Hn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yt(Oe),null;case 25:return null;default:return null}}function bf(e,t){switch(Ku(t),t.tag){case 3:Yt(Oe),$t();break;case 26:case 27:case 5:Ll(t);break;case 4:$t();break;case 13:Xt(t);break;case 19:Y(Ne);break;case 10:Yt(t.type);break;case 22:case 23:Xt(t),rr(),e!==null&&Y(Hn);break;case 24:Yt(Oe)}}function fl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){a=void 0;var i=n.create,r=n.inst;a=i(),r.destroy=a}n=n.next}while(n!==l)}}catch(s){ye(t,t.return,s)}}function fn(e,t,n){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var r=a.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,l=t;var m=n,E=s;try{E()}catch(w){ye(l,m,w)}}}a=a.next}while(a!==i)}}catch(w){ye(t,t.return,w)}}function Sf(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{uc(t,n)}catch(a){ye(e,e.return,a)}}}function Af(e,t,n){n.props=Yn(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){ye(e,t,a)}}function dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){ye(e,t,l)}}function zt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(l){ye(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){ye(e,t,l)}else n.current=null}function Ef(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(l){ye(e,e.return,l)}}function Br(e,t,n){try{var a=e.stateNode;gg(a,e.type,n,t),a[We]=t}catch(l){ye(e,e.return,l)}}function Tf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&bn(e.type)||e.tag===4}function Gr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Tf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&bn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function jr(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Hi));else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(jr(e,t,n),e=e.sibling;e!==null;)jr(e,t,n),e=e.sibling}function _i(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&bn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(_i(e,t,n),e=e.sibling;e!==null;)_i(e,t,n),e=e.sibling}function Cf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Ve(t,a,n),t[Ze]=e,t[We]=n}catch(i){ye(e,e.return,i)}}var Qt=!1,we=!1,Lr=!1,xf=typeof WeakSet=="function"?WeakSet:Set,je=null;function Jm(e,t){if(e=e.containerInfo,oo=Qi,e=Bs(e),Gu(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var l=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var r=0,s=-1,m=-1,E=0,w=0,N=e,T=null;t:for(;;){for(var C;N!==n||l!==0&&N.nodeType!==3||(s=r+l),N!==i||a!==0&&N.nodeType!==3||(m=r+a),N.nodeType===3&&(r+=N.nodeValue.length),(C=N.firstChild)!==null;)T=N,N=C;for(;;){if(N===e)break t;if(T===n&&++E===l&&(s=r),T===i&&++w===a&&(m=r),(C=N.nextSibling)!==null)break;N=T,T=N.parentNode}N=C}n=s===-1||m===-1?null:{start:s,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(so={focusedElem:e,selectionRange:n},Qi=!1,je=t;je!==null;)if(t=je,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,je=e;else for(;je!==null;){switch(t=je,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,n=t,l=i.memoizedProps,i=i.memoizedState,a=n.stateNode;try{var W=Yn(n.type,l,n.elementType===n.type);e=a.getSnapshotBeforeUpdate(W,i),a.__reactInternalSnapshotBeforeUpdate=e}catch(F){ye(n,n.return,F)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ho(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ho(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(o(163))}if(e=t.sibling,e!==null){e.return=t.return,je=e;break}je=t.return}}function Rf(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:dn(e,n),a&4&&fl(5,n);break;case 1:if(dn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ye(n,n.return,r)}else{var l=Yn(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ye(n,n.return,r)}}a&64&&Sf(n),a&512&&dl(n,n.return);break;case 3:if(dn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{uc(e,t)}catch(r){ye(n,n.return,r)}}break;case 27:t===null&&a&4&&Cf(n);case 26:case 5:dn(e,n),t===null&&a&4&&Ef(n),a&512&&dl(n,n.return);break;case 12:dn(e,n);break;case 13:dn(e,n),a&4&&wf(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=lg.bind(null,n),Eg(e,n))));break;case 22:if(a=n.memoizedState!==null||Qt,!a){t=t!==null&&t.memoizedState!==null||we,l=Qt;var i=we;Qt=a,(we=t)&&!i?hn(e,n,(n.subtreeFlags&8772)!==0):dn(e,n),Qt=l,we=i}break;case 30:break;default:dn(e,n)}}function Df(e){var t=e.alternate;t!==null&&(e.alternate=null,Df(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&yu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ae=null,et=!1;function Kt(e,t,n){for(n=n.child;n!==null;)_f(e,t,n),n=n.sibling}function _f(e,t,n){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(Oa,n)}catch{}switch(n.tag){case 26:we||zt(n,t),Kt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:we||zt(n,t);var a=Ae,l=et;bn(n.type)&&(Ae=n.stateNode,et=!1),Kt(e,t,n),Al(n.stateNode),Ae=a,et=l;break;case 5:we||zt(n,t);case 6:if(a=Ae,l=et,Ae=null,Kt(e,t,n),Ae=a,et=l,Ae!==null)if(et)try{(Ae.nodeType===9?Ae.body:Ae.nodeName==="HTML"?Ae.ownerDocument.body:Ae).removeChild(n.stateNode)}catch(i){ye(n,t,i)}else try{Ae.removeChild(n.stateNode)}catch(i){ye(n,t,i)}break;case 18:Ae!==null&&(et?(e=Ae,pd(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),wl(e)):pd(Ae,n.stateNode));break;case 4:a=Ae,l=et,Ae=n.stateNode.containerInfo,et=!0,Kt(e,t,n),Ae=a,et=l;break;case 0:case 11:case 14:case 15:we||fn(2,n,t),we||fn(4,n,t),Kt(e,t,n);break;case 1:we||(zt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Af(n,t,a)),Kt(e,t,n);break;case 21:Kt(e,t,n);break;case 22:we=(a=we)||n.memoizedState!==null,Kt(e,t,n),we=a;break;default:Kt(e,t,n)}}function wf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{wl(e)}catch(n){ye(t,t.return,n)}}function Pm(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new xf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new xf),t;default:throw Error(o(435,e.tag))}}function Hr(e,t){var n=Pm(e);t.forEach(function(a){var l=ig.bind(null,e,a);n.has(a)||(n.add(a),a.then(l,l))})}function rt(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var l=n[a],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(bn(s.type)){Ae=s.stateNode,et=!1;break e}break;case 5:Ae=s.stateNode,et=!1;break e;case 3:case 4:Ae=s.stateNode.containerInfo,et=!0;break e}s=s.return}if(Ae===null)throw Error(o(160));_f(i,r,l),Ae=null,et=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Mf(t,e),t=t.sibling}var Ct=null;function Mf(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:rt(t,e),ot(e),a&4&&(fn(3,e,e.return),fl(3,e),fn(5,e,e.return));break;case 1:rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),a&64&&Qt&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var l=Ct;if(rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),a&4){var i=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,l=l.ownerDocument||l;t:switch(a){case"title":i=l.getElementsByTagName("title")[0],(!i||i[Ga]||i[Ze]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(a),l.head.insertBefore(i,l.querySelector("head > title"))),Ve(i,a,n),i[Ze]=e,Be(i),a=i;break e;case"link":var r=Cd("link","href",l).get(a+(n.href||""));if(r){for(var s=0;s<r.length;s++)if(i=r[s],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(s,1);break t}}i=l.createElement(a),Ve(i,a,n),l.head.appendChild(i);break;case"meta":if(r=Cd("meta","content",l).get(a+(n.content||""))){for(s=0;s<r.length;s++)if(i=r[s],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(s,1);break t}}i=l.createElement(a),Ve(i,a,n),l.head.appendChild(i);break;default:throw Error(o(468,a))}i[Ze]=e,Be(i),a=i}e.stateNode=a}else xd(l,e.type,e.stateNode);else e.stateNode=Td(l,a,e.memoizedProps);else i!==a?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,a===null?xd(l,e.type,e.stateNode):Td(l,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Br(e,e.memoizedProps,n.memoizedProps)}break;case 27:rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),n!==null&&a&4&&Br(e,e.memoizedProps,n.memoizedProps);break;case 5:if(rt(t,e),ot(e),a&512&&(we||n===null||zt(n,n.return)),e.flags&32){l=e.stateNode;try{$n(l,"")}catch(C){ye(e,e.return,C)}}a&4&&e.stateNode!=null&&(l=e.memoizedProps,Br(e,l,n!==null?n.memoizedProps:l)),a&1024&&(Lr=!0);break;case 6:if(rt(t,e),ot(e),a&4){if(e.stateNode===null)throw Error(o(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(C){ye(e,e.return,C)}}break;case 3:if(Xi=null,l=Ct,Ct=Yi(t.containerInfo),rt(t,e),Ct=l,ot(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{wl(t.containerInfo)}catch(C){ye(e,e.return,C)}Lr&&(Lr=!1,zf(e));break;case 4:a=Ct,Ct=Yi(e.stateNode.containerInfo),rt(t,e),ot(e),Ct=a;break;case 12:rt(t,e),ot(e);break;case 13:rt(t,e),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Zr=_t()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Hr(e,a)));break;case 22:l=e.memoizedState!==null;var m=n!==null&&n.memoizedState!==null,E=Qt,w=we;if(Qt=E||l,we=w||m,rt(t,e),we=w,Qt=E,ot(e),a&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(n===null||m||Qt||we||Vn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){m=n=t;try{if(i=m.stateNode,l)r=i.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{s=m.stateNode;var N=m.memoizedProps.style,T=N!=null&&N.hasOwnProperty("display")?N.display:null;s.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(C){ye(m,m.return,C)}}}else if(t.tag===6){if(n===null){m=t;try{m.stateNode.nodeValue=l?"":m.memoizedProps}catch(C){ye(m,m.return,C)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Hr(e,n))));break;case 19:rt(t,e),ot(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Hr(e,a)));break;case 30:break;case 21:break;default:rt(t,e),ot(e)}}function ot(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Tf(a)){n=a;break}a=a.return}if(n==null)throw Error(o(160));switch(n.tag){case 27:var l=n.stateNode,i=Gr(e);_i(e,i,l);break;case 5:var r=n.stateNode;n.flags&32&&($n(r,""),n.flags&=-33);var s=Gr(e);_i(e,s,r);break;case 3:case 4:var m=n.stateNode.containerInfo,E=Gr(e);jr(e,E,m);break;default:throw Error(o(161))}}catch(w){ye(e,e.return,w)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function dn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Rf(e,t.alternate,t),t=t.sibling}function Vn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:fn(4,t,t.return),Vn(t);break;case 1:zt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Af(t,t.return,n),Vn(t);break;case 27:Al(t.stateNode);case 26:case 5:zt(t,t.return),Vn(t);break;case 22:t.memoizedState===null&&Vn(t);break;case 30:Vn(t);break;default:Vn(t)}e=e.sibling}}function hn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,l=e,i=t,r=i.flags;switch(i.tag){case 0:case 11:case 15:hn(l,i,n),fl(4,i);break;case 1:if(hn(l,i,n),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(E){ye(a,a.return,E)}if(a=i,l=a.updateQueue,l!==null){var s=a.stateNode;try{var m=l.shared.hiddenCallbacks;if(m!==null)for(l.shared.hiddenCallbacks=null,l=0;l<m.length;l++)ic(m[l],s)}catch(E){ye(a,a.return,E)}}n&&r&64&&Sf(i),dl(i,i.return);break;case 27:Cf(i);case 26:case 5:hn(l,i,n),n&&a===null&&r&4&&Ef(i),dl(i,i.return);break;case 12:hn(l,i,n);break;case 13:hn(l,i,n),n&&r&4&&wf(l,i);break;case 22:i.memoizedState===null&&hn(l,i,n),dl(i,i.return);break;case 30:break;default:hn(l,i,n)}t=t.sibling}}function qr(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Wa(n))}function Yr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wa(e))}function Ut(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Uf(e,t,n,a),t=t.sibling}function Uf(e,t,n,a){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Ut(e,t,n,a),l&2048&&fl(9,t);break;case 1:Ut(e,t,n,a);break;case 3:Ut(e,t,n,a),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Wa(e)));break;case 12:if(l&2048){Ut(e,t,n,a),e=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(m){ye(t,t.return,m)}}else Ut(e,t,n,a);break;case 13:Ut(e,t,n,a);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?i._visibility&2?Ut(e,t,n,a):hl(e,t):i._visibility&2?Ut(e,t,n,a):(i._visibility|=2,va(e,t,n,a,(t.subtreeFlags&10256)!==0)),l&2048&&qr(r,t);break;case 24:Ut(e,t,n,a),l&2048&&Yr(t.alternate,t);break;default:Ut(e,t,n,a)}}function va(e,t,n,a,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,r=t,s=n,m=a,E=r.flags;switch(r.tag){case 0:case 11:case 15:va(i,r,s,m,l),fl(8,r);break;case 23:break;case 22:var w=r.stateNode;r.memoizedState!==null?w._visibility&2?va(i,r,s,m,l):hl(i,r):(w._visibility|=2,va(i,r,s,m,l)),l&&E&2048&&qr(r.alternate,r);break;case 24:va(i,r,s,m,l),l&&E&2048&&Yr(r.alternate,r);break;default:va(i,r,s,m,l)}t=t.sibling}}function hl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,l=a.flags;switch(a.tag){case 22:hl(n,a),l&2048&&qr(a.alternate,a);break;case 24:hl(n,a),l&2048&&Yr(a.alternate,a);break;default:hl(n,a)}t=t.sibling}}var ml=8192;function ba(e){if(e.subtreeFlags&ml)for(e=e.child;e!==null;)Of(e),e=e.sibling}function Of(e){switch(e.tag){case 26:ba(e),e.flags&ml&&e.memoizedState!==null&&Bg(Ct,e.memoizedState,e.memoizedProps);break;case 5:ba(e);break;case 3:case 4:var t=Ct;Ct=Yi(e.stateNode.containerInfo),ba(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=ml,ml=16777216,ba(e),ml=t):ba(e));break;default:ba(e)}}function Nf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function gl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];je=a,Gf(a,e)}Nf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bf(e),e=e.sibling}function Bf(e){switch(e.tag){case 0:case 11:case 15:gl(e),e.flags&2048&&fn(9,e,e.return);break;case 3:gl(e);break;case 12:gl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,wi(e)):gl(e);break;default:gl(e)}}function wi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];je=a,Gf(a,e)}Nf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:fn(8,t,t.return),wi(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,wi(t));break;default:wi(t)}e=e.sibling}}function Gf(e,t){for(;je!==null;){var n=je;switch(n.tag){case 0:case 11:case 15:fn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wa(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,je=a;else e:for(n=e;je!==null;){a=je;var l=a.sibling,i=a.return;if(Df(a),a===n){je=null;break e}if(l!==null){l.return=i,je=l;break e}je=i}}}var Wm={getCacheForType:function(e){var t=Qe(Oe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Im=typeof WeakMap=="function"?WeakMap:Map,fe=0,ve=null,le=null,ue=0,de=0,st=null,mn=!1,Sa=!1,Vr=!1,Ft=0,Re=0,gn=0,Xn=0,Xr=0,St=0,Aa=0,pl=null,tt=null,kr=!1,Zr=0,Mi=1/0,zi=null,pn=null,Ye=0,yn=null,Ea=null,Ta=0,Qr=0,Kr=null,jf=null,yl=0,Fr=null;function ct(){if((fe&2)!==0&&ue!==0)return ue&-ue;if(M.T!==null){var e=ca;return e!==0?e:to()}return Io()}function Lf(){St===0&&(St=(ue&536870912)===0||ce?Fo():536870912);var e=bt.current;return e!==null&&(e.flags|=32),St}function ft(e,t,n){(e===ve&&(de===2||de===9)||e.cancelPendingCommit!==null)&&(Ca(e,0),vn(e,ue,St,!1)),Ba(e,n),((fe&2)===0||e!==ve)&&(e===ve&&((fe&2)===0&&(Xn|=n),Re===4&&vn(e,ue,St,!1)),Ot(e))}function Hf(e,t,n){if((fe&6)!==0)throw Error(o(327));var a=!n&&(t&124)===0&&(t&e.expiredLanes)===0||Na(e,t),l=a?tg(e,t):Wr(e,t,!0),i=a;do{if(l===0){Sa&&!a&&vn(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!$m(n)){l=Wr(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var s=e;l=pl;var m=s.current.memoizedState.isDehydrated;if(m&&(Ca(s,r).flags|=256),r=Wr(s,r,!1),r!==2){if(Vr&&!m){s.errorRecoveryDisabledLanes|=i,Xn|=i,l=4;break e}i=tt,tt=l,i!==null&&(tt===null?tt=i:tt.push.apply(tt,i))}l=r}if(i=!1,l!==2)continue}}if(l===1){Ca(e,0),vn(e,t,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t)break;case 6:vn(a,t,St,!mn);break e;case 2:tt=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(l=Zr+300-_t(),10<l)){if(vn(a,t,St,!mn),Vl(a,0,!0)!==0)break e;a.timeoutHandle=md(qf.bind(null,a,n,tt,zi,kr,t,St,Xn,Aa,mn,i,2,-0,0),l);break e}qf(a,n,tt,zi,kr,t,St,Xn,Aa,mn,i,0,-0,0)}}break}while(!0);Ot(e)}function qf(e,t,n,a,l,i,r,s,m,E,w,N,T,C){if(e.timeoutHandle=-1,N=t.subtreeFlags,(N&8192||(N&16785408)===16785408)&&(Cl={stylesheets:null,count:0,unsuspend:Ng},Of(t),N=Gg(),N!==null)){e.cancelPendingCommit=N(Kf.bind(null,e,t,i,n,a,l,r,s,m,w,1,T,C)),vn(e,i,r,!E);return}Kf(e,t,i,n,a,l,r,s,m)}function $m(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var l=n[a],i=l.getSnapshot;l=l.value;try{if(!it(i(),l))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function vn(e,t,n,a){t&=~Xr,t&=~Xn,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var l=t;0<l;){var i=31-lt(l),r=1<<i;a[i]=-1,l&=~r}n!==0&&Po(e,n,t)}function Ui(){return(fe&6)===0?(vl(0),!1):!0}function Jr(){if(le!==null){if(de===0)var e=le.return;else e=le,qt=jn=null,dr(e),pa=null,ol=0,e=le;for(;e!==null;)bf(e.alternate,e),e=e.return;le=null}}function Ca(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,yg(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Jr(),ve=e,le=n=jt(e.current,null),ue=t,de=0,st=null,mn=!1,Sa=Na(e,t),Vr=!1,Aa=St=Xr=Xn=gn=Re=0,tt=pl=null,kr=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-lt(a),i=1<<l;t|=e[l],a&=~i}return Ft=t,ei(),n}function Yf(e,t){ne=null,M.H=bi,t===$a||t===si?(t=ac(),de=3):t===ec?(t=ac(),de=4):de=t===lf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,st=t,le===null&&(Re=1,Ci(e,gt(t,e.current)))}function Vf(){var e=M.H;return M.H=bi,e===null?bi:e}function Xf(){var e=M.A;return M.A=Wm,e}function Pr(){Re=4,mn||(ue&4194048)!==ue&&bt.current!==null||(Sa=!0),(gn&134217727)===0&&(Xn&134217727)===0||ve===null||vn(ve,ue,St,!1)}function Wr(e,t,n){var a=fe;fe|=2;var l=Vf(),i=Xf();(ve!==e||ue!==t)&&(zi=null,Ca(e,t)),t=!1;var r=Re;e:do try{if(de!==0&&le!==null){var s=le,m=st;switch(de){case 8:Jr(),r=6;break e;case 3:case 2:case 9:case 6:bt.current===null&&(t=!0);var E=de;if(de=0,st=null,xa(e,s,m,E),n&&Sa){r=0;break e}break;default:E=de,de=0,st=null,xa(e,s,m,E)}}eg(),r=Re;break}catch(w){Yf(e,w)}while(!0);return t&&e.shellSuspendCounter++,qt=jn=null,fe=a,M.H=l,M.A=i,le===null&&(ve=null,ue=0,ei()),r}function eg(){for(;le!==null;)kf(le)}function tg(e,t){var n=fe;fe|=2;var a=Vf(),l=Xf();ve!==e||ue!==t?(zi=null,Mi=_t()+500,Ca(e,t)):Sa=Na(e,t);e:do try{if(de!==0&&le!==null){t=le;var i=st;t:switch(de){case 1:de=0,st=null,xa(e,t,i,1);break;case 2:case 9:if(tc(i)){de=0,st=null,Zf(t);break}t=function(){de!==2&&de!==9||ve!==e||(de=7),Ot(e)},i.then(t,t);break e;case 3:de=7;break e;case 4:de=5;break e;case 7:tc(i)?(de=0,st=null,Zf(t)):(de=0,st=null,xa(e,t,i,7));break;case 5:var r=null;switch(le.tag){case 26:r=le.memoizedState;case 5:case 27:var s=le;if(!r||Rd(r)){de=0,st=null;var m=s.sibling;if(m!==null)le=m;else{var E=s.return;E!==null?(le=E,Oi(E)):le=null}break t}}de=0,st=null,xa(e,t,i,5);break;case 6:de=0,st=null,xa(e,t,i,6);break;case 8:Jr(),Re=6;break e;default:throw Error(o(462))}}ng();break}catch(w){Yf(e,w)}while(!0);return qt=jn=null,M.H=a,M.A=l,fe=n,le!==null?0:(ve=null,ue=0,ei(),Re)}function ng(){for(;le!==null&&!Ch();)kf(le)}function kf(e){var t=yf(e.alternate,e,Ft);e.memoizedProps=e.pendingProps,t===null?Oi(e):le=t}function Zf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ff(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=ff(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:dr(t);default:bf(n,t),t=le=Zs(t,Ft),t=yf(n,t,Ft)}e.memoizedProps=e.pendingProps,t===null?Oi(e):le=t}function xa(e,t,n,a){qt=jn=null,dr(t),pa=null,ol=0;var l=t.return;try{if(Zm(e,l,t,n,ue)){Re=1,Ci(e,gt(n,e.current)),le=null;return}}catch(i){if(l!==null)throw le=l,i;Re=1,Ci(e,gt(n,e.current)),le=null;return}t.flags&32768?(ce||a===1?e=!0:Sa||(ue&536870912)!==0?e=!1:(mn=e=!0,(a===2||a===9||a===3||a===6)&&(a=bt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Qf(t,e)):Oi(t)}function Oi(e){var t=e;do{if((t.flags&32768)!==0){Qf(t,mn);return}e=t.return;var n=Km(t.alternate,t,Ft);if(n!==null){le=n;return}if(t=t.sibling,t!==null){le=t;return}le=t=e}while(t!==null);Re===0&&(Re=5)}function Qf(e,t){do{var n=Fm(e.alternate,e);if(n!==null){n.flags&=32767,le=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){le=e;return}le=e=n}while(e!==null);Re=6,le=null}function Kf(e,t,n,a,l,i,r,s,m){e.cancelPendingCommit=null;do Ni();while(Ye!==0);if((fe&6)!==0)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));if(i=t.lanes|t.childLanes,i|=Yu,Nh(e,n,i,r,s,m),e===ve&&(le=ve=null,ue=0),Ea=t,yn=e,Ta=n,Qr=i,Kr=l,jf=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ug(Hl,function(){return If(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=M.T,M.T=null,l=q.p,q.p=2,r=fe,fe|=4;try{Jm(e,t,n)}finally{fe=r,q.p=l,M.T=a}}Ye=1,Ff(),Jf(),Pf()}}function Ff(){if(Ye===1){Ye=0;var e=yn,t=Ea,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=M.T,M.T=null;var a=q.p;q.p=2;var l=fe;fe|=4;try{Mf(t,e);var i=so,r=Bs(e.containerInfo),s=i.focusedElem,m=i.selectionRange;if(r!==s&&s&&s.ownerDocument&&Ns(s.ownerDocument.documentElement,s)){if(m!==null&&Gu(s)){var E=m.start,w=m.end;if(w===void 0&&(w=E),"selectionStart"in s)s.selectionStart=E,s.selectionEnd=Math.min(w,s.value.length);else{var N=s.ownerDocument||document,T=N&&N.defaultView||window;if(T.getSelection){var C=T.getSelection(),W=s.textContent.length,F=Math.min(m.start,W),ge=m.end===void 0?F:Math.min(m.end,W);!C.extend&&F>ge&&(r=ge,ge=F,F=r);var b=Os(s,F),y=Os(s,ge);if(b&&y&&(C.rangeCount!==1||C.anchorNode!==b.node||C.anchorOffset!==b.offset||C.focusNode!==y.node||C.focusOffset!==y.offset)){var S=N.createRange();S.setStart(b.node,b.offset),C.removeAllRanges(),F>ge?(C.addRange(S),C.extend(y.node,y.offset)):(S.setEnd(y.node,y.offset),C.addRange(S))}}}}for(N=[],C=s;C=C.parentNode;)C.nodeType===1&&N.push({element:C,left:C.scrollLeft,top:C.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<N.length;s++){var z=N[s];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}Qi=!!oo,so=oo=null}finally{fe=l,q.p=a,M.T=n}}e.current=t,Ye=2}}function Jf(){if(Ye===2){Ye=0;var e=yn,t=Ea,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=M.T,M.T=null;var a=q.p;q.p=2;var l=fe;fe|=4;try{Rf(e,t.alternate,t)}finally{fe=l,q.p=a,M.T=n}}Ye=3}}function Pf(){if(Ye===4||Ye===3){Ye=0,xh();var e=yn,t=Ea,n=Ta,a=jf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ye=5:(Ye=0,Ea=yn=null,Wf(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(pn=null),gu(n),t=t.stateNode,at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(Oa,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=M.T,l=q.p,q.p=2,M.T=null;try{for(var i=e.onRecoverableError,r=0;r<a.length;r++){var s=a[r];i(s.value,{componentStack:s.stack})}}finally{M.T=t,q.p=l}}(Ta&3)!==0&&Ni(),Ot(e),l=e.pendingLanes,(n&4194090)!==0&&(l&42)!==0?e===Fr?yl++:(yl=0,Fr=e):yl=0,vl(0)}}function Wf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Wa(t)))}function Ni(e){return Ff(),Jf(),Pf(),If()}function If(){if(Ye!==5)return!1;var e=yn,t=Qr;Qr=0;var n=gu(Ta),a=M.T,l=q.p;try{q.p=32>n?32:n,M.T=null,n=Kr,Kr=null;var i=yn,r=Ta;if(Ye=0,Ea=yn=null,Ta=0,(fe&6)!==0)throw Error(o(331));var s=fe;if(fe|=4,Bf(i.current),Uf(i,i.current,r,n),fe=s,vl(0,!1),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(Oa,i)}catch{}return!0}finally{q.p=l,M.T=a,Wf(e,t)}}function $f(e,t,n){t=gt(n,t),t=Rr(e.stateNode,t,2),e=rn(e,t,2),e!==null&&(Ba(e,2),Ot(e))}function ye(e,t,n){if(e.tag===3)$f(e,e,n);else for(;t!==null;){if(t.tag===3){$f(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(pn===null||!pn.has(a))){e=gt(n,e),n=nf(2),a=rn(t,n,2),a!==null&&(af(n,a,t,e),Ba(a,2),Ot(a));break}}t=t.return}}function Ir(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Im;var l=new Set;a.set(t,l)}else l=a.get(t),l===void 0&&(l=new Set,a.set(t,l));l.has(n)||(Vr=!0,l.add(n),e=ag.bind(null,e,t,n),t.then(e,e))}function ag(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ve===e&&(ue&n)===n&&(Re===4||Re===3&&(ue&62914560)===ue&&300>_t()-Zr?(fe&2)===0&&Ca(e,0):Xr|=n,Aa===ue&&(Aa=0)),Ot(e)}function ed(e,t){t===0&&(t=Jo()),e=ua(e,t),e!==null&&(Ba(e,t),Ot(e))}function lg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ed(e,n)}function ig(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(t),ed(e,n)}function ug(e,t){return fu(e,t)}var Bi=null,Ra=null,$r=!1,Gi=!1,eo=!1,kn=0;function Ot(e){e!==Ra&&e.next===null&&(Ra===null?Bi=Ra=e:Ra=Ra.next=e),Gi=!0,$r||($r=!0,og())}function vl(e,t){if(!eo&&Gi){eo=!0;do for(var n=!1,a=Bi;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var r=a.suspendedLanes,s=a.pingedLanes;i=(1<<31-lt(42|e)+1)-1,i&=l&~(r&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,ld(a,i))}else i=ue,i=Vl(a,a===ve?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||Na(a,i)||(n=!0,ld(a,i));a=a.next}while(n);eo=!1}}function rg(){td()}function td(){Gi=$r=!1;var e=0;kn!==0&&(pg()&&(e=kn),kn=0);for(var t=_t(),n=null,a=Bi;a!==null;){var l=a.next,i=nd(a,t);i===0?(a.next=null,n===null?Bi=l:n.next=l,l===null&&(Ra=n)):(n=a,(e!==0||(i&3)!==0)&&(Gi=!0)),a=l}vl(e)}function nd(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var r=31-lt(i),s=1<<r,m=l[r];m===-1?((s&n)===0||(s&a)!==0)&&(l[r]=Oh(s,t)):m<=t&&(e.expiredLanes|=s),i&=~s}if(t=ve,n=ue,n=Vl(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(de===2||de===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&du(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Na(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&du(a),gu(n)){case 2:case 8:n=Qo;break;case 32:n=Hl;break;case 268435456:n=Ko;break;default:n=Hl}return a=ad.bind(null,e),n=fu(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&du(a),e.callbackPriority=2,e.callbackNode=null,2}function ad(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ni()&&e.callbackNode!==n)return null;var a=ue;return a=Vl(e,e===ve?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Hf(e,a,t),nd(e,_t()),e.callbackNode!=null&&e.callbackNode===n?ad.bind(null,e):null)}function ld(e,t){if(Ni())return null;Hf(e,t,!0)}function og(){vg(function(){(fe&6)!==0?fu(Zo,rg):td()})}function to(){return kn===0&&(kn=Fo()),kn}function id(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Kl(""+e)}function ud(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function sg(e,t,n,a,l){if(t==="submit"&&n&&n.stateNode===l){var i=id((l[We]||null).action),r=a.submitter;r&&(t=(t=r[We]||null)?id(t.formAction):r.getAttribute("formAction"),t!==null&&(i=t,r=null));var s=new Wl("action","action",null,a,l);e.push({event:s,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(kn!==0){var m=r?ud(l,r):new FormData(l);Ar(n,{pending:!0,data:m,method:l.method,action:i},null,m)}}else typeof i=="function"&&(s.preventDefault(),m=r?ud(l,r):new FormData(l),Ar(n,{pending:!0,data:m,method:l.method,action:i},i,m))},currentTarget:l}]})}}for(var no=0;no<qu.length;no++){var ao=qu[no],cg=ao.toLowerCase(),fg=ao[0].toUpperCase()+ao.slice(1);Tt(cg,"on"+fg)}Tt(Ls,"onAnimationEnd"),Tt(Hs,"onAnimationIteration"),Tt(qs,"onAnimationStart"),Tt("dblclick","onDoubleClick"),Tt("focusin","onFocus"),Tt("focusout","onBlur"),Tt(_m,"onTransitionRun"),Tt(wm,"onTransitionStart"),Tt(Mm,"onTransitionCancel"),Tt(Ys,"onTransitionEnd"),Pn("onMouseEnter",["mouseout","mouseover"]),Pn("onMouseLeave",["mouseout","mouseover"]),Pn("onPointerEnter",["pointerout","pointerover"]),Pn("onPointerLeave",["pointerout","pointerover"]),_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_n("onBeforeInput",["compositionend","keypress","textInput","paste"]),_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bl));function rd(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],l=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var r=a.length-1;0<=r;r--){var s=a[r],m=s.instance,E=s.currentTarget;if(s=s.listener,m!==i&&l.isPropagationStopped())break e;i=s,l.currentTarget=E;try{i(l)}catch(w){Ti(w)}l.currentTarget=null,i=m}else for(r=0;r<a.length;r++){if(s=a[r],m=s.instance,E=s.currentTarget,s=s.listener,m!==i&&l.isPropagationStopped())break e;i=s,l.currentTarget=E;try{i(l)}catch(w){Ti(w)}l.currentTarget=null,i=m}}}}function ie(e,t){var n=t[pu];n===void 0&&(n=t[pu]=new Set);var a=e+"__bubble";n.has(a)||(od(t,e,2,!1),n.add(a))}function lo(e,t,n){var a=0;t&&(a|=4),od(n,e,a,t)}var ji="_reactListening"+Math.random().toString(36).slice(2);function io(e){if(!e[ji]){e[ji]=!0,es.forEach(function(n){n!=="selectionchange"&&(dg.has(n)||lo(n,!1,e),lo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ji]||(t[ji]=!0,lo("selectionchange",!1,t))}}function od(e,t,n,a){switch(Ud(t)){case 2:var l=Hg;break;case 8:l=qg;break;default:l=So}n=l.bind(null,t,n,e),l=void 0,!Du||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function uo(e,t,n,a,l){var i=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var s=a.stateNode.containerInfo;if(s===l)break;if(r===4)for(r=a.return;r!==null;){var m=r.tag;if((m===3||m===4)&&r.stateNode.containerInfo===l)return;r=r.return}for(;s!==null;){if(r=Kn(s),r===null)return;if(m=r.tag,m===5||m===6||m===26||m===27){a=i=r;continue e}s=s.parentNode}}a=a.return}ms(function(){var E=i,w=xu(n),N=[];e:{var T=Vs.get(e);if(T!==void 0){var C=Wl,W=e;switch(e){case"keypress":if(Jl(n)===0)break e;case"keydown":case"keyup":C=um;break;case"focusin":W="focus",C=zu;break;case"focusout":W="blur",C=zu;break;case"beforeblur":case"afterblur":C=zu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=ys;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=Fh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=sm;break;case Ls:case Hs:case qs:C=Wh;break;case Ys:C=fm;break;case"scroll":case"scrollend":C=Qh;break;case"wheel":C=hm;break;case"copy":case"cut":case"paste":C=$h;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=bs;break;case"toggle":case"beforetoggle":C=gm}var F=(t&4)!==0,ge=!F&&(e==="scroll"||e==="scrollend"),b=F?T!==null?T+"Capture":null:T;F=[];for(var y=E,S;y!==null;){var z=y;if(S=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||S===null||b===null||(z=La(y,b),z!=null&&F.push(Sl(y,z,S))),ge)break;y=y.return}0<F.length&&(T=new C(T,W,null,n,w),N.push({event:T,listeners:F}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",T&&n!==Cu&&(W=n.relatedTarget||n.fromElement)&&(Kn(W)||W[Qn]))break e;if((C||T)&&(T=w.window===w?w:(T=w.ownerDocument)?T.defaultView||T.parentWindow:window,C?(W=n.relatedTarget||n.toElement,C=E,W=W?Kn(W):null,W!==null&&(ge=g(W),F=W.tag,W!==ge||F!==5&&F!==27&&F!==6)&&(W=null)):(C=null,W=E),C!==W)){if(F=ys,z="onMouseLeave",b="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(F=bs,z="onPointerLeave",b="onPointerEnter",y="pointer"),ge=C==null?T:ja(C),S=W==null?T:ja(W),T=new F(z,y+"leave",C,n,w),T.target=ge,T.relatedTarget=S,z=null,Kn(w)===E&&(F=new F(b,y+"enter",W,n,w),F.target=S,F.relatedTarget=ge,z=F),ge=z,C&&W)t:{for(F=C,b=W,y=0,S=F;S;S=Da(S))y++;for(S=0,z=b;z;z=Da(z))S++;for(;0<y-S;)F=Da(F),y--;for(;0<S-y;)b=Da(b),S--;for(;y--;){if(F===b||b!==null&&F===b.alternate)break t;F=Da(F),b=Da(b)}F=null}else F=null;C!==null&&sd(N,T,C,F,!1),W!==null&&ge!==null&&sd(N,ge,W,F,!0)}}e:{if(T=E?ja(E):window,C=T.nodeName&&T.nodeName.toLowerCase(),C==="select"||C==="input"&&T.type==="file")var k=Ds;else if(xs(T))if(_s)k=xm;else{k=Tm;var ae=Em}else C=T.nodeName,!C||C.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?E&&Tu(E.elementType)&&(k=Ds):k=Cm;if(k&&(k=k(e,E))){Rs(N,k,n,w);break e}ae&&ae(e,T,E),e==="focusout"&&E&&T.type==="number"&&E.memoizedProps.value!=null&&Eu(T,"number",T.value)}switch(ae=E?ja(E):window,e){case"focusin":(xs(ae)||ae.contentEditable==="true")&&(aa=ae,ju=E,Qa=null);break;case"focusout":Qa=ju=aa=null;break;case"mousedown":Lu=!0;break;case"contextmenu":case"mouseup":case"dragend":Lu=!1,Gs(N,n,w);break;case"selectionchange":if(Dm)break;case"keydown":case"keyup":Gs(N,n,w)}var Q;if(Ou)e:{switch(e){case"compositionstart":var J="onCompositionStart";break e;case"compositionend":J="onCompositionEnd";break e;case"compositionupdate":J="onCompositionUpdate";break e}J=void 0}else na?Ts(e,n)&&(J="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(J="onCompositionStart");J&&(Ss&&n.locale!=="ko"&&(na||J!=="onCompositionStart"?J==="onCompositionEnd"&&na&&(Q=gs()):(nn=w,_u="value"in nn?nn.value:nn.textContent,na=!0)),ae=Li(E,J),0<ae.length&&(J=new vs(J,e,null,n,w),N.push({event:J,listeners:ae}),Q?J.data=Q:(Q=Cs(n),Q!==null&&(J.data=Q)))),(Q=ym?vm(e,n):bm(e,n))&&(J=Li(E,"onBeforeInput"),0<J.length&&(ae=new vs("onBeforeInput","beforeinput",null,n,w),N.push({event:ae,listeners:J}),ae.data=Q)),sg(N,e,E,n,w)}rd(N,t)})}function Sl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Li(e,t){for(var n=t+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=La(e,n),l!=null&&a.unshift(Sl(e,l,i)),l=La(e,t),l!=null&&a.push(Sl(e,l,i))),e.tag===3)return a;e=e.return}return[]}function Da(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sd(e,t,n,a,l){for(var i=t._reactName,r=[];n!==null&&n!==a;){var s=n,m=s.alternate,E=s.stateNode;if(s=s.tag,m!==null&&m===a)break;s!==5&&s!==26&&s!==27||E===null||(m=E,l?(E=La(n,i),E!=null&&r.unshift(Sl(n,E,m))):l||(E=La(n,i),E!=null&&r.push(Sl(n,E,m)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var hg=/\r\n?/g,mg=/\u0000|\uFFFD/g;function cd(e){return(typeof e=="string"?e:""+e).replace(hg,`
`).replace(mg,"")}function fd(e,t){return t=cd(t),cd(e)===t}function Hi(){}function me(e,t,n,a,l,i){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||$n(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&$n(e,""+a);break;case"className":kl(e,"class",a);break;case"tabIndex":kl(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":kl(e,n,a);break;case"style":ds(e,a,i);break;case"data":if(t!=="object"){kl(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Kl(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&me(e,t,"name",l.name,l,null),me(e,t,"formEncType",l.formEncType,l,null),me(e,t,"formMethod",l.formMethod,l,null),me(e,t,"formTarget",l.formTarget,l,null)):(me(e,t,"encType",l.encType,l,null),me(e,t,"method",l.method,l,null),me(e,t,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Kl(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Hi);break;case"onScroll":a!=null&&ie("scroll",e);break;case"onScrollEnd":a!=null&&ie("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Kl(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Xl(e,"popover",a);break;case"xlinkActuate":Bt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Bt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Bt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Bt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Bt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Bt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Xl(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=kh.get(n)||n,Xl(e,n,a))}}function ro(e,t,n,a,l,i){switch(n){case"style":ds(e,a,i);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(n=a.__html,n!=null){if(l.children!=null)throw Error(o(60));e.innerHTML=n}}break;case"children":typeof a=="string"?$n(e,a):(typeof a=="number"||typeof a=="bigint")&&$n(e,""+a);break;case"onScroll":a!=null&&ie("scroll",e);break;case"onScrollEnd":a!=null&&ie("scrollend",e);break;case"onClick":a!=null&&(e.onclick=Hi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ts.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),t=n.slice(2,l?n.length-7:void 0),i=e[We]||null,i=i!=null?i[n]:null,typeof i=="function"&&e.removeEventListener(t,i,l),typeof a=="function")){typeof i!="function"&&i!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,l);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Xl(e,n,a)}}}function Ve(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var a=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var r=n[i];if(r!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:me(e,t,i,r,n,null)}}l&&me(e,t,"srcSet",n.srcSet,n,null),a&&me(e,t,"src",n.src,n,null);return;case"input":ie("invalid",e);var s=i=r=l=null,m=null,E=null;for(a in n)if(n.hasOwnProperty(a)){var w=n[a];if(w!=null)switch(a){case"name":l=w;break;case"type":r=w;break;case"checked":m=w;break;case"defaultChecked":E=w;break;case"value":i=w;break;case"defaultValue":s=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(o(137,t));break;default:me(e,t,a,w,n,null)}}os(e,i,s,m,E,r,l,!1),Zl(e);return;case"select":ie("invalid",e),a=r=i=null;for(l in n)if(n.hasOwnProperty(l)&&(s=n[l],s!=null))switch(l){case"value":i=s;break;case"defaultValue":r=s;break;case"multiple":a=s;default:me(e,t,l,s,n,null)}t=i,n=r,e.multiple=!!a,t!=null?In(e,!!a,t,!1):n!=null&&In(e,!!a,n,!0);return;case"textarea":ie("invalid",e),i=l=a=null;for(r in n)if(n.hasOwnProperty(r)&&(s=n[r],s!=null))switch(r){case"value":a=s;break;case"defaultValue":l=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(o(91));break;default:me(e,t,r,s,n,null)}cs(e,a,l,i),Zl(e);return;case"option":for(m in n)if(n.hasOwnProperty(m)&&(a=n[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:me(e,t,m,a,n,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(a=0;a<bl.length;a++)ie(bl[a],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(E in n)if(n.hasOwnProperty(E)&&(a=n[E],a!=null))switch(E){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:me(e,t,E,a,n,null)}return;default:if(Tu(t)){for(w in n)n.hasOwnProperty(w)&&(a=n[w],a!==void 0&&ro(e,t,w,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null&&me(e,t,s,a,n,null))}function gg(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,r=null,s=null,m=null,E=null,w=null;for(C in n){var N=n[C];if(n.hasOwnProperty(C)&&N!=null)switch(C){case"checked":break;case"value":break;case"defaultValue":m=N;default:a.hasOwnProperty(C)||me(e,t,C,null,a,N)}}for(var T in a){var C=a[T];if(N=n[T],a.hasOwnProperty(T)&&(C!=null||N!=null))switch(T){case"type":i=C;break;case"name":l=C;break;case"checked":E=C;break;case"defaultChecked":w=C;break;case"value":r=C;break;case"defaultValue":s=C;break;case"children":case"dangerouslySetInnerHTML":if(C!=null)throw Error(o(137,t));break;default:C!==N&&me(e,t,T,C,a,N)}}Au(e,r,s,m,E,w,i,l);return;case"select":C=r=s=T=null;for(i in n)if(m=n[i],n.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":C=m;default:a.hasOwnProperty(i)||me(e,t,i,null,a,m)}for(l in a)if(i=a[l],m=n[l],a.hasOwnProperty(l)&&(i!=null||m!=null))switch(l){case"value":T=i;break;case"defaultValue":s=i;break;case"multiple":r=i;default:i!==m&&me(e,t,l,i,a,m)}t=s,n=r,a=C,T!=null?In(e,!!n,T,!1):!!a!=!!n&&(t!=null?In(e,!!n,t,!0):In(e,!!n,n?[]:"",!1));return;case"textarea":C=T=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null&&!a.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:me(e,t,s,null,a,l)}for(r in a)if(l=a[r],i=n[r],a.hasOwnProperty(r)&&(l!=null||i!=null))switch(r){case"value":T=l;break;case"defaultValue":C=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(o(91));break;default:l!==i&&me(e,t,r,l,a,i)}ss(e,T,C);return;case"option":for(var W in n)if(T=n[W],n.hasOwnProperty(W)&&T!=null&&!a.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:me(e,t,W,null,a,T)}for(m in a)if(T=a[m],C=n[m],a.hasOwnProperty(m)&&T!==C&&(T!=null||C!=null))switch(m){case"selected":e.selected=T&&typeof T!="function"&&typeof T!="symbol";break;default:me(e,t,m,T,a,C)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var F in n)T=n[F],n.hasOwnProperty(F)&&T!=null&&!a.hasOwnProperty(F)&&me(e,t,F,null,a,T);for(E in a)if(T=a[E],C=n[E],a.hasOwnProperty(E)&&T!==C&&(T!=null||C!=null))switch(E){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(o(137,t));break;default:me(e,t,E,T,a,C)}return;default:if(Tu(t)){for(var ge in n)T=n[ge],n.hasOwnProperty(ge)&&T!==void 0&&!a.hasOwnProperty(ge)&&ro(e,t,ge,void 0,a,T);for(w in a)T=a[w],C=n[w],!a.hasOwnProperty(w)||T===C||T===void 0&&C===void 0||ro(e,t,w,T,a,C);return}}for(var b in n)T=n[b],n.hasOwnProperty(b)&&T!=null&&!a.hasOwnProperty(b)&&me(e,t,b,null,a,T);for(N in a)T=a[N],C=n[N],!a.hasOwnProperty(N)||T===C||T==null&&C==null||me(e,t,N,T,a,C)}var oo=null,so=null;function qi(e){return e.nodeType===9?e:e.ownerDocument}function dd(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hd(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function co(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var fo=null;function pg(){var e=window.event;return e&&e.type==="popstate"?e===fo?!1:(fo=e,!0):(fo=null,!1)}var md=typeof setTimeout=="function"?setTimeout:void 0,yg=typeof clearTimeout=="function"?clearTimeout:void 0,gd=typeof Promise=="function"?Promise:void 0,vg=typeof queueMicrotask=="function"?queueMicrotask:typeof gd<"u"?function(e){return gd.resolve(null).then(e).catch(bg)}:md;function bg(e){setTimeout(function(){throw e})}function bn(e){return e==="head"}function pd(e,t){var n=t,a=0,l=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(0<a&&8>a){n=a;var r=e.ownerDocument;if(n&1&&Al(r.documentElement),n&2&&Al(r.body),n&4)for(n=r.head,Al(n),r=n.firstChild;r;){var s=r.nextSibling,m=r.nodeName;r[Ga]||m==="SCRIPT"||m==="STYLE"||m==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=s}}if(l===0){e.removeChild(i),wl(t);return}l--}else n==="$"||n==="$?"||n==="$!"?l++:a=n.charCodeAt(0)-48;else a=0;n=i}while(n);wl(t)}function ho(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ho(n),yu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Sg(e,t,n,a){for(;e.nodeType===1;){var l=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ga])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=xt(e.nextSibling),e===null)break}return null}function Ag(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=xt(e.nextSibling),e===null))return null;return e}function mo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Eg(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function xt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var go=null;function yd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function vd(e,t,n){switch(t=qi(n),e){case"html":if(e=t.documentElement,!e)throw Error(o(452));return e;case"head":if(e=t.head,!e)throw Error(o(453));return e;case"body":if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function Al(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);yu(e)}var At=new Map,bd=new Set;function Yi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Jt=q.d;q.d={f:Tg,r:Cg,D:xg,C:Rg,L:Dg,m:_g,X:Mg,S:wg,M:zg};function Tg(){var e=Jt.f(),t=Ui();return e||t}function Cg(e){var t=Fn(e);t!==null&&t.tag===5&&t.type==="form"?Lc(t):Jt.r(e)}var _a=typeof document>"u"?null:document;function Sd(e,t,n){var a=_a;if(a&&typeof t=="string"&&t){var l=mt(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),bd.has(l)||(bd.add(l),e={rel:e,crossOrigin:n,href:t},a.querySelector(l)===null&&(t=a.createElement("link"),Ve(t,"link",e),Be(t),a.head.appendChild(t)))}}function xg(e){Jt.D(e),Sd("dns-prefetch",e,null)}function Rg(e,t){Jt.C(e,t),Sd("preconnect",e,t)}function Dg(e,t,n){Jt.L(e,t,n);var a=_a;if(a&&e&&t){var l='link[rel="preload"][as="'+mt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+mt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+mt(n.imageSizes)+'"]')):l+='[href="'+mt(e)+'"]';var i=l;switch(t){case"style":i=wa(e);break;case"script":i=Ma(e)}At.has(i)||(e=R({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),At.set(i,e),a.querySelector(l)!==null||t==="style"&&a.querySelector(El(i))||t==="script"&&a.querySelector(Tl(i))||(t=a.createElement("link"),Ve(t,"link",e),Be(t),a.head.appendChild(t)))}}function _g(e,t){Jt.m(e,t);var n=_a;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+mt(a)+'"][href="'+mt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ma(e)}if(!At.has(i)&&(e=R({rel:"modulepreload",href:e},t),At.set(i,e),n.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Tl(i)))return}a=n.createElement("link"),Ve(a,"link",e),Be(a),n.head.appendChild(a)}}}function wg(e,t,n){Jt.S(e,t,n);var a=_a;if(a&&e){var l=Jn(a).hoistableStyles,i=wa(e);t=t||"default";var r=l.get(i);if(!r){var s={loading:0,preload:null};if(r=a.querySelector(El(i)))s.loading=5;else{e=R({rel:"stylesheet",href:e,"data-precedence":t},n),(n=At.get(i))&&po(e,n);var m=r=a.createElement("link");Be(m),Ve(m,"link",e),m._p=new Promise(function(E,w){m.onload=E,m.onerror=w}),m.addEventListener("load",function(){s.loading|=1}),m.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Vi(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:s},l.set(i,r)}}}function Mg(e,t){Jt.X(e,t);var n=_a;if(n&&e){var a=Jn(n).hoistableScripts,l=Ma(e),i=a.get(l);i||(i=n.querySelector(Tl(l)),i||(e=R({src:e,async:!0},t),(t=At.get(l))&&yo(e,t),i=n.createElement("script"),Be(i),Ve(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function zg(e,t){Jt.M(e,t);var n=_a;if(n&&e){var a=Jn(n).hoistableScripts,l=Ma(e),i=a.get(l);i||(i=n.querySelector(Tl(l)),i||(e=R({src:e,async:!0,type:"module"},t),(t=At.get(l))&&yo(e,t),i=n.createElement("script"),Be(i),Ve(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Ad(e,t,n,a){var l=(l=ee.current)?Yi(l):null;if(!l)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=wa(n.href),n=Jn(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=wa(n.href);var i=Jn(l).hoistableStyles,r=i.get(e);if(r||(l=l.ownerDocument||l,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,r),(i=l.querySelector(El(e)))&&!i._p&&(r.instance=i,r.state.loading=5),At.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},At.set(e,n),i||Ug(l,e,n,r.state))),t&&a===null)throw Error(o(528,""));return r}if(t&&a!==null)throw Error(o(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ma(n),n=Jn(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function wa(e){return'href="'+mt(e)+'"'}function El(e){return'link[rel="stylesheet"]['+e+"]"}function Ed(e){return R({},e,{"data-precedence":e.precedence,precedence:null})}function Ug(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),Ve(t,"link",n),Be(t),e.head.appendChild(t))}function Ma(e){return'[src="'+mt(e)+'"]'}function Tl(e){return"script[async]"+e}function Td(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+mt(n.href)+'"]');if(a)return t.instance=a,Be(a),a;var l=R({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Be(a),Ve(a,"style",l),Vi(a,n.precedence,e),t.instance=a;case"stylesheet":l=wa(n.href);var i=e.querySelector(El(l));if(i)return t.state.loading|=4,t.instance=i,Be(i),i;a=Ed(n),(l=At.get(l))&&po(a,l),i=(e.ownerDocument||e).createElement("link"),Be(i);var r=i;return r._p=new Promise(function(s,m){r.onload=s,r.onerror=m}),Ve(i,"link",a),t.state.loading|=4,Vi(i,n.precedence,e),t.instance=i;case"script":return i=Ma(n.src),(l=e.querySelector(Tl(i)))?(t.instance=l,Be(l),l):(a=n,(l=At.get(i))&&(a=R({},n),yo(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),Be(l),Ve(l,"link",a),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(o(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Vi(a,n.precedence,e));return t.instance}function Vi(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,r=0;r<a.length;r++){var s=a[r];if(s.dataset.precedence===t)i=s;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function po(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function yo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Xi=null;function Cd(e,t,n){if(Xi===null){var a=new Map,l=Xi=new Map;l.set(n,a)}else l=Xi,a=l.get(n),a||(a=new Map,l.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),l=0;l<n.length;l++){var i=n[l];if(!(i[Ga]||i[Ze]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(t)||"";r=e+r;var s=a.get(r);s?s.push(i):a.set(r,[i])}}return a}function xd(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Og(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Rd(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Cl=null;function Ng(){}function Bg(e,t,n){if(Cl===null)throw Error(o(475));var a=Cl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=wa(n.href),i=e.querySelector(El(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=ki.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=i,Be(i);return}i=e.ownerDocument||e,n=Ed(n),(l=At.get(l))&&po(n,l),i=i.createElement("link"),Be(i);var r=i;r._p=new Promise(function(s,m){r.onload=s,r.onerror=m}),Ve(i,"link",n),t.instance=i}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=ki.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}function Gg(){if(Cl===null)throw Error(o(475));var e=Cl;return e.stylesheets&&e.count===0&&vo(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&vo(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function ki(){if(this.count--,this.count===0){if(this.stylesheets)vo(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Zi=null;function vo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Zi=new Map,t.forEach(jg,e),Zi=null,ki.call(e))}function jg(e,t){if(!(t.state.loading&4)){var n=Zi.get(e);if(n)var a=n.get(null);else{n=new Map,Zi.set(e,n);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var r=l[i];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}l=t.instance,r=l.getAttribute("data-precedence"),i=n.get(r)||a,i===a&&n.set(null,l),n.set(r,l),this.count++,a=ki.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var xl={$$typeof:I,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function Lg(e,t,n,a,l,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=hu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hu(0),this.hiddenUpdates=hu(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Dd(e,t,n,a,l,i,r,s,m,E,w,N){return e=new Lg(e,t,n,r,s,m,E,N),t=1,i===!0&&(t|=24),i=ut(3,null,null,t),e.current=i,i.stateNode=e,t=Iu(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},nr(i),e}function _d(e){return e?(e=ra,e):ra}function wd(e,t,n,a,l,i){l=_d(l),a.context===null?a.context=l:a.pendingContext=l,a=un(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=rn(e,a,t),n!==null&&(ft(n,e,t),tl(n,e,t))}function Md(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function bo(e,t){Md(e,t),(e=e.alternate)&&Md(e,t)}function zd(e){if(e.tag===13){var t=ua(e,67108864);t!==null&&ft(t,e,67108864),bo(e,67108864)}}var Qi=!0;function Hg(e,t,n,a){var l=M.T;M.T=null;var i=q.p;try{q.p=2,So(e,t,n,a)}finally{q.p=i,M.T=l}}function qg(e,t,n,a){var l=M.T;M.T=null;var i=q.p;try{q.p=8,So(e,t,n,a)}finally{q.p=i,M.T=l}}function So(e,t,n,a){if(Qi){var l=Ao(a);if(l===null)uo(e,t,a,Ki,n),Od(e,a);else if(Vg(l,e,t,n,a))a.stopPropagation();else if(Od(e,a),t&4&&-1<Yg.indexOf(e)){for(;l!==null;){var i=Fn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=Dn(i.pendingLanes);if(r!==0){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var m=1<<31-lt(r);s.entanglements[1]|=m,r&=~m}Ot(i),(fe&6)===0&&(Mi=_t()+500,vl(0))}}break;case 13:s=ua(i,2),s!==null&&ft(s,i,2),Ui(),bo(i,2)}if(i=Ao(a),i===null&&uo(e,t,a,Ki,n),i===l)break;l=i}l!==null&&a.stopPropagation()}else uo(e,t,a,null,n)}}function Ao(e){return e=xu(e),Eo(e)}var Ki=null;function Eo(e){if(Ki=null,e=Kn(e),e!==null){var t=g(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=A(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ki=e,null}function Ud(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rh()){case Zo:return 2;case Qo:return 8;case Hl:case Dh:return 32;case Ko:return 268435456;default:return 32}default:return 32}}var To=!1,Sn=null,An=null,En=null,Rl=new Map,Dl=new Map,Tn=[],Yg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Od(e,t){switch(e){case"focusin":case"focusout":Sn=null;break;case"dragenter":case"dragleave":An=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":Rl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dl.delete(t.pointerId)}}function _l(e,t,n,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Fn(t),t!==null&&zd(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Vg(e,t,n,a,l){switch(t){case"focusin":return Sn=_l(Sn,e,t,n,a,l),!0;case"dragenter":return An=_l(An,e,t,n,a,l),!0;case"mouseover":return En=_l(En,e,t,n,a,l),!0;case"pointerover":var i=l.pointerId;return Rl.set(i,_l(Rl.get(i)||null,e,t,n,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Dl.set(i,_l(Dl.get(i)||null,e,t,n,a,l)),!0}return!1}function Nd(e){var t=Kn(e.target);if(t!==null){var n=g(t);if(n!==null){if(t=n.tag,t===13){if(t=A(n),t!==null){e.blockedOn=t,Bh(e.priority,function(){if(n.tag===13){var a=ct();a=mu(a);var l=ua(n,a);l!==null&&ft(l,n,a),bo(n,a)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ao(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Cu=a,n.target.dispatchEvent(a),Cu=null}else return t=Fn(n),t!==null&&zd(t),e.blockedOn=n,!1;t.shift()}return!0}function Bd(e,t,n){Fi(e)&&n.delete(t)}function Xg(){To=!1,Sn!==null&&Fi(Sn)&&(Sn=null),An!==null&&Fi(An)&&(An=null),En!==null&&Fi(En)&&(En=null),Rl.forEach(Bd),Dl.forEach(Bd)}function Ji(e,t){e.blockedOn===t&&(e.blockedOn=null,To||(To=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,Xg)))}var Pi=null;function Gd(e){Pi!==e&&(Pi=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){Pi===e&&(Pi=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],l=e[t+2];if(typeof a!="function"){if(Eo(a||n)===null)continue;break}var i=Fn(n);i!==null&&(e.splice(t,3),t-=3,Ar(i,{pending:!0,data:l,method:n.method,action:a},a,l))}}))}function wl(e){function t(m){return Ji(m,e)}Sn!==null&&Ji(Sn,e),An!==null&&Ji(An,e),En!==null&&Ji(En,e),Rl.forEach(t),Dl.forEach(t);for(var n=0;n<Tn.length;n++){var a=Tn[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Tn.length&&(n=Tn[0],n.blockedOn===null);)Nd(n),n.blockedOn===null&&Tn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var l=n[a],i=n[a+1],r=l[We]||null;if(typeof i=="function")r||Gd(n);else if(r){var s=null;if(i&&i.hasAttribute("formAction")){if(l=i,r=i[We]||null)s=r.formAction;else if(Eo(l)!==null)continue}else s=r.action;typeof s=="function"?n[a+1]=s:(n.splice(a,3),a-=3),Gd(n)}}}function Co(e){this._internalRoot=e}Wi.prototype.render=Co.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));var n=t.current,a=ct();wd(n,a,e,t,null,null)},Wi.prototype.unmount=Co.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;wd(e.current,2,null,e,null,null),Ui(),t[Qn]=null}};function Wi(e){this._internalRoot=e}Wi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Io();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Tn.length&&t!==0&&t<Tn[n].priority;n++);Tn.splice(n,0,e),n===0&&Nd(e)}};var jd=c.version;if(jd!=="19.1.0")throw Error(o(527,jd,"19.1.0"));q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=v(t),e=e!==null?h(e):null,e=e===null?null:e.stateNode,e};var kg={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ii=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ii.isDisabled&&Ii.supportsFiber)try{Oa=Ii.inject(kg),at=Ii}catch{}}return zl.createRoot=function(e,t){if(!d(e))throw Error(o(299));var n=!1,a="",l=Ic,i=$c,r=ef,s=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(s=t.unstable_transitionCallbacks)),t=Dd(e,1,!1,null,null,n,a,l,i,r,s,null),e[Qn]=t.current,io(e),new Co(t)},zl.hydrateRoot=function(e,t,n){if(!d(e))throw Error(o(299));var a=!1,l="",i=Ic,r=$c,s=ef,m=null,E=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(m=n.unstable_transitionCallbacks),n.formState!==void 0&&(E=n.formState)),t=Dd(e,1,!0,t,n??null,a,l,i,r,s,m,E),t.context=_d(null),n=t.current,a=ct(),a=mu(a),l=un(a),l.callback=null,rn(n,l,a),n=a,t.current.lanes=n,Ba(t,n),Ot(t),e[Qn]=t.current,io(e),new Wi(t)},zl.version="19.1.0",zl}var Kd;function ep(){if(Kd)return Ro.exports;Kd=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(c){console.error(c)}}return u(),Ro.exports=$g(),Ro.exports}var tp=ep(),_=Go(),Ul={},Fd;function np(){if(Fd)return Ul;Fd=1,Object.defineProperty(Ul,"__esModule",{value:!0}),Ul.parse=A,Ul.serialize=h;const u=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,c=/^[\u0021-\u003A\u003C-\u007E]*$/,f=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,o=/^[\u0020-\u003A\u003D-\u007E]*$/,d=Object.prototype.toString,g=(()=>{const D=function(){};return D.prototype=Object.create(null),D})();function A(D,j){const G=new g,V=D.length;if(V<2)return G;const Z=(j==null?void 0:j.decode)||R;let L=0;do{const X=D.indexOf("=",L);if(X===-1)break;const I=D.indexOf(";",L),re=I===-1?V:I;if(X>re){L=D.lastIndexOf(";",X-1)+1;continue}const $=x(D,L,X),Me=v(D,X,$),Ce=D.slice($,Me);if(G[Ce]===void 0){let De=x(D,X+1,re),be=v(D,re,De);const Fe=Z(D.slice(De,be));G[Ce]=Fe}L=re+1}while(L<V);return G}function x(D,j,G){do{const V=D.charCodeAt(j);if(V!==32&&V!==9)return j}while(++j<G);return G}function v(D,j,G){for(;j>G;){const V=D.charCodeAt(--j);if(V!==32&&V!==9)return j+1}return G}function h(D,j,G){const V=(G==null?void 0:G.encode)||encodeURIComponent;if(!u.test(D))throw new TypeError(`argument name is invalid: ${D}`);const Z=V(j);if(!c.test(Z))throw new TypeError(`argument val is invalid: ${j}`);let L=D+"="+Z;if(!G)return L;if(G.maxAge!==void 0){if(!Number.isInteger(G.maxAge))throw new TypeError(`option maxAge is invalid: ${G.maxAge}`);L+="; Max-Age="+G.maxAge}if(G.domain){if(!f.test(G.domain))throw new TypeError(`option domain is invalid: ${G.domain}`);L+="; Domain="+G.domain}if(G.path){if(!o.test(G.path))throw new TypeError(`option path is invalid: ${G.path}`);L+="; Path="+G.path}if(G.expires){if(!O(G.expires)||!Number.isFinite(G.expires.valueOf()))throw new TypeError(`option expires is invalid: ${G.expires}`);L+="; Expires="+G.expires.toUTCString()}if(G.httpOnly&&(L+="; HttpOnly"),G.secure&&(L+="; Secure"),G.partitioned&&(L+="; Partitioned"),G.priority)switch(typeof G.priority=="string"?G.priority.toLowerCase():void 0){case"low":L+="; Priority=Low";break;case"medium":L+="; Priority=Medium";break;case"high":L+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${G.priority}`)}if(G.sameSite)switch(typeof G.sameSite=="string"?G.sameSite.toLowerCase():G.sameSite){case!0:case"strict":L+="; SameSite=Strict";break;case"lax":L+="; SameSite=Lax";break;case"none":L+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${G.sameSite}`)}return L}function R(D){if(D.indexOf("%")===-1)return D;try{return decodeURIComponent(D)}catch{return D}}function O(D){return d.call(D)==="[object Date]"}return Ul}np();var Jd="popstate";function ap(u={}){function c(d,g){let{pathname:A="/",search:x="",hash:v=""}=Zn(d.location.hash.substring(1));return!A.startsWith("/")&&!A.startsWith(".")&&(A="/"+A),Oo("",{pathname:A,search:x,hash:v},g.state&&g.state.usr||null,g.state&&g.state.key||"default")}function f(d,g){let A=d.document.querySelector("base"),x="";if(A&&A.getAttribute("href")){let v=d.location.href,h=v.indexOf("#");x=h===-1?v:v.slice(0,h)}return x+"#"+(typeof g=="string"?g:Nl(g))}function o(d,g){Et(d.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(g)})`)}return ip(c,f,o,u)}function Ee(u,c){if(u===!1||u===null||typeof u>"u")throw new Error(c)}function Et(u,c){if(!u){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function lp(){return Math.random().toString(36).substring(2,10)}function Pd(u,c){return{usr:u.state,key:u.key,idx:c}}function Oo(u,c,f=null,o){return{pathname:typeof u=="string"?u:u.pathname,search:"",hash:"",...typeof c=="string"?Zn(c):c,state:f,key:c&&c.key||o||lp()}}function Nl({pathname:u="/",search:c="",hash:f=""}){return c&&c!=="?"&&(u+=c.charAt(0)==="?"?c:"?"+c),f&&f!=="#"&&(u+=f.charAt(0)==="#"?f:"#"+f),u}function Zn(u){let c={};if(u){let f=u.indexOf("#");f>=0&&(c.hash=u.substring(f),u=u.substring(0,f));let o=u.indexOf("?");o>=0&&(c.search=u.substring(o),u=u.substring(0,o)),u&&(c.pathname=u)}return c}function ip(u,c,f,o={}){let{window:d=document.defaultView,v5Compat:g=!1}=o,A=d.history,x="POP",v=null,h=R();h==null&&(h=0,A.replaceState({...A.state,idx:h},""));function R(){return(A.state||{idx:null}).idx}function O(){x="POP";let Z=R(),L=Z==null?null:Z-h;h=Z,v&&v({action:x,location:V.location,delta:L})}function D(Z,L){x="PUSH";let X=Oo(V.location,Z,L);f&&f(X,Z),h=R()+1;let I=Pd(X,h),re=V.createHref(X);try{A.pushState(I,"",re)}catch($){if($ instanceof DOMException&&$.name==="DataCloneError")throw $;d.location.assign(re)}g&&v&&v({action:x,location:V.location,delta:1})}function j(Z,L){x="REPLACE";let X=Oo(V.location,Z,L);f&&f(X,Z),h=R();let I=Pd(X,h),re=V.createHref(X);A.replaceState(I,"",re),g&&v&&v({action:x,location:V.location,delta:0})}function G(Z){return up(Z)}let V={get action(){return x},get location(){return u(d,A)},listen(Z){if(v)throw new Error("A history only accepts one active listener");return d.addEventListener(Jd,O),v=Z,()=>{d.removeEventListener(Jd,O),v=null}},createHref(Z){return c(d,Z)},createURL:G,encodeLocation(Z){let L=G(Z);return{pathname:L.pathname,search:L.search,hash:L.hash}},push:D,replace:j,go(Z){return A.go(Z)}};return V}function up(u,c=!1){let f="http://localhost";typeof window<"u"&&(f=window.location.origin!=="null"?window.location.origin:window.location.href),Ee(f,"No window.location.(origin|href) available to create URL");let o=typeof u=="string"?u:Nl(u);return o=o.replace(/ $/,"%20"),!c&&o.startsWith("//")&&(o=f+o),new URL(o,f)}function ih(u,c,f="/"){return rp(u,c,f,!1)}function rp(u,c,f,o){let d=typeof c=="string"?Zn(c):c,g=It(d.pathname||"/",f);if(g==null)return null;let A=uh(u);op(A);let x=null;for(let v=0;x==null&&v<A.length;++v){let h=bp(g);x=yp(A[v],h,o)}return x}function uh(u,c=[],f=[],o=""){let d=(g,A,x)=>{let v={relativePath:x===void 0?g.path||"":x,caseSensitive:g.caseSensitive===!0,childrenIndex:A,route:g};v.relativePath.startsWith("/")&&(Ee(v.relativePath.startsWith(o),`Absolute route path "${v.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(o.length));let h=Wt([o,v.relativePath]),R=f.concat(v);g.children&&g.children.length>0&&(Ee(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${h}".`),uh(g.children,c,R,h)),!(g.path==null&&!g.index)&&c.push({path:h,score:gp(h,g.index),routesMeta:R})};return u.forEach((g,A)=>{var x;if(g.path===""||!((x=g.path)!=null&&x.includes("?")))d(g,A);else for(let v of rh(g.path))d(g,A,v)}),c}function rh(u){let c=u.split("/");if(c.length===0)return[];let[f,...o]=c,d=f.endsWith("?"),g=f.replace(/\?$/,"");if(o.length===0)return d?[g,""]:[g];let A=rh(o.join("/")),x=[];return x.push(...A.map(v=>v===""?g:[g,v].join("/"))),d&&x.push(...A),x.map(v=>u.startsWith("/")&&v===""?"/":v)}function op(u){u.sort((c,f)=>c.score!==f.score?f.score-c.score:pp(c.routesMeta.map(o=>o.childrenIndex),f.routesMeta.map(o=>o.childrenIndex)))}var sp=/^:[\w-]+$/,cp=3,fp=2,dp=1,hp=10,mp=-2,Wd=u=>u==="*";function gp(u,c){let f=u.split("/"),o=f.length;return f.some(Wd)&&(o+=mp),c&&(o+=fp),f.filter(d=>!Wd(d)).reduce((d,g)=>d+(sp.test(g)?cp:g===""?dp:hp),o)}function pp(u,c){return u.length===c.length&&u.slice(0,-1).every((o,d)=>o===c[d])?u[u.length-1]-c[c.length-1]:0}function yp(u,c,f=!1){let{routesMeta:o}=u,d={},g="/",A=[];for(let x=0;x<o.length;++x){let v=o[x],h=x===o.length-1,R=g==="/"?c:c.slice(g.length)||"/",O=au({path:v.relativePath,caseSensitive:v.caseSensitive,end:h},R),D=v.route;if(!O&&h&&f&&!o[o.length-1].route.index&&(O=au({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},R)),!O)return null;Object.assign(d,O.params),A.push({params:d,pathname:Wt([g,O.pathname]),pathnameBase:Tp(Wt([g,O.pathnameBase])),route:D}),O.pathnameBase!=="/"&&(g=Wt([g,O.pathnameBase]))}return A}function au(u,c){typeof u=="string"&&(u={path:u,caseSensitive:!1,end:!0});let[f,o]=vp(u.path,u.caseSensitive,u.end),d=c.match(f);if(!d)return null;let g=d[0],A=g.replace(/(.)\/+$/,"$1"),x=d.slice(1);return{params:o.reduce((h,{paramName:R,isOptional:O},D)=>{if(R==="*"){let G=x[D]||"";A=g.slice(0,g.length-G.length).replace(/(.)\/+$/,"$1")}const j=x[D];return O&&!j?h[R]=void 0:h[R]=(j||"").replace(/%2F/g,"/"),h},{}),pathname:g,pathnameBase:A,pattern:u}}function vp(u,c=!1,f=!0){Et(u==="*"||!u.endsWith("*")||u.endsWith("/*"),`Route path "${u}" will be treated as if it were "${u.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/,"/*")}".`);let o=[],d="^"+u.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(A,x,v)=>(o.push({paramName:x,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return u.endsWith("*")?(o.push({paramName:"*"}),d+=u==="*"||u==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):f?d+="\\/*$":u!==""&&u!=="/"&&(d+="(?:(?=\\/|$))"),[new RegExp(d,c?void 0:"i"),o]}function bp(u){try{return u.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Et(!1,`The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`),u}}function It(u,c){if(c==="/")return u;if(!u.toLowerCase().startsWith(c.toLowerCase()))return null;let f=c.endsWith("/")?c.length-1:c.length,o=u.charAt(f);return o&&o!=="/"?null:u.slice(f)||"/"}function Sp(u,c="/"){let{pathname:f,search:o="",hash:d=""}=typeof u=="string"?Zn(u):u;return{pathname:f?f.startsWith("/")?f:Ap(f,c):c,search:Cp(o),hash:xp(d)}}function Ap(u,c){let f=c.replace(/\/+$/,"").split("/");return u.split("/").forEach(d=>{d===".."?f.length>1&&f.pop():d!=="."&&f.push(d)}),f.length>1?f.join("/"):"/"}function zo(u,c,f,o){return`Cannot include a '${u}' character in a manually specified \`to.${c}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${f}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ep(u){return u.filter((c,f)=>f===0||c.route.path&&c.route.path.length>0)}function jo(u){let c=Ep(u);return c.map((f,o)=>o===c.length-1?f.pathname:f.pathnameBase)}function Lo(u,c,f,o=!1){let d;typeof u=="string"?d=Zn(u):(d={...u},Ee(!d.pathname||!d.pathname.includes("?"),zo("?","pathname","search",d)),Ee(!d.pathname||!d.pathname.includes("#"),zo("#","pathname","hash",d)),Ee(!d.search||!d.search.includes("#"),zo("#","search","hash",d)));let g=u===""||d.pathname==="",A=g?"/":d.pathname,x;if(A==null)x=f;else{let O=c.length-1;if(!o&&A.startsWith("..")){let D=A.split("/");for(;D[0]==="..";)D.shift(),O-=1;d.pathname=D.join("/")}x=O>=0?c[O]:"/"}let v=Sp(d,x),h=A&&A!=="/"&&A.endsWith("/"),R=(g||A===".")&&f.endsWith("/");return!v.pathname.endsWith("/")&&(h||R)&&(v.pathname+="/"),v}var Wt=u=>u.join("/").replace(/\/\/+/g,"/"),Tp=u=>u.replace(/\/+$/,"").replace(/^\/*/,"/"),Cp=u=>!u||u==="?"?"":u.startsWith("?")?u:"?"+u,xp=u=>!u||u==="#"?"":u.startsWith("#")?u:"#"+u;function Rp(u){return u!=null&&typeof u.status=="number"&&typeof u.statusText=="string"&&typeof u.internal=="boolean"&&"data"in u}var oh=["POST","PUT","PATCH","DELETE"];new Set(oh);var Dp=["GET",...oh];new Set(Dp);var za=_.createContext(null);za.displayName="DataRouter";var iu=_.createContext(null);iu.displayName="DataRouterState";var sh=_.createContext({isTransitioning:!1});sh.displayName="ViewTransition";var _p=_.createContext(new Map);_p.displayName="Fetchers";var wp=_.createContext(null);wp.displayName="Await";var Rt=_.createContext(null);Rt.displayName="Navigation";var Bl=_.createContext(null);Bl.displayName="Location";var Dt=_.createContext({outlet:null,matches:[],isDataRoute:!1});Dt.displayName="Route";var Ho=_.createContext(null);Ho.displayName="RouteError";function Mp(u,{relative:c}={}){Ee(Ua(),"useHref() may be used only in the context of a <Router> component.");let{basename:f,navigator:o}=_.useContext(Rt),{hash:d,pathname:g,search:A}=Gl(u,{relative:c}),x=g;return f!=="/"&&(x=g==="/"?f:Wt([f,g])),o.createHref({pathname:x,search:A,hash:d})}function Ua(){return _.useContext(Bl)!=null}function Nt(){return Ee(Ua(),"useLocation() may be used only in the context of a <Router> component."),_.useContext(Bl).location}var ch="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function fh(u){_.useContext(Rt).static||_.useLayoutEffect(u)}function dh(){let{isDataRoute:u}=_.useContext(Dt);return u?kp():zp()}function zp(){Ee(Ua(),"useNavigate() may be used only in the context of a <Router> component.");let u=_.useContext(za),{basename:c,navigator:f}=_.useContext(Rt),{matches:o}=_.useContext(Dt),{pathname:d}=Nt(),g=JSON.stringify(jo(o)),A=_.useRef(!1);return fh(()=>{A.current=!0}),_.useCallback((v,h={})=>{if(Et(A.current,ch),!A.current)return;if(typeof v=="number"){f.go(v);return}let R=Lo(v,JSON.parse(g),d,h.relative==="path");u==null&&c!=="/"&&(R.pathname=R.pathname==="/"?c:Wt([c,R.pathname])),(h.replace?f.replace:f.push)(R,h.state,h)},[c,f,g,d,u])}_.createContext(null);function Up(){let{matches:u}=_.useContext(Dt),c=u[u.length-1];return c?c.params:{}}function Gl(u,{relative:c}={}){let{matches:f}=_.useContext(Dt),{pathname:o}=Nt(),d=JSON.stringify(jo(f));return _.useMemo(()=>Lo(u,JSON.parse(d),o,c==="path"),[u,d,o,c])}function Op(u,c){return hh(u,c)}function hh(u,c,f,o){var L;Ee(Ua(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:d}=_.useContext(Rt),{matches:g}=_.useContext(Dt),A=g[g.length-1],x=A?A.params:{},v=A?A.pathname:"/",h=A?A.pathnameBase:"/",R=A&&A.route;{let X=R&&R.path||"";mh(v,!R||X.endsWith("*")||X.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${X}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${X}"> to <Route path="${X==="/"?"*":`${X}/*`}">.`)}let O=Nt(),D;if(c){let X=typeof c=="string"?Zn(c):c;Ee(h==="/"||((L=X.pathname)==null?void 0:L.startsWith(h)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${X.pathname}" was given in the \`location\` prop.`),D=X}else D=O;let j=D.pathname||"/",G=j;if(h!=="/"){let X=h.replace(/^\//,"").split("/");G="/"+j.replace(/^\//,"").split("/").slice(X.length).join("/")}let V=ih(u,{pathname:G});Et(R||V!=null,`No routes matched location "${D.pathname}${D.search}${D.hash}" `),Et(V==null||V[V.length-1].route.element!==void 0||V[V.length-1].route.Component!==void 0||V[V.length-1].route.lazy!==void 0,`Matched leaf route at location "${D.pathname}${D.search}${D.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let Z=Lp(V&&V.map(X=>Object.assign({},X,{params:Object.assign({},x,X.params),pathname:Wt([h,d.encodeLocation?d.encodeLocation(X.pathname).pathname:X.pathname]),pathnameBase:X.pathnameBase==="/"?h:Wt([h,d.encodeLocation?d.encodeLocation(X.pathnameBase).pathname:X.pathnameBase])})),g,f,o);return c&&Z?_.createElement(Bl.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...D},navigationType:"POP"}},Z):Z}function Np(){let u=Xp(),c=Rp(u)?`${u.status} ${u.statusText}`:u instanceof Error?u.message:JSON.stringify(u),f=u instanceof Error?u.stack:null,o="rgba(200,200,200, 0.5)",d={padding:"0.5rem",backgroundColor:o},g={padding:"2px 4px",backgroundColor:o},A=null;return console.error("Error handled by React Router default ErrorBoundary:",u),A=_.createElement(_.Fragment,null,_.createElement("p",null,"💿 Hey developer 👋"),_.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",_.createElement("code",{style:g},"ErrorBoundary")," or"," ",_.createElement("code",{style:g},"errorElement")," prop on your route.")),_.createElement(_.Fragment,null,_.createElement("h2",null,"Unexpected Application Error!"),_.createElement("h3",{style:{fontStyle:"italic"}},c),f?_.createElement("pre",{style:d},f):null,A)}var Bp=_.createElement(Np,null),Gp=class extends _.Component{constructor(u){super(u),this.state={location:u.location,revalidation:u.revalidation,error:u.error}}static getDerivedStateFromError(u){return{error:u}}static getDerivedStateFromProps(u,c){return c.location!==u.location||c.revalidation!=="idle"&&u.revalidation==="idle"?{error:u.error,location:u.location,revalidation:u.revalidation}:{error:u.error!==void 0?u.error:c.error,location:c.location,revalidation:u.revalidation||c.revalidation}}componentDidCatch(u,c){console.error("React Router caught the following error during render",u,c)}render(){return this.state.error!==void 0?_.createElement(Dt.Provider,{value:this.props.routeContext},_.createElement(Ho.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function jp({routeContext:u,match:c,children:f}){let o=_.useContext(za);return o&&o.static&&o.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=c.route.id),_.createElement(Dt.Provider,{value:u},f)}function Lp(u,c=[],f=null,o=null){if(u==null){if(!f)return null;if(f.errors)u=f.matches;else if(c.length===0&&!f.initialized&&f.matches.length>0)u=f.matches;else return null}let d=u,g=f==null?void 0:f.errors;if(g!=null){let v=d.findIndex(h=>h.route.id&&(g==null?void 0:g[h.route.id])!==void 0);Ee(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`),d=d.slice(0,Math.min(d.length,v+1))}let A=!1,x=-1;if(f)for(let v=0;v<d.length;v++){let h=d[v];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(x=v),h.route.id){let{loaderData:R,errors:O}=f,D=h.route.loader&&!R.hasOwnProperty(h.route.id)&&(!O||O[h.route.id]===void 0);if(h.route.lazy||D){A=!0,x>=0?d=d.slice(0,x+1):d=[d[0]];break}}}return d.reduceRight((v,h,R)=>{let O,D=!1,j=null,G=null;f&&(O=g&&h.route.id?g[h.route.id]:void 0,j=h.route.errorElement||Bp,A&&(x<0&&R===0?(mh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),D=!0,G=null):x===R&&(D=!0,G=h.route.hydrateFallbackElement||null)));let V=c.concat(d.slice(0,R+1)),Z=()=>{let L;return O?L=j:D?L=G:h.route.Component?L=_.createElement(h.route.Component,null):h.route.element?L=h.route.element:L=v,_.createElement(jp,{match:h,routeContext:{outlet:v,matches:V,isDataRoute:f!=null},children:L})};return f&&(h.route.ErrorBoundary||h.route.errorElement||R===0)?_.createElement(Gp,{location:f.location,revalidation:f.revalidation,component:j,error:O,children:Z(),routeContext:{outlet:null,matches:V,isDataRoute:!0}}):Z()},null)}function qo(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Hp(u){let c=_.useContext(za);return Ee(c,qo(u)),c}function qp(u){let c=_.useContext(iu);return Ee(c,qo(u)),c}function Yp(u){let c=_.useContext(Dt);return Ee(c,qo(u)),c}function Yo(u){let c=Yp(u),f=c.matches[c.matches.length-1];return Ee(f.route.id,`${u} can only be used on routes that contain a unique "id"`),f.route.id}function Vp(){return Yo("useRouteId")}function Xp(){var o;let u=_.useContext(Ho),c=qp("useRouteError"),f=Yo("useRouteError");return u!==void 0?u:(o=c.errors)==null?void 0:o[f]}function kp(){let{router:u}=Hp("useNavigate"),c=Yo("useNavigate"),f=_.useRef(!1);return fh(()=>{f.current=!0}),_.useCallback(async(d,g={})=>{Et(f.current,ch),f.current&&(typeof d=="number"?u.navigate(d):await u.navigate(d,{fromRouteId:c,...g}))},[u,c])}var Id={};function mh(u,c,f){!c&&!Id[u]&&(Id[u]=!0,Et(!1,f))}_.memo(Zp);function Zp({routes:u,future:c,state:f}){return hh(u,void 0,f,c)}function Zv({to:u,replace:c,state:f,relative:o}){Ee(Ua(),"<Navigate> may be used only in the context of a <Router> component.");let{static:d}=_.useContext(Rt);Et(!d,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:g}=_.useContext(Dt),{pathname:A}=Nt(),x=dh(),v=Lo(u,jo(g),A,o==="path"),h=JSON.stringify(v);return _.useEffect(()=>{x(JSON.parse(h),{replace:c,state:f,relative:o})},[x,h,o,c,f]),null}function Pt(u){Ee(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Qp({basename:u="/",children:c=null,location:f,navigationType:o="POP",navigator:d,static:g=!1}){Ee(!Ua(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let A=u.replace(/^\/*/,"/"),x=_.useMemo(()=>({basename:A,navigator:d,static:g,future:{}}),[A,d,g]);typeof f=="string"&&(f=Zn(f));let{pathname:v="/",search:h="",hash:R="",state:O=null,key:D="default"}=f,j=_.useMemo(()=>{let G=It(v,A);return G==null?null:{location:{pathname:G,search:h,hash:R,state:O,key:D},navigationType:o}},[A,v,h,R,O,D,o]);return Et(j!=null,`<Router basename="${A}"> is not able to match the URL "${v}${h}${R}" because it does not start with the basename, so the <Router> won't render anything.`),j==null?null:_.createElement(Rt.Provider,{value:x},_.createElement(Bl.Provider,{children:c,value:j}))}function Kp({children:u,location:c}){return Op(No(u),c)}function No(u,c=[]){let f=[];return _.Children.forEach(u,(o,d)=>{if(!_.isValidElement(o))return;let g=[...c,d];if(o.type===_.Fragment){f.push.apply(f,No(o.props.children,g));return}Ee(o.type===Pt,`[${typeof o.type=="string"?o.type:o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ee(!o.props.index||!o.props.children,"An index route cannot have child routes.");let A={id:o.props.id||g.join("-"),caseSensitive:o.props.caseSensitive,element:o.props.element,Component:o.props.Component,index:o.props.index,path:o.props.path,loader:o.props.loader,action:o.props.action,hydrateFallbackElement:o.props.hydrateFallbackElement,HydrateFallback:o.props.HydrateFallback,errorElement:o.props.errorElement,ErrorBoundary:o.props.ErrorBoundary,hasErrorBoundary:o.props.hasErrorBoundary===!0||o.props.ErrorBoundary!=null||o.props.errorElement!=null,shouldRevalidate:o.props.shouldRevalidate,handle:o.props.handle,lazy:o.props.lazy};o.props.children&&(A.children=No(o.props.children,g)),f.push(A)}),f}var eu="get",tu="application/x-www-form-urlencoded";function uu(u){return u!=null&&typeof u.tagName=="string"}function Fp(u){return uu(u)&&u.tagName.toLowerCase()==="button"}function Jp(u){return uu(u)&&u.tagName.toLowerCase()==="form"}function Pp(u){return uu(u)&&u.tagName.toLowerCase()==="input"}function Wp(u){return!!(u.metaKey||u.altKey||u.ctrlKey||u.shiftKey)}function Ip(u,c){return u.button===0&&(!c||c==="_self")&&!Wp(u)}var $i=null;function $p(){if($i===null)try{new FormData(document.createElement("form"),0),$i=!1}catch{$i=!0}return $i}var ey=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Uo(u){return u!=null&&!ey.has(u)?(Et(!1,`"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${tu}"`),null):u}function ty(u,c){let f,o,d,g,A;if(Jp(u)){let x=u.getAttribute("action");o=x?It(x,c):null,f=u.getAttribute("method")||eu,d=Uo(u.getAttribute("enctype"))||tu,g=new FormData(u)}else if(Fp(u)||Pp(u)&&(u.type==="submit"||u.type==="image")){let x=u.form;if(x==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=u.getAttribute("formaction")||x.getAttribute("action");if(o=v?It(v,c):null,f=u.getAttribute("formmethod")||x.getAttribute("method")||eu,d=Uo(u.getAttribute("formenctype"))||Uo(x.getAttribute("enctype"))||tu,g=new FormData(x,u),!$p()){let{name:h,type:R,value:O}=u;if(R==="image"){let D=h?`${h}.`:"";g.append(`${D}x`,"0"),g.append(`${D}y`,"0")}else h&&g.append(h,O)}}else{if(uu(u))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');f=eu,o=null,d=tu,A=u}return g&&d==="text/plain"&&(A=g,g=void 0),{action:o,method:f.toLowerCase(),encType:d,formData:g,body:A}}function Vo(u,c){if(u===!1||u===null||typeof u>"u")throw new Error(c)}async function ny(u,c){if(u.id in c)return c[u.id];try{let f=await import(u.module);return c[u.id]=f,f}catch(f){return console.error(`Error loading route module \`${u.module}\`, reloading page...`),console.error(f),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function ay(u){return u==null?!1:u.href==null?u.rel==="preload"&&typeof u.imageSrcSet=="string"&&typeof u.imageSizes=="string":typeof u.rel=="string"&&typeof u.href=="string"}async function ly(u,c,f){let o=await Promise.all(u.map(async d=>{let g=c.routes[d.route.id];if(g){let A=await ny(g,f);return A.links?A.links():[]}return[]}));return oy(o.flat(1).filter(ay).filter(d=>d.rel==="stylesheet"||d.rel==="preload").map(d=>d.rel==="stylesheet"?{...d,rel:"prefetch",as:"style"}:{...d,rel:"prefetch"}))}function $d(u,c,f,o,d,g){let A=(v,h)=>f[h]?v.route.id!==f[h].route.id:!0,x=(v,h)=>{var R;return f[h].pathname!==v.pathname||((R=f[h].route.path)==null?void 0:R.endsWith("*"))&&f[h].params["*"]!==v.params["*"]};return g==="assets"?c.filter((v,h)=>A(v,h)||x(v,h)):g==="data"?c.filter((v,h)=>{var O;let R=o.routes[v.route.id];if(!R||!R.hasLoader)return!1;if(A(v,h)||x(v,h))return!0;if(v.route.shouldRevalidate){let D=v.route.shouldRevalidate({currentUrl:new URL(d.pathname+d.search+d.hash,window.origin),currentParams:((O=f[0])==null?void 0:O.params)||{},nextUrl:new URL(u,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof D=="boolean")return D}return!0}):[]}function iy(u,c,{includeHydrateFallback:f}={}){return uy(u.map(o=>{let d=c.routes[o.route.id];if(!d)return[];let g=[d.module];return d.clientActionModule&&(g=g.concat(d.clientActionModule)),d.clientLoaderModule&&(g=g.concat(d.clientLoaderModule)),f&&d.hydrateFallbackModule&&(g=g.concat(d.hydrateFallbackModule)),d.imports&&(g=g.concat(d.imports)),g}).flat(1))}function uy(u){return[...new Set(u)]}function ry(u){let c={},f=Object.keys(u).sort();for(let o of f)c[o]=u[o];return c}function oy(u,c){let f=new Set;return new Set(c),u.reduce((o,d)=>{let g=JSON.stringify(ry(d));return f.has(g)||(f.add(g),o.push({key:g,link:d})),o},[])}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var sy=new Set([100,101,204,205]);function cy(u,c){let f=typeof u=="string"?new URL(u,typeof window>"u"?"server://singlefetch/":window.location.origin):u;return f.pathname==="/"?f.pathname="_root.data":c&&It(f.pathname,c)==="/"?f.pathname=`${c.replace(/\/$/,"")}/_root.data`:f.pathname=`${f.pathname.replace(/\/$/,"")}.data`,f}function gh(){let u=_.useContext(za);return Vo(u,"You must render this element inside a <DataRouterContext.Provider> element"),u}function fy(){let u=_.useContext(iu);return Vo(u,"You must render this element inside a <DataRouterStateContext.Provider> element"),u}var Xo=_.createContext(void 0);Xo.displayName="FrameworkContext";function ph(){let u=_.useContext(Xo);return Vo(u,"You must render this element inside a <HydratedRouter> element"),u}function dy(u,c){let f=_.useContext(Xo),[o,d]=_.useState(!1),[g,A]=_.useState(!1),{onFocus:x,onBlur:v,onMouseEnter:h,onMouseLeave:R,onTouchStart:O}=c,D=_.useRef(null);_.useEffect(()=>{if(u==="render"&&A(!0),u==="viewport"){let V=L=>{L.forEach(X=>{A(X.isIntersecting)})},Z=new IntersectionObserver(V,{threshold:.5});return D.current&&Z.observe(D.current),()=>{Z.disconnect()}}},[u]),_.useEffect(()=>{if(o){let V=setTimeout(()=>{A(!0)},100);return()=>{clearTimeout(V)}}},[o]);let j=()=>{d(!0)},G=()=>{d(!1),A(!1)};return f?u!=="intent"?[g,D,{}]:[g,D,{onFocus:Ol(x,j),onBlur:Ol(v,G),onMouseEnter:Ol(h,j),onMouseLeave:Ol(R,G),onTouchStart:Ol(O,j)}]:[!1,D,{}]}function Ol(u,c){return f=>{u&&u(f),f.defaultPrevented||c(f)}}function hy({page:u,...c}){let{router:f}=gh(),o=_.useMemo(()=>ih(f.routes,u,f.basename),[f.routes,u,f.basename]);return o?_.createElement(gy,{page:u,matches:o,...c}):null}function my(u){let{manifest:c,routeModules:f}=ph(),[o,d]=_.useState([]);return _.useEffect(()=>{let g=!1;return ly(u,c,f).then(A=>{g||d(A)}),()=>{g=!0}},[u,c,f]),o}function gy({page:u,matches:c,...f}){let o=Nt(),{manifest:d,routeModules:g}=ph(),{basename:A}=gh(),{loaderData:x,matches:v}=fy(),h=_.useMemo(()=>$d(u,c,v,d,o,"data"),[u,c,v,d,o]),R=_.useMemo(()=>$d(u,c,v,d,o,"assets"),[u,c,v,d,o]),O=_.useMemo(()=>{if(u===o.pathname+o.search+o.hash)return[];let G=new Set,V=!1;if(c.forEach(L=>{var I;let X=d.routes[L.route.id];!X||!X.hasLoader||(!h.some(re=>re.route.id===L.route.id)&&L.route.id in x&&((I=g[L.route.id])!=null&&I.shouldRevalidate)||X.hasClientLoader?V=!0:G.add(L.route.id))}),G.size===0)return[];let Z=cy(u,A);return V&&G.size>0&&Z.searchParams.set("_routes",c.filter(L=>G.has(L.route.id)).map(L=>L.route.id).join(",")),[Z.pathname+Z.search]},[A,x,o,d,h,c,u,g]),D=_.useMemo(()=>iy(R,d),[R,d]),j=my(R);return _.createElement(_.Fragment,null,O.map(G=>_.createElement("link",{key:G,rel:"prefetch",as:"fetch",href:G,...f})),D.map(G=>_.createElement("link",{key:G,rel:"modulepreload",href:G,...f})),j.map(({key:G,link:V})=>_.createElement("link",{key:G,...V})))}function py(...u){return c=>{u.forEach(f=>{typeof f=="function"?f(c):f!=null&&(f.current=c)})}}var yh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{yh&&(window.__reactRouterVersion="7.6.2")}catch{}function yy({basename:u,children:c,window:f}){let o=_.useRef();o.current==null&&(o.current=ap({window:f,v5Compat:!0}));let d=o.current,[g,A]=_.useState({action:d.action,location:d.location}),x=_.useCallback(v=>{_.startTransition(()=>A(v))},[A]);return _.useLayoutEffect(()=>d.listen(x),[d,x]),_.createElement(Qp,{basename:u,children:c,location:g.location,navigationType:g.action,navigator:d})}var vh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Pe=_.forwardRef(function({onClick:c,discover:f="render",prefetch:o="none",relative:d,reloadDocument:g,replace:A,state:x,target:v,to:h,preventScrollReset:R,viewTransition:O,...D},j){let{basename:G}=_.useContext(Rt),V=typeof h=="string"&&vh.test(h),Z,L=!1;if(typeof h=="string"&&V&&(Z=h,yh))try{let be=new URL(window.location.href),Fe=h.startsWith("//")?new URL(be.protocol+h):new URL(h),dt=It(Fe.pathname,G);Fe.origin===be.origin&&dt!=null?h=dt+Fe.search+Fe.hash:L=!0}catch{Et(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let X=Mp(h,{relative:d}),[I,re,$]=dy(o,D),Me=Sy(h,{replace:A,state:x,target:v,preventScrollReset:R,relative:d,viewTransition:O});function Ce(be){c&&c(be),be.defaultPrevented||Me(be)}let De=_.createElement("a",{...D,...$,href:Z||X,onClick:L||g?c:Ce,ref:py(j,re),target:v,"data-discover":!V&&f==="render"?"true":void 0});return I&&!V?_.createElement(_.Fragment,null,De,_.createElement(hy,{page:X})):De});Pe.displayName="Link";var bh=_.forwardRef(function({"aria-current":c="page",caseSensitive:f=!1,className:o="",end:d=!1,style:g,to:A,viewTransition:x,children:v,...h},R){let O=Gl(A,{relative:h.relative}),D=Nt(),j=_.useContext(iu),{navigator:G,basename:V}=_.useContext(Rt),Z=j!=null&&xy(O)&&x===!0,L=G.encodeLocation?G.encodeLocation(O).pathname:O.pathname,X=D.pathname,I=j&&j.navigation&&j.navigation.location?j.navigation.location.pathname:null;f||(X=X.toLowerCase(),I=I?I.toLowerCase():null,L=L.toLowerCase()),I&&V&&(I=It(I,V)||I);const re=L!=="/"&&L.endsWith("/")?L.length-1:L.length;let $=X===L||!d&&X.startsWith(L)&&X.charAt(re)==="/",Me=I!=null&&(I===L||!d&&I.startsWith(L)&&I.charAt(L.length)==="/"),Ce={isActive:$,isPending:Me,isTransitioning:Z},De=$?c:void 0,be;typeof o=="function"?be=o(Ce):be=[o,$?"active":null,Me?"pending":null,Z?"transitioning":null].filter(Boolean).join(" ");let Fe=typeof g=="function"?g(Ce):g;return _.createElement(Pe,{...h,"aria-current":De,className:be,ref:R,style:Fe,to:A,viewTransition:x},typeof v=="function"?v(Ce):v)});bh.displayName="NavLink";var vy=_.forwardRef(({discover:u="render",fetcherKey:c,navigate:f,reloadDocument:o,replace:d,state:g,method:A=eu,action:x,onSubmit:v,relative:h,preventScrollReset:R,viewTransition:O,...D},j)=>{let G=Ty(),V=Cy(x,{relative:h}),Z=A.toLowerCase()==="get"?"get":"post",L=typeof x=="string"&&vh.test(x),X=I=>{if(v&&v(I),I.defaultPrevented)return;I.preventDefault();let re=I.nativeEvent.submitter,$=(re==null?void 0:re.getAttribute("formmethod"))||A;G(re||I.currentTarget,{fetcherKey:c,method:$,navigate:f,replace:d,state:g,relative:h,preventScrollReset:R,viewTransition:O})};return _.createElement("form",{ref:j,method:Z,action:V,onSubmit:o?v:X,...D,"data-discover":!L&&u==="render"?"true":void 0})});vy.displayName="Form";function by(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Sh(u){let c=_.useContext(za);return Ee(c,by(u)),c}function Sy(u,{target:c,replace:f,state:o,preventScrollReset:d,relative:g,viewTransition:A}={}){let x=dh(),v=Nt(),h=Gl(u,{relative:g});return _.useCallback(R=>{if(Ip(R,c)){R.preventDefault();let O=f!==void 0?f:Nl(v)===Nl(h);x(u,{replace:O,state:o,preventScrollReset:d,relative:g,viewTransition:A})}},[v,x,h,f,o,c,u,d,g,A])}var Ay=0,Ey=()=>`__${String(++Ay)}__`;function Ty(){let{router:u}=Sh("useSubmit"),{basename:c}=_.useContext(Rt),f=Vp();return _.useCallback(async(o,d={})=>{let{action:g,method:A,encType:x,formData:v,body:h}=ty(o,c);if(d.navigate===!1){let R=d.fetcherKey||Ey();await u.fetch(R,f,d.action||g,{preventScrollReset:d.preventScrollReset,formData:v,body:h,formMethod:d.method||A,formEncType:d.encType||x,flushSync:d.flushSync})}else await u.navigate(d.action||g,{preventScrollReset:d.preventScrollReset,formData:v,body:h,formMethod:d.method||A,formEncType:d.encType||x,replace:d.replace,state:d.state,fromRouteId:f,flushSync:d.flushSync,viewTransition:d.viewTransition})},[u,c,f])}function Cy(u,{relative:c}={}){let{basename:f}=_.useContext(Rt),o=_.useContext(Dt);Ee(o,"useFormAction must be used inside a RouteContext");let[d]=o.matches.slice(-1),g={...Gl(u||".",{relative:c})},A=Nt();if(u==null){g.search=A.search;let x=new URLSearchParams(g.search),v=x.getAll("index");if(v.some(R=>R==="")){x.delete("index"),v.filter(O=>O).forEach(O=>x.append("index",O));let R=x.toString();g.search=R?`?${R}`:""}}return(!u||u===".")&&d.route.index&&(g.search=g.search?g.search.replace(/^\?/,"?index&"):"?index"),f!=="/"&&(g.pathname=g.pathname==="/"?f:Wt([f,g.pathname])),Nl(g)}function xy(u,c={}){let f=_.useContext(sh);Ee(f!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:o}=Sh("useViewTransitionState"),d=Gl(u,{relative:c.relative});if(!f.isTransitioning)return!1;let g=It(f.currentLocation.pathname,o)||f.currentLocation.pathname,A=It(f.nextLocation.pathname,o)||f.nextLocation.pathname;return au(d.pathname,A)!=null||au(d.pathname,g)!=null}[...sy];const Ry="modulepreload",Dy=function(u){return"/GhillieStudios/"+u},eh={},_y=function(c,f,o){let d=Promise.resolve();if(f&&f.length>0){let A=function(h){return Promise.all(h.map(R=>Promise.resolve(R).then(O=>({status:"fulfilled",value:O}),O=>({status:"rejected",reason:O}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),v=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));d=A(f.map(h=>{if(h=Dy(h),h in eh)return;eh[h]=!0;const R=h.endsWith(".css"),O=R?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${O}`))return;const D=document.createElement("link");if(D.rel=R?"stylesheet":Ry,R||(D.as="script"),D.crossOrigin="",D.href=h,v&&D.setAttribute("nonce",v),document.head.appendChild(D),R)return new Promise((j,G)=>{D.addEventListener("load",j),D.addEventListener("error",()=>G(new Error(`Unable to preload CSS for ${h}`)))})}))}function g(A){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=A,window.dispatchEvent(x),!x.defaultPrevented)throw A}return d.then(A=>{for(const x of A||[])x.status==="rejected"&&g(x.reason);return c().catch(g)})};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),My=u=>u.replace(/^([A-Z])|[\s-_]+(\w)/g,(c,f,o)=>o?o.toUpperCase():f.toLowerCase()),th=u=>{const c=My(u);return c.charAt(0).toUpperCase()+c.slice(1)},Ah=(...u)=>u.filter((c,f,o)=>!!c&&c.trim()!==""&&o.indexOf(c)===f).join(" ").trim(),zy=u=>{for(const c in u)if(c.startsWith("aria-")||c==="role"||c==="title")return!0};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=_.forwardRef(({color:u="currentColor",size:c=24,strokeWidth:f=2,absoluteStrokeWidth:o,className:d="",children:g,iconNode:A,...x},v)=>_.createElement("svg",{ref:v,...Uy,width:c,height:c,stroke:u,strokeWidth:o?Number(f)*24/Number(c):f,className:Ah("lucide",d),...!g&&!zy(x)&&{"aria-hidden":"true"},...x},[...A.map(([h,R])=>_.createElement(h,R)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=(u,c)=>{const f=_.forwardRef(({className:o,...d},g)=>_.createElement(Oy,{ref:g,iconNode:c,className:Ah(`lucide-${wy(th(u))}`,`lucide-${u}`,o),...d}));return f.displayName=th(u),f};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],nu=He("arrow-right",Ny);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],ru=He("arrow-up-right",By);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],nh=He("book-open",Gy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],Ly=He("boxes",jy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]],qy=He("bug",Hy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Vy=He("camera",Yy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],ky=He("grid-3x3",Xy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]],Qy=He("hand",Zy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Fy=He("layers",Ky);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=[["path",{d:"m12 15 4 4",key:"lnac28"}],["path",{d:"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z",key:"nlhkjb"}],["path",{d:"m5 8 4 4",key:"j6kj7e"}]],Py=He("magnet",Jy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Iy=He("mail",Wy);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],ev=He("menu",$y);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=[["path",{d:"M5 3v16h16",key:"1mqmf9"}],["path",{d:"m5 19 6-6",key:"jh6hbb"}],["path",{d:"m2 6 3-3 3 3",key:"tkyvxa"}],["path",{d:"m18 16 3 3-3 3",key:"1d4glt"}]],nv=He("move-3d",tv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]],lv=He("scan-line",av);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],uv=He("search",iv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]],ov=He("type",rv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],cv=He("waves",sv);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],dv=He("x",fv),hv=`# AutoSnapEditor Plugin – Changelog\r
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
`,mv=`# AutoSnapEditor Plugin\r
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
`,gv=`# AutoSnap – Editor Plugin\r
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
`,pv=`# AutoSnapRuntime Changelog\r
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
`,yv=`# AutoSnap – Runtime\r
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
`,vv=`# AutoSnap – Runtime\r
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
`,bv=`# Frequently asked questions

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
`,Sv=`# Debug Function Library – Runtime Debug Toolkit\r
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
`,Av=`# FastNoiseLite – Function Library\r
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
`,Ev=`# Name Generator Pro – Runtime Name Generation for Unreal Engine\r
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
`,Tv=`# Trace Function Library – Advanced Tracing Plugin\r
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
`,Cv=`# GlideCam – Changelog\r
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
`,xv=`# GlideCam – Lite RTS Camera System\r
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
`,Rv=`# GlideCam – Lightweight RTS Camera Plugin\r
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
`,Dv=`# Installation Guide\r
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
`,_v=`# Modular Interactions – Changelog\r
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
`,wv=`# Modular Interactions Plugin\r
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
`,Mv=`# Modular Interactions\r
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
`,zv=`# RTSCamPro – Changelog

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
`,Uv=`# RTSCamPro – Premium RTS Camera System\r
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
`,Ov=`# RTSCamPro – Premium RTS Camera Plugin\r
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
`,Nv=`Changelog\r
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
`,Bv=`# Texture Atlas Builder\r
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
`,Gv=`# Texture Atlas Builder\r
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
`,jv=[["AutoSnapRuntime","AutoSnap Runtime","Gameplay",Py,"Snap actors to a grid and constrain movement along selected axes during play."],["AutoSnapEditor","AutoSnap Editor","Editor",ky,"Align actors in the level editor with configurable snapping rules."],["RTSCamPro","RTSCamPro","Cameras",Vy,"Pan, zoom and save camera positions in top-down strategy games.","5.3–5.5"],["ModularInteractions","Modular Interactions","Gameplay",Qy,"Connect interactive actors to prompts, menus and player input."],["TextureAtlasBuilder","Texture Atlas Builder","Editor",Fy,"Combine individual textures into an atlas inside the editor."],["GlideCam","GlideCam Lite","Cameras",nv,"Add smooth movement and zoom to a Blueprint strategy camera.","5.3–5.5"],["NameGeneratorPro","Name Generator Pro","Libraries",ov,"Generate names from custom sets of prefixes, roots and suffixes."],["DebugFunctionLibrary","Debug Function Library","Libraries",qy,"Display runtime debug information from Blueprints.","5.3–5.5"],["TraceFunctionLibrary","Trace Function Library","Libraries",lv,"Run line traces and shape sweeps from Blueprint nodes.","5.4–5.6"],["FastNoiseLiteFunctionLibrary","FastNoiseLite Function Library","Libraries",cv,"Sample 2D and 3D procedural noise in Blueprints.","5.4–5.6"]].map(([u,c,f,o,d,g="5.3–5.6"])=>({id:u,name:c,category:f,Icon:o,summary:d,engine:g,retired:!0,thumbnail:["AutoSnapRuntime","RTSCamPro","ModularInteractions"].includes(u)?"/GhillieStudios/ProjectShowcase/"+u+".png":null})),Lv=[],ou=[...Lv,...jv],Hv=Object.assign({"./guides/AutoSnapEditor/AutoSnapEditor---Changelog.md":hv,"./guides/AutoSnapEditor/AutoSnapEditor---Docs.md":mv,"./guides/AutoSnapEditor/AutoSnapEditor---Overview.md":gv,"./guides/AutoSnapRuntime/AutoSnapRuntime---Changelog.md":pv,"./guides/AutoSnapRuntime/AutoSnapRuntime---Docs.md":yv,"./guides/AutoSnapRuntime/AutoSnapRuntime---Overview.md":vv,"./guides/FAQ.md":bv,"./guides/FunctionLibraries/DebugFunctionLibrary---Docs.md":Sv,"./guides/FunctionLibraries/FastNoiseLiteFunctionLibrary---Docs.md":Av,"./guides/FunctionLibraries/NameGeneratorPro---Docs.md":Ev,"./guides/FunctionLibraries/TraceFunctionLibrary---Docs.md":Tv,"./guides/GlideCam/GlideCam---Changelog.md":Cv,"./guides/GlideCam/GlideCam---Docs.md":xv,"./guides/GlideCam/GlideCam---Overview.md":Rv,"./guides/Installation.md":Dv,"./guides/ModularInteractions/ModularInteractions---Changelog.md":_v,"./guides/ModularInteractions/ModularInteractions---Docs.md":wv,"./guides/ModularInteractions/ModularInteractions---Overview.md":Mv,"./guides/RTSCamPro/RTSCamPro---Changelog.md":zv,"./guides/RTSCamPro/RTSCamPro---Docs.md":Uv,"./guides/RTSCamPro/RTSCamPro---Overview.md":Ov,"./guides/TextureAtlasBuilder/TextureAtlasBuilder---Changelog.md":Nv,"./guides/TextureAtlasBuilder/TextureAtlasBuilder---Docs.md":Bv,"./guides/TextureAtlasBuilder/TextureAtlasBuilder---Overview.md":Gv}),ko=Object.entries(Hv).map(([u,c])=>{const f=u.slice(9,-3),[o,d]=f.split("/").pop().split("---"),g=ou.find(v=>v.id===o),A=g?g.name+" · "+(d==="Docs"?"Guide":d):o==="FAQ"?o:"Installation",x=f.includes("/")?f.replace("/","---"):"Docs---"+f;return{slug:x,body:c,plugin:g,kind:d,title:A,url:"/docs/md/"+x}}),Bo=(u,c="Docs")=>ko.find(f=>f.plugin===u&&f.kind===c),ah=_.lazy(()=>_y(()=>import("./Reader-Bfe_EX_t.js"),__vite__mapDeps([0,1]))),lu={"/plugins":"Plugins","/docs":"Documentation","/changelogs":"Changelogs","/about":"About"};function Eh(){return U.jsxs(Pe,{className:"brand",to:"/",children:[U.jsx("img",{width:"36",height:"40",src:"/GhillieStudios/StudioLogo.png",alt:""}),"Ghillie Studios"]})}function qv(){const{pathname:u}=Nt(),[c,f]=_.useState(!1);return U.jsx("header",{onKeyDown:o=>{o.key==="Escape"&&f(!1)},children:U.jsxs("div",{className:"wrap bar",onClick:o=>{o.target.closest("a")&&f(!1)},children:[U.jsx(Eh,{}),U.jsx("nav",{className:c?"open":"",children:Object.entries(lu).map(([o,d])=>U.jsx(bh,{to:o,className:({isActive:g})=>g||o==="/plugins"&&u==="/"?"active":"",children:d},o))}),U.jsxs(Pe,{className:"btn small",to:"/support",children:["Get support ",U.jsx(ru,{})]}),U.jsx("button",{className:"menu","aria-expanded":c,"aria-label":"Toggle navigation",onClick:()=>f(!c),children:c?U.jsx(dv,{}):U.jsx(ev,{})})]})})}function jl({title:u,lead:c,children:f}){return U.jsxs("section",{className:"wrap page",children:[U.jsx("h1",{children:u}),c&&U.jsx("p",{className:"lead",children:c}),f]})}function Yv({query:u,setQuery:c,options:f,filter:o,setFilter:d,label:g}){return U.jsxs("div",{className:"filters",children:[U.jsxs("label",{children:[U.jsx(uv,{}),U.jsx("input",{type:"search",placeholder:"Search "+g,"aria-label":"Search "+g,value:u,onChange:A=>c(A.target.value)})]}),U.jsx("select",{"aria-label":"Filter results",value:o,onChange:A=>d(A.target.value),children:f.map(A=>U.jsx("option",{children:A==="All"?g==="plugins"?"All categories":"All plugins":A},A))})]})}function lh({type:u}){const[c,f]=_.useState(""),[o,d]=_.useState("All"),g=u==="/plugins",A=u==="/changelogs",x=g?ou:ko.filter(O=>A?O.kind==="Changelog":O.kind!=="Changelog"),v=O=>{var D;return g?O.category:((D=O.plugin)==null?void 0:D.name)||"Getting started"},h=x.filter(O=>(o==="All"||v(O)===o)&&[O.name,O.title,O.summary,O.body,O.engine,v(O)].join(" ").toLowerCase().includes(c.trim().toLowerCase())),R=g?U.jsxs(U.Fragment,{children:["Ghillie Studios is an independent team building editor tools, Blueprint libraries and gameplay systems."," ",U.jsxs(Pe,{className:"more",to:"/about",children:["About us ",U.jsx(nu,{size:15})]})]}):A?"Select a plugin to review changes by version.":"Search setup instructions, plugin guides and technical references.";return U.jsxs(jl,{title:g?"Unreal Engine 5 plugins":lu[u],lead:R,children:[U.jsx(Yv,{query:c,setQuery:f,filter:o,setFilter:d,label:lu[u].toLowerCase(),options:["All",...new Set(x.map(v))]}),!h.length&&U.jsx("p",{role:"status",children:"No matches. Try another search or filter."}),g?U.jsx("div",{className:"catalog",children:[!1,!0].map(O=>{const D=h.filter(j=>!!j.retired===O);return D.length?U.jsxs("section",{children:[U.jsxs("div",{className:"heading",children:[U.jsx("h2",{children:O?"Plugin archive":"Available plugins"}),U.jsx("span",{children:D.length})]}),O&&U.jsx("p",{className:"hint",children:"These plugins are retired. Guides remain available for existing projects."}),D.map(j=>U.jsxs("div",{className:"product",children:[!O&&j.thumbnail?U.jsx("img",{src:j.thumbnail,alt:""}):U.jsx("div",{className:"symbol",children:U.jsx(j.Icon,{size:25,strokeWidth:1.7})}),U.jsxs("div",{className:"description",children:[U.jsx("h3",{children:U.jsx(Pe,{to:"/plugins/"+j.id,children:j.name})}),U.jsx("p",{children:j.summary})]}),U.jsxs("small",{children:["UE ",j.engine]}),U.jsxs("div",{className:"links",children:[!O&&U.jsxs("a",{className:"btn primary",href:j.fab,children:["View on Fab ",U.jsx(ru,{})]}),U.jsxs(Pe,{className:"guide","aria-label":j.name+" documentation",to:Bo(j).url,children:[U.jsx(nh,{size:17}),"Docs"]}),U.jsx(Pe,{className:"details","aria-label":j.name+" details",to:"/plugins/"+j.id,children:U.jsx(nu,{size:18})})]})]},j.id))]},String(O)):null})}):U.jsx("div",{className:"rows",children:h.map(O=>{var D;return U.jsxs(Pe,{to:O.url,children:[U.jsx(nh,{}),O.title,((D=O.plugin)==null?void 0:D.retired)&&U.jsx("small",{children:"Archived"}),U.jsx(nu,{})]},O.slug)})})]})}function Vv(){var f,o;const{id:u}=Up(),c=ou.find(d=>d.id===u);return c?U.jsxs(jl,{title:c.name,lead:c.summary,children:[U.jsxs("p",{children:[c.category," · UE ",c.engine]}),c.retired?U.jsx("p",{className:"notice",children:"Retired plugin. The engine versions shown reflect past releases. Updates and technical support have ended."}):U.jsxs("a",{className:"btn primary",href:c.fab,children:["View on Fab ",U.jsx(ru,{})]}),U.jsx("div",{className:"actions",children:["Docs","Overview","Changelog"].map(d=>Bo(c,d)&&U.jsxs(Pe,{className:"btn",to:Bo(c,d).url,children:[d==="Docs"?"Read guide":d,U.jsx(nu,{})]},d))}),c.thumbnail&&U.jsx("img",{className:"preview",src:c.thumbnail,alt:c.name+" original plugin artwork"}),(f=c.features)==null?void 0:f.map(d=>U.jsx("p",{children:d},d)),(o=c.screenshots)==null?void 0:o.map(d=>U.jsx("img",{src:d.src,alt:d.alt},d.src))]}):U.jsx(Th,{})}function Xv(){return U.jsxs(jl,{title:"Support",lead:"For studio inquiries, documentation corrections or bug reports, email Ghillie Studios.",children:[U.jsxs("div",{className:"actions",children:[U.jsxs("a",{className:"btn primary",href:"mailto:jobrogi@gmail.com",children:[U.jsx(Iy,{}),"jobrogi@gmail.com"]}),U.jsxs("a",{className:"btn",href:"mailto:jobrogi@gmail.com?subject=Plugin%20bug%20report&body=Plugin%20and%20version%3A%20%0AEngine%20version%3A%20%0APlatform%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AActual%20result%3A%20",children:["Report a bug ",U.jsx(ru,{})]})]}),U.jsx("h2",{children:"What to include"}),U.jsx("p",{children:"Include your plugin build, engine version, platform and the steps that led to the issue. Remove private information from logs before sharing them."}),U.jsx("h2",{children:"Retired plugins"}),U.jsx("p",{children:"Updates and technical support have ended for archived releases. The original guides remain available for existing projects."}),U.jsx(Pe,{className:"inline",to:"/docs",children:"Browse documentation →"})]})}function Th(){return U.jsx(jl,{title:"Page not found",children:U.jsx(Pe,{to:"/",className:"btn",children:"Back home"})})}function kv(){const{pathname:u}=Nt();return _.useEffect(()=>{var f,o;window.scrollTo(0,0);const c=lu[u]||((f=ko.find(d=>d.url===u))==null?void 0:f.title)||((o=ou.find(d=>u==="/plugins/"+d.id))==null?void 0:o.name)||(u==="/support"?"Support":"Documentation");document.title=u==="/"?"Ghillie Studios | Unreal Engine Plugins":c+" | Ghillie Studios"},[u]),U.jsxs(U.Fragment,{children:[U.jsx(qv,{}),U.jsx("main",{children:U.jsx(_.Suspense,{fallback:U.jsx("p",{className:"wrap",children:"Loading guide…"}),children:U.jsxs(Kp,{children:[U.jsx(Pt,{path:"/",element:U.jsx(lh,{type:"/plugins"})}),["/plugins","/docs","/changelogs"].map(c=>U.jsx(Pt,{path:c,element:U.jsx(lh,{type:c},c)},c)),U.jsx(Pt,{path:"/plugins/:id",element:U.jsx(Vv,{})}),U.jsx(Pt,{path:"/docs/md/:slug",element:U.jsx(ah,{},u)}),U.jsx(Pt,{path:"/docs/:slug",element:U.jsx(ah,{},u)}),U.jsx(Pt,{path:"/support",element:U.jsx(Xv,{})}),U.jsx(Pt,{path:"/about",element:U.jsxs(jl,{title:"About Ghillie Studios",lead:"Ghillie Studios is an independent Unreal Engine plugin publisher. We turn the tools we build for our own projects into reusable systems for other developers.",children:[U.jsx("h2",{children:"What we build"}),U.jsx("p",{children:"Our work spans editor tools, Blueprint libraries and gameplay systems. A recurring problem often gives us the starting point, like keeping objects aligned during play or saving camera positions in a strategy game."}),U.jsxs(Pe,{className:"btn",to:"/plugins",children:[U.jsx(Ly,{})," Explore plugins"]})]})}),U.jsx(Pt,{path:"*",element:U.jsx(Th,{})})]})})}),U.jsx("footer",{children:U.jsxs("div",{className:"wrap bar",children:[U.jsx(Eh,{}),U.jsxs("small",{children:["© ",new Date().getFullYear()," Ghillie Studios"]}),U.jsx(Pe,{to:"/about",children:"About"}),U.jsx(Pe,{to:"/support",children:"Support"})]})})]})}tp.createRoot(document.getElementById("root")).render(U.jsx(yy,{children:U.jsx(kv,{})}));export{Pe as L,Zv as N,ko as g,U as j,_ as r,Up as u};
