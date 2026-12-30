(()=>{
const mount=document.querySelector('.live');
const ui=mount.attachShadow({mode:'open'});
ui.innerHTML=`<style>
:host{
  --desk-bg:#11151d;
  --bg:#191d27;
  --panel:#232836;
  --panel-2:#2a3040;
  --panel-3:#333b4e;
  --panel-hover:#3c4559;
  --line:rgba(255,255,255,.08);
  --line-strong:rgba(255,255,255,.14);
  --text:#eef2fa;
  --text-2:#cfd7e6;
  --muted:#9aa4ba;
  --dim:#6f7a90;
  --accent:#8aa6ff;
  --accent-2:#6f86f5;
  --accent-soft:rgba(138,166,255,.16);
  --accent-line:rgba(138,166,255,.42);
  --on-accent:#0d1220;
  --ok:#5be08f;
  --ok-soft:rgba(91,224,143,.13);
  --warn:#ffcc5c;
  --warn-soft:rgba(255,204,92,.13);
  --err:#ff8a8a;
  --err-soft:rgba(255,138,138,.13);
  --wlink:#9ec8ff;
  --bg-dim:.62;
  --card-tint:62%;
  --card-blur:14px;
  --glow-1:rgba(138,166,255,.18);
  --glow-2:rgba(86,214,186,.09);
  --modal-bg:#232938;
  --modal-line:rgba(255,255,255,.1);
  --scrim:rgba(8,11,18,.55);
  --track:rgba(255,255,255,.08);
  --win-shadow:0 34px 90px rgba(0,0,0,.55);
  --ease:cubic-bezier(.2,.8,.2,1);
  --r:12px;
}
*{box-sizing:border-box;margin:0;padding:0}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent-line);outline-offset:1px}
.desk{
  background:var(--desk-bg);
  color:var(--text);
  font:13.5px/1.6 "Microsoft YaHei UI","Segoe UI",system-ui,sans-serif;
  overflow:hidden;
  -webkit-font-smoothing:antialiased;
  user-select:none;
  transition:background .3s var(--ease);
}
button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
input{font:inherit;color:inherit;outline:none}
svg{display:block;flex:none}
.window::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(560px 360px at 4% -8%, var(--glow-1), transparent 70%),
    radial-gradient(520px 360px at 104% 110%, var(--glow-2), transparent 72%);
}
.custom-img{
  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  transform-origin:center;display:none;pointer-events:none;
}
.custom-scrim{position:absolute;inset:0;display:none;background:linear-gradient(180deg,rgba(12,16,26,var(--bg-dim)),rgba(12,16,26,calc(var(--bg-dim) * .8)))}
html[data-theme="custom"] .custom-img,html[data-theme="custom"] .custom-scrim{display:block}

.app{position:relative;z-index:2;height:100%;display:flex;flex-direction:column}

.titlebar{
  height:46px;flex:none;display:flex;align-items:center;gap:10px;
  padding:0 8px 0 14px;
}
.logo-img{width:22px;height:22px;border-radius:7px;object-fit:cover;box-shadow:0 2px 10px rgba(0,0,0,.25)}
.appname{font-size:13px;font-weight:600;letter-spacing:.3px}
.ver{font-size:11px;color:var(--dim);margin-left:2px}
.tb-space{flex:1}
.tb-btn{
  width:32px;height:32px;border-radius:9px;display:grid;place-items:center;color:var(--muted);
  transition:background .18s var(--ease),color .18s var(--ease),transform .18s var(--ease);position:relative;
}
.tb-btn:hover{background:var(--panel-2);color:var(--text)}
.tb-btn:active{transform:scale(.92)}
.tb-divider{width:1px;height:18px;background:var(--line);margin:0 4px}
.win-ctrl{width:36px;height:32px;border-radius:8px;display:grid;place-items:center;color:var(--dim);transition:background .18s,color .18s}
.win-ctrl:hover{background:var(--panel-2);color:var(--muted)}
.udot{display:none;position:absolute;top:6px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--accent);animation:pulse 2s infinite}
@keyframes pulse{
  0%{box-shadow:0 0 0 0 var(--accent-line)}
  70%{box-shadow:0 0 0 7px transparent}
  100%{box-shadow:0 0 0 0 transparent}
}

.body{flex:1;display:flex;min-height:0;border-top:1px solid var(--line)}

.rail{width:78px;flex:none;padding:16px 9px;display:flex;flex-direction:column;align-items:center;gap:6px;position:relative}
.pill{
  position:absolute;left:9px;right:9px;top:16px;height:60px;border-radius:14px;
  background:var(--accent-soft);border:1px solid var(--accent-line);
  transition:transform .28s var(--ease),background .3s;pointer-events:none;
}
.nav{
  width:60px;height:60px;border-radius:14px;position:relative;z-index:1;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:var(--muted);
  transition:color .2s var(--ease);
}
.nav:hover{color:var(--text)}
.nav.active{color:var(--accent)}
.nav span{font-size:10.5px;letter-spacing:.4px}

.main{flex:1;min-width:0;position:relative;overflow:hidden}
.page{
  position:absolute;inset:0;overflow-y:auto;padding:24px 28px 36px 24px;
  opacity:0;transform:translateY(10px);pointer-events:none;visibility:hidden;
  transition:opacity .24s var(--ease),transform .24s var(--ease),visibility .24s;
}
.page.active{opacity:1;transform:none;pointer-events:auto;visibility:visible}
.page::-webkit-scrollbar{width:8px}
.page::-webkit-scrollbar-thumb{background:var(--track);border-radius:8px}

.phead{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:16px}
.phead h1{font-size:19px;font-weight:600;letter-spacing:.3px}
.phead p{font-size:12px;color:var(--muted);margin-top:2px}

.btn{
  display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 14px;border-radius:10px;
  font-size:12.5px;background:var(--panel-3);color:var(--text);
  transition:background .18s var(--ease),transform .18s var(--ease),opacity .2s;
  white-space:nowrap;
}
.btn:hover{background:var(--panel-hover)}
.btn:active{transform:scale(.97)}
.btn.primary{background:linear-gradient(135deg,var(--accent),var(--accent-2));color:var(--on-accent);font-weight:600}
.btn.primary:hover{filter:brightness(1.06)}
.btn.ghost{background:var(--panel-2)}
.btn.ghost:hover{background:var(--panel-3)}
.btn.ghost.armed{color:var(--warn);background:var(--warn-soft)}
.btn:disabled{opacity:.45;cursor:default;transform:none}
.btn.sm{height:28px;padding:0 11px;font-size:12px;border-radius:9px}

.drop{
  border:1.5px dashed var(--line-strong);border-radius:16px;
  background:linear-gradient(180deg,color-mix(in srgb,var(--panel) 60%,transparent),color-mix(in srgb,var(--panel) 25%,transparent));
  padding:24px 20px;display:flex;flex-direction:column;align-items:center;gap:9px;cursor:pointer;
  transition:border-color .2s var(--ease),background .2s var(--ease),transform .2s var(--ease);
}
.drop:hover{border-color:var(--accent-line);background:var(--accent-soft)}
.drop.over{border-color:var(--accent);background:var(--accent-soft);transform:scale(1.008)}
.drop .ico{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent);margin-bottom:2px}
.drop h3{font-size:14px;font-weight:600}
.drop .sub{font-size:12px;color:var(--muted)}

.sec-title{display:flex;align-items:center;justify-content:space-between;margin:20px 2px 10px}
.sec-title h2{font-size:12.5px;font-weight:600;color:var(--muted);letter-spacing:.6px}

.card{
  background:color-mix(in srgb,var(--panel) var(--card-tint),transparent);backdrop-filter:blur(var(--card-blur)) saturate(1.25);border:1px solid var(--line);border-radius:var(--r);padding:15px 17px;
  transition:border-color .2s var(--ease),background .3s var(--ease),opacity .25s var(--ease),transform .25s var(--ease);
}
.card + .card{margin-top:10px}
.card:hover{border-color:var(--line-strong)}
.card.pending{opacity:0;transform:translateY(8px)}
.card.show{opacity:1;transform:none}

.card-head{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.fname{font-size:13.5px;font-weight:600}
.fmeta{font-size:11.5px;color:var(--muted);margin-left:auto;white-space:nowrap}
.card-actions{display:flex;gap:8px}

#resourceView{display:flex;gap:3px;padding:3px;border:1px solid var(--line);border-radius:11px;background:var(--panel)}
#resourceView button{display:flex;align-items:center;gap:6px;padding:5px 11px;color:var(--muted);font-size:12px;border-radius:8px}
#resourceView button:hover,.rv-row:hover{color:var(--text);background:var(--panel-2)}
#resourceView button[aria-pressed=true],.rv-row[aria-pressed=true]{color:var(--accent);background:var(--accent-soft)}
#pwModal .pw-row{flex-wrap:wrap}
#taskList .fname{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#taskList .card-head>:not(.fname){flex:none}
.rv{container-type:inline-size;--rv-tone:var(--muted);font-size:12px}
.rv [data-state=ok]{--rv-tone:var(--ok)}
.rv [data-state=locked],.rv [data-state=blocked]{--rv-tone:var(--err)}
.rv-tools,.rv-info,.rv-key,.rv-row,.rv-label{display:flex;align-items:center;gap:8px}
.rv-tools{justify-content:space-between;color:var(--muted);margin-bottom:6px;flex-wrap:wrap}
.rv-tools select{max-width:62%;padding:4px 8px;border:1px solid var(--line-strong);border-radius:7px;background:var(--panel-2);color:var(--text);font:inherit}
.rv-strip{overflow-x:auto;scrollbar-width:thin}
.rv-path{display:flex;align-items:center;justify-content:center;min-width:max-content;padding:6px 10px 4px;isolation:isolate;position:relative}
.rv-wall{display:flex;flex-direction:column;align-items:center;flex:0 0 94px;width:94px;color:var(--text-2);gap:3px;position:relative;border-radius:8px}
.rv-wall:not(:last-child):after{content:'';position:absolute;z-index:-1;top:59px;left:50%;width:100%;border-top:2px dashed var(--line-strong)}
.rv-wall svg{color:var(--rv-tone);width:110px;height:118px;overflow:visible;transition:transform .2s var(--ease)}
.rv-wall:hover svg,.rv-wall[aria-pressed=true] svg{transform:translateY(-4px)}
.rv-wall[aria-pressed=true] .rv-label{color:var(--accent);font-weight:600}
.rv-wall .rv-label{max-width:100%;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rv-mark{color:var(--rv-tone);font-size:11px;white-space:nowrap}
.rv-scan{animation:rv-sweep 1.2s ease-in-out infinite alternate}
@keyframes rv-sweep{from{transform:translateY(-28px)}to{transform:translateY(28px)}}
.rv-enter{animation:rv-rise .32s var(--ease)}
@keyframes rv-rise{from{opacity:.25;transform:translateY(7px)}to{opacity:1;transform:none}}
.rv-key{justify-content:center;gap:5px 16px;flex-wrap:wrap;color:var(--muted);font-size:11px;margin:8px 0 10px}
.rv-key span{display:inline-flex;gap:6px;align-items:center}
.rv-key i{display:inline-block;width:11px;height:12px;border-radius:2px;transform:skewY(18deg);border:1px solid var(--rv-tone);background:color-mix(in srgb,var(--rv-tone) var(--fill),transparent)}
.rv-info{border-top:1px solid var(--line);margin-top:6px;padding-top:9px;flex-wrap:wrap;overflow-wrap:anywhere}
.rv-info>div{flex:1;min-width:145px;color:var(--muted)}
.rv-info strong{display:block;color:var(--text);font-weight:500;unicode-bidi:plaintext}
.rv-entries{margin-top:6px;max-height:128px;overflow:auto;color:var(--muted);overflow-wrap:anywhere}
.rv-entries summary{cursor:pointer;color:var(--accent);padding:2px 0}
.rv-entries div{border-left:1px solid var(--line-strong);padding:2px 10px;margin-left:5px;unicode-bidi:plaintext}
.rv-tree{max-height:236px;overflow:auto;scrollbar-width:thin;padding:2px 0}
.rv-row{width:100%;border-radius:8px;text-align:left;padding:7px 9px;color:var(--text-2);font-size:12px;gap:9px}
.rv-row svg{width:20px;height:20px;flex:none;color:var(--rv-tone)}
.rv-branch{border-left:1px solid var(--line-strong);margin-left:18px;padding-left:10px;position:relative}
.rv-branch>.rv-row:before{position:absolute;left:0;width:11px;height:16px;margin-top:-15px;border:solid var(--line-strong);border-width:0 0 1px 0;border-radius:0 0 0 7px;content:''}
.rv-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext}
.rv-kind{font-size:11px;color:var(--muted);white-space:nowrap}
.rv-file{max-width:120px;overflow-wrap:anywhere;padding:8px;text-align:center;color:var(--muted);font-size:11px}
.rv-file svg{width:32px;display:block;margin:0 auto 6px;color:var(--text-2)}
.rv-file span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rv button:focus-visible,#resourceView button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
@container(max-width:560px){.rv-branch{margin-left:9px;padding-left:6px}.rv-kind{display:none}.rv-wall{flex-basis:82px;width:82px}.rv-wall svg{width:96px}}
@media(prefers-reduced-motion:reduce){.rv *{animation:none!important;transition:none!important}}
.pipe{display:flex;align-items:flex-start;padding:2px 2px 0;overflow-x:auto}
.node{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:82px;flex:none}
.dot{
  width:36px;height:36px;border-radius:12px;display:grid;place-items:center;
  background:var(--panel-3);color:var(--dim);border:1px solid var(--line);
  transition:all .3s var(--ease);
}
.nl{font-size:11.5px;color:var(--muted);transition:color .3s}
.ns{font-size:10.5px;color:var(--dim);min-height:14px;transition:color .3s}
.node.done .dot{background:var(--accent-soft);border-color:var(--accent-line);color:var(--accent)}
.node.done .nl{color:var(--text)}
.node.done .ns{color:var(--accent)}
.node.run .dot{background:var(--accent);border-color:var(--accent);color:var(--on-accent);animation:breathe 1.4s var(--ease) infinite}
.node.run .nl{color:var(--text)}
.node.run .ns{color:var(--accent)}
.node.fail .dot{background:var(--err-soft);border-color:var(--err);color:var(--err)}
.node.fail .ns{color:var(--err)}
.node.fail .nl{color:var(--text)}
@keyframes breathe{
  0%,100%{box-shadow:0 0 0 0 var(--accent-line)}
  50%{box-shadow:0 0 0 6px transparent}
}
.link{flex:1;min-width:26px;height:2px;margin-top:17px;border-radius:2px;background:var(--track);position:relative;overflow:hidden}
.link.done{background:linear-gradient(90deg,var(--accent),var(--accent-line))}
.link.run::after{content:"";position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,var(--accent),transparent);animation:flow 1.1s linear infinite}
@keyframes flow{from{transform:translateX(-100%)}to{transform:translateX(280%)}}

.progress{height:4px;border-radius:4px;background:var(--track);margin-top:14px;overflow:hidden}
.progress i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,var(--accent-2),var(--accent));transition:width .55s var(--ease)}
.log-line{margin-top:9px;font-size:11.5px;color:var(--muted);font-family:"Cascadia Mono",Consolas,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.done-chip{font-size:11px;color:var(--ok);background:var(--ok-soft);border-radius:999px;padding:1px 8px;margin-left:2px}
.done-chip.warn{color:var(--warn);background:var(--warn-soft)}
.done-chip.run{color:var(--accent);background:var(--accent-soft)}
.done-chip.err{color:var(--err);background:var(--err-soft)}
.done-chip.mute{color:var(--muted);background:var(--track)}
.step-line{margin-top:10px;font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.step-line b{color:var(--text-2);font-weight:600;margin-right:6px}
.fail-line{margin-top:10px;font-size:11.5px;color:var(--err);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fail-line b{font-weight:600;margin-right:6px}

.env-row{display:grid;grid-template-columns:1fr 120px 110px;align-items:center;gap:14px;padding:12px 4px}
.env-row + .env-row{border-top:1px solid var(--line)}
.env-name{font-size:13px}
.env-sub{font-size:11px;color:var(--dim);margin-top:1px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;border-radius:999px;padding:2px 10px;width:fit-content;white-space:nowrap}
.chip.ok{color:var(--ok);background:var(--ok-soft)}
.chip.bad{color:var(--warn);background:var(--warn-soft)}
.chip.accent{color:var(--accent);background:var(--accent-soft)}
.chip.done{color:var(--muted);background:var(--track)}

.wiki-wrap{display:grid;grid-template-columns:170px 1fr;gap:20px;height:calc(100% - 58px)}
.wcats{display:flex;flex-direction:column;gap:2px;padding-top:2px}
.wcat{text-align:left;font-size:12.5px;color:var(--muted);padding:7px 11px;border-radius:9px;transition:background .18s,color .18s}
.wcat:hover{background:var(--panel-2);color:var(--text)}
.wcat.active{background:var(--accent-soft);color:var(--accent)}
.wcontent{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px 24px;overflow-y:auto;user-select:text}
.wcontent::-webkit-scrollbar{width:8px}
.wcontent::-webkit-scrollbar-thumb{background:var(--track);border-radius:8px}
.wcontent h2{font-size:15.5px;margin:14px 0 7px}
.wcontent h2:first-child{margin-top:0}
.wcontent p{color:var(--text-2);font-size:13px;margin:6px 0}
.wcontent ul,.wcontent ol{color:var(--text-2);font-size:13px;padding-left:20px;margin:6px 0}
.wcontent li{margin:3px 0}
.wcontent code{background:var(--panel-3);border-radius:5px;padding:1px 6px;font-size:12px;font-family:Consolas,monospace;color:var(--accent)}
.wcontent a{color:var(--wlink)!important;text-decoration:underline;text-underline-offset:2px}
.wcontent a:hover{filter:brightness(1.12)}
.wres-tip{font-size:11.5px;color:var(--muted);margin-bottom:8px}
.wres-item{padding:10px 2px;border-bottom:1px solid var(--line)}
.wres-item:last-child{border-bottom:none}
.wres-title{font-size:12.5px;font-weight:600;color:var(--text);margin-bottom:3px}
.wres-snip{font-size:12.5px;color:var(--text-2);line-height:1.65}
.wres-snip mark{background:var(--accent-soft);color:var(--accent);border-radius:4px;padding:0 3px}
.wres-empty{font-size:13px;color:var(--muted);padding:28px 0;text-align:center}
.wsearch{display:flex;align-items:center;gap:8px;height:32px;padding:0 11px;border-radius:10px;background:var(--panel-2);border:1px solid var(--line);color:var(--muted);width:210px}
.wsearch input{background:none;border:none;flex:1;font-size:12.5px;color:var(--text)}
.wsearch input::placeholder{color:var(--dim)}
.sync-meta{font-size:11px;color:var(--dim);margin-right:4px}
.wiki-tools{display:flex;align-items:center;gap:10px}
.spin{animation:rot .8s linear infinite}
@keyframes rot{to{transform:rotate(360deg)}}

.themes{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:14px 0 16px}
.theme-card{
  border-radius:13px;padding:8px;background:var(--panel-2);border:1.5px solid var(--line);
  display:flex;flex-direction:column;gap:7px;text-align:left;
  transition:border-color .2s var(--ease),transform .2s var(--ease),background .2s;
}
.theme-card:hover{transform:translateY(-2px);border-color:var(--line-strong)}
.theme-card.active{border-color:var(--accent);background:var(--accent-soft)}
.theme-card span{font-size:11.5px;font-weight:600;padding:0 2px 2px;display:flex;align-items:center;gap:6px}
.theme-card.active span::after{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent);margin-left:auto}
.sw{height:52px;border-radius:9px;position:relative;overflow:hidden;border:1px solid var(--line);background-size:cover;background-position:center}
.sw::before{content:"";position:absolute;left:8px;top:8px;right:8px;bottom:8px;border-radius:6px}
.sw i{position:absolute;right:9px;bottom:9px;width:22px;height:8px;border-radius:4px}
.sw.sn{background:#1f2534}
.sw.sn::before{background:#2b3244}
.sw.sn i{background:linear-gradient(90deg,#8aa6ff,#6f86f5)}
.sw.sy{background:#1d1837}
.sw.sy::before{background:#2b2450}
.sw.sy i{background:linear-gradient(90deg,#bfa0ff,#d79be8)}
.sw.sd{background:#e8edf7}
.sw.sd::before{background:#ffffff}
.sw.sd i{background:linear-gradient(90deg,#5b7cfa,#7c6bf0)}
.sw.sc{display:grid;place-items:center;background:var(--panel-3);color:var(--muted)}
.sw.sc::before{display:none}
.sw.sc.has{background-size:cover;background-position:center;border-color:transparent}
.sw.sc.has svg{display:none}
.theme-card .sw-change{position:absolute;left:6px;top:6px;background:rgba(10,14,24,.62);color:#fff;font-size:10px;border-radius:6px;padding:1px 6px;display:none}
.theme-card .sw.sc.has .sw-change{display:block}

.set-group{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:2px 18px;margin-bottom:11px}
.set-row{display:flex;align-items:center;gap:16px;padding:11px 0}
.set-row + .set-row{border-top:1px solid var(--line)}
.set-label{font-size:13px}
.set-desc{font-size:11.5px;color:var(--muted);margin-top:1px}
.look-ctl{gap:12px}
.look-range{-webkit-appearance:none;appearance:none;width:180px;height:4px;border-radius:4px;background:var(--track);outline:none;cursor:pointer;accent-color:var(--accent)}
.look-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:14px;height:14px;border-radius:50%;background:var(--accent);border:2px solid var(--panel);box-shadow:0 1px 4px rgba(0,0,0,.3);cursor:pointer}
.look-val{min-width:40px;text-align:right;font-variant-numeric:tabular-nums}
.set-ctl{margin-left:auto;display:flex;align-items:center;gap:10px;flex:none}
.toggle{width:38px;height:21px;border-radius:999px;background:var(--panel-3);position:relative;transition:background .2s var(--ease)}
.toggle::after{content:"";position:absolute;top:2.5px;left:2.5px;width:16px;height:16px;border-radius:50%;background:var(--muted);transition:transform .22s var(--ease),background .2s}
.toggle.on{background:var(--accent)}
.toggle.on::after{transform:translateX(17px);background:var(--on-accent)}
.toggle.on::after{background:#fff}
.val{font-size:12.5px;color:var(--muted);max-width:250px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.val.missing{color:var(--warn);font-weight:600}
.val.val-wide{max-width:340px;font-size:11.5px}

.eng-row{display:grid;grid-template-columns:132px 1fr 78px;align-items:center;gap:14px;padding:11px 4px}
.eng-row + .eng-row{border-top:1px solid var(--line)}
.eng-name{font-size:13px;font-weight:600}
.eng-desc{font-size:11.5px;color:var(--muted)}

.mask{
  position:fixed;inset:0;background:var(--scrim);backdrop-filter:blur(6px);
  display:grid;place-items:center;z-index:50;opacity:0;pointer-events:none;visibility:hidden;transition:opacity .22s var(--ease),visibility .22s;
}
.mask.show{opacity:1;pointer-events:auto;visibility:visible}
.modal{
  width:392px;background:var(--modal-bg);border:1px solid var(--modal-line);border-radius:18px;
  padding:22px 22px 18px;box-shadow:var(--win-shadow);
  transform:translateY(10px) scale(.98);transition:transform .26s var(--ease);
}
.mask.show .modal{transform:none}
.modal.shake{animation:shake .32s var(--ease)}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}
.modal h3{font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px}
.layer-chip{font-size:10.5px;color:var(--warn);background:var(--warn-soft);border-radius:6px;padding:1px 7px;font-weight:500}
.modal .msub{font-size:11.5px;color:var(--muted);margin:4px 0 12px}
.attempts{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
.att{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--muted)}
.att .x{color:var(--dim)}
.pw-input{
  width:100%;height:38px;border-radius:11px;background:var(--panel-2);border:1px solid var(--line);
  padding:0 12px;font-size:13px;color:var(--text);transition:border-color .2s;
}
.pw-input:focus{border-color:var(--accent-line)}
.pw-input::placeholder{color:var(--dim)}
.pw-hint{font-size:11px;color:var(--err);min-height:17px;margin:5px 2px 2px}
.pw-row{display:flex;align-items:center;gap:8px;margin-top:4px}
.pw-row .chk{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted)}
.pw-row .chk i{width:14px;height:14px;border-radius:4px;border:1px solid var(--line-strong);display:inline-block}
.pw-row .chk i.on{background:var(--accent);border-color:var(--accent);box-shadow:inset 0 0 0 3px var(--modal-bg)}
.pw-btns{margin-left:auto;display:flex;gap:8px}
.pw-field{position:relative;display:flex;align-items:center}
.pw-field .pw-input{padding-right:104px}
.pw-tools{position:absolute;right:6px;display:flex;gap:2px}
.pw-ico{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:var(--muted);transition:background .15s,color .15s}
.pw-ico:hover{background:var(--panel-3);color:var(--text)}
.pw-ico.on{color:var(--accent)}
.pw-actions{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 6px}

.dir-opts{display:flex;flex-direction:column;gap:7px;margin-bottom:10px}
.dir-opt{
  display:flex;align-items:center;gap:9px;font-size:12px;color:var(--text-2);
  background:var(--panel-2);border:1px solid var(--line);border-radius:10px;padding:8px 11px;text-align:left;
  transition:border-color .18s,background .18s;
}
.dir-opt:hover{border-color:var(--accent-line);background:var(--accent-soft)}
.dir-opt small{color:var(--dim);margin-left:auto}
.dir-req{font-size:11px;color:var(--warn)}
.batch-list{display:flex;flex-direction:column;max-height:240px;overflow-y:auto;margin:10px 0 14px;border:1px solid var(--line);border-radius:11px;background:var(--panel-2)}
.batch-item{display:flex;align-items:center;gap:9px;padding:9px 12px;font-size:12.5px;color:var(--text-2);cursor:pointer;white-space:nowrap}
.batch-item + .batch-item{border-top:1px solid var(--line)}
.batch-item > i{width:14px;height:14px;border-radius:4px;border:1px solid var(--line-strong);display:inline-block;flex:none}
.batch-item > i.on{background:var(--accent);border-color:var(--accent);box-shadow:inset 0 0 0 3px var(--modal-bg)}
.batch-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--text)}
.batch-fmt{flex:none;font-size:10.5px;color:var(--accent);background:var(--accent-soft);border-radius:6px;padding:1px 7px}
.batch-fmt.unknown{color:var(--muted);background:var(--track)}
.batch-size{flex:none;font-size:11px;color:var(--muted);min-width:58px;text-align:right}
#batchModal{width:470px}

.popover{
  position:absolute;top:52px;right:56px;width:300px;background:var(--modal-bg);
  border:1px solid var(--modal-line);border-radius:16px;padding:16px;z-index:40;
  box-shadow:var(--win-shadow);opacity:0;transform:translateY(-6px) scale(.98);pointer-events:none;visibility:hidden;
  transition:opacity .2s var(--ease),transform .2s var(--ease),visibility .2s;
}
.popover.show{opacity:1;transform:none;pointer-events:auto;visibility:visible}
.popover h4{font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:8px}
.ver-tag{font-size:10.5px;color:var(--accent);background:var(--accent-soft);border-radius:6px;padding:1px 7px}
.popover p{font-size:12px;color:var(--muted);margin:8px 0 12px}
.pop-btns{display:flex;gap:8px;justify-content:flex-end}

.toast-wrap{position:absolute;right:18px;bottom:16px;display:flex;flex-direction:column;gap:8px;z-index:80;align-items:flex-end}
.toast{
  background:var(--modal-bg);border:1px solid var(--modal-line);border-radius:11px;
  padding:9px 14px;font-size:12.5px;color:var(--text);box-shadow:var(--win-shadow);
  animation:toastIn .28s var(--ease);
}
.toast.out{animation:toastOut .22s var(--ease) forwards}
@keyframes toastIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes toastOut{to{opacity:0;transform:translateY(6px)}}

.help-sheet{width:400px;background:var(--modal-bg);border:1px solid var(--modal-line);border-radius:18px;padding:22px;box-shadow:var(--win-shadow);transform:translateY(10px) scale(.98);transition:transform .26s var(--ease)}
.mask.show .help-sheet{transform:none}
.help-sheet h3{font-size:15px;font-weight:600;margin-bottom:12px}
.help-item{display:flex;align-items:center;justify-content:space-between;padding:8px 0;font-size:12.5px;color:var(--text-2)}
.help-item + .help-item{border-top:1px solid var(--line)}
.guide-modal{width:540px;max-height:82vh;display:flex;flex-direction:column}
.guide-body{overflow-y:auto;margin:10px 0 12px;padding-right:4px;font-size:12.5px;color:var(--text-2);line-height:1.7;user-select:text}
.guide-body h4{font-size:12.5px;font-weight:600;color:var(--text);margin:12px 0 4px}
.guide-body h4:first-child{margin-top:0}
.guide-body p{margin:3px 0}
.guide-body ul{padding-left:18px;margin:3px 0}
.guide-body li{margin:2px 0}
.guide-body code{background:var(--panel-3);border-radius:5px;padding:1px 5px;font-size:11.5px;font-family:Consolas,monospace;color:var(--accent)}
.guide-cmd{background:var(--panel-2);border:1px solid var(--line);border-radius:9px;padding:8px 10px;font:11px/1.65 Consolas,monospace;color:var(--text-2);white-space:pre-wrap;word-break:break-all;margin:4px 0 0}
.kbd{font-size:11px;color:var(--muted);background:var(--panel-2);border-radius:6px;padding:2px 8px;font-family:Consolas,monospace}
.help-note{font-size:11.5px;color:var(--dim);margin-top:12px}

.crop-sheet{width:500px;background:var(--modal-bg);border:1px solid var(--modal-line);border-radius:18px;padding:20px;box-shadow:var(--win-shadow);transform:translateY(10px) scale(.98);transition:transform .26s var(--ease)}
.mask.show .crop-sheet{transform:none}
.crop-sheet h3{font-size:15px;font-weight:600}
.crop-sheet .msub{font-size:11.5px;color:var(--muted);margin:4px 0 12px}
.crop-frame{width:100%;aspect-ratio:5/3;border-radius:12px;overflow:hidden;position:relative;background:#0b0e14;cursor:grab;touch-action:none}
.crop-frame:active{cursor:grabbing}
.crop-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:center;pointer-events:none;user-select:none}
.crop-ctl{display:flex;align-items:center;gap:10px;margin:12px 2px 14px}
.crop-ctl span{font-size:11.5px;color:var(--muted)}
.crop-ctl input[type=range]{flex:1;accent-color:var(--accent)}
.crop-btns{display:flex;justify-content:flex-end;gap:8px}

.an-bar{display:flex;align-items:center;gap:12px;padding:10px 14px;flex-wrap:nowrap}
.an-file{display:flex;align-items:center;gap:10px;flex:1 1 150px;min-width:0;cursor:pointer;padding:6px 9px;margin:-6px -9px;border-radius:12px;border:1px solid var(--line);transition:border-color .18s var(--ease),background .18s var(--ease)}
.an-file:hover{border-color:var(--accent-line);background:var(--accent-soft)}
.an-file > div:last-child{min-width:0;flex:1}
.an-file .fname,.an-file .an-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.an-fico{width:36px;height:36px;border-radius:11px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;flex:none}
.an-sub{font-size:11px;color:var(--dim)}
.an-files{display:flex;gap:6px;flex:none;flex-wrap:nowrap}
.an-bar .seg{flex:none}
.an-bar #anRun{flex:none}
.fchip{font-size:11.5px;padding:4px 10px;border-radius:999px;background:var(--panel-2);color:var(--muted);border:1px solid var(--line);transition:all .18s var(--ease)}
.fchip:hover{color:var(--text);border-color:var(--line-strong)}
.fchip.on{background:var(--accent-soft);color:var(--accent);border-color:var(--accent-line)}
.seg{margin-left:auto;display:flex;background:var(--panel-2);border:1px solid var(--line);border-radius:11px;padding:3px;gap:2px}
.seg-btn{font-size:12px;padding:4px 12px;border-radius:8px;color:var(--muted);transition:all .2s var(--ease)}
.seg-btn:hover{color:var(--text)}
.seg-btn.on{background:var(--accent);color:var(--on-accent);font-weight:600}

.an-map-card{margin-top:10px;padding:14px 16px 12px}
.an-head{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--muted);letter-spacing:.5px}
.an-badge{font-size:10.5px;background:var(--panel-2);border-radius:6px;padding:1px 7px;color:var(--muted)}
.mind{display:flex;align-items:center;min-height:200px;padding:14px 2px 6px;overflow-x:auto}
.mind::-webkit-scrollbar{height:6px}
.mind::-webkit-scrollbar-thumb{background:var(--track);border-radius:6px}
.mroot{flex:none;display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;border-radius:12px;padding:9px 14px;
  background:linear-gradient(135deg,var(--accent),var(--accent-2));color:var(--on-accent);box-shadow:0 6px 18px rgba(0,0,0,.16);white-space:nowrap}
.mroot.ghost{background:var(--panel-2);color:var(--dim);font-weight:500;box-shadow:none}
.mbranches{position:relative;display:flex;flex-direction:column;gap:12px;padding-left:30px}
.mbranches:empty{display:none}
.mbranches::before{content:"";position:absolute;left:14px;top:22px;bottom:22px;width:2px;border-radius:2px;background:var(--line-strong)}
.mbranch{position:relative;display:flex;align-items:flex-start;gap:12px;animation:leafIn .3s var(--ease)}
.mbranch::before{content:"";position:absolute;left:-16px;top:17px;width:16px;height:2px;background:var(--line-strong)}
.mb-node{flex:none;display:flex;align-items:center;gap:7px;background:var(--panel-2);border:1px solid var(--line-strong);border-radius:11px;padding:7px 12px;font-size:12px;font-weight:600;color:var(--text);white-space:nowrap}
.mb-node svg{color:var(--accent)}
.mleaves{display:flex;flex-direction:column;gap:6px;border-left:2px solid var(--line);padding-left:14px;margin-left:2px}
.mleaf{font-size:11.5px;color:var(--text-2);background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:6px 11px;max-width:490px;line-height:1.55;animation:leafIn .32s var(--ease);cursor:pointer;transition:border-color .15s,background .15s}
.mleaf:hover{border-color:var(--accent-line);background:var(--accent-soft)}
.mleaf::after{content:"↗";margin-left:6px;font-size:11px;color:var(--dim)}
.mleaf:hover::after{color:var(--accent)}
@keyframes leafIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}

.an-status{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:12px;color:var(--muted);min-height:38px}
.as-dot{width:8px;height:8px;border-radius:50%;background:var(--dim);flex:none;transition:background .2s}
.as-dot.run{background:var(--accent);animation:pulse 1.4s infinite}
.as-dot.ok{background:var(--ok)}
.as-dot.err{background:var(--err)}
.an-ask{display:none;margin-top:8px;align-items:center;gap:12px;background:var(--accent-soft);border:1px solid var(--accent-line);border-radius:11px;padding:9px 12px;font-size:12.5px;color:var(--text);animation:leafIn .28s var(--ease)}
.an-ask.show{display:flex}
.an-ask .abtns{margin-left:auto;display:flex;gap:8px;flex:none}

.an-result{display:none;margin-top:10px;padding:14px 16px}
.an-result.show{display:block;animation:leafIn .3s var(--ease)}
.res-label{font-size:11px;color:var(--muted);letter-spacing:.5px;margin-bottom:4px}
.res-text{font-size:13.5px;font-weight:600;line-height:1.6}
.res-btns{display:flex;gap:8px;margin-top:11px}
.res-evidence{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:9px}
.res-evidence:empty{display:none}
.res-ev-tip{font-size:11px;color:var(--muted);margin-right:2px}
.res-chip{font-size:11px;color:var(--accent);background:var(--accent-soft);border:1px solid var(--accent-line);border-radius:999px;padding:1px 9px;line-height:1.7;transition:background .15s,color .15s}
.res-chip:hover{background:var(--accent);color:var(--on-accent)}

.an-manual{display:none;margin-top:10px;padding:14px 16px}
.an-manual.show{display:block;animation:leafIn .3s var(--ease)}
.man-note{font-size:11.5px;color:var(--muted)}
.tool-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:11px}
.tool-btn{display:flex;align-items:center;gap:8px;font-size:12.5px;padding:10px 12px;border-radius:10px;background:var(--panel-2);border:1px solid var(--line);color:var(--text-2);transition:all .18s var(--ease);text-align:left}
.tool-btn svg{color:var(--muted);flex:none}
.tool-btn:hover{border-color:var(--accent-line);color:var(--text);background:var(--accent-soft)}
.tool-btn:hover svg{color:var(--accent)}
.hex-wrap{display:none;margin-top:11px}
.hex-wrap.show{display:block}
.hexdump{background:var(--panel-2);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font:11.5px/1.7 Consolas,monospace;color:var(--text-2);white-space:pre;overflow:auto;max-height:300px;min-height:58px}
.hex-bar{display:none;align-items:center;gap:8px;margin-top:8px;font-size:11.5px;color:var(--muted)}
.hex-bar span{flex:1}
html[data-host="1"] .hex-bar{display:flex}
.wcontent img{cursor:zoom-in;max-width:100%;border-radius:10px}
#imgMask{background:rgba(10,14,22,.5);cursor:zoom-out}
.img-x{position:absolute;top:18px;right:18px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--panel-2);border:1px solid var(--line-strong);color:var(--text);cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:background .18s var(--ease),transform .18s var(--ease)}
.img-x:hover{background:var(--panel-hover);transform:scale(1.06)}
#imgMask img{max-width:88vw;max-height:88vh;border-radius:12px;box-shadow:0 24px 70px rgba(0,0,0,.6);transform:scale(.96);transition:transform .22s var(--ease)}
#imgMask.show img{transform:scale(1)}
.prop-modal{width:470px;max-height:78vh;display:flex;flex-direction:column}
.prop-list{overflow-y:auto;margin:8px 0 12px;padding-right:4px;user-select:text}
.prop-row{display:flex;gap:12px;padding:7px 2px;font-size:12px;border-bottom:1px solid var(--line)}
.prop-row:last-child{border-bottom:none}
.prop-k{color:var(--muted);width:88px;flex:none}
.prop-v{color:var(--text-2);flex:1;word-break:break-all;font-family:Consolas,"Microsoft YaHei UI",monospace}
html[data-host="1"] .window{position:fixed;left:0;top:0;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;box-shadow:none;transform:none;transition:none}
html[data-host="1"] body{background:var(--bg)}

.rec-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-bottom:12px}
.rec-tab{font-size:12px;padding:6px 13px;color:var(--muted);border-radius:9px 9px 0 0;border:1px solid transparent;border-bottom:none;transition:all .18s var(--ease)}
.rec-tab:hover{color:var(--text)}
.rec-tab.on{color:var(--accent);background:var(--accent-soft);border-color:var(--accent-line)}
.rec-pane{display:none}
.rec-pane.on{display:block;min-height:158px}
.rec-checks{display:grid;grid-template-columns:1fr 1fr;gap:9px 14px;margin-bottom:12px}
.chk{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:var(--text-2);white-space:nowrap;cursor:pointer}
.chk i{width:14px;height:14px;border-radius:4px;border:1px solid var(--line-strong);display:inline-block;flex:none;transition:all .15s}
.chk i.on{background:var(--accent);border-color:var(--accent);box-shadow:inset 0 0 0 3px var(--modal-bg)}
.rec-grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.rec-grid2 label,.rec-lbl{display:flex;flex-direction:column;gap:5px;font-size:11.5px;color:var(--muted)}
.rec-lbl{margin-bottom:10px}
.pw-row .chk{white-space:nowrap}
#page-nav{padding:16px 22px 14px 14px}
#page-nav.active{display:flex}
.nv-wrap{display:flex;gap:16px;flex:1;min-width:0;min-height:0;width:100%}
.nv-side{width:148px;flex:none;display:flex;flex-direction:column;gap:2px;overflow-y:auto}
.nv-label{font-size:11px;color:var(--dim);padding:8px 12px 4px;letter-spacing:.5px}
.nv-cat{text-align:left;font-size:12.5px;padding:8px 12px;border-radius:10px;color:var(--muted);border-left:3px solid transparent;transition:all .18s var(--ease)}
.nv-cat:hover{background:var(--panel-2);color:var(--text)}
.nv-cat.on{background:var(--accent-soft);color:var(--accent);border-left-color:var(--accent);font-weight:600}
.nv-main{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0}
.nv-head{display:flex;align-items:flex-end;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.nv-head h2{font-size:20px;font-weight:700}
.nv-count{font-size:11.5px;color:var(--muted);margin-top:2px}
.nv-updated{font-size:11px;color:var(--dim);margin-top:1px}
.nv-refresh{flex:none;margin-bottom:1px}
.nv-refresh.hasupd{border-color:var(--accent-line);color:var(--accent)}
.nv-refresh:disabled{opacity:.55}
.nv-dot{width:6px;height:6px;border-radius:50%;background:var(--warn);display:none;margin-left:2px}
.nv-refresh.hasupd .nv-dot{display:inline-block}
.nv-tools{margin-left:auto;display:flex;align-items:center;gap:8px;flex:none}
.nv-tools .wsearch{width:230px;flex:none}
.nv-main{overflow:hidden}
.nv-wrap{overflow:hidden}
.nv-select{height:32px;border-radius:10px;background:var(--panel-2);border:1px solid var(--line);color:var(--text);padding:0 10px;font-size:12px;outline:none}
.nv-grid{flex:1;overflow-y:auto;overflow-x:hidden;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding:2px 6px 16px 2px;align-content:start;grid-auto-rows:max-content}
.nv-grid::-webkit-scrollbar{width:8px}
.nv-grid::-webkit-scrollbar-thumb{background:var(--track);border-radius:8px}
.nv-card{background:color-mix(in srgb,var(--panel) var(--card-tint),transparent);backdrop-filter:blur(var(--card-blur)) saturate(1.25);border:1px solid var(--line);border-radius:14px;padding:14px 14px 14px;display:flex;flex-direction:column;gap:7px;transition:all .2s var(--ease);min-width:0;min-height:0}
.nv-card .nv-row{min-width:0}
.nv-grid > *{min-width:0}
.nv-card:hover{border-color:var(--accent-line);transform:translateY(-2px)}
.nv-name{font-size:14px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:none;display:block}
.nv-name:hover{color:var(--accent)}
.nv-uid{font-size:10.5px;color:var(--dim);font-family:Consolas,monospace;letter-spacing:.6px}
.nv-row{display:flex;gap:6px;font-size:11.5px;color:var(--muted);align-items:flex-start;line-height:1.5}
.nv-k{color:var(--dim);flex:none}
.nv-link{color:var(--accent);text-decoration:none;overflow-wrap:anywhere;word-break:break-all}
.nv-link:hover{text-decoration:underline}
.nv-rel{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:11px}
.nv-rate{cursor:pointer;align-items:center;flex-wrap:wrap}
.nv-stars{display:inline-flex;gap:1px;color:var(--dim);font-size:12px;line-height:1}
.nv-star.on{color:#ffcc5c}
.nv-rate-info{font-size:11px;color:var(--muted);margin-left:2px}
.nv-rate-info b{color:#ffcc5c}
.nv-btn{margin-top:auto;width:100%;text-align:center;padding:6px 20px;border-radius:9px;background:var(--accent-soft);border:1px solid var(--accent-line);color:var(--accent);font-size:12px;font-weight:600;text-decoration:none;transition:all .18s}
.nv-btn:hover{background:var(--accent);color:var(--on-accent)}
.nv-empty{grid-column:1/-1;text-align:center;color:var(--muted);padding:48px 0;font-size:13px}
.nv-empty button{margin-top:10px}
.nv-d-head{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.nv-d-logo{width:44px;height:44px;border-radius:12px;object-fit:cover;background:var(--panel-3);flex:none}
.nv-d-title{font-size:17px;font-weight:700;color:var(--text);word-break:break-all}
.nv-d-uid{font-size:11px;color:var(--dim);font-family:Consolas,monospace;margin-top:2px}
.nv-d-row{display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--line);font-size:12.5px;color:var(--text-2);line-height:1.6}
.nv-d-k{width:64px;flex:none;color:var(--muted)}
.nv-d-v{flex:1;min-width:0;word-break:break-all}
.nv-d-actions{display:flex;gap:8px;margin-top:14px}
.nv-d-actions .btn{flex:1;justify-content:center}
.grp-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.grp-card{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:14px;background:var(--panel-2);border:1px solid var(--line);text-decoration:none;transition:all .18s var(--ease)}
.grp-card:hover{border-color:var(--accent-line);background:var(--accent-soft);transform:translateY(-1px)}
.grp-dot{width:8px;height:8px;border-radius:50%;background:#ffcc5c;box-shadow:0 0 10px rgba(255,204,92,.7);flex:none}
.grp-text{display:flex;flex-direction:column;gap:2px}
.grp-text b{font-size:13.5px;color:var(--text);font-weight:600}
.grp-text small{font-size:11px;color:var(--muted)}
.mod-list{display:flex;flex-direction:column}
.mod-card{display:flex;gap:12px;padding:12px 0;border-top:1px solid var(--line)}
.mod-card:first-child{border-top:0}
.mod-ico{width:38px;height:38px;border-radius:11px;flex:none;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent)}
.mod-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.mod-top{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}
.mod-name{font-size:13px;font-weight:600}
.mod-ver{font-size:11px;color:var(--dim);font-family:"Cascadia Mono",Consolas,monospace}
.mod-size{font-size:11px;color:var(--dim)}
.mod-chip{margin-left:auto}
.mod-chip.ok{color:var(--ok);background:var(--ok-soft)}
.mod-chip.accent{color:var(--accent);background:var(--accent-soft)}
.mod-chip.warn{color:var(--warn);background:var(--warn-soft)}
.mod-chip.err{color:var(--err);background:var(--err-soft)}
.mod-chip.done{color:var(--muted);background:var(--track)}
.mod-desc{font-size:11.5px;color:var(--muted);line-height:1.5;overflow-wrap:anywhere}
.mod-note{font-size:11px;color:var(--dim);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mod-note.update{color:var(--accent)}
.mod-progress{height:4px;border-radius:4px;background:var(--track);overflow:hidden;margin-top:2px}
.mod-progress i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,var(--accent-2),var(--accent))}
.mod-progress.indet i{margin-left:0;animation:modflow 1.2s linear infinite}
@keyframes modflow{0%{margin-left:-38%}100%{margin-left:100%}}
.mod-err{font-size:11.5px;color:var(--err);line-height:1.5;overflow-wrap:anywhere}
.mod-foot{display:flex;align-items:center;gap:10px;margin-top:2px;min-height:28px}
.mod-acts{margin-left:auto;display:flex;gap:6px;flex:none}
.desk{position:absolute;inset:0;width:1080px;height:648px;transform-origin:0 0;background:var(--bg)}
.titlebar,.main{pointer-events:none}
.nav{touch-action:manipulation}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
</style>
<div class="window desk" id="win">
  <div class="app">
    <div class="titlebar">
      <img class="logo-img" src="assets/biglogo.png" alt="合月亭">
      <div class="appname">合月亭｜GAL工具箱</div>
      <div class="ver" id="appVer" data-product-version>v1.1.0</div>
      <div class="tb-space"></div>
      <button class="tb-btn" id="helpBtn" title="关于" aria-label="关于">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 1 1 3.9 2.4c-.8.4-1.3 1-1.3 1.9"/><circle cx="12" cy="17.2" r=".6" fill="currentColor" stroke="none"/></svg>
      </button>
      <button class="tb-btn" id="updateBtn" title="更新" aria-label="更新">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 19h14"/></svg>
        <i class="udot" id="udot"></i>
      </button>
      <button class="tb-btn" id="gearBtn" title="设置" aria-label="设置">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
      </button>
      <div class="tb-divider"></div>
      <div class="win-ctrl" role="button" tabindex="0" aria-label="最小化"><svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.3"><path d="M1 6h10"/></svg></div>
      <div class="win-ctrl" role="button" tabindex="0" aria-label="最大化"><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1" y="1" width="10" height="10" rx="1.5"/></svg></div>
      <div class="win-ctrl" role="button" tabindex="0" aria-label="关闭"><svg width="11" height="11" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg></div>
    </div>
    <div class="body">
      <div class="rail">
        <div class="pill" id="pill"></div>
        <button class="nav active" data-page="tasks">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 3.9 6.2A2 2 0 0 1 5.8 5h4.4l2 2.4h6a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 11h18"/></svg>
          <span>任务</span>
        </button>
        <button class="nav" data-page="analyze">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6"/><path d="m15.2 15.2 4.3 4.3"/><path d="M7.5 10.5h1.6l1.1-2.3 1.5 4.2 1.1-1.9h1.2"/></svg>
          <span>分析</span>
        </button>
        <button class="nav" data-page="env">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6z"/><path d="m9 12 2.2 2.2L15.4 10"/></svg>
          <span>环境</span>
        </button>
        <button class="nav" data-page="wiki">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20.5V5.5"/><path d="M8.5 7.5h6M8.5 11h4.5"/></svg>
          <span>Wiki</span>
        </button>
        <button class="nav" data-page="nav">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.8 2.8 4.2 6 4.2 9s-1.4 6.2-4.2 9c-2.8-2.8-4.2-6-4.2-9s1.4-6.2 4.2-9z"/></svg>
          <span>导航</span>
        </button>
        <button class="nav" data-page="settings">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>
          <span>设置</span>
        </button>
      </div>
      <div class="main">
        <section class="page active" id="page-tasks">
          <div class="phead">
            <div>
              <h1>任务</h1>
              <p>拖入任意文件或文件夹，自动逐层识别并解包</p>
            </div>
          </div>
          <div class="drop" id="drop">
            <div class="ico">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5"/><path d="m7.5 9.5 4.5-4.5 4.5 4.5"/><path d="M4 16.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5"/></svg>
            </div>
            <h3>拖入文件或文件夹</h3>
            <div class="sub">松手即开始 · 按文件头魔数识别，加密与压缩优先处理</div>
            <button class="btn ghost sm" id="pickBtn" style="margin-top:4px">选择文件…</button>
          </div>
          <div class="sec-title"><h2>最近任务</h2>
            <div id="resourceView" role="group" aria-label="资源透视视图">
              <button type="button" data-view="wall" aria-pressed="true"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M2 5l5 2v11l-5-2zM7 3l5 2v11l-2-1M12 1l5 2v11l-2-1"/></svg>层墙视图</button>
              <button type="button" data-view="tree" aria-pressed="false"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M4 6v10h6M4 9h6"/><rect x="2" y="2" width="5" height="4" rx="1"/><rect x="10" y="7" width="7" height="4" rx="1"/><rect x="10" y="14" width="7" height="4" rx="1"/></svg>结构树</button>
            </div>
          </div>
          <div id="taskList"></div>
        </section>
        <section class="page" id="page-env">
          <div class="phead">
            <div>
              <h1>环境</h1>
              <p>检测游戏运行所需的运行库，缺失项可一键安装</p>
            </div>
            <button class="btn ghost" id="rescanBtn">重新检测</button>
          </div>
          <div class="card" id="runtimeBox" style="padding:6px 18px">
          </div>
          <div style="margin-top:10px;font-size:11.5px;color:var(--dim);padding:0 4px">安装会从微软官方地址下载并依次静默执行，触发 UAC 前会有提示。离线时请手动下载并安装对应运行库。</div>
        </section>
        <section class="page" id="page-analyze">
          <div class="phead">
            <div>
              <h1>分析工具</h1>
            </div>
          </div>
          <div class="card an-bar">
            <div class="an-file" id="anFileBox" title="点击查看文件属性">
              <div class="an-fico">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>
              </div>
              <div>
                <div class="fname" id="anName">未选择文件</div>
                <div class="an-sub" id="anSub">选择示例文件或拖入文件</div>
              </div>
            </div>
<div class="an-files" id="anFiles"><button class="fchip">选择文件…</button></div>
            <div class="seg" id="anSeg">
              <button class="seg-btn on" data-mode="auto">自动分析</button>
              <button class="seg-btn" data-mode="manual">专业工具</button>
            </div>
            <button class="btn primary" id="anRun">开始分析</button>
          </div>
          <div class="card an-map-card" id="anMapCard">
            <div class="an-head"><span>推理过程</span><span class="an-badge" id="anModeTag">自动分析</span></div>
            <div class="mind" id="mind">
              <div class="mroot ghost" id="mroot">等待选择文件</div>
              <div class="mbranches" id="mbranches"></div>
            </div>
            <div class="an-status" id="anStatus"><span class="as-dot" id="asDot"></span><span id="anStatusTxt">选择文件后点击「开始分析」</span></div>
            <div class="an-ask" id="anAsk">
              <span id="anAskTxt"></span>
              <div class="abtns">
                <button class="btn sm ghost" id="askStop">采用当前结果</button>
                <button class="btn sm primary" id="askGo">继续分析</button>
              </div>
            </div>
          </div>
          <div class="card an-result" id="anResult">
            <div class="res-label">分析结果</div>
            <div class="res-text" id="resText"></div>
            <div class="res-evidence" id="resEvidence"></div>
            <div class="res-btns">
              <button class="btn sm primary" id="resGo">按此结果开始解包</button>
              <button class="btn sm ghost" id="resCopyConcl">复制结论</button>
              <button class="btn sm ghost" id="resCopy">复制分析报告</button>
            </div>
          </div>
        </section>
        <section class="page" id="page-wiki">
          <div class="phead">
            <div>
              <h1>Wiki</h1>
              <p>内置离线知识库 · 来自合月亭 Wiki</p>
            </div>
            <div class="wiki-tools">
              <div class="wsearch">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
                <input id="wikiSearch" placeholder="搜索条目…" aria-label="搜索条目">
              </div>
              <span class="sync-meta" id="syncMeta">内置快照</span>
              <button class="btn ghost sm" id="syncBtn">
                <svg id="syncIco" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/></svg>
                <span id="syncTxt">同步数据</span>
              </button>
            </div>
          </div>
          <div class="wiki-wrap">
            <div class="wcats" id="wcats">
<button class="wcat">wiki说明</button><button class="wcat">下载相关问题</button><button class="wcat">解密相关问题</button><button class="wcat active">解压相关问题</button><button class="wcat">运行相关问题</button><button class="wcat">GAL常用工具</button><button class="wcat">寻找资源的逻辑</button><button class="wcat">专业术语参考</button><button class="wcat">疑难杂症</button>
            </div>
            <div class="wcontent" id="wcontent">
<h2><b>常规流程</b></h2><p><b>1.电脑PC端</b></p><p><span>电脑推荐使用<a>7-zip</a>和<a>WINRAR</a>和<a>Bandzip</a>（放官网而不是下载链接的原因是让你下载最新版本）。</span></p><p><span>如果软件在你的使用习惯下解压时<i>不<u>会自动创建文件夹</u></i>（不清楚就去试），你需要提前创建一个文件夹，把压缩包放进去再解压，不然会导致文件<i><u>散的到处都是</u></i>，清理十分麻烦（可按创建文件时间排序来清理）。</span></p><p><span>右击压缩包选择 ——&gt; 解压到当前文件夹</span></p><p><b>2.手机（安卓）端</b></p><p><span>安卓端推荐使用 <a>ZArchiver</a> 和 <a>MT管理器</a>进行解压（一些手机系统的 自带解压已经完全够自用）</span></p><p><b>3.手机iOS端</b></p><p><span>iOS端在 AppStore 下载解压专家即可</span></p><p><b>4.注意事项</b></p><p><span>如果是分卷压缩（001/part1/Z01等</span><span><b>含有</b></span><span><b>序号的后缀</b>），</span><span><b>请全部下载</b></span><span><b>！</b></span><b>保证下载的压缩包名称、大小和下载页面的一致</b><span>，然后解压排首位的压缩包。</span></p><p><span>压缩包如果后缀是exe，可能是自解压程序，双击即可解压，但相对中毒风险更高。</span></p>
            </div>
          </div>
        </section>
        <section class="page" id="page-nav">
          <div class="nv-wrap">
            <aside class="nv-side" id="nvSide"></aside>
            <div class="nv-main">
              <div class="nv-head">
                <div>
                  <h2 id="nvTitle">GAL</h2>
                  <div class="nv-count" id="nvCount">共 0 个站点</div>
                  <div class="nv-updated" id="nvUpdated"></div>
                </div>
                <button class="btn sm ghost nv-refresh" id="nvRefresh" title="从 GitHub 仓库更新导航数据">
                  <svg id="nvRefreshIco" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/></svg>
                  <span id="nvRefreshTxt">更新数据</span>
                  <i class="nv-dot" id="nvDot"></i>
                </button>
                <div class="nv-tools">
                  <div class="wsearch">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
                    <input id="nvSearch" placeholder="搜索站点名称、备注、链接或 UID…" aria-label="搜索站点">
                  </div>
                  <select class="nv-select" id="nvSort" aria-label="排序方式">
                    <option value="default">默认</option>
                    <option value="az">按名称排序 (A-Z)</option>
                  </select>
                  <button class="btn sm ghost" id="nvCols">4 列</button>
                </div>
              </div>
              <div class="nv-grid" id="nvGrid"></div>
            </div>
          </div>
        </section>
        <section class="page" id="page-settings">
          <div class="phead">
            <div>
              <h1>设置</h1>
              <p>外观 · 引擎 · 常规 · 更新 · 关于</p>
            </div>
          </div>
          <div class="set-group">
            <div class="themes">
              <button class="theme-card active" data-theme="night">
                <div class="sw sn"><i></i></div>
                <span>夜色 · 提亮</span>
              </button>
              <button class="theme-card" data-theme="yin">
                <div class="sw sy"><i></i></div>
                <span>合月紫</span>
              </button>
              <button class="theme-card" data-theme="day">
                <div class="sw sd"><i></i></div>
                <span>昼白</span>
              </button>
              <button class="theme-card" id="customCard" data-theme="custom">
                <div class="sw sc" id="customSw">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.4"/><path d="m4.5 17 4-3.6 3 2.6 3.2-2.8 4.3 3.8"/></svg>
                  <span class="sw-change" id="swChange">更换图片</span>
                </div>
                <span>自定义图片</span>
              </button>
            </div>
          </div>
          <div class="set-group">
            <div class="set-row">
              <div><div class="set-label">背景亮度</div><div class="set-desc">自定义背景的明暗，0% 最暗 · 100% 原图</div></div>
              <div class="set-ctl look-ctl"><input type="range" class="look-range" id="lookBg" min="0" max="100" value="38"><span class="val look-val" id="lookBgVal">38%</span></div>
            </div>
            <div class="set-row">
              <div><div class="set-label">卡片亮度</div><div class="set-desc">卡片底色的通透程度，0% 实色 · 100% 全透</div></div>
              <div class="set-ctl look-ctl"><input type="range" class="look-range" id="lookCard" min="0" max="100" value="38"><span class="val look-val" id="lookCardVal">38%</span></div>
            </div>
            <div class="set-row">
              <div><div class="set-label">模糊强度</div><div class="set-desc">卡片背后背景的模糊程度，0% 不模糊 · 100% 最强</div></div>
              <div class="set-ctl look-ctl"><input type="range" class="look-range" id="lookBlur" min="0" max="100" value="70"><span class="val look-val" id="lookBlurVal">70%</span></div>
            </div>
          </div>
          <div class="set-group">
            <div class="set-row">
              <div><div class="set-label">默认输出目录（必填）</div><div class="set-desc">解压 / 解密前必须手动指定输出目录，不会自动写入源目录</div></div>
              <div class="set-ctl"><span class="val missing" id="dirVal">未设置</span><button class="btn sm primary" id="dirPick">选择</button></div>
            </div>
            <div class="set-row">
              <div><div class="set-label">完成后动作</div><div class="set-desc">任务结束后的默认行为</div></div>
              <div class="set-ctl"><span class="val" id="doneActionVal">仅通知</span><button class="btn sm ghost" id="doneActionBtn">修改</button></div>
            </div>
            <div class="set-row">
              <div><div class="set-label">记住解压密码</div><div class="set-desc">使用 DPAPI 加密保存，不存明文</div></div>
              <div class="set-ctl"><button class="toggle on" data-toggle aria-label="记住解压密码"></button></div>
            </div>
            <div class="set-row">
              <div><div class="set-label">锁定窗口比例 5:3（横向）</div><div class="set-desc">默认强制 5:3，关闭后窗口可自由拉伸</div></div>
              <div class="set-ctl"><button class="toggle on" id="lockToggle" aria-label="锁定窗口比例 5:3"></button></div>
            </div>
          </div>
</section></div></div></div></div>`;
const desk=ui.getElementById('win');
const fit=()=>desk.style.transform='scale('+(mount.getBoundingClientRect().width?mount.clientWidth/1080:1)+')';
fit();new ResizeObserver(([entry])=>{desk.style.transform='scale('+(entry.contentRect.width/1080)+')'}).observe(mount);
ui.querySelector('.titlebar').inert=true;
ui.querySelector('.main').inert=true;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const label=document.querySelector('.edition span');
const product=mount.closest('.product');
const names=['任务首页','文件分析','运行环境','离线 Wiki','站点导航','个性设置'];
const pages=[...ui.querySelectorAll('.page')];
const navs = [...ui.querySelectorAll('.nav')];
const pill = ui.getElementById('pill');
const pageIds = { tasks: 0, analyze: 1, env: 2, wiki: 3, nav: 4, settings: 5 };

let currentPage = 'tasks';
const bMeta = {
  head: { label: '文件头', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M8 6 3 12l5 6"/><path d="m16 6 5 6-5 6"/><path d="m13.5 5-3 14"/></svg>' },
  ext: { label: '后缀与体积', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>' },
  tail: { label: '尾部结构', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h10M4 17h16"/></svg>' },
  rule: { label: '规则匹配', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4z"/><path d="m8 12 2.5 2.5L16 9"/></svg>' },
  concl: { label: '结论', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>' }
};
const anBranches=ui.getElementById('mbranches');
function addLeaf(key, text) {
  let br = anBranches.querySelector('[data-b="' + key + '"]');
  if (!br) {
    br = document.createElement('div');
    br.className = 'mbranch';
    br.dataset.b = key;
    br.innerHTML = '<div class="mb-node">' + bMeta[key].icon + bMeta[key].label + '</div><div class="mleaves"></div>';
    anBranches.appendChild(br);
  }
  const leaf = document.createElement('div');
  leaf.className = 'mleaf';
  leaf.textContent = text;
  br.querySelector('.mleaves').appendChild(leaf);
  const mind = ui.getElementById('mind');
  mind.scrollTop = mind.scrollHeight;
  mind.scrollLeft = mind.scrollWidth;
}
function renderRuntime(rows) {
  const box = ui.getElementById('runtimeBox');
  if (!box) return;
  box.innerHTML = '';
  (rows || []).forEach(r => {
    const row = document.createElement('div');
    row.className = 'env-row';
    const name = document.createElement('div');
    name.innerHTML = '<div class="env-name"></div><div class="env-sub"></div>';
    name.querySelector('.env-name').textContent = r.name;
    name.querySelector('.env-sub').textContent = r.sub || '';
    const chip = document.createElement('span');
    chip.className = 'chip ' + (r.state === 'ok' ? 'ok' : 'bad');
    chip.textContent = r.state === 'ok' ? '正常' : '缺失';
    const btn = document.createElement('button');
    if (r.state === 'ok') {
      btn.className = 'btn sm ghost';
      btn.textContent = '已安装';
      btn.disabled = true;
    } else {
      btn.className = 'btn sm primary';
      btn.textContent = r.key === 'dx9' ? '修复' : '安装';
    }
    row.appendChild(name);
    row.appendChild(chip);
    row.appendChild(btn);
    box.appendChild(row);
  });
}
const NV_GROUPS = [
  ['— 资源站 —', [['gal', 'GAL'], ['voice_music', '音声/音乐'], ['comic_illustration', '漫画/插画/本子'], ['hub', '综合资源站'], ['gal-info', 'GAL情报/入正'], ['ln', '轻小说'], ['anime', '动漫'], ['mmd', 'MMD']]],
  ['— 工具 —', [['wiki', 'WIKI'], ['acg-nav', '二次元导航站'], ['tools', '工具'], ['search', '搜索引擎'], ['valhalla', '英灵殿']]]
];
const nvData={"gal":[],"tools":[{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"},{"name":"示例","url":"示例","uid":"示例","remark":"示例"}]},nvCat='tools',nvCatLabel='工具',nvCols=4,nvRatings={'uid:示例':null};
function nvRatingKey(it) {
  if (it.uid && String(it.uid).trim()) return 'uid:' + String(it.uid).trim();
  return 'site:' + (it.name || '') + '_' + String(it.url || '').replace(/\s+/g, '_');
}
function nvStarsHtml(score) {
  const s = score > 0 ? Math.max(0, Math.min(5, Math.round(score))) : 0;
  let h = '';
  for (let i = 0; i < 5; i++) h += '<span class="nv-star' + (i < s ? ' on' : '') + '" data-nvrate="1">★</span>';
  return h;
}
function nvEsc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function buildNavSide() {
  const side = ui.getElementById('nvSide');
  side.innerHTML = '';
  NV_GROUPS.forEach(([label, cats]) => {
    const l = document.createElement('div');
    l.className = 'nv-label';
    l.textContent = label;
    side.appendChild(l);
    cats.forEach(([key, name]) => {
      const b = document.createElement('button');
      b.className = 'nv-cat' + (key === nvCat ? ' on' : '');
      b.textContent = name;
      side.appendChild(b);
    });
  });
}
function renderNav() {
  const grid = ui.getElementById('nvGrid');
  const title = ui.getElementById('nvTitle');
  const count = ui.getElementById('nvCount');
  const upd = ui.getElementById('nvUpdated');
  title.textContent = nvCatLabel;
  const items=nvData[nvCat];
  count.textContent='共 '+items.length+' 个站点';
  grid.style.gridTemplateColumns = 'repeat(' + nvCols + ',minmax(0,1fr))';
  grid.innerHTML = items.map(it => {
    const rels='';
    const rk = nvRatingKey(it);
    const rt = nvRatings[rk];
    const ratingHtml = '<div class="nv-row nv-rate" data-nvrate="1"><span class="nv-k">评分</span><span class="nv-stars" data-nvrate="1">' + nvStarsHtml(rt ? rt.score : 0) + '</span><span class="nv-rate-info" data-nvrate="1">' + (rt ? ('<b>' + rt.score + '</b> (' + rt.count + ')') : (rk in nvRatings ? '暂无评分' : '加载中…')) + '</span></div>';
    return '<div class="nv-card">' +
      '<div><a class="nv-name" title="' + nvEsc(it.name) + '">' + nvEsc(it.name || '未命名') + '</a>' +
      '<div class="nv-uid">UID: ' + nvEsc(it.uid || '') + '</div></div>' +
      '<div class="nv-row"><span class="nv-k">网址</span><a class="nv-link">' + nvEsc(it.url || '') + '</a></div>' +
      (Object.keys(it.related || {}).length ? '<div class="nv-row"><span class="nv-k">相关</span><div class="nv-rel">' + rels + '</div></div>' : '') +
      (it.remark ? '<div class="nv-row"><span class="nv-k">备注</span><span>' + nvEsc(it.remark) + '</span></div>' : '') +
      (it.issue ? '<div class="nv-row"><span class="nv-k">状态</span><span>' + nvEsc(it.issue) + '</span></div>' : '') +
      ratingHtml +
      '<a class="nv-btn" data-nvdetail="1" data-nv-cat="' + nvEsc(nvCat) + '" data-nv-uid="' + nvEsc(it.uid || '') + '">详情页</a>' +
      '</div>';
  }).join('');
}
const evidence=[["head","读取前 16 字节：50 4B 03 04 14 00 00 08 08 00 5A A8 9E 5D 24 99 → 可能是 ZIP 格式"],["ext","后缀 .dat 与实际格式 ZIP 不符 → 后缀不可信；大小 235 B"],["ext","熵值 5.77 / 8.00（中等）→ 结构偏普通数据"],["tail","文件头已是 ZIP，按 ZIP 结构继续"],["rule","命中规则：ZIP 魔数 + 后缀伪装 → 以后缀为准会误判"],["rule","未命中关键字字符串"],["concl","ZIP 归档（后缀 .dat 与文件头不符）→ 建议流程：按 ZIP 直接解包"]];
const byId=id=>ui.getElementById(id);
for(const id of ['anName','anSub','mroot'])byId(id).textContent='场景资源.dat';
byId('mroot').classList.remove('ghost');
byId('resText').textContent="ZIP 归档（后缀 .dat 与文件头不符）→ 建议流程：按 ZIP 直接解包";
byId('anResult').classList.add('show');
byId('anStatusTxt').textContent='分析完成';
byId('anRun').textContent='重新分析';
renderRuntime([{"name":"Visual C++ 2015–2022","sub":"x86 · x64","state":"bad"},{"name":"Visual C++ 2013","sub":"x86 · x64","state":"ok"},{"name":"Visual C++ 2012","sub":"x86 · x64","state":"ok"},{"name":"Visual C++ 2010","sub":"x86 · x64","state":"ok"},{"name":"Visual C++ 2008","sub":"x86 · x64","state":"ok"},{"name":"Visual C++ 2005","sub":"x86 · x64","state":"ok"},{"name":"DirectX 9.0c 运行库","sub":"d3dx9 / XAudio2 等旧版组件","state":"ok"}]);
buildNavSide();renderNav();
let timer,hovered=product.matches(':hover'),keyboard=false;
function play(){
  clearTimeout(timer);
  if(document.hidden||reduced.matches||hovered||keyboard)return;
  timer=setTimeout(()=>go(navs[(pageIds[currentPage]+1)%navs.length].dataset.page),3000);
}
function go(name){
  const previous = currentPage;
  currentPage = name;
  pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
  navs.forEach(n => n.classList.toggle('active', n.dataset.page === name));
  const idx=pageIds[name];
  pill.style.transform = 'translateY(' + (idx * 66) + 'px)';
  navs.forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.page===name)));
  label.textContent=names[idx];
  if(previous!==name&&name==='analyze'){
    anBranches.replaceChildren();
    evidence.forEach(([branch,text])=>addLeaf(branch,text));
    [...anBranches.children].forEach((el,i)=>{el.style.animationDelay=i*95+'ms';el.style.animationFillMode='backwards'});
  }
  play();
}
navs.forEach(n => n.addEventListener('click', () => go(n.dataset.page)));
product.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){hovered=true;play()}});
product.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){hovered=false;keyboard=false;play()}});
ui.addEventListener('focusin',e=>{keyboard=e.target.matches(':focus-visible');play()});
ui.addEventListener('focusout',()=>{keyboard=false;play()});
document.addEventListener('visibilitychange',()=>{hovered=product.matches(':hover')&&matchMedia('(hover:hover)').matches;play()});
reduced.addEventListener('change',play);
go('tasks');
})();
