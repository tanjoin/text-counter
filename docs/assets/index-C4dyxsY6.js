(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const c of i)if(c.type==="childList")for(const r of c.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const c={};return i.integrity&&(c.integrity=i.integrity),i.referrerPolicy&&(c.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?c.credentials="include":i.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function o(i){if(i.ep)return;i.ep=!0;const c=n(i);fetch(i.href,c)}})();function J(){return`
    <div id="information">
        <span id="input-length">0</span>
        <span>/</span>
        <input id="input-max-length" type="number" value="0" />
        <span>文字</span>
    </div>
    `}const U="red";let j=0,D=!1;function P(e){const t=document.querySelector("#input-length");t.innerHTML=e,e>j?t.style.color=U:t.style.color=""}function w(e){if(!e)return;let t=e.value;D&&(t=t.replace(/\n/g,"")),P(t.length)}function C(e,t){j=t,w(e)}function K(e,t){if(!e)return;const n=document.querySelector("#input-max-length");n.addEventListener("input",()=>{C(e,n.value)}),e.addEventListener("input",()=>{w(e)}),w(e),D=t}function O(e){e&&w(e)}function z(e,t){D=t,O(e)}const $="text-counter-tabs-v1";let m=[],p=null,E=!0,M=!1,N=null;function W(){return`
    <div id="text-tabs-container">
      <div id="text-tabs" role="tablist" aria-label="テキストのタブ"></div>
      <button id="add-text-tab" type="button" title="タブを追加" aria-label="タブを追加">+</button>
    </div>
  `}function A(e=""){let t=1;for(;m.some(n=>n.name===`タブ ${t}`);)t++;return{id:`${Date.now()}-${Math.random().toString(36).slice(2)}`,name:`タブ ${t}`,text:e}}function I(){M||(M=!0,window.alert("タブの保存データを読み書きできないか、別の画面で変更されました。この画面の本文をファイルに保存してから再読み込みしてください。"))}function y(){if(E)try{if(localStorage.getItem($)!==N){E=!1,I();return}const e=JSON.stringify({tabs:m,activeTabId:p});localStorage.setItem($,e),N=e}catch{I()}}function Y(){try{const e=localStorage.getItem($);if(e!==null){const t=JSON.parse(e);if(!Array.isArray(t.tabs)||t.tabs.length===0||!t.tabs.every(n=>n&&typeof n.id=="string"&&typeof n.name=="string"&&typeof n.text=="string")||new Set(t.tabs.map(n=>n.id)).size!==t.tabs.length||!t.tabs.some(n=>n.id===t.activeTabId))throw new Error("Invalid tab data");m=t.tabs,p=t.activeTabId,N=e;return}m=[A(localStorage.getItem("text")??"")],p=m[0].id,y()}catch{E=!1,I();let t="";try{t=localStorage.getItem("text")??""}catch{}m=[A(t)],p=m[0].id}}function q(){return m.find(e=>e.id===p)}function _(e,t){const n=document.querySelector("#text-tabs");n.replaceChildren(),m.forEach(o=>{const i=document.createElement("div");i.className="text-tab";const c=document.createElement("button");c.type="button",c.className="text-tab-select",c.setAttribute("role","tab"),c.setAttribute("aria-selected",String(o.id===p)),c.textContent=o.name,c.addEventListener("click",()=>{o.id!==p&&(p=o.id,y(),t(o.text),_(e,t))}),i.append(c);const r=document.createElement("button");if(r.type="button",r.className="text-tab-action",r.textContent="✎",r.title=`${o.name}の名前を変更`,r.setAttribute("aria-label",r.title),r.addEventListener("click",()=>{const u=window.prompt("タブの名前",o.name);u===null||!u.trim()||(o.name=u.trim(),y(),_(e,t))}),i.append(r),m.length>1){const u=document.createElement("button");u.type="button",u.className="text-tab-action",u.textContent="×",u.title=`${o.name}を削除`,u.setAttribute("aria-label",u.title),u.addEventListener("click",()=>{if(!window.confirm(`「${o.name}」を削除しますか？
このタブの本文も削除されます。`))return;const l=m.indexOf(o);m.splice(l,1),o.id===p&&(p=m[Math.min(l,m.length-1)].id,t(q().text)),y(),_(e,t)}),i.append(u)}n.append(i)})}function G(e,t){e&&(Y(),t(q().text),e.addEventListener("input",()=>B(e)),document.querySelector("#add-text-tab").addEventListener("click",()=>{const n=A();m.push(n),p=n.id,y(),t(n.text),_(e,t),e.focus()}),_(e,t))}function B(e){!e||!q()||(q().text=e.value,y())}function X(){return`
    <p id="line-navigation"></p>
    `}function Q(e){if(!e)return;const t=document.querySelector("#line-navigation"),n=i=>{t.innerHTML=i};(()=>{e.addEventListener("input",()=>{const i=e.value.split(`
`),r=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${i.length}`;n(r)}),e.addEventListener("selectionchange",()=>{const i=e.value.split(`
`),r=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${i.length}`;n(r)}),e.addEventListener("touchstart",()=>{const i=e.value.split(`
`),r=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${i.length}`;n(r)})})(),n("行: 1 / 1")}function F(e){if(!e)return;const t=document.querySelector("#line-navigation"),n=e.value.split(`
`),i=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${n.length}`;t.innerHTML=i}function Z(e,t){if(!e)return;const n=document.querySelector("#line-navigation"),o=e.value.split(`
`),c=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${o.length} ${t}`;n.innerHTML=c}function V(){return`
        <div id="data-io">
            <input type="file" id="file-input" />
            <button id="file-load-button">ファイル選択</button>
            <button id="file-save-button">保存</button>
            <span id="file-status" contenteditable="true">textfile.txt</span>
            <button id="file-clear-button">リセット</button>
        </div>
    `}function ee(e,t,n){const o=document.querySelector("#file-input"),i=document.querySelector("#file-load-button"),c=document.querySelector("#file-save-button"),r=document.querySelector("#file-status"),u=document.querySelector("#file-clear-button");i.addEventListener("click",()=>{o.click()}),o.addEventListener("change",()=>{const l=o.files[0];if(!l)return;if(l.type.includes("image/")){n&&n(l);return}const a=new FileReader;a.onload=()=>{t&&t(a.result)},a.readAsText(l),r.textContent=l.name}),c.addEventListener("click",()=>{const l=new Blob([e.value],{type:"text/plain"}),a=URL.createObjectURL(l),d=document.createElement("a");d.href=a,d.download=r.textContent,d.click(),URL.revokeObjectURL(a)}),u.addEventListener("click",()=>{t&&t(null),r.textContent="textfile.txt"}),r.addEventListener("keydown",l=>{l.key==="Enter"&&(l.preventDefault(),r.blur())}),r.addEventListener("blur",()=>{r.textContent.trim()===""&&(r.textContent="textfile.txt")}),r.addEventListener("drop",l=>{l.preventDefault();const a=l.dataTransfer.files[0];if(!a)return;if(a.type.includes("image/")){n&&n(a);return}const d=new FileReader;d.onload=()=>{t&&t(d.result)},d.readAsText(a),r.textContent=a.name}),document.addEventListener("paste",l=>{l.clipboardData.types[1]==="Files"&&n&&n(l.clipboardData.items[1].getAsFile());const a=l.clipboardData.items[0].getAsFile();if(!a)return;if(a.type.includes("image/")){console.log("image"),n&&n(a);return}const d=new FileReader;d.onload=()=>{t&&t(d.result)},d.readAsText(a),r.textContent=a.name}),document.addEventListener("keydown",l=>{l.ctrlKey&&l.key==="o"&&(l.preventDefault(),o.click()),l.ctrlKey&&l.key==="s"&&(l.preventDefault(),c.click()),l.ctrlKey&&l.key==="d"&&(l.preventDefault(),u.click())}),o.style.display="none",r.draggable=!0,r.contentEditable=!0,r.spellcheck=!1,r.textContent="textfile.txt"}function te(e){const t=document.querySelector("#file-status");t.textContent=e}function ne(){return`
        <div id="json-manager">
            <button id="json-parse-minify-button">JSON</button>
        </div>
    `}function ie(e,t,n){document.querySelector("#json-parse-minify-button").addEventListener("click",()=>{try{const i=JSON.parse(e.value);e.value.includes(`
`)?t&&t(JSON.stringify(i)):t&&t(JSON.stringify(i,null,2))}catch(i){n&&n(i)}})}function re(e){return`
        <span style="color: magenta;">${e}</span>
    `}function oe(){return`
    <div id="unique-line">
      <button id="unique-line__button">ユニーク</button>
    </div>
  `}function ce(e,t){if(!e)return;document.querySelector("#unique-line__button").addEventListener("click",()=>{const i=e.value.split(`
`),c=Array.from(new Set(i));t&&t(c.join(`
`))})}function le(){return`
    <div id="sort-line">
        <button id="sort-line__button">ソート</button>
    </div>
  `}function ae(e,t){if(!e)return;document.querySelector("#sort-line__button").addEventListener("click",()=>{const c=e.value.split(`
`).sort();t&&t(c.join(`
`))})}function ue(){return`
    <div id="replace-text">
        <button id="replace-text__button">置換</button>
    </div>
  `}function se(){return`
        <dialog id="replace-text-dialog">
            <input id="replace-text-dialog__input-before" type="text">
            <input id="replace-text-dialog__input-after" type="text">
            <label for="replace-text-dialog__case-all">
              <input id="replace-text-dialog__case-all" type="checkbox">
              <span>一括</span>
            </label>
            <button id="replace-text-dialog__button">置換</button>
            <button id="replace-text-dialog__cancel">閉じる</button>
        </dialog>
    `}function de(e,t){if(!e)return;document.querySelector("#replace-text__button").addEventListener("click",()=>{const r=document.querySelector("#replace-text-dialog");r&&r.showModal()});const o=document.querySelector("#replace-text-dialog");o.addEventListener("close",r=>{const u=r.target.returnValue;u&&t&&t(u)}),document.querySelector("#replace-text-dialog__button").addEventListener("click",()=>{const r=document.querySelector("#replace-text-dialog__input-before"),u=document.querySelector("#replace-text-dialog__input-after"),l=r.value,a=u.value,d=e.value;if(document.querySelector("#replace-text-dialog__case-all").checked){const f=d.replace(new RegExp(l,"g"),a);if(!o)return;o.close(f)}else{const f=d.replace(l,a);if(!o)return;o.close(f)}}),document.querySelector("#replace-text-dialog__cancel").addEventListener("click",()=>{o&&o.close()})}function me(){return`
        <div id="ignore-newline-dialog">
            <button id="ignore-newline-dialog__button">改行無視</button>
        </div>
    `}let h=!1;function fe(){return h}function pe(e,t){if(!e)return;const n=document.querySelector("#ignore-newline-dialog__button");n.addEventListener("click",()=>{h?(n.style.backgroundColor="#000000",n.style.color="#7eeea8"):(n.style.backgroundColor="#13bb8e",n.style.color="#dffff1"),h=!h,t&&t(e,h)})}function ge(){return`
        <div id="increment-decrement">
            <button id="increment-decrement__button">ｲﾝｸﾘﾒﾝﾄ･ﾃﾞｸﾘﾒﾝﾄ</button>
        </div>
    `}function be(){return`
        <dialog id="increment-decrement-dialog">
            <label>   
                <span>開始位置</span>
                <input id="increment-decrement-dialog__input-start" type="number">
            </label>
            <label>
                <span>終了位置</span>
                <input id="increment-decrement-dialog__input-end" type="number">
            </label>
            <button id="increment-decrement-dialog__increment">+</button>
            <button id="increment-decrement-dialog__decrement">-</button>
            <button id="increment-decrement-dialog__close">完了</button>
            <button id="increment-decrement-dialog__reset">閉じる</button>
        </dialog>
    `}function ye(e,t,n,o){if(!e)return;let i=e.value;const c=document.querySelector("#increment-decrement-dialog"),r=document.querySelector("#increment-decrement__button"),u=document.querySelector("#increment-decrement-dialog__increment"),l=document.querySelector("#increment-decrement-dialog__decrement"),a=document.querySelector("#increment-decrement-dialog__close"),d=document.querySelector("#increment-decrement-dialog__reset");r.addEventListener("click",()=>{if(!c)return;c.showModal(),n(),i=e.value;const g=document.querySelector("#increment-decrement-dialog__input-start"),f=document.querySelector("#increment-decrement-dialog__input-end");g.value="0",f.value=i.split(`
`).length}),c.addEventListener("close",g=>{n();const f=g.target.returnValue;f&&o&&o(f)}),u.addEventListener("click",()=>{const g=document.querySelector("#increment-decrement-dialog__input-start"),f=document.querySelector("#increment-decrement-dialog__input-end"),k=Number(g.value),L=Number(f.value);i=i.split(`
`).map((v,x)=>k<=x+1&&x+1<=L?v.replace(/[+-]?\d+/g,T=>String(Number(T)+1)):v).join(`
`),t.value=i}),l.addEventListener("click",()=>{const g=document.querySelector("#increment-decrement-dialog__input-start"),f=document.querySelector("#increment-decrement-dialog__input-end"),k=Number(g.value),L=Number(f.value);i=i.split(`
`).map((v,x)=>k<=x+1&&x+1<=L?v.replace(/[+-]?\d+/g,T=>String(Number(T)-1)):v).join(`
`),t.value=i}),a.addEventListener("click",()=>{c&&c.close(i)}),d.addEventListener("click",()=>{c&&c.close()})}function R(){const e=[...document.querySelectorAll("#tool-bar, #information, #line-navigation")].reduce((n,o)=>n+o.clientHeight,0);document.querySelectorAll("textarea").forEach(n=>{n.style.height="auto",n.style.height=document.body.clientHeight-e-8+"px"})}function ve(){window.addEventListener("resize",()=>{R()}),R()}function xe(){return`
        <div id="image-viewer">
            <canvas id="image-canvas"></canvas>
        </div>
    `}function he(){const e=document.querySelector("#image-viewer");if(!e)return;e.addEventListener("click",()=>{e.style.display="none"}),e.style.display="none";const t=document.querySelector("#image-canvas");t&&(t.width=0,t.height=0)}function Se(e){const t=document.querySelector("#image-canvas");if(!t)return;const n=new Image;n.onload=()=>{t.width=n.width,t.height=n.height;const i=t.getContext("2d");i.drawImage(n,0,0);const c=i.getImageData(0,0,n.width,n.height),r=document.querySelector("#image-viewer");if(r){if(!c){r.style.display="none";return}r.style.display="inline-block"}};const o=new FileReader;o.onload=()=>{n.src=o.result},o.readAsDataURL(e)}function _e(){return`
        <div id="jekyll-page">
            <button id="jekyll-page-nikki-button" class="hidden">Jekyll</button>
        </div>
    `}function we(e,t){const n=document.querySelector("#jekyll-page-nikki-button");n.addEventListener("click",()=>{let r=new Date,u=r.getFullYear(),l=("0"+(r.getMonth()+1)).slice(-2),a=("0"+r.getDate()).slice(-2);const d=`---
layout: post
title:  ""
categories: unknown
date: "${u}-${l}-${a} 00:00:00"
---

`;e(d),t(`${u}-${l}-${a}-report.md`)});const o=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","KeyB","KeyA"];let i=o.length,c=0;document.addEventListener("keydown",r=>{r.code===o[c]?(c++,c===i&&(console.log("%c実績","color:white; background-color: blue; padding: 2px 4px; border-radius: 4px;","Congratulations! You found a hidden command!"),n.classList.remove("hidden"),c=0)):c=0})}document.querySelector("#app").innerHTML=`
  <div id="tool-bar">
    <h1 id="title"><a href="https://github.com/tanjoin/text-counter">Text Counter</a></h1>
    ${V()}
    ${ne()}
    ${oe()}
    ${le()}
    ${ue()}
    ${me()}
    ${ge()}
    ${_e()}
  </div>
  ${J()}
  ${W()}
  <div id="editor-container">
    <textarea id="editor"></textarea>
    <textarea id="dummy-editor" readonly></textarea>
    ${X()}
    ${xe()}
  </div>
  ${se()}
  ${be()}
`;const s=document.querySelector("#editor"),S=document.querySelector("#dummy-editor");function b(e){e===null?(s.focus(),s.select(),document.execCommand("delete")):e&&(s.focus(),s.select(),document.execCommand("insertText",!1,e)),F(s),B(s),O(s)}function qe(e){te(e)}function ke(e){s.value=e,F(s),O(s)}function Le(e){Z(s,re(e))}function Te(){S.value=s.value,s.style.display==="none"?(s.style.display="inline-block",S.style.display="none"):(s.style.display="none",S.style.display="block",S.style.display="inline-block")}function $e(e){e&&(console.log(e.type),e.type.includes("image/")&&Se(e))}G(s,ke);K(s,fe());Q(s);ee(s,b,$e);ie(s,b,Le);ce(s,b);ae(s,b);de(s,b);pe(s,z);ye(s,S,Te,b);ve();he();we(b,qe);
