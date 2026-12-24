(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`red`,t=0,n=!1;function r(r){if(!r)return;let i=r.value;n&&(i=i.replace(/\n/g,``)),function(n){let r=document.querySelector(`#input-length`);r.innerHTML=n,n>t?r.style.color=e:r.style.color=``}(i.length)}function i(e){e&&r(e)}var a=`text-counter-tabs-v1`,o=[],s=null,c=!0,l=!1,u=null;function d(e=``){let t=1;for(;o.some(e=>e.name===`タブ ${t}`);)t++;return{id:`${Date.now()}-${Math.random().toString(36).slice(2)}`,name:`タブ ${t}`,text:e}}function f(){l||(l=!0,window.alert(`タブの保存データを読み書きできないか、別の画面で変更されました。この画面の本文をファイルに保存してから再読み込みしてください。`))}function p(){if(c)try{if(localStorage.getItem(a)!==u){c=!1,f();return}let e=JSON.stringify({tabs:o,activeTabId:s});localStorage.setItem(a,e),u=e}catch{f()}}function m(){try{let e=localStorage.getItem(a);if(e!==null){let t=JSON.parse(e);if(!Array.isArray(t.tabs)||t.tabs.length===0||!t.tabs.every(e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.text==`string`)||new Set(t.tabs.map(e=>e.id)).size!==t.tabs.length||!t.tabs.some(e=>e.id===t.activeTabId))throw Error(`Invalid tab data`);o=t.tabs,s=t.activeTabId,u=e;return}o=[d(localStorage.getItem(`text`)??``)],s=o[0].id,p()}catch{c=!1,f();let e=``;try{e=localStorage.getItem(`text`)??``}catch{}o=[d(e)],s=o[0].id}}function h(){return o.find(e=>e.id===s)}function g(e,t){let n=document.querySelector(`#text-tabs`);n.replaceChildren(),o.forEach(r=>{let i=document.createElement(`div`);i.className=`text-tab`;let a=document.createElement(`button`);a.type=`button`,a.className=`text-tab-select`,a.setAttribute(`role`,`tab`),a.setAttribute(`aria-selected`,String(r.id===s)),a.textContent=r.name,a.addEventListener(`click`,()=>{r.id!==s&&(s=r.id,p(),t(r.text),g(e,t))}),i.append(a);let c=document.createElement(`button`);if(c.type=`button`,c.className=`text-tab-action`,c.textContent=`✎`,c.title=`${r.name}の名前を変更`,c.setAttribute(`aria-label`,c.title),c.addEventListener(`click`,()=>{let n=window.prompt(`タブの名前`,r.name);n!==null&&n.trim()&&(r.name=n.trim(),p(),g(e,t))}),i.append(c),o.length>1){let n=document.createElement(`button`);n.type=`button`,n.className=`text-tab-action`,n.textContent=`×`,n.title=`${r.name}を削除`,n.setAttribute(`aria-label`,n.title),n.addEventListener(`click`,()=>{if(!window.confirm(`「${r.name}」を削除しますか？
このタブの本文も削除されます。`))return;let n=o.indexOf(r);o.splice(n,1),r.id===s&&(s=o[Math.min(n,o.length-1)].id,t(h().text)),p(),g(e,t)}),i.append(n)}n.append(i)})}function _(e){e&&h()&&(h().text=e.value,p())}function v(e){if(!e)return;let t=document.querySelector(`#line-navigation`),n=e.value.split(`
`);t.innerHTML=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${n.length}`}function y(e,t){if(!e)return;let n=document.querySelector(`#line-navigation`),r=e.value.split(`
`);n.innerHTML=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${r.length} ${t}`}var b=!1;function x(){let e=[...document.querySelectorAll(`#tool-bar, #information, #line-navigation`)].reduce((e,t)=>e+t.clientHeight,0);document.querySelectorAll(`textarea`).forEach(t=>{t.style.height=`auto`,t.style.height=document.body.clientHeight-e-8+`px`})}function S(e){let t=document.querySelector(`#image-canvas`);if(!t)return;let n=new Image;n.onload=()=>{t.width=n.width,t.height=n.height;let e=t.getContext(`2d`);e.drawImage(n,0,0);let r=e.getImageData(0,0,n.width,n.height),i=document.querySelector(`#image-viewer`);i&&(r?i.style.display=`inline-block`:i.style.display=`none`)};let r=new FileReader;r.onload=()=>{n.src=r.result},r.readAsDataURL(e)}document.querySelector(`#app`).innerHTML=`
  <div id="tool-bar">
    <h1 id="title"><a href="https://github.com/tanjoin/text-counter">Text Counter</a></h1>
    
        <div id="data-io">
            <input type="file" id="file-input" />
            <button id="file-load-button">ファイル選択</button>
            <button id="file-save-button">保存</button>
            <span id="file-status" contenteditable="true">textfile.txt</span>
            <button id="file-clear-button">リセット</button>
        </div>
    
    
        <div id="json-manager">
            <button id="json-parse-minify-button">JSON</button>
        </div>
    
    
    <div id="unique-line">
      <button id="unique-line__button">ユニーク</button>
    </div>
  
    
    <div id="sort-line">
        <button id="sort-line__button">ソート</button>
    </div>
  
    
    <div id="replace-text">
        <button id="replace-text__button">置換</button>
    </div>
  
    
        <div id="ignore-newline-dialog">
            <button id="ignore-newline-dialog__button">改行無視</button>
        </div>
    
    
        <div id="increment-decrement">
            <button id="increment-decrement__button">ｲﾝｸﾘﾒﾝﾄ･ﾃﾞｸﾘﾒﾝﾄ</button>
        </div>
    
    
        <div id="jekyll-page">
            <button id="jekyll-page-nikki-button" class="hidden">Jekyll</button>
        </div>
    
  </div>
  
    <div id="information">
        <span id="input-length">0</span>
        <span>/</span>
        <input id="input-max-length" type="number" value="0" />
        <span>文字</span>
    </div>
    
  
    <div id="text-tabs-container">
      <div id="text-tabs" role="tablist" aria-label="テキストのタブ"></div>
      <button id="add-text-tab" type="button" title="タブを追加" aria-label="タブを追加">+</button>
    </div>
  
  <div id="editor-container">
    <textarea id="editor"></textarea>
    <textarea id="dummy-editor" readonly></textarea>
    
    <p id="line-navigation"></p>
    
    
        <div id="image-viewer">
            <canvas id="image-canvas"></canvas>
        </div>
    
  </div>
  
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
    
`;var C=document.querySelector(`#editor`),w=document.querySelector(`#dummy-editor`);function T(e){e===null?(C.focus(),C.select(),document.execCommand(`delete`)):e&&(C.focus(),C.select(),document.execCommand(`insertText`,!1,e)),v(C),_(C),i(C)}(function(e,t){e&&(m(),t(h().text),e.addEventListener(`input`,()=>_(e)),document.querySelector(`#add-text-tab`).addEventListener(`click`,()=>{let n=d();o.push(n),s=n.id,p(),t(n.text),g(e,t),e.focus()}),g(e,t))})(C,function(e){C.value=e,v(C),i(C)}),function(e,i){if(!e)return;let a=document.querySelector(`#input-max-length`);a.addEventListener(`input`,()=>{{let n=e;t=a.value,r(n)}}),e.addEventListener(`input`,()=>{r(e)}),r(e),n=i}(C,b),function(e){if(!e)return;let t=document.querySelector(`#line-navigation`),n=e=>{t.innerHTML=e};e.addEventListener(`input`,()=>{let t=e.value.split(`
`),r=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${t.length}`;n(r)}),e.addEventListener(`selectionchange`,()=>{let t=e.value.split(`
`),r=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${t.length}`;n(r)}),e.addEventListener(`touchstart`,()=>{let t=e.value.split(`
`),r=`行: ${e.value.substr(0,e.selectionStart).split(`
`).length} / ${t.length}`;n(r)}),n(`行: 1 / 1`)}(C),function(e,t,n){let r=document.querySelector(`#file-input`),i=document.querySelector(`#file-load-button`),a=document.querySelector(`#file-save-button`),o=document.querySelector(`#file-status`),s=document.querySelector(`#file-clear-button`);i.addEventListener(`click`,()=>{r.click()}),r.addEventListener(`change`,()=>{let e=r.files[0];if(!e)return;if(e.type.includes(`image/`)){n&&n(e);return}let i=new FileReader;i.onload=()=>{t&&t(i.result)},i.readAsText(e),o.textContent=e.name}),a.addEventListener(`click`,()=>{let t=new Blob([e.value],{type:`text/plain`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=o.textContent,r.click(),URL.revokeObjectURL(n)}),s.addEventListener(`click`,()=>{t&&t(null),o.textContent=`textfile.txt`}),o.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),o.blur())}),o.addEventListener(`blur`,()=>{o.textContent.trim()===``&&(o.textContent=`textfile.txt`)}),o.addEventListener(`drop`,e=>{e.preventDefault();let r=e.dataTransfer.files[0];if(!r)return;if(r.type.includes(`image/`)){n&&n(r);return}let i=new FileReader;i.onload=()=>{t&&t(i.result)},i.readAsText(r),o.textContent=r.name}),document.addEventListener(`paste`,e=>{e.clipboardData.types[1]===`Files`&&n&&n(e.clipboardData.items[1].getAsFile());let r=e.clipboardData.items[0].getAsFile();if(!r)return;if(r.type.includes(`image/`)){console.log(`image`),n&&n(r);return}let i=new FileReader;i.onload=()=>{t&&t(i.result)},i.readAsText(r),o.textContent=r.name}),document.addEventListener(`keydown`,e=>{e.ctrlKey&&e.key===`o`&&(e.preventDefault(),r.click()),e.ctrlKey&&e.key===`s`&&(e.preventDefault(),a.click()),e.ctrlKey&&e.key===`d`&&(e.preventDefault(),s.click())}),r.style.display=`none`,o.draggable=!0,o.contentEditable=!0,o.spellcheck=!1,o.textContent=`textfile.txt`}(C,T,function(e){e&&(console.log(e.type),e.type.includes(`image/`)&&S(e))}),function(e,t,n){document.querySelector(`#json-parse-minify-button`).addEventListener(`click`,()=>{try{let n=JSON.parse(e.value);e.value.includes(`
`)?t&&t(JSON.stringify(n)):t&&t(JSON.stringify(n,null,2))}catch(e){n&&n(e)}})}(C,T,function(e){y(C,function(e){return`
        <span style="color: magenta;">${e}</span>
    `}(e))}),function(e,t){e&&document.querySelector(`#unique-line__button`).addEventListener(`click`,()=>{let n=e.value.split(`
`),r=Array.from(new Set(n));t&&t(r.join(`
`))})}(C,T),function(e,t){e&&document.querySelector(`#sort-line__button`).addEventListener(`click`,()=>{let n=e.value.split(`
`).sort();t&&t(n.join(`
`))})}(C,T),function(e,t){if(!e)return;document.querySelector(`#replace-text__button`).addEventListener(`click`,()=>{let e=document.querySelector(`#replace-text-dialog`);e&&e.showModal()});let n=document.querySelector(`#replace-text-dialog`);n.addEventListener(`close`,e=>{let n=e.target.returnValue;n&&t&&t(n)}),document.querySelector(`#replace-text-dialog__button`).addEventListener(`click`,()=>{let t=document.querySelector(`#replace-text-dialog__input-before`),r=document.querySelector(`#replace-text-dialog__input-after`),i=t.value,a=r.value,o=e.value;if(document.querySelector(`#replace-text-dialog__case-all`).checked){let e=o.replace(new RegExp(i,`g`),a);if(!n)return;n.close(e)}else{let e=o.replace(i,a);if(!n)return;n.close(e)}}),document.querySelector(`#replace-text-dialog__cancel`).addEventListener(`click`,()=>{n&&n.close()})}(C,T),function(e,t){if(!e)return;let n=document.querySelector(`#ignore-newline-dialog__button`);n.addEventListener(`click`,()=>{b?(n.style.backgroundColor=`#000000`,n.style.color=`#7eeea8`):(n.style.backgroundColor=`#13bb8e`,n.style.color=`#dffff1`),b=!b,t&&t(e,b)})}(C,function(e,t){n=t,i(e)}),function(e,t,n,r){if(!e)return;let i=e.value,a=document.querySelector(`#increment-decrement-dialog`),o=document.querySelector(`#increment-decrement__button`),s=document.querySelector(`#increment-decrement-dialog__increment`),c=document.querySelector(`#increment-decrement-dialog__decrement`),l=document.querySelector(`#increment-decrement-dialog__close`),u=document.querySelector(`#increment-decrement-dialog__reset`);o.addEventListener(`click`,()=>{if(!a)return;a.showModal(),n(),i=e.value;let t=document.querySelector(`#increment-decrement-dialog__input-start`),r=document.querySelector(`#increment-decrement-dialog__input-end`);t.value=`0`,r.value=i.split(`
`).length}),a.addEventListener(`close`,e=>{n();let t=e.target.returnValue;t&&r&&r(t)}),s.addEventListener(`click`,()=>{let e=document.querySelector(`#increment-decrement-dialog__input-start`),n=document.querySelector(`#increment-decrement-dialog__input-end`),r=Number(e.value),a=Number(n.value);i=i.split(`
`).map((e,t)=>r<=t+1&&t+1<=a?e.replace(/[+-]?\d+/g,e=>String(Number(e)+1)):e).join(`
`),t.value=i}),c.addEventListener(`click`,()=>{let e=document.querySelector(`#increment-decrement-dialog__input-start`),n=document.querySelector(`#increment-decrement-dialog__input-end`),r=Number(e.value),a=Number(n.value);i=i.split(`
`).map((e,t)=>r<=t+1&&t+1<=a?e.replace(/[+-]?\d+/g,e=>String(Number(e)-1)):e).join(`
`),t.value=i}),l.addEventListener(`click`,()=>{a&&a.close(i)}),u.addEventListener(`click`,()=>{a&&a.close()})}(C,w,function(){w.value=C.value,C.style.display===`none`?(C.style.display=`inline-block`,w.style.display=`none`):(C.style.display=`none`,w.style.display=`block`,w.style.display=`inline-block`)},T),window.addEventListener(`resize`,()=>{x()}),x(),function(){let e=document.querySelector(`#image-viewer`);if(!e)return;e.addEventListener(`click`,()=>{e.style.display=`none`}),e.style.display=`none`;let t=document.querySelector(`#image-canvas`);t&&(t.width=0,t.height=0)}(),function(e,t){let n=document.querySelector(`#jekyll-page-nikki-button`);n.addEventListener(`click`,()=>{let n=new Date,r=n.getFullYear(),i=(`0`+(n.getMonth()+1)).slice(-2),a=(`0`+n.getDate()).slice(-2);e(`---
layout: post
title:  ""
categories: unknown
date: "${r}-${i}-${a} 00:00:00"
---

`),t(`${r}-${i}-${a}-report.md`)});let r=[`ArrowUp`,`ArrowUp`,`ArrowDown`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ArrowLeft`,`ArrowRight`,`KeyB`,`KeyA`],i=r.length,a=0;document.addEventListener(`keydown`,e=>{e.code===r[a]?++a===i&&(console.log(`%c実績`,`color:white; background-color: blue; padding: 2px 4px; border-radius: 4px;`,`Congratulations! You found a hidden command!`),n.classList.remove(`hidden`),a=0):a=0})}(T,function(e){{let t=e,n=document.querySelector(`#file-status`);n.textContent=t}});