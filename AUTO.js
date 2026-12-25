javascript:(function(){
    initGOKUApp();

    function initGOKUApp(){
        if(document.getElementById('goku-app-root')) return;

        // ===== FONTS =====
        const font1 = document.createElement('link'); font1.rel='stylesheet';
        font1.href='https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap';
        document.head.appendChild(font1);
        const font2 = document.createElement('link'); font2.rel='stylesheet';
        font2.href='https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap';
        document.head.appendChild(font2);
        const font3 = document.createElement('link'); font3.rel='stylesheet';
        font3.href='https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700;800&display=swap';
        document.head.appendChild(font3);
        const fa = document.createElement('link'); fa.rel='stylesheet';
        fa.href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css';
        document.head.appendChild(fa);

        const root = document.createElement('div'); root.id='goku-app-root';

        // ===== LOGO (PNG IMAGE) =====
        const GOKU_LOGO = `<img src="https://i.ibb.co/vCSsKcC2/IMG-20261210-013828-820.jpg" alt="GOKU" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;">`;

        // ===== CSS — RED + BLACK THEME =====
        const style = document.createElement('style');
        style.innerHTML = `#goku-app-root{font-family:'Manrope',sans-serif;user-select:none;color:#d6d9e0}
#goku-app-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}

#goku-trigger{position:fixed !important;bottom:85px;right:22px;width:66px;height:66px;background:#0b0b0e;border-radius:50%;display:none;align-items:center;justify-content:center;cursor:pointer;z-index:2147483647;border:3px solid #e11d2e;overflow:hidden;transition:transform 0.2s;box-shadow:0 6px 20px rgba(225,29,46,0.45)}
#goku-trigger:hover{transform:scale(1.05)}

#goku-panel{position:fixed !important;top:50% !important;left:50% !important;transform:translate(-50%,-50%) !important;width:388px;max-height:94vh;background:#0b0b0e;border-radius:24px;display:none;flex-direction:column;z-index:2147483646;box-shadow:0 20px 60px rgba(0,0,0,0.65),0 0 0 1px rgba(225,29,46,0.25);overflow:hidden;color:#d6d9e0}

.goku-header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#3d060d,#a01220);cursor:move;position:relative;z-index:2;border-bottom:1px solid rgba(225,29,46,0.35)}
.goku-header-left{display:flex;align-items:center;gap:11px;flex:1}
.goku-header-logo{width:42px;height:42px;flex-shrink:0;border-radius:50%;overflow:hidden;background:#0b0b0e;border:2px solid #e11d2e;padding:2px}
.goku-header-info{display:flex;flex-direction:column;flex:1;gap:2px}
.goku-header-title{font-family:'Space Grotesk',sans-serif;font-size:17px;font-weight:900;color:#ffffff;letter-spacing:2px;line-height:1}
.goku-header-sub{font-size:8px;font-weight:800;color:#ffffff;letter-spacing:2px;text-transform:uppercase;opacity:0.9;line-height:1.1}
.goku-header-time{font-family:'JetBrains Mono',monospace;font-size:8px;font-weight:700;color:#ffffff;opacity:0.92;letter-spacing:0.4px;line-height:1.2}
.goku-header-controls{display:flex;align-items:center;gap:6px}
.goku-status-pill{display:flex;align-items:center;gap:5px;padding:5px 10px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);border-radius:999px;font-size:9px;font-weight:900;color:#ffffff;letter-spacing:0.8px;text-transform:uppercase}
.goku-status-pill .dot{width:6px;height:6px;border-radius:50%;background:#ffffff}
.goku-close-btn{background:rgba(255,255,255,0.14);color:#ffffff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;cursor:pointer;transition:0.2s;border:1px solid rgba(255,255,255,0.28)}
.goku-close-btn:hover{background:#ffffff;color:#e11d2e}

.goku-body{flex:1;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;position:relative;z-index:2;background:#0b0b0e}
.goku-body::-webkit-scrollbar{display:none}
.goku-tab{display:none;flex-direction:column;gap:12px;padding:15px}
.goku-tab.active{display:flex}

.goku-hero{position:relative;background:linear-gradient(165deg,#170a0d,#101014);border:1px solid #4a1218;border-radius:20px;padding:16px;overflow:hidden}
.goku-hero-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.goku-hero-period{display:flex;flex-direction:column;gap:2px}
.goku-hero-period-lbl{font-size:8px;font-weight:900;color:#8a8f9c;letter-spacing:1.5px;text-transform:uppercase}
.goku-hero-period-val{font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:900;color:#ff4757;letter-spacing:1px}
.goku-hero-timer{display:flex;align-items:center;gap:6px;padding:6px 12px;background:#e11d2e;border-radius:999px;font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:900;color:#ffffff;letter-spacing:1px}
.goku-hero-timer i{font-size:11px;color:#ffffff}
.goku-pred-display{text-align:center;padding:18px 0}
#goku-pred{font-family:'Space Grotesk',sans-serif;font-size:54px;font-weight:900;letter-spacing:6px;line-height:1;display:inline-block}
#goku-pred.big{color:#ff4757}
#goku-pred.small{color:#22c55e}
#goku-pred.waiting{color:#6b7280;font-size:22px;letter-spacing:4px}
.goku-ki-wrap{position:relative;margin-bottom:10px}
.goku-ki-head{display:flex;justify-content:space-between;font-size:9px;font-weight:900;color:#ff4757;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:5px}
.goku-ki-bar{height:12px;background:#1c0e11;border:1px solid #4a1218;border-radius:999px;overflow:hidden;position:relative}
.goku-ki-fill{height:100%;width:0%;background:linear-gradient(90deg,#a01220,#ff4757);border-radius:999px;transition:width 0.5s}

.goku-quick-strip{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.goku-quick-card{background:#141417;border:1px solid #2a2a30;border-radius:14px;padding:10px 8px;text-align:center}
.goku-quick-card.win{color:#16a34a;background:#0f1a12;border-color:#1d3a24}
.goku-quick-card.loss{color:#ef4444;background:#1a0d10;border-color:#4a1218}
.goku-quick-card.total{color:#ff4757;background:#160d10;border-color:#4a1218}
.goku-quick-lbl{font-size:8px;font-weight:900;color:#8a8f9c;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px}
.goku-quick-val{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:900;line-height:1;color:currentColor}

.goku-info-duo{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.goku-info-card{background:#141417;border:1px solid #2a2a30;border-radius:14px;padding:11px 12px;display:flex;align-items:center;gap:9px}
.goku-info-icon{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.goku-info-icon.money{background:#2a1014;color:#ff4757}
.goku-info-icon.profit{background:#0f1a12;color:#16a34a}
.goku-info-text{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0}
.goku-info-lbl{font-size:8px;font-weight:900;color:#8a8f9c;letter-spacing:0.6px;text-transform:uppercase}
.goku-info-val{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.goku-info-val.gold{color:#ff4757}
.goku-info-val.green{color:#16a34a}
.goku-info-val.red{color:#ef4444}

.goku-modes{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:#141417;padding:5px;border-radius:12px;border:1px solid #2a2a30}
.goku-mode-btn{padding:10px 6px;border:none;background:transparent;color:#8a8f9c;font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:900;border-radius:8px;cursor:pointer;transition:0.2s;letter-spacing:0.5px}
.goku-mode-btn:hover{color:#ff4757;background:rgba(225,29,46,0.1)}
.goku-mode-btn.active{background:#e11d2e;color:#ffffff}

.goku-start-btn{width:100%;padding:17px;background:#e11d2e;color:#ffffff;border:none;border-radius:16px;font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:900;letter-spacing:3px;cursor:pointer;transition:0.2s;text-transform:uppercase;box-shadow:0 4px 14px rgba(225,29,46,0.35)}
.goku-start-btn:hover{background:#ff3b4e;box-shadow:0 6px 20px rgba(225,29,46,0.5)}
.goku-start-btn:active{transform:scale(0.98)}
.goku-start-btn.running{background:#7f0f1b;box-shadow:0 4px 14px rgba(225,29,46,0.3)}

.goku-hist-card{background:#141417;border:1px solid #2a2a30;border-radius:18px;padding:16px}
.goku-acc-ring-wrap{display:flex;align-items:center;gap:18px;justify-content:center;padding:8px 0}
.goku-acc-ring{position:relative;width:130px;height:130px;flex-shrink:0}
.goku-acc-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.goku-acc-ring circle{fill:none;stroke-linecap:round}
.goku-acc-ring .bg{stroke:#241014;stroke-width:10}
.goku-acc-ring .fill{stroke:url(#gokuAccGrad);stroke-width:10;stroke-dasharray:283;stroke-dashoffset:283;transition:stroke-dashoffset 0.6s}
.goku-acc-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.goku-acc-big{font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:900;color:#ff4757;line-height:1}
.goku-acc-lbl{font-size:8px;font-weight:900;color:#8a8f9c;letter-spacing:1.5px;text-transform:uppercase;margin-top:3px}
.goku-acc-stats{display:flex;flex-direction:column;gap:8px;flex:1}
.goku-acc-stat{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:#160d10;border-radius:8px;border-left:3px solid currentColor}
.goku-acc-stat.win{color:#16a34a}
.goku-acc-stat.loss{color:#ef4444}
.goku-acc-stat.streak{color:#ff4757}
.goku-acc-stat-lbl{font-size:9px;font-weight:800;color:#b9bdc7;text-transform:uppercase;letter-spacing:0.5px}
.goku-acc-stat-val{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:900;color:currentColor}

.goku-flow-bars{display:flex;align-items:flex-end;gap:5px;height:46px;padding:4px 0;overflow-x:auto;scrollbar-width:none;margin-top:8px}
.goku-flow-bars::-webkit-scrollbar{display:none}
.goku-flow-bar{width:28px;border-radius:6px;flex-shrink:0;transition:all 0.2s}
.flow-win{background:#22c55e;height:40px}
.flow-loss{background:#ef4444;height:22px}
.flow-pending{background:#3a3a40;height:14px}

.goku-log-list{display:flex;flex-direction:column;gap:7px}
.goku-log-card{background:#141417;border-radius:12px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;border:1px solid #2a2a30;transition:0.2s}
.goku-log-card:hover{border-color:#4a1218}
.goku-log-card.win{border-color:#1d3a24;background:#0f1a12}
.goku-log-card.loss{border-color:#4a1218;background:#1a0d10}
.goku-log-left{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.goku-log-ball{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Space Grotesk',sans-serif;font-weight:900;font-size:15px;color:#fff;flex-shrink:0}
.goku-log-ball.violet{background:#a855f7}
.goku-log-ball.red{background:#ef4444}
.goku-log-ball.green{background:#22c55e}
.goku-log-ball.pending{background:#3a3a40;color:#9ca3af}
.goku-log-info{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.goku-log-period{font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:800;color:#8a8f9c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.goku-log-period b{color:#ff4757;font-weight:900}
.goku-log-pred{font-size:9px;font-weight:900;padding:2px 7px;border-radius:5px;display:inline-block;width:fit-content;letter-spacing:0.5px}
.goku-log-pred.big{background:#2a1014;color:#ff4757}
.goku-log-pred.small{background:#0f1a12;color:#16a34a}
.goku-log-right{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex-shrink:0}
.goku-log-tag{font-size:9px;font-weight:900;padding:3px 8px;border-radius:7px;letter-spacing:0.5px;text-transform:uppercase}
.tag-win{background:#22c55e;color:#fff}
.tag-loss{background:#ef4444;color:#fff}
.tag-pending{background:#3a3a40;color:#d1d5db}
.goku-log-time{font-size:9px;font-weight:700;color:#6b7280;font-family:'JetBrains Mono',monospace}

.goku-sec-title{font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:900;color:#ff4757;letter-spacing:2px;text-transform:uppercase;display:flex;align-items:center;gap:8px;margin:4px 0}
.goku-sec-title::before{content:'';width:3px;height:14px;background:#e11d2e;border-radius:3px}
.goku-sec-title .badge{margin-left:auto;background:#160d10;color:#ff4757;padding:2px 9px;border-radius:999px;font-size:9px;border:1px solid #4a1218}

.goku-card{background:#141417;border:1px solid #2a2a30;border-radius:16px;padding:14px}
.goku-card.safety{background:#160d10;border-color:#4a1218}
.goku-card-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #2a2a30}
.goku-card.safety .goku-card-header{border-color:#4a1218}
.goku-card-title{font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:900;color:#ff4757;letter-spacing:1.5px;text-transform:uppercase;display:flex;align-items:center;gap:6px}
.goku-card.safety .goku-card-title{color:#ff4757}
.goku-card-title i{font-size:12px}

.goku-toggle-row{display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px dashed #2a2a30}
.goku-toggle-row:last-child{border-bottom:none}
.goku-toggle-lbl{font-size:11px;font-weight:700;color:#d1d5db;display:flex;flex-direction:column;gap:2px}
.goku-toggle-lbl small{font-size:8px;color:#8a8f9c;font-weight:600;letter-spacing:0.3px}
.goku-switch{position:relative;width:42px;height:24px;flex-shrink:0}
.goku-switch input{opacity:0;width:0;height:0}
.goku-switch-slider{position:absolute;cursor:pointer;inset:0;background:#3a3a40;border-radius:999px;transition:0.3s}
.goku-switch-slider::before{content:'';position:absolute;width:18px;height:18px;left:2px;bottom:2px;background:#ffffff;border-radius:50%;transition:0.3s;box-shadow:0 1px 3px rgba(0,0,0,0.4)}
.goku-switch input:checked + .goku-switch-slider{background:#e11d2e}
.goku-switch input:checked + .goku-switch-slider::before{transform:translateX(18px)}

.goku-input-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}
.goku-input-group{display:flex;flex-direction:column;gap:5px}
.goku-input-group label{font-size:9px;font-weight:800;color:#8a8f9c;letter-spacing:0.5px;text-transform:uppercase}
.goku-input-group label i{color:#ff4757;margin-right:3px}
.goku-input-group input{width:100%;padding:11px 12px;background:#0f0f12;border:1px solid #2a2a30;border-radius:10px;color:#e5e7eb;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:900;outline:none;transition:0.2s}
.goku-input-group input:focus{border-color:#e11d2e;box-shadow:0 0 0 3px rgba(225,29,46,0.18)}

.goku-preview{padding:10px 12px;background:#160d10;border:1px dashed #4a1218;border-radius:10px;font-size:10px;color:#ff8fa0;line-height:1.6;margin-bottom:10px;font-weight:700}
.goku-preview b{color:#ff4757;font-weight:900;font-size:12px}

.goku-apply-btn{width:100%;padding:13px;background:#e11d2e;color:#ffffff;border:none;border-radius:12px;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:900;letter-spacing:1.5px;cursor:pointer;text-transform:uppercase;transition:0.2s}
.goku-apply-btn:hover{background:#ff3b4e}
.goku-apply-btn:active{transform:scale(0.98)}
.goku-apply-btn.green{background:#e11d2e}
.goku-apply-btn.green:hover{background:#ff3b4e}

.goku-disc-hero{background:#160d10;border:1px solid #4a1218;border-radius:18px;padding:20px 16px;text-align:center}
.goku-disc-icon{font-size:42px;color:#ef4444;margin-bottom:8px}
.goku-disc-title{font-family:'Space Grotesk',sans-serif;font-size:17px;font-weight:900;color:#ff4757;letter-spacing:3px}
.goku-disc-sub{font-size:10px;font-weight:700;color:#8a8f9c;margin-top:5px;letter-spacing:0.5px}
.goku-disc-item{display:flex;gap:10px;padding:11px 0;border-bottom:1px dashed #3a1216;align-items:flex-start}
.goku-disc-item:last-child{border-bottom:none}
.goku-disc-item i{color:#ef4444;font-size:14px;margin-top:1px;flex-shrink:0;width:20px}
.goku-disc-item-text{font-size:11px;line-height:1.6;color:#b9bdc7;font-weight:500}
.goku-disc-item-text b{color:#ff4757;font-weight:800}

.goku-nav{display:flex;background:#0e0e11;border-top:1px solid #2a2a30;padding:6px;position:relative;z-index:2;border-radius:0 0 24px 24px;gap:2px}
.goku-nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 4px;border-radius:10px;cursor:pointer;transition:0.2s;position:relative}
.goku-nav-item svg{width:17px;height:17px;fill:#8a8f9c;transition:0.2s}
.goku-nav-item span{font-size:9px;font-weight:900;color:#8a8f9c;letter-spacing:0.3px;text-transform:uppercase;transition:0.2s}
.goku-nav-item:hover svg{fill:#ff4757}
.goku-nav-item:hover span{color:#ff4757}
.goku-nav-item.active{background:#1a0d10}
.goku-nav-item.active svg{fill:#ff4757}
.goku-nav-item.active span{color:#ff4757}

@keyframes goku-toast-in{0%{opacity:0;transform:translateX(-50%) translateY(-30px) scale(0.9)}60%{opacity:1;transform:translateX(-50%) translateY(4px) scale(1.02)}100%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}}
@keyframes goku-toast-out{0%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-30px) scale(0.9)}}
.goku-toast{position:fixed;left:50%;top:25px;width:92%;max-width:380px;background:#141417;border:2px solid #4a1218;padding:14px 16px;border-radius:18px;z-index:2147483651;box-shadow:0 15px 40px rgba(0,0,0,0.5);pointer-events:none;display:flex;align-items:center;gap:13px;color:#d6d9e0;animation:goku-toast-in 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards,goku-toast-out 0.35s cubic-bezier(0.6,0,0.4,1) 3.15s forwards}
.goku-toast.win{border-color:#1d3a24}
.goku-toast.loss{border-color:#4a1218}
.goku-toast.info{border-color:#4a1218}
.goku-toast-icon{width:42px;height:42px;border-radius:12px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:20px;color:#ffffff}
.goku-toast.win .goku-toast-icon{background:#22c55e}
.goku-toast.loss .goku-toast-icon{background:#ef4444}
.goku-toast.info .goku-toast-icon{background:#e11d2e}
.goku-toast-content{flex:1}
.goku-toast-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:2px}
.goku-toast-title{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:900;letter-spacing:1px;color:#e5e7eb}
.goku-toast-time{color:#8a8f9c;font-size:11px;font-weight:500}
.goku-toast-desc{color:#b9bdc7;font-size:12px;font-weight:600}

@keyframes goku-overlay-in{0%{opacity:0}100%{opacity:1}}
@keyframes goku-overlay-out{0%{opacity:1}100%{opacity:0}}
@keyframes goku-modal-in{0%{opacity:0;transform:scale(0.9) translateY(10px)}100%{opacity:1;transform:scale(1) translateY(0)}}
@keyframes goku-modal-out{0%{opacity:1;transform:scale(1) translateY(0)}100%{opacity:0;transform:scale(0.95) translateY(10px)}}
.goku-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.7);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);z-index:2147483652;display:flex;align-items:center;justify-content:center;animation:goku-overlay-in 0.2s ease forwards}
.goku-modal-overlay.closing{animation:goku-overlay-out 0.22s ease forwards}
.goku-modal{background:#141417;border:2px solid #4a1218;border-radius:20px;padding:24px 20px;max-width:320px;width:90%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.6);animation:goku-modal-in 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards}
.goku-modal-overlay.closing .goku-modal{animation:goku-modal-out 0.22s ease forwards}
.goku-modal-icon{font-size:44px;margin-bottom:10px}
.goku-modal-icon.warn{color:#ff4757}
.goku-modal-icon.danger{color:#ef4444}
.goku-modal-title{font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:900;color:#ff4757;letter-spacing:2px;margin-bottom:10px;text-transform:uppercase}
.goku-modal-text{font-size:12px;color:#b9bdc7;line-height:1.6;margin-bottom:20px}
.goku-modal-text b{color:#ff4757;font-weight:900}
.goku-modal-btns{display:flex;gap:10px}
.goku-modal-btn{flex:1;padding:12px;border-radius:11px;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:900;letter-spacing:1.5px;cursor:pointer;transition:0.2s;text-transform:uppercase;border:none}
.goku-modal-btn.cancel{background:#26262b;color:#9ca3af;border:1px solid #3a3a40}
.goku-modal-btn.cancel:hover{background:#3a3a40}
.goku-modal-btn.confirm{background:#e11d2e;color:#ffffff}
 .goku-modal-btn.confirm:hover{background:#ff3b4e}
/* ===== LIGHT BLUE + WHITE PROFESSIONAL THEME ===== */
#goku-app-root{color:#183b5b!important}
#goku-panel{width:min(360px,94vw)!important;max-height:91vh!important;background:#f7fbff!important;color:#183b5b!important;border:1px solid #c8e4fa!important;box-shadow:0 18px 55px rgba(40,115,175,.20)!important;border-radius:20px!important}
#goku-trigger{background:#fff!important;border:2px solid #38a8ed!important;box-shadow:0 6px 22px rgba(37,139,210,.25)!important}
.goku-header{background:linear-gradient(135deg,#dff2ff,#b9e2ff)!important;border-bottom:1px solid #b7dcf5!important}
.goku-header-title{color:#164d78!important}.goku-header-sub,.goku-header-time{color:#39749e!important}
.goku-header-logo{background:#fff!important;border:2px solid #68bdf0!important}
.goku-status-pill{background:#fff!important;border:1px solid #b9def6!important;color:#2475aa!important}
.goku-status-pill .dot{background:#20b981!important}
.goku-close-btn{background:#fff!important;color:#287db5!important;border:1px solid #b9def6!important}
.goku-close-btn:hover{background:#e6f5ff!important;color:#145b91!important}
.goku-body{background:#f5faff!important}
.goku-tab{gap:9px!important;padding:11px!important}
.goku-hero{background:linear-gradient(145deg,#fff,#eaf6ff)!important;border:1px solid #cce7fa!important;border-radius:16px!important;padding:13px!important;box-shadow:0 5px 16px rgba(45,125,180,.07)!important}
.goku-hero-period-lbl,.goku-quick-lbl,.goku-info-lbl,.goku-acc-lbl,.goku-log-period,.goku-toggle-lbl small{color:#7897b0!important}
.goku-hero-period-val,.goku-sec-title,.goku-card-title,.goku-acc-big,.goku-log-period b{color:#1976b8!important}
.goku-hero-timer{background:linear-gradient(135deg,#45b8f2,#267ed0)!important;color:#fff!important}
#goku-pred.big{color:#258bd0!important}#goku-pred.small{color:#16a477!important}#goku-pred.waiting{color:#8aa8bf!important}
.goku-ki-head{color:#287fb8!important}.goku-ki-bar{background:#e5f2fc!important;border:1px solid #c6e3f7!important}.goku-ki-fill{background:linear-gradient(90deg,#83d4fa,#258bd0)!important}
.goku-quick-card,.goku-info-card,.goku-hist-card,.goku-card,.goku-log-card{background:#fff!important;border:1px solid #d5eaf9!important;box-shadow:0 3px 12px rgba(45,125,180,.05)!important}
.goku-quick-card.total{color:#247db8!important;background:#eef8ff!important;border-color:#cfe8fa!important}
.goku-quick-card.win{color:#159b70!important;background:#effcf7!important;border-color:#c9f0df!important}
.goku-quick-card.loss{color:#dc6262!important;background:#fff5f5!important;border-color:#f6dada!important}
.goku-info-icon.money{background:#e6f5ff!important;color:#258bd0!important}.goku-info-icon.profit{background:#e9fbf4!important;color:#159b70!important}
.goku-info-val.gold{color:#247fba!important}.goku-info-val.green{color:#159b70!important}.goku-info-val.red{color:#dc6262!important}
.goku-modes{grid-template-columns:repeat(2,1fr)!important;background:#eaf6ff!important;border:1px solid #cde7f8!important;padding:4px!important}
.goku-mode-btn{background:linear-gradient(135deg,#42b7f0,#287fd0)!important;color:#fff!important;padding:9px!important;font-size:10px!important;letter-spacing:1px!important}
.goku-mode-btn.active{background:linear-gradient(135deg,#42b7f0,#287fd0)!important;color:#fff!important}
.goku-start-btn,.goku-apply-btn,.goku-apply-btn.green,.goku-modal-btn.confirm{background:linear-gradient(135deg,#43b8f1,#287ed0)!important;color:#fff!important;box-shadow:0 5px 15px rgba(40,130,195,.20)!important}
.goku-start-btn{padding:13px!important;font-size:15px!important;border-radius:13px!important;letter-spacing:2px!important}
.goku-start-btn.running{background:linear-gradient(135deg,#f08b8b,#d95768)!important}
.goku-acc-stat{background:#f1f8fe!important}.goku-acc-stat-lbl{color:#547894!important}
.goku-acc-ring .bg{stroke:#e2f0fa!important}
.goku-flow-win{background:#27bd8b!important}.flow-loss{background:#e87979!important}.flow-pending{background:#c4d8e8!important}
.goku-log-card.win{background:#f0fcf7!important;border-color:#c8efdf!important}.goku-log-card.loss{background:#fff6f6!important;border-color:#f4dada!important}
.goku-log-pred.big{background:#e8f5ff!important;color:#237fba!important}.goku-log-pred.small{background:#eafaf3!important;color:#159b70!important}
.tag-pending{background:#e4eff7!important;color:#55758d!important}
.goku-sec-title::before{background:#43aee8!important}.goku-sec-title .badge{background:#e8f5ff!important;color:#267fb9!important;border:1px solid #cce7f8!important}
.goku-card.safety,.goku-preview,.goku-disc-hero{background:#eef8ff!important;border-color:#cce7f8!important}
.goku-card-header{border-color:#e0edf6!important}.goku-toggle-row{border-color:#e1edf6!important}.goku-toggle-lbl{color:#315b79!important}
.goku-switch-slider{background:#c5d8e7!important}.goku-switch input:checked + .goku-switch-slider{background:#38a6e5!important}
.goku-input-group label{color:#6688a2!important}.goku-input-group label i{color:#258bd0!important}
.goku-input-group input{background:#f6fbff!important;border:1px solid #cfe4f3!important;color:#214d6e!important}
.goku-input-group input:focus{border-color:#48aee8!important;box-shadow:0 0 0 3px rgba(56,166,229,.14)!important}
.goku-preview{color:#477b9e!important}.goku-preview b{color:#1976b8!important}
.goku-disc-icon,.goku-modal-icon.warn,.goku-modal-title{color:#258bd0!important}.goku-disc-title{color:#1976b8!important}.goku-disc-sub,.goku-disc-item-text{color:#63839c!important}.goku-disc-item{border-color:#d9eaf6!important}.goku-disc-item i{color:#258bd0!important}.goku-disc-item-text b{color:#1976b8!important}
.goku-nav{background:#fff!important;border-top:1px solid #d5eaf9!important}
.goku-nav-item svg,.goku-nav-item span{fill:#86a5bb!important;color:#7897ad!important}
.goku-nav-item.active{background:#e9f6ff!important}.goku-nav-item.active svg{fill:#258bd0!important}.goku-nav-item.active span{color:#258bd0!important}
.goku-toast,.goku-modal{background:#fff!important;color:#244d6b!important;border:1px solid #cde6f7!important;box-shadow:0 15px 40px rgba(40,115,175,.20)!important}
.goku-toast-title{color:#245778!important}.goku-toast-desc,.goku-modal-text{color:#64839b!important}.goku-modal-text b{color:#1976b8!important}
.goku-modal-overlay{background:rgba(24,65,96,.28)!important}.goku-modal-btn.cancel{background:#edf6fc!important;color:#54758d!important;border:1px solid #d3e6f3!important}
@media(max-width:420px){#goku-panel{width:94vw!important;max-height:90vh!important}.goku-tab{padding:9px!important;gap:8px!important}.goku-hero{padding:11px!important}.goku-quick-card{padding:8px 6px!important}.goku-info-card{padding:9px!important}.goku-acc-ring{width:112px!important;height:112px!important}}

/* ===== SELECTED 6: GLASS TOAST + CELEBRATION + COUNT-UP + STREAK + SOUND/HAPTIC + SPRING PANEL ===== */
#goku-backdrop{position:fixed;inset:0;background:rgba(15,45,75,.34);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .28s ease;z-index:2147483645}
#goku-backdrop.show{opacity:1;pointer-events:auto}
@keyframes gokuPanelSpring{0%{opacity:0;transform:translate(-50%,-46%) scale(.92)}55%{opacity:1;transform:translate(-50%,-50.6%) scale(1.02)}78%{transform:translate(-50%,-49.7%) scale(.995)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
#goku-panel.goku-panel-in{animation:gokuPanelSpring .48s cubic-bezier(.2,.9,.3,1.2) both}
.goku-toast{overflow:hidden!important;border-radius:20px!important;padding:15px 16px 18px!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.goku-toast.win{background:linear-gradient(140deg,rgba(255,255,255,.96),rgba(236,253,245,.94))!important;border:1.5px solid #6ee7b7!important;box-shadow:0 18px 44px rgba(16,185,129,.30)!important}
.goku-toast.loss{background:linear-gradient(140deg,rgba(255,255,255,.96),rgba(255,241,242,.94))!important;border:1.5px solid #fda4af!important;box-shadow:0 18px 44px rgba(244,63,94,.26)!important;animation:goku-toast-in .4s cubic-bezier(.34,1.56,.64,1) forwards,goku-toast-out .35s cubic-bezier(.6,0,.4,1) 3.15s forwards,gokuToastShake .45s ease .08s}
.goku-toast.info{background:linear-gradient(140deg,rgba(255,255,255,.96),rgba(232,246,255,.94))!important;border:1.5px solid #a5d8f8!important;box-shadow:0 18px 44px rgba(37,139,210,.26)!important}
@keyframes gokuToastShake{0%,100%{transform:translateX(-50%)}20%{transform:translateX(calc(-50% - 7px))}45%{transform:translateX(calc(-50% + 6px))}70%{transform:translateX(calc(-50% - 4px))}88%{transform:translateX(calc(-50% + 2px))}}
.goku-toast-icon{width:48px!important;height:48px!important;border-radius:50%!important;font-size:21px!important;box-shadow:inset 0 2px 3px rgba(255,255,255,.55),0 8px 18px rgba(0,0,0,.16)}
.goku-toast.win .goku-toast-icon{background:linear-gradient(140deg,#34d399,#059669)!important}
.goku-toast.loss .goku-toast-icon{background:linear-gradient(140deg,#fb7185,#e11d48)!important}
.goku-toast.info .goku-toast-icon{background:linear-gradient(140deg,#45b8f2,#267ed0)!important}
.goku-toast-title{font-size:14.5px!important;letter-spacing:1.2px!important}
.goku-toast.win .goku-toast-title{color:#047857!important}
.goku-toast.loss .goku-toast-title{color:#be123c!important}
.goku-toast-amount{font-family:'Space Grotesk',sans-serif;font-size:23px;font-weight:900;line-height:1.15;margin-top:1px}
.goku-toast.win .goku-toast-amount{color:#059669}
.goku-toast.loss .goku-toast-amount{color:#e11d48}
.goku-toast-desc{font-size:11.5px!important}
.goku-streak-chip{flex:0 0 auto;padding:4px 9px;border-radius:999px;font-size:10px;font-weight:900;letter-spacing:.5px}
.goku-toast.win .goku-streak-chip{background:#fef3c7;color:#b45309;border:1px solid #fcd34d}
.goku-toast.loss .goku-streak-chip{background:#e0f2fe;color:#0369a1;border:1px solid #7dd3fc}
.goku-toast-progress{position:absolute;left:0;bottom:0;height:4px;width:100%;transform-origin:left;animation:gokuToastProgress 3.15s linear forwards}
.goku-toast.win .goku-toast-progress{background:linear-gradient(90deg,#34d399,#059669)}
.goku-toast.loss .goku-toast-progress{background:linear-gradient(90deg,#fb7185,#e11d48)}
.goku-toast.info .goku-toast-progress{background:linear-gradient(90deg,#45b8f2,#267ed0)}
@keyframes gokuToastProgress{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.goku-fx-layer{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2147483650}
.goku-coin{position:absolute;top:-44px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 32%,#fef08a,#f59e0b 68%,#d97706);color:#92400e;font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 5px 12px rgba(217,119,6,.4);animation:gokuCoinFall 1.7s cubic-bezier(.3,.6,.6,1) forwards}
.goku-confetti{position:absolute;top:-18px;width:8px;height:13px;border-radius:2px;animation:gokuCoinFall 1.55s cubic-bezier(.3,.6,.6,1) forwards}
@keyframes gokuCoinFall{0%{transform:translate(0,0) rotate(0deg);opacity:1}82%{opacity:1}100%{transform:translate(var(--drift),105vh) rotate(var(--spin));opacity:0}}
.goku-loss-glow{position:fixed;inset:0;pointer-events:none;z-index:2147483649;box-shadow:inset 0 0 90px 26px rgba(225,29,72,.42);animation:gokuLossGlow .95s ease-out forwards}
@keyframes gokuLossGlow{0%{opacity:0}22%{opacity:1}100%{opacity:0}}
#goku-streak-badge{display:none;margin:9px auto 0;width:fit-content;padding:6px 14px;border-radius:999px;font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:900;letter-spacing:1.2px}
#goku-streak-badge.fire{display:block;background:linear-gradient(135deg,#fef3c7,#fde68a);color:#b45309;border:1px solid #f59e0b;box-shadow:0 6px 16px rgba(245,158,11,.35);animation:gokuStreakPulse 1.15s ease-in-out infinite}
#goku-streak-badge.cold{display:block;background:linear-gradient(135deg,#e0f2fe,#bae6fd);color:#0369a1;border:1px solid #38bdf8;box-shadow:0 6px 16px rgba(56,189,248,.30)}
@keyframes gokuStreakPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@media(prefers-reduced-motion:reduce){#goku-panel.goku-panel-in,.goku-coin,.goku-confetti,#goku-streak-badge.fire{animation:none!important}}

/* ===== COMPACT DASHBOARD + SPACE GROTESK / MANROPE ===== */
#goku-app-root,#goku-app-root button,#goku-app-root input,#goku-app-root select{font-family:'Manrope',sans-serif!important}
.goku-header-title,#goku-pred,.goku-quick-val,.goku-info-val,.goku-start-btn,.goku-toast-title,.goku-toast-amount,.goku-modal-title,.goku-acc-big,.goku-hero-timer,#goku-streak-badge{font-family:'Space Grotesk',sans-serif!important}
#goku-panel{width:min(342px,94vw)!important;max-height:92vh!important;border-radius:22px!important}
.goku-header{padding:9px 12px!important}
.goku-header-logo{width:36px!important;height:36px!important}
.goku-header-title{font-size:15px!important;letter-spacing:1.4px!important}
.goku-header-sub{font-size:7.5px!important}
.goku-header-time{font-size:7.5px!important}
.goku-status-pill{padding:4px 9px!important;font-size:8.5px!important}
.goku-close-btn{width:27px!important;height:27px!important;font-size:14px!important}
.goku-tab{gap:8px!important;padding:10px!important}
.goku-hero{padding:11px 12px!important;border-radius:17px!important}
.goku-hero-top{margin-bottom:4px!important}
.goku-hero-period-val{font-size:12.5px!important}
.goku-hero-timer{padding:5px 11px!important;font-size:14px!important}
.goku-pred-display{padding:9px 0 7px!important}
#goku-pred{font-size:46px!important;letter-spacing:5px!important}
#goku-pred.waiting{font-size:19px!important;letter-spacing:3px!important}
.goku-ki-wrap{margin-bottom:2px!important}
.goku-ki-bar{height:8px!important}
.goku-quick-strip.goku-quick-4{grid-template-columns:repeat(4,1fr)!important;gap:6px!important}
.goku-quick-4 .goku-quick-card{padding:8px 3px!important;border-radius:13px!important}
.goku-quick-4 .goku-quick-lbl{font-size:7.5px!important;margin-bottom:3px!important}
.goku-quick-4 .goku-quick-val{font-size:15.5px!important}
.goku-quick-card.profit{color:#159b70;background:#effcf7!important;border-color:#c9f0df!important}
.goku-quick-card.profit .goku-quick-val{font-size:12.5px!important;padding-top:2px}
.goku-balance-strip{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff;border:1px solid #d5eaf9;border-radius:15px;padding:9px 12px;box-shadow:0 3px 12px rgba(45,125,180,.05)}
.goku-balance-left{display:flex;align-items:center;gap:9px;min-width:0}
.goku-balance-strip .goku-info-icon{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.goku-balance-strip .goku-info-val{font-size:15px!important}
.goku-history-wrap{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0}
.goku-history-balls{display:flex;gap:4px}
.goku-mode-row{display:flex;align-items:center;gap:8px}
.goku-mode-row .goku-modes{flex:1}
.goku-mode-btn{padding:8px!important}
.goku-status-line{display:flex;align-items:center;gap:6px;font-size:9px;font-weight:800;color:#7897ad;letter-spacing:.5px;white-space:nowrap}
.goku-status-line i{color:#38a6e5;font-size:6px}
.goku-start-btn{position:sticky;bottom:0;z-index:5;padding:14px!important;font-size:16px!important;border-radius:14px!important;letter-spacing:2.5px!important;box-shadow:0 10px 24px rgba(40,130,195,.32)!important}
.goku-nav{padding:6px 8px calc(6px + env(safe-area-inset-bottom))!important}
@media(max-width:360px){#goku-pred{font-size:40px!important}.goku-quick-4 .goku-quick-val{font-size:14px!important}.goku-quick-card.profit .goku-quick-val{font-size:11.5px!important}.goku-balance-strip .goku-info-val{font-size:13.5px!important}}
/* ===== A: MIDNIGHT NAVY + GOLD THEME ===== */
#goku-app-root{color:#e8ecf5!important}
#goku-panel{background:linear-gradient(165deg,#0b1530,#0a1128 55%,#0e1a3d)!important;color:#e8ecf5!important;border:1px solid rgba(212,175,55,.45)!important;box-shadow:0 22px 60px rgba(2,6,23,.65),0 0 0 1px rgba(212,175,55,.12),0 0 34px rgba(212,175,55,.14)!important}
#goku-trigger{background:#0b1530!important;border:2px solid #d4af37!important;box-shadow:0 6px 22px rgba(212,175,55,.35)!important}
.goku-header{background:linear-gradient(135deg,#12224d,#0b1530)!important;border-bottom:1px solid rgba(212,175,55,.35)!important}
.goku-header-title{color:#f5d67b!important;letter-spacing:1.6px!important}
.goku-header-sub,.goku-header-time{color:#93a3c4!important}
.goku-header-logo{background:#0e1a3d!important;border:2px solid #d4af37!important}
.goku-status-pill{background:rgba(212,175,55,.10)!important;border:1px solid rgba(212,175,55,.45)!important;color:#f5d67b!important}
.goku-close-btn{background:rgba(255,255,255,.06)!important;color:#f5d67b!important;border:1px solid rgba(212,175,55,.4)!important}
.goku-body{background:transparent!important}
.goku-hero{background:linear-gradient(150deg,rgba(255,255,255,.07),rgba(212,175,55,.05))!important;border:1px solid rgba(212,175,55,.35)!important;box-shadow:0 8px 24px rgba(2,6,23,.45)!important}
.goku-hero-period-lbl,.goku-quick-lbl,.goku-info-lbl,.goku-acc-lbl,.goku-log-period,.goku-toggle-lbl small{color:#93a3c4!important}
.goku-hero-period-val,.goku-sec-title,.goku-card-title,.goku-acc-big,.goku-log-period b{color:#f5d67b!important}
.goku-hero-timer{background:linear-gradient(135deg,#f5d67b,#c9962e)!important;color:#0a1128!important;box-shadow:0 5px 16px rgba(212,175,55,.35)!important}
#goku-pred.big{color:#f5c542!important;text-shadow:0 0 26px rgba(245,197,66,.45)}
#goku-pred.small{color:#2ee6c8!important;text-shadow:0 0 26px rgba(46,230,200,.40)}
#goku-pred.waiting{color:#7d8db3!important;text-shadow:none}
.goku-ki-head{color:#c8b26a!important}.goku-ki-bar{background:rgba(255,255,255,.08)!important;border:1px solid rgba(212,175,55,.3)!important}.goku-ki-fill{background:linear-gradient(90deg,#f5d67b,#c9962e)!important}
.goku-quick-card,.goku-info-card,.goku-hist-card,.goku-card,.goku-log-card,.goku-balance-strip{background:rgba(255,255,255,.045)!important;border:1px solid rgba(212,175,55,.22)!important;box-shadow:0 4px 14px rgba(2,6,23,.35)!important;color:#e8ecf5!important}
.goku-quick-card.total{color:#f5d67b!important}.goku-quick-card.win{color:#34d399!important}.goku-quick-card.loss{color:#fb7185!important}.goku-quick-card.profit{color:#34d399!important}
.goku-info-icon.money{background:rgba(212,175,55,.14)!important;color:#f5d67b!important}.goku-info-icon.profit{background:rgba(52,211,153,.14)!important;color:#34d399!important}
.goku-info-val.gold{color:#f5d67b!important}.goku-info-val.green{color:#34d399!important}.goku-info-val.red{color:#fb7185!important}
.goku-modes{background:rgba(255,255,255,.05)!important;border:1px solid rgba(212,175,55,.3)!important}
.goku-mode-btn,.goku-mode-btn.active{background:linear-gradient(135deg,#f5d67b,#c9962e)!important;color:#0a1128!important;font-weight:900!important}
.goku-start-btn,.goku-apply-btn,.goku-apply-btn.green,.goku-modal-btn.confirm{background:linear-gradient(135deg,#f5d67b,#c9962e)!important;color:#0a1128!important;box-shadow:0 10px 26px rgba(212,175,55,.35)!important}
.goku-start-btn.running{background:linear-gradient(135deg,#fb7185,#e11d48)!important;color:#fff!important;box-shadow:0 10px 26px rgba(225,29,72,.35)!important}
.goku-status-line{color:#93a3c4!important}.goku-status-line i{color:#d4af37!important}
.goku-acc-stat{background:rgba(255,255,255,.05)!important}.goku-acc-stat-lbl{color:#93a3c4!important}
.goku-acc-ring .bg{stroke:rgba(255,255,255,.10)!important}
.goku-log-card.win{background:rgba(52,211,153,.08)!important;border-color:rgba(52,211,153,.35)!important}.goku-log-card.loss{background:rgba(251,113,133,.08)!important;border-color:rgba(251,113,133,.35)!important}
.goku-log-pred.big{background:rgba(245,197,66,.14)!important;color:#f5c542!important}.goku-log-pred.small{background:rgba(46,230,200,.12)!important;color:#2ee6c8!important}
.tag-pending{background:rgba(255,255,255,.08)!important;color:#93a3c4!important}
.goku-sec-title::before{background:#d4af37!important}.goku-sec-title .badge{background:rgba(212,175,55,.12)!important;color:#f5d67b!important;border:1px solid rgba(212,175,55,.4)!important}
.goku-card.safety,.goku-preview,.goku-disc-hero{background:rgba(212,175,55,.06)!important;border-color:rgba(212,175,55,.25)!important}
.goku-card-header{border-color:rgba(212,175,55,.18)!important}.goku-toggle-row{border-color:rgba(255,255,255,.08)!important}.goku-toggle-lbl{color:#dbe3f5!important}
.goku-switch-slider{background:rgba(255,255,255,.16)!important}.goku-switch input:checked + .goku-switch-slider{background:#c9962e!important}
.goku-input-group label{color:#93a3c4!important}.goku-input-group label i{color:#d4af37!important}
.goku-input-group input{background:rgba(255,255,255,.06)!important;border:1px solid rgba(212,175,55,.3)!important;color:#e8ecf5!important}
.goku-input-group input:focus{border-color:#d4af37!important;box-shadow:0 0 0 3px rgba(212,175,55,.18)!important}
.goku-preview{color:#aebadd!important}.goku-preview b{color:#f5d67b!important}
.goku-disc-icon,.goku-modal-icon.warn,.goku-modal-title{color:#f5d67b!important}.goku-disc-title{color:#f5d67b!important}.goku-disc-sub,.goku-disc-item-text{color:#93a3c4!important}.goku-disc-item{border-color:rgba(255,255,255,.09)!important}.goku-disc-item i{color:#d4af37!important}.goku-disc-item-text b{color:#f5d67b!important}
.goku-nav{background:#0b1530!important;border-top:1px solid rgba(212,175,55,.3)!important}
.goku-nav-item svg,.goku-nav-item span{fill:#7d8db3!important;color:#7d8db3!important}
.goku-nav-item.active{background:rgba(212,175,55,.12)!important}.goku-nav-item.active svg{fill:#f5d67b!important}.goku-nav-item.active span{color:#f5d67b!important}
.goku-modal{background:linear-gradient(160deg,#101f45,#0b1530)!important;color:#e8ecf5!important;border:1px solid rgba(212,175,55,.45)!important;box-shadow:0 22px 60px rgba(2,6,23,.65)!important}
.goku-modal-text{color:#aebadd!important}.goku-modal-text b{color:#f5d67b!important}
.goku-modal-overlay{background:rgba(2,6,23,.62)!important}.goku-modal-btn.cancel{background:rgba(255,255,255,.07)!important;color:#aebadd!important;border:1px solid rgba(255,255,255,.14)!important}
#goku-backdrop{background:rgba(2,6,23,.55)!important}
/* ===== 1+6: SLOT COUNTDOWN + SLOT PROGRESS BAR ===== */
.goku-mode-btn:not(.active){opacity:.45!important}
.goku-dice-reveal{display:none;justify-content:center;gap:10px;padding:4px 0 2px}
.goku-dice-reveal.show{display:flex}
.goku-die{width:44px;height:44px;border-radius:11px;background:linear-gradient(145deg,#fff8e1,#f5d67b);color:#0a1128;font-size:34px;line-height:44px;text-align:center;box-shadow:0 6px 18px rgba(212,175,55,.45);animation:gokuDiceRoll .16s linear infinite}
.goku-die:nth-child(2){animation-delay:.05s}.goku-die:nth-child(3){animation-delay:.1s}
@keyframes gokuDiceRoll{0%{transform:rotate(-9deg) translateY(0)}50%{transform:rotate(9deg) translateY(-5px)}100%{transform:rotate(-9deg) translateY(0)}}
#goku-pred.goku-pred-pop{animation:gokuPredPop .45s cubic-bezier(.2,1.6,.4,1)}
@keyframes gokuPredPop{0%{transform:scale(.55);opacity:.2}100%{transform:scale(1);opacity:1}}
.goku-util-row{display:flex;gap:6px;margin-top:8px}
.goku-util-btn{flex:1;padding:8px 4px;border-radius:10px;border:1px solid rgba(212,175,55,.35);background:rgba(255,255,255,.05);color:#f5d67b;font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:900;letter-spacing:.6px;cursor:pointer}
.goku-util-btn.off{opacity:.45}
#goku-demo-btn{display:none;border-color:rgba(255,71,87,.55);color:#ff8b96}
#goku-demo-btn.on{background:linear-gradient(135deg,#ff4757,#c81e2b);color:#fff;box-shadow:0 0 16px rgba(255,71,87,.55)}
.goku-slot-strip{margin-top:9px;padding:8px 10px;border-radius:12px;background:rgba(212,175,55,.07);border:1px solid rgba(212,175,55,.28)}
.goku-slot-head{display:flex;justify-content:space-between;align-items:center;font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:900;letter-spacing:1px;color:#c8b26a;margin-bottom:6px}
.goku-slot-head #goku-slot-val{color:#f5d67b;font-size:11px}
.goku-slot-strip.active{border-color:rgba(52,211,153,.55);background:rgba(52,211,153,.08)}
.goku-slot-strip.active .goku-slot-head{color:#6ee7b7}.goku-slot-strip.active #goku-slot-val{color:#34d399}
.goku-slot-bar{height:7px;border-radius:99px;background:rgba(255,255,255,.09);overflow:hidden}
.goku-slot-fill{height:100%;width:0%;border-radius:99px;background:linear-gradient(90deg,#f5d67b,#c9962e);transition:width .5s ease}
.goku-slot-strip.active .goku-slot-fill{background:linear-gradient(90deg,#34d399,#059669)}
/* ===== 7: PREMIUM WIN/LOSS TOAST UPGRADE ===== */
.goku-toast{width:min(400px,94vw)!important;max-width:400px!important;padding:17px 18px 20px!important;border-radius:22px!important;gap:15px!important}
.goku-toast.win{background:linear-gradient(145deg,rgba(16,42,34,.97),rgba(10,32,26,.96))!important;border:1.5px solid #d4af37!important;box-shadow:0 22px 52px rgba(2,6,23,.6),0 0 30px rgba(212,175,55,.28)!important}
.goku-toast.loss{background:linear-gradient(145deg,rgba(46,16,28,.97),rgba(32,10,22,.96))!important;border:1.5px solid rgba(251,113,133,.65)!important;box-shadow:0 22px 52px rgba(2,6,23,.6),0 0 28px rgba(225,29,72,.30)!important}
.goku-toast.info{background:linear-gradient(145deg,rgba(16,31,69,.97),rgba(11,21,48,.96))!important;border:1.5px solid rgba(212,175,55,.55)!important;box-shadow:0 22px 52px rgba(2,6,23,.6),0 0 28px rgba(212,175,55,.22)!important}
.goku-toast::after{content:'';position:absolute;top:0;left:-80%;width:55%;height:100%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.16),transparent);transform:skewX(-18deg);animation:gokuToastShine 1.15s ease .15s forwards;pointer-events:none}
@keyframes gokuToastShine{to{left:130%}}
.goku-toast-icon{width:56px!important;height:56px!important;font-size:25px!important;border:2px solid rgba(212,175,55,.55)}
.goku-toast-title{font-size:16px!important;letter-spacing:1.6px!important}
.goku-toast.win .goku-toast-title{color:#6ee7b7!important}
.goku-toast.loss .goku-toast-title{color:#fda4af!important}
.goku-toast.info .goku-toast-title{color:#f5d67b!important}
.goku-toast-amount{font-size:30px!important}
.goku-toast.win .goku-toast-amount{color:#34d399!important;text-shadow:0 0 20px rgba(52,211,153,.45)}
.goku-toast.loss .goku-toast-amount{color:#fb7185!important;text-shadow:0 0 20px rgba(251,113,133,.40)}
.goku-toast-desc{color:#aebadd!important;font-size:12px!important}
.goku-toast-time{color:#7d8db3!important}
.goku-toast.win .goku-streak-chip{background:rgba(212,175,55,.16);color:#f5d67b;border:1px solid #d4af37}
.goku-toast.loss .goku-streak-chip{background:rgba(56,189,248,.14);color:#7dd3fc;border:1px solid rgba(56,189,248,.55)}
.goku-toast-progress{height:5px!important}
.goku-toast.win .goku-toast-progress{background:linear-gradient(90deg,#f5d67b,#34d399)}
.goku-toast.info .goku-toast-progress{background:linear-gradient(90deg,#f5d67b,#c9962e)}
/* ===== 1: SLOT ROYAL ENTRY ===== */
.goku-royal-sweep{position:fixed;inset:0;pointer-events:none;z-index:2147483652;overflow:hidden}
.goku-royal-sweep::before{content:'';position:absolute;top:-20%;left:-70%;width:55%;height:140%;background:linear-gradient(105deg,transparent,rgba(245,214,123,.34),rgba(212,175,55,.55),rgba(245,214,123,.34),transparent);transform:skewX(-16deg);animation:gokuRoyalSweep 1.25s cubic-bezier(.4,.6,.3,1) forwards}
.goku-royal-sweep::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 110px 30px rgba(212,175,55,.45);animation:gokuRoyalGlow 1.5s ease-out forwards}
@keyframes gokuRoyalSweep{to{left:135%}}
@keyframes gokuRoyalGlow{0%{opacity:0}25%{opacity:1}100%{opacity:0}}
#goku-panel.goku-royal-pulse{animation:gokuRoyalPulse 1.6s ease-in-out}
@keyframes gokuRoyalPulse{0%,100%{box-shadow:0 22px 60px rgba(2,6,23,.65),0 0 34px rgba(212,175,55,.14)}30%,65%{box-shadow:0 22px 60px rgba(2,6,23,.65),0 0 0 2px #d4af37,0 0 64px rgba(212,175,55,.65)}}
/* ===== 5: GOLDEN RAIN ===== */
.goku-coin{box-shadow:0 5px 14px rgba(212,175,55,.55)!important;border:1px solid rgba(146,64,14,.45)}
/* ===== 9: SLOT CALENDAR STRIP ===== */
.goku-slot-cal{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:7px}
.goku-slot-chip{padding:6px 2px;border-radius:10px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(212,175,55,.20);color:#93a3c4}
.goku-slot-chip b{display:block;font-family:'Space Grotesk',sans-serif;font-size:10px;letter-spacing:.4px;color:#c8b26a}
.goku-slot-chip span{font-size:9px;font-weight:800}
.goku-slot-chip.active{background:rgba(52,211,153,.14);border-color:#34d399;color:#6ee7b7;box-shadow:0 0 16px rgba(52,211,153,.35);animation:gokuStreakPulse 1.3s ease-in-out infinite}
.goku-slot-chip.active b{color:#34d399}
.goku-slot-chip.done{opacity:.42}
.goku-slot-chip.done b{color:#7d8db3}
/* ===== 4: FLOATING PARTICLES ===== */
#goku-panel::before{content:'';position:absolute;inset:0;pointer-events:none;z-index:0;opacity:.55;background-image:radial-gradient(2px 2px at 20px 30px,rgba(245,214,123,.9),transparent 60%),radial-gradient(1.5px 1.5px at 90px 80px,rgba(255,255,255,.8),transparent 60%),radial-gradient(2px 2px at 160px 45px,rgba(245,214,123,.7),transparent 60%),radial-gradient(1.5px 1.5px at 230px 110px,rgba(110,231,183,.8),transparent 60%),radial-gradient(2px 2px at 300px 60px,rgba(245,214,123,.85),transparent 60%),radial-gradient(1.5px 1.5px at 60px 150px,rgba(255,255,255,.7),transparent 60%),radial-gradient(2px 2px at 200px 180px,rgba(245,214,123,.6),transparent 60%),radial-gradient(1.5px 1.5px at 320px 160px,rgba(255,255,255,.75),transparent 60%);background-size:340px 220px;animation:gokuParticles 14s linear infinite}
@keyframes gokuParticles{from{background-position:0 220px}to{background-position:0 -220px}}
#goku-panel>*{position:relative;z-index:1}
/* ===== 7: START BUTTON PULSE ===== */
.goku-start-btn{position:relative!important}
.goku-start-btn:not(.running)::after{content:'';position:absolute;inset:0;border-radius:inherit;border:2px solid rgba(245,214,123,.85);pointer-events:none;animation:gokuStartRing 1.8s ease-out infinite}
@keyframes gokuStartRing{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.045,1.22);opacity:0}}
.goku-start-btn.running{animation:gokuStopPulse 1.4s ease-in-out infinite}
@keyframes gokuStopPulse{0%,100%{box-shadow:0 10px 26px rgba(225,29,72,.35)}50%{box-shadow:0 10px 38px rgba(225,29,72,.75)}}
/* ===== 8: GLOSSY HISTORY BALLS ===== */
.goku-log-ball{position:relative;overflow:hidden;box-shadow:inset -3px -5px 8px rgba(0,0,0,.35),inset 3px 5px 8px rgba(255,255,255,.28),0 4px 10px rgba(2,6,23,.45);text-shadow:0 1px 3px rgba(0,0,0,.45)}
.goku-log-ball::after{content:'';position:absolute;top:8%;left:16%;width:38%;height:26%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,255,255,.95),rgba(255,255,255,0) 70%);transform:rotate(-18deg);pointer-events:none}
.goku-log-ball.green{background:radial-gradient(circle at 32% 28%,#86efac,#22c55e 55%,#15803d)!important}
.goku-log-ball.red{background:radial-gradient(circle at 32% 28%,#fca5a5,#ef4444 55%,#b91c1c)!important}
.goku-log-ball.violet{background:radial-gradient(circle at 32% 28%,#d8b4fe,#a855f7 55%,#7e22ce)!important}
.goku-history-balls .goku-log-ball:first-child{box-shadow:0 0 0 2px rgba(212,175,55,.85),0 0 14px rgba(212,175,55,.55),inset -3px -5px 8px rgba(0,0,0,.35)}
@media(prefers-reduced-motion:reduce){#goku-panel::before,.goku-start-btn:not(.running)::after,.goku-start-btn.running{animation:none!important}}

/* ===== THEME F: BURGUNDY + CREAM ===== */
#goku-app-root{color:#F5EAD9!important}
#goku-panel{background:linear-gradient(165deg,#3D1622,#2B0F16 55%,#421A28)!important;color:#F5EAD9!important;border:1px solid rgba(227,192,143,.32)!important;box-shadow:0 22px 55px rgba(15,3,8,.28),0 0 0 1px rgba(227,192,143,.18)!important}
#goku-panel::before{opacity:.5;background-image:radial-gradient(2px 2px at 20px 30px,rgba(227,192,143,.75),transparent 60%),radial-gradient(1.5px 1.5px at 90px 80px,rgba(235,201,143,.65),transparent 60%),radial-gradient(2px 2px at 160px 45px,rgba(227,192,143,.6),transparent 60%),radial-gradient(1.5px 1.5px at 230px 110px,rgba(217,138,148,.7),transparent 60%),radial-gradient(2px 2px at 300px 60px,rgba(227,192,143,.7),transparent 60%),radial-gradient(1.5px 1.5px at 60px 150px,rgba(235,201,143,.55),transparent 60%),radial-gradient(2px 2px at 200px 180px,rgba(227,192,143,.5),transparent 60%),radial-gradient(1.5px 1.5px at 320px 160px,rgba(217,138,148,.6),transparent 60%)!important}
#goku-trigger{background:#2B0F16!important;border:2px solid #E3C08F!important;box-shadow:0 6px 22px rgba(20,5,10,.35)!important}
.goku-header{background:linear-gradient(135deg,#421A28,#2B0F16)!important;border-bottom:1px solid rgba(227,192,143,.32)!important}
.goku-header-title{color:#EFD9B4!important}
.goku-header-sub,.goku-header-time{color:#C4A39B!important}
.goku-header-logo{background:#2B0F16!important;border:2px solid #E3C08F!important}
.goku-status-pill{background:rgba(227,192,143,.16)!important;border:1px solid #D9B98A!important;color:#E8CCA3!important}
.goku-close-btn{background:rgba(255,240,230,.08)!important;color:#E8CCA3!important;border:1px solid rgba(227,192,143,.38)!important}
.goku-body{background:transparent!important}
.goku-hero{background:linear-gradient(150deg,rgba(255,240,230,.09),rgba(201,138,107,.08))!important;border:1px solid rgba(227,192,143,.32)!important;box-shadow:0 8px 24px rgba(20,5,10,.16)!important}
.goku-hero-period-lbl,.goku-quick-lbl,.goku-info-lbl,.goku-acc-lbl,.goku-log-period,.goku-toggle-lbl small{color:#C4A39B!important}
.goku-hero-period-val,.goku-sec-title,.goku-card-title,.goku-acc-big,.goku-log-period b{color:#EFD9B4!important}
.goku-hero-timer{background:linear-gradient(135deg,#EBC98F,#C98A6B)!important;color:#2B0F16!important;box-shadow:0 5px 16px rgba(91,133,112,.35)!important}
#goku-pred.big{color:#EBC98F!important;text-shadow:0 0 22px rgba(235,201,143,.35)}
#goku-pred.small{color:#8FD0C2!important;text-shadow:0 0 22px rgba(127,200,169,.30)}
#goku-pred.waiting{color:#A9827A!important;text-shadow:none}
.goku-die{background:linear-gradient(145deg,#FFFFFF,#E4EBDD)!important;color:#EFD9B4!important;box-shadow:0 6px 18px rgba(20,5,10,.30)!important}
.goku-quick-card,.goku-info-card,.goku-hist-card,.goku-card,.goku-log-card,.goku-balance-strip{background:rgba(255,240,230,.06)!important;border:1px solid rgba(227,192,143,.22)!important;box-shadow:0 4px 14px rgba(20,5,10,.12)!important;color:#F5EAD9!important}
.goku-quick-card.total{color:#EFD9B4!important}.goku-quick-card.win{color:#8FD0C2!important}.goku-quick-card.loss{color:#E59A9A!important}.goku-quick-card.profit{color:#8FD0C2!important}
.goku-info-icon.money{background:rgba(235,201,143,.16)!important;color:#EBC98F!important}.goku-info-icon.profit{background:rgba(127,200,169,.14)!important;color:#8FD0C2!important}
.goku-info-val.gold{color:#EBC98F!important}.goku-info-val.green{color:#8FD0C2!important}.goku-info-val.red{color:#E59A9A!important}
.goku-history-balls .goku-log-ball:first-child{box-shadow:0 0 0 2px rgba(227,192,143,.95),0 0 14px rgba(227,192,143,.55),inset -3px -5px 8px rgba(0,0,0,.30)!important}
.goku-slot-strip{background:rgba(227,192,143,.12)!important;border:1px solid rgba(227,192,143,.38)!important}
.goku-slot-head{color:#C98A6B!important}.goku-slot-head #goku-slot-val{color:#EFD9B4!important}
.goku-slot-strip.active{border-color:#D9A679!important;background:rgba(217,166,121,.16)!important}
.goku-slot-strip.active .goku-slot-head{color:#E8CCA3!important}.goku-slot-strip.active #goku-slot-val{color:#8FD0C2!important}
.goku-slot-bar{background:rgba(20,5,10,.14)!important}
.goku-slot-fill{background:linear-gradient(90deg,#D9B98A,#D9A679)!important}
.goku-slot-strip.active .goku-slot-fill{background:linear-gradient(90deg,#6FB8A6,#8FD0C2)!important}
.goku-slot-chip{background:rgba(255,240,230,.06)!important;border:1px solid rgba(227,192,143,.32)!important;color:#C4A39B!important}
.goku-slot-chip b{color:#C98A6B!important}
.goku-slot-chip.active{background:rgba(217,166,121,.22)!important;border-color:#D9A679!important;color:#EFD9B4!important;box-shadow:0 0 14px rgba(227,192,143,.40)!important}
.goku-slot-chip.active b{color:#8FD0C2!important}
.goku-slot-chip.done{opacity:.45!important}.goku-slot-chip.done b{color:#A9827A!important}
.goku-modes{background:rgba(227,192,143,.14)!important;border:1px solid rgba(227,192,143,.38)!important}
.goku-mode-btn,.goku-mode-btn.active{background:linear-gradient(135deg,#EBC98F,#C98A6B)!important;color:#2B0F16!important}
.goku-util-btn{border:1px solid rgba(227,192,143,.38)!important;background:rgba(255,240,230,.08)!important;color:#E8CCA3!important}
#goku-demo-btn{border-color:rgba(229,154,154,.5)!important;color:#E8A3A3!important}
#goku-demo-btn.on{background:linear-gradient(135deg,#C45B6B,#9C3D4E)!important;color:#fff!important;box-shadow:0 0 14px rgba(229,154,154,.45)!important}
.goku-start-btn,.goku-apply-btn,.goku-apply-btn.green,.goku-modal-btn.confirm{background:linear-gradient(135deg,#EBC98F,#C98A6B)!important;color:#2B0F16!important;box-shadow:0 10px 24px rgba(74,122,99,.35)!important}
.goku-start-btn:not(.running)::after{border-color:rgba(217,166,121,.85)!important}
.goku-start-btn.running{background:linear-gradient(135deg,#C45B6B,#9C3D4E)!important;color:#fff!important}
@keyframes gokuStopPulse{0%,100%{box-shadow:0 10px 24px rgba(196,91,107,.35)}50%{box-shadow:0 10px 36px rgba(196,91,107,.65)}}
.goku-status-line{color:#C4A39B!important}.goku-status-line i{color:#D9A679!important}
.goku-acc-stat{background:rgba(255,240,230,.06)!important}.goku-acc-stat-lbl{color:#C4A39B!important}
.goku-acc-ring .bg{stroke:rgba(20,5,10,.16)!important}
.goku-log-card.win{background:rgba(127,200,169,.08)!important;border-color:rgba(127,200,169,.35)!important}.goku-log-card.loss{background:rgba(229,154,154,.08)!important;border-color:rgba(229,154,154,.35)!important}
.goku-log-pred.big{background:rgba(235,201,143,.16)!important;color:#EBC98F!important}.goku-log-pred.small{background:rgba(127,200,169,.12)!important;color:#8FD0C2!important}
.goku-log-pred.even{background:rgba(127,200,169,.12)!important;color:#8FD0C2!important}.goku-log-pred.odd{background:rgba(229,154,154,.12)!important;color:#E8A3A3!important}
.tag-pending{background:rgba(227,192,143,.16)!important;color:#C4A39B!important}
.goku-sec-title::before{background:#D9A679!important}.goku-sec-title .badge{background:rgba(227,192,143,.16)!important;color:#E8CCA3!important;border:1px solid rgba(227,192,143,.38)!important}
.goku-card.safety,.goku-preview,.goku-disc-hero{background:rgba(227,192,143,.10)!important;border-color:rgba(227,192,143,.32)!important}
.goku-card-header{border-color:rgba(227,192,143,.20)!important}.goku-toggle-row{border-color:rgba(227,192,143,.16)!important}.goku-toggle-lbl{color:#EAD9C8!important}
.goku-switch-slider{background:rgba(20,5,10,.25)!important}.goku-switch input:checked + .goku-switch-slider{background:#C98A6B!important}
.goku-input-group label{color:#C4A39B!important}.goku-input-group label i{color:#D9A679!important}
.goku-input-group input{background:rgba(0,0,0,.28)!important;border:1px solid rgba(227,192,143,.38)!important;color:#F5EAD9!important}
.goku-input-group input:focus{border-color:#D9A679!important;box-shadow:0 0 0 3px rgba(217,166,121,.22)!important}
.goku-preview{color:#D8BBAE!important}.goku-preview b{color:#EFD9B4!important}
.goku-disc-icon,.goku-modal-icon.warn,.goku-modal-title{color:#E8CCA3!important}.goku-disc-title{color:#EFD9B4!important}.goku-disc-sub,.goku-disc-item-text{color:#C4A39B!important}.goku-disc-item{border-color:rgba(227,192,143,.20)!important}.goku-disc-item i{color:#D9A679!important}.goku-disc-item-text b{color:#EFD9B4!important}
.goku-nav{background:#2B0F16!important;border-top:1px solid rgba(227,192,143,.32)!important}
.goku-nav-item svg,.goku-nav-item span{fill:#B08D84!important;color:#B08D84!important}
.goku-nav-item.active{background:rgba(217,166,121,.18)!important}.goku-nav-item.active svg{fill:#EFD9B4!important}.goku-nav-item.active span{color:#EFD9B4!important}
.goku-modal{background:linear-gradient(160deg,#421A28,#2B0F16)!important;color:#F5EAD9!important;border:1px solid rgba(227,192,143,.38)!important;box-shadow:0 22px 55px rgba(15,3,8,.32)!important}
.goku-modal-text{color:#D8BBAE!important}.goku-modal-text b{color:#EFD9B4!important}
.goku-modal-overlay{background:rgba(20,5,10,.45)!important}.goku-modal-btn.cancel{background:rgba(255,240,230,.08)!important;color:#D8BBAE!important;border:1px solid rgba(227,192,143,.32)!important}
#goku-backdrop{background:rgba(20,5,10,.40)!important}
.goku-toast.win{background:linear-gradient(145deg,rgba(52,24,32,.98),rgba(38,16,24,.97))!important;border:1.5px solid #D9A679!important;box-shadow:0 22px 50px rgba(15,3,8,.35)!important}
.goku-toast.loss{background:linear-gradient(145deg,rgba(58,22,30,.98),rgba(42,15,22,.97))!important;border:1.5px solid rgba(229,154,154,.55)!important;box-shadow:0 22px 50px rgba(15,3,8,.32)!important}
.goku-toast.info{background:linear-gradient(145deg,rgba(54,26,34,.98),rgba(40,17,25,.97))!important;border:1.5px solid #D9B98A!important;box-shadow:0 22px 50px rgba(15,3,8,.32)!important}
.goku-toast-icon{border:2px solid rgba(217,166,121,.55)!important}
.goku-toast.win .goku-toast-title{color:#8FD0C2!important}.goku-toast.loss .goku-toast-title{color:#E8A3A3!important}.goku-toast.info .goku-toast-title{color:#E8CCA3!important}
.goku-toast.win .goku-toast-amount{color:#8FD0C2!important;text-shadow:none!important}.goku-toast.loss .goku-toast-amount{color:#E8A3A3!important;text-shadow:none!important}
.goku-toast-desc{color:#D8BBAE!important}.goku-toast-time{color:#A9827A!important}
.goku-toast.win .goku-streak-chip{background:rgba(217,166,121,.18)!important;color:#EFD9B4!important;border:1px solid #D9A679!important}
.goku-toast.loss .goku-streak-chip{background:rgba(227,192,143,.16)!important;color:#E8CCA3!important;border:1px solid #D9B98A!important}
.goku-toast.win .goku-toast-progress{background:linear-gradient(90deg,#D9B98A,#8FD0C2)!important}
.goku-toast.info .goku-toast-progress{background:linear-gradient(90deg,rgba(227,192,143,.38),#D9A679)!important}
#goku-panel.goku-royal-pulse{animation:gokuRoyalPulseSage 1.6s ease-in-out}
@keyframes gokuRoyalPulseSage{0%,100%{box-shadow:0 22px 55px rgba(15,3,8,.28)}30%,65%{box-shadow:0 22px 55px rgba(15,3,8,.32),0 0 0 2px #E3C08F,0 0 50px rgba(227,192,143,.55)}}
.goku-royal-sweep::before{background:linear-gradient(105deg,transparent,rgba(232,201,160,.35),rgba(227,192,143,.5),rgba(232,201,160,.35),transparent)!important}
.goku-royal-sweep::after{box-shadow:inset 0 0 110px 30px rgba(227,192,143,.40)!important}
`;
        document.head.appendChild(style);

        // ===== HTML =====
        root.innerHTML = `
            <div id="goku-trigger">${GOKU_LOGO}</div>

            <div id="goku-backdrop"></div>
            <div id="goku-panel">
                <div class="goku-header" id="goku-move">
                    <div class="goku-header-left">
                        <div class="goku-header-logo">${GOKU_LOGO}</div>
                        <div class="goku-header-info">
                            <div class="goku-header-title">RDX ONI AUTO BET</div>
                            <div class="goku-header-sub">Dev - @rdxpredictions</div>
                            <div class="goku-header-time" id="goku-live-time">--/--/---- --:--:--</div>
                        </div>
                    </div>
                    <div class="goku-header-controls">
                        <div class="goku-status-pill"><div class="dot"></div><span>LIVE</span></div>
                        <div class="goku-close-btn" id="goku-close">×</div>
                    </div>
                </div>

                <div class="goku-body">
                    <div class="goku-tab active" id="tab-predict">
                        <div class="goku-hero">
                            <div class="goku-hero-top">
                                <div class="goku-hero-period">
                                    <span class="goku-hero-period-lbl">⚡ ACTIVE PERIOD</span>
                                    <span class="goku-hero-period-val" id="goku-period">...SYNC</span>
                                </div>
                                <div class="goku-hero-timer">
                                    <i class="fa-solid fa-stopwatch"></i>
                                    <span id="goku-time">00:00</span>
                                </div>
                            </div>
                            <div class="goku-pred-display">
                                <div class="goku-dice-reveal" id="goku-dice-reveal"><div class="goku-die">⚀</div><div class="goku-die">⚂</div><div class="goku-die">⚅</div></div>
                                <div id="goku-pred" class="waiting">CHARGING...</div>
                                <div id="goku-streak-badge"></div>
                            </div>
                            <div class="goku-slot-strip" id="goku-slot-strip">
                                <div class="goku-slot-head"><span id="goku-slot-lbl">⏳ NEXT SLOT</span><span id="goku-slot-val">—</span></div>
                                <div class="goku-slot-bar"><div class="goku-slot-fill" id="goku-slot-fill"></div></div>
                                <div class="goku-slot-cal" id="goku-slot-cal">
                                    <div class="goku-slot-chip" data-s="4" data-e="19"><b>004–019</b></div>
                                    <div class="goku-slot-chip" data-s="69" data-e="84"><b>069–084</b></div>
                                    <div class="goku-slot-chip" data-s="185" data-e="200"><b>185–200</b></div>
                                    <div class="goku-slot-chip" data-s="496" data-e="513"><b>496–513</b></div>
                                    <div class="goku-slot-chip" data-s="770" data-e="786"><b>770–786</b></div>
                                </div>
                            </div>
                        </div>

                        <div class="goku-quick-strip goku-quick-4">
                            <div class="goku-quick-card total"><div class="goku-quick-lbl">Rounds</div><div class="goku-quick-val" id="st-tot">0</div></div>
                            <div class="goku-quick-card win"><div class="goku-quick-lbl">Wins</div><div class="goku-quick-val" id="st-win">0</div></div>
                            <div class="goku-quick-card loss"><div class="goku-quick-lbl">Losses</div><div class="goku-quick-val" id="st-los">0</div></div>
                            <div class="goku-quick-card profit"><div class="goku-quick-lbl">Profit</div><div class="goku-quick-val" id="st-pro">₹0.00</div></div>
                        </div>

                        <div class="goku-balance-strip">
                            <div class="goku-balance-left">
                                <div class="goku-info-icon money"><i class="fa-solid fa-wallet"></i></div>
                                <div class="goku-info-text">
                                    <span class="goku-info-lbl">BALANCE</span>
                                    <span class="goku-info-val gold" id="goku-bal-val">₹0.00</span>
                                </div>
                            </div>
                            <div class="goku-history-wrap">
                                <span class="goku-info-lbl">LAST RESULTS</span>
                                <div class="goku-history-balls" id="goku-history-balls"></div>
                            </div>
                        </div>

                        <div class="goku-mode-row">
                            <div class="goku-modes">
                                <button class="goku-mode-btn active" data-api="WinGo_1M" data-sec="60" data-game="WINGO">WINGO 1 MIN</button>
                                <button class="goku-mode-btn" data-api="K3_1M" data-sec="60" data-game="K3">K3 1 MIN</button>
                            </div>
                            <div class="goku-status-line">
                                <i class="fa-solid fa-circle"></i>
                                <span id="goku-status-txt">RDX: STANDBY</span>
                            </div>
                        </div>

                        <div class="goku-util-row">
                            <button class="goku-util-btn" id="goku-copy-btn">📋 COPY SIGNAL</button>
                            <button class="goku-util-btn" id="goku-voice-btn">🔊 VOICE ON</button>
                            <button class="goku-util-btn" id="goku-demo-btn">🧪 DEMO OFF</button>
                        </div>

                        <button class="goku-start-btn" id="goku-bot-btn">⚡ START</button>
                    </div>

                    <div class="goku-tab" id="tab-history">
                        <div class="goku-hist-card">
                            <div class="goku-acc-ring-wrap">
                                <div class="goku-acc-ring">
                                    <svg viewBox="0 0 100 100">
                                        <defs>
                                            <linearGradient id="gokuAccGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stop-color="#ff8c00"/>
                                                <stop offset="50%" stop-color="#ffa500"/>
                                                <stop offset="100%" stop-color="#ff4757"/>
                                            </linearGradient>
                                        </defs>
                                        <circle class="bg" cx="50" cy="50" r="45"/>
                                        <circle class="fill" id="goku-svg-progress" cx="50" cy="50" r="45"/>
                                    </svg>
                                    <div class="goku-acc-center">
                                        <div class="goku-acc-big" id="hist-acc-val">0%</div>
                                        <div class="goku-acc-lbl">Accuracy</div>
                                    </div>
                                </div>
                                <div class="goku-acc-stats">
                                    <div class="goku-acc-stat win"><span class="goku-acc-stat-lbl">✅ Wins</span><span class="goku-acc-stat-val" id="hist-stat-win">0</span></div>
                                    <div class="goku-acc-stat loss"><span class="goku-acc-stat-lbl">❌ Losses</span><span class="goku-acc-stat-val" id="hist-stat-loss">0</span></div>
                                    <div class="goku-acc-stat streak"><span class="goku-acc-stat-lbl">🔥 Streak</span><span class="goku-acc-stat-val" id="hist-stat-streak">0</span></div>
                                </div>
                            </div>
                        </div>

                        <div class="goku-card">
                            <div class="goku-card-header">
                                <div class="goku-card-title"><i class="fa-solid fa-wave-square"></i> RESULT FLOW</div>
                                <span style="font-size:9px; color:#6b7280; font-weight:800;">Best: <span id="hist-best-win" style="color:#16a34a;">0</span> • Worst: <span id="hist-worst-loss" style="color:#ef4444;">0</span></span>
                            </div>
                            <div class="goku-flow-bars" id="goku-flow-bar-container"></div>
                            <div style="display:flex; justify-content:space-between; font-size:10px; font-weight:800; color:#6b7280; margin-top:6px; padding-top:6px; border-top: 1px dashed #4a1218;">
                                <span>Rounds: <b id="hist-stat-rounds" style="color:#ff4757;">0</b></span>
                                <span>Net: <b id="hist-net-amount" style="color:#16a34a;">₹0.00</b></span>
                            </div>
                        </div>

                        <div class="goku-sec-title">
                            📜 PREDICTION LOG
                            <span class="badge" id="hist-badge-total">0</span>
                        </div>
                        <div class="goku-log-list" id="goku-prediction-log-list"></div>
                    </div>

                    <div class="goku-tab" id="tab-risk">
                        <div class="goku-card safety">
                            <div class="goku-card-header">
                                <div class="goku-card-title"><i class="fa-solid fa-shield-halved"></i> SAFETY GUARDS</div>
                                <span style="font-size:8px; padding:3px 8px; background:#160d10; color:#ff4757; border-radius:999px; font-weight:900; letter-spacing:0.5px;" id="goku-safety-badge">OFF</span>
                            </div>

                            <div class="goku-toggle-row">
                                <div class="goku-toggle-lbl">Confirm Before Start<small>Show warning before bot starts</small></div>
                                <label class="goku-switch"><input type="checkbox" id="sg-confirm-toggle" checked><span class="goku-switch-slider"></span></label>
                            </div>
                            <div class="goku-toggle-row">
                                <div class="goku-toggle-lbl">Bet % Warning<small>Warn if bet &gt; 25% of balance</small></div>
                                <label class="goku-switch"><input type="checkbox" id="sg-betwarn-toggle" checked><span class="goku-switch-slider"></span></label>
                            </div>
                            <div class="goku-toggle-row">
                                <div class="goku-toggle-lbl">Session Alert<small>Warn after 60 min of running</small></div>
                                <label class="goku-switch"><input type="checkbox" id="sg-session-toggle" checked><span class="goku-switch-slider"></span></label>
                            </div>
                            <button class="goku-apply-btn green" id="sg-apply-btn">🛡️ APPLY GUARDS</button>
                        </div>

                        <div class="goku-card">
                            <div class="goku-card-header">
                                <div class="goku-card-title"><i class="fa-solid fa-bolt"></i> SMART BETTING</div>
                                <span style="font-size:8px; padding:3px 8px; background:#e8f5ff; color:#267fb9; border:1px solid #cce7f8; border-radius:999px; font-weight:900; letter-spacing:0.5px;">5 LEVEL</span>
                            </div>
                            <div style="font-size:10.5px; font-weight:700; color:#64839b; line-height:1.65; margin-bottom:10px;">
                                L1 = Balance ka 3% &middot; Har level pichle ka 2x &middot; L5 = All Wallet<br>
                                Balance badhne par hi amounts update honge, kam hone par nahi.<br>
                                Kisi bhi level par WIN = agla bet wapas L1 se.
                            </div>
                            <div class="goku-preview" id="goku-levels-preview">...</div>
                        </div>
                    </div>

                    <div class="goku-tab" id="tab-disclaimer"><div class="goku-disc-hero">
<div style="font-size:40px;margin-bottom:6px;">👑</div>
<div class="goku-disc-title">RDX ONI AUTO BET</div>
<div class="goku-disc-sub">🎡 WinGo 1 MIN &nbsp;•&nbsp; 🎲 K3 1 MIN &nbsp;•&nbsp; 🤖 Smart Auto Bet Tool</div>
</div><div class="goku-card"><div class="goku-card-title" style="margin-bottom:6px;">📖 TOOL KAISE USE KAREIN</div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">1️⃣</div><div class="goku-disc-item-text"><b>Game kholo</b> — WinGo 1Min ya K3 1Min, jo khelna hai wahi page kholo.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">2️⃣</div><div class="goku-disc-item-text"><b>Mode select karo</b> — panel me <b>WINGO 1 MIN</b> ya <b>K3 1 MIN</b> chuno, game ke hisaab se.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">3️⃣</div><div class="goku-disc-item-text"><b>Balance check karo</b> — wallet me paryaapt balance rakho, bet amount balance ke hisaab se banta hai.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">4️⃣</div><div class="goku-disc-item-text"><b>START dabao</b> — bot khud prediction ke hisaab se sahi button par bet lagayega.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">5️⃣</div><div class="goku-disc-item-text"><b>STOP dabao</b> — jab rokna ho, ek tap me bot band ho jayega.</div></div></div><div class="goku-card"><div class="goku-card-title" style="margin-bottom:6px;">⏰ SLOT SYSTEM</div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🕐</div><div class="goku-disc-item-text">Tool sirf apne <b>fixed time slots</b> me bet lagata hai — har period me nahi.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">⏳</div><div class="goku-disc-item-text">Slot ke bahar panel <b>NEXT SLOT</b> aur countdown dikhayega. Us time bet nahi lagega, shaanti se wait karo.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🎲</div><div class="goku-disc-item-text">K3 me kuch slots me <b>BIG / SMALL</b> aur kuch slots me <b>EVEN / ODD</b> prediction aata hai.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🟢</div><div class="goku-disc-item-text">Slot chalu hote hi panel par slot <b>glow</b> karega — wahi sahi samay hai START karne ka.</div></div></div><div class="goku-card"><div class="goku-card-title" style="margin-bottom:6px;">💰 BETTING LEVELS — 5 LEVEL LADDER</div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🪜</div><div class="goku-disc-item-text"><b>Level 1</b> = balance ka sirf <b>3%</b> &nbsp;(₹1000 par ₹30)</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">📈</div><div class="goku-disc-item-text">Har <b>loss</b> par agla level double — ₹30 → ₹60 → ₹120 → ₹240</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">👑</div><div class="goku-disc-item-text"><b>Level 5</b> = poora wallet — sabse bada aur aakhri level.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🏆</div><div class="goku-disc-item-text">Kisi bhi level par <b>WIN</b> = agla bet wapas <b>Level 1</b> se shuru.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🔄</div><div class="goku-disc-item-text">Balance badhne par hi amounts update hote hain, kam hone par nahi.</div></div></div><div class="goku-card"><div class="goku-card-title" style="margin-bottom:6px;">✨ TOOL KI KHAAS BAATEIN</div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🎯</div><div class="goku-disc-item-text"><b>Smart Prediction</b> — har slot ke liye khaas logic se prediction banta hai.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🛡️</div><div class="goku-disc-item-text"><b>Safe Auto Bet</b> — bet lagne se pehle button, amount aur total sab verify hota hai. Galat bet kabhi nahi lagta.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">📋</div><div class="goku-disc-item-text"><b>One-Tap Copy Signal</b> — stylish signal ek tap me copy karke Telegram par bhej sakte ho.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🔊</div><div class="goku-disc-item-text"><b>Voice Announcement</b> — prediction aur win/loss awaaz me sunai deta hai.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">📊</div><div class="goku-disc-item-text"><b>Live History</b> — apne saare bets, profit/loss aur accuracy panel me hi dekho.</div></div></div><div class="goku-card"><div class="goku-card-title" style="margin-bottom:6px;">⚠️ ZAROORI BAATEIN</div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">💸</div><div class="goku-disc-item-text">Sirf utna paisa lagao <b>jitna haarne ki taaqat hai</b> — hamesha samajhdari se khelo.</div></div><div class="goku-disc-item"><div style="font-size:16px;flex-shrink:0;width:24px;text-align:center;">🔞</div><div class="goku-disc-item-text">Ye tool sirf <b>18+ umar</b> walon ke liye hai.</div></div></div><div style="text-align:center; padding:16px 12px 8px; font-size:10px; color:#C4A39B; font-weight:800; letter-spacing:1px; line-height:1.7;">
<div style="font-size:20px;margin-bottom:2px;">👨‍💻</div>
<div style="font-family:'Space Grotesk',sans-serif;font-size:12px;color:#EFD9B4;letter-spacing:1.5px;">DEVELOPER ~ @rdxpredictions</div>
<div>📢 Daily updates aur naye tools ke liye Telegram channel join karo</div>
<div style="margin-top:6px; font-size:9px; letter-spacing:2px;">🍀 PLAY RESPONSIBLY 🍀</div>
</div></div>
                        </div>
                    </div>
                </div><div class="goku-nav">
                    <div class="goku-nav-item active" data-target="tab-predict"><svg viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg><span>Predict</span></div>
                    <div class="goku-nav-item" data-target="tab-history"><svg viewBox="0 0 24 24"><path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg><span>History</span></div>
                    <div class="goku-nav-item" data-target="tab-risk"><svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 11h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11V12z"/></svg><span>Safety</span></div>
                    <div class="goku-nav-item" data-target="tab-disclaimer"><svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg><span>Info</span></div>
                </div>
            </div>
        `;
        document.body.appendChild(root);

        // ===== BALL HELPER =====
        function getBall(num, size) {
            size = size || 24;
            let cls = 'green';
            if (num === 0 || num === 5) cls = 'violet';
            else if (num % 2 === 0) cls = 'red';
            return `<div class="goku-log-ball ${cls}" style="width:${size}px;height:${size}px;font-size:${Math.floor(size*0.45)}px;">${num}</div>`;
        }

        // ===== ELEMENTS =====
        const trigger = document.getElementById('goku-trigger');
        const panel = document.getElementById('goku-panel');
        const closeBtn = document.getElementById('goku-close');
        const backdrop = document.getElementById('goku-backdrop');

        trigger.style.setProperty('display', 'flex', 'important');
        panel.style.display = 'none';

        trigger.onclick = () => { panel.style.display = 'flex'; trigger.style.setProperty('display', 'none', 'important'); if (backdrop) backdrop.classList.add('show'); panel.classList.remove('goku-panel-in'); void panel.offsetWidth; panel.classList.add('goku-panel-in'); };
        const closePanelUI = () => { panel.style.display = 'none'; trigger.style.setProperty('display', 'flex', 'important'); if (backdrop) backdrop.classList.remove('show'); };
        closeBtn.onclick = closePanelUI;
        if (backdrop) backdrop.onclick = closePanelUI;

        // ===== DRAG =====
        function dragElement(elmnt, handle) {
            let pos1=0,pos2=0,pos3=0,pos4=0;
            handle.onmousedown = (e) => { e.preventDefault(); pos3=e.clientX; pos4=e.clientY; document.onmouseup=closeDrag; document.onmousemove=elementDrag; };
            handle.ontouchstart = (e) => { pos3=e.touches[0].clientX; pos4=e.touches[0].clientY; document.ontouchend=closeDrag; document.ontouchmove=elementTouchDrag; };
            function elementDrag(e) { pos1=pos3-e.clientX; pos2=pos4-e.clientY; pos3=e.clientX; pos4=e.clientY; elmnt.style.top=(elmnt.offsetTop-pos2)+"px"; elmnt.style.left=(elmnt.offsetLeft-pos1)+"px"; }
            function elementTouchDrag(e) { pos1=pos3-e.touches[0].clientX; pos2=pos4-e.touches[0].clientY; pos3=e.touches[0].clientX; pos4=e.touches[0].clientY; elmnt.style.top=(elmnt.offsetTop-pos2)+"px"; elmnt.style.left=(elmnt.offsetLeft-pos1)+"px"; }
            function closeDrag() { document.onmouseup=null; document.onmousemove=null; document.ontouchend=null; document.ontouchmove=null; }
        }
        dragElement(panel, document.getElementById('goku-move'));

        // ===== TAB NAV =====
        document.querySelectorAll('.goku-nav-item').forEach(item => {
            item.onclick = () => {
                const target = item.getAttribute('data-target');
                document.querySelectorAll('.goku-nav-item').forEach(n => n.classList.remove('active'));
                item.classList.add('active');
                document.querySelectorAll('.goku-tab').forEach(p => p.classList.remove('active'));
                document.getElementById(target).classList.add('active');
            };
        });

        // ===== TIMER MODES =====
        document.querySelectorAll('.goku-mode-btn').forEach(tab => {
            tab.onclick = () => {
                const newGame = tab.getAttribute('data-game') || 'WINGO';
                if (newGame === currentGame) return;
                document.querySelectorAll('.goku-mode-btn').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentApiMode = tab.getAttribute('data-api');
                maxSeconds = parseInt(tab.getAttribute('data-sec'));
                currentGame = newGame;
                // Mode badla -> purani game ka data/prediction saaf, chalta bot band
                // (galat game ke result se settle na ho isliye)
                if (isBotRunning) autoStopBot({ title: '⏸️ BOT STOP', desc: 'Mode change hua — nayi game me dobara START karo' });
                activeBetPending = false;
                currentPredictionObj = null;
                latestHistoryData = [];
                lastPeriodFetched = "";
                lastHistorySig = '';
                slotCache = { period: null, result: null };
                const pEl = document.getElementById('goku-pred');
                if (pEl) { pEl.innerHTML = 'WAITING...'; pEl.className = 'waiting'; }
                const ballsEl = document.getElementById('goku-history-balls');
                if (ballsEl) ballsEl.innerHTML = '';
                const periodEl = document.getElementById('goku-period');
                if (periodEl) periodEl.innerText = '—';
                const statusEl = document.getElementById('goku-status-txt');
                if (statusEl) statusEl.innerText = 'RDX: ' + newGame + ' SYNC...';
                k3DemoMode = false; // demo sirf K3 ke liye, mode badalte hi OFF
                refreshDemoBtn();
                renderSlotChips();
                prevSlotActive = null;
                updateSlotStrip();
                fetchApiData();
            };
        });

        // ===== CORE VARIABLES =====
        let isBotRunning = false;
        let isAutoScale = false, autoScaleLevels = 5, fixedBaseBet = 10, martingaleMultiplier = 2, maxLevelsAllowed = 5;
        let currentLevel = 0, currentBalance = 0, betLevelsArray = [];
        let ladderBaseBalance = 0; // sabse zyada balance; amounts sirf iske badhne par update honge
        let currentApiMode = "WinGo_1M", maxSeconds = 60, timerWorker;
        let currentGame = "WINGO"; // WINGO ya K3 — mode button se badalta hai
        let k3DemoMode = false; // DEMO: K3 slot limit OFF (sirf auto-bet test ke liye, baad me hatana hai)
        let voiceOn = true;
        let lastAnnouncedKey = '';
        let latestHistoryData = [];
        let lastPeriodFetched = "", currentPredictionObj = null, activeBetPending = false;
        let pendingPredSize = null, pendingAmt = 0, pendingLevel = 0, lastBetPeriod = "";
        let stats = { total: 0, wins: 0, losses: 0, profit: 0.0, currentStreak: 0, bestWinStreak: 0, worstLossStreak: 0 };
        let predictionLogs = [];

        // ===== PERF GUARDS =====
        let isFetchingApi = false;
        let lastFetchAt = 0;
        let lastHistorySig = '';
        let lastPreviewSig = '';
        let lastBalVal = -1;

        // ===== SAFETY STATE =====
        let safety = {
            confirmBeforeStart: true,
            betPercentWarn: true,
            sessionAlert: true
        };
        let botStartedAt = 0;
        let sessionWarned = false;

        // ===================================================
        // PERIOD SLOT PREDICTION LOGIC (koi time restriction nahi)
        // WINGO: Prediction + Auto Bet SIRF tab jab period ke last 3 digits
        // in slots me hon: 004-019, 069-084, 185-200, 496-513, 770-786
        // Logic A (496-513, 069-084, 770-786):
        //   Last 10 results me Total Big Count Even (0,2,4,6,8,10) -> SMALL
        //   Total Big Count Odd (1,3,5,7,9) -> BIG
        // Logic B (004-019, 185-200):
        //   Total Big Count Even -> BIG
        //   Total Big Count Odd -> SMALL
        //
        // K3 (alag slots + alag logic, sirf Big/Small bet):
        //   Slots: 461-476, 523-529, 832-846, 871-876, 882-891, 935-940, 953-958
        //   Logic: predict wale period ke pichle 2 periods ke SUM multiply karo,
        //   phir digits plus karte raho jab tak single digit na mile.
        //   Example: period 223, prev 222 sum 9, 221 sum 13 -> 9x13=117 -> 1+1+7=9
        //   Single digit 0-4 -> SMALL, 5-9 -> BIG
        // ===================================================
        const SLOT_LOGIC_A = [[496, 513], [69, 84], [770, 786]];
        const SLOT_LOGIC_B = [[4, 19], [185, 200]];
        const SLOT_K3_A = [[461,476],[523,529],[832,846],[882,891],[953,958]];
        const SLOT_K3_B = [[602,612],[875,881],[934,943],[990,1000]];
        const SLOT_K3 = [[461,476],[523,529],[602,612],[832,846],[875,881],[882,891],[934,943],[953,958],[990,1000]];
        function currentSlots() {
            return currentGame === 'K3' ? SLOT_K3 : [[4,19],[69,84],[185,200],[496,513],[770,786]];
        }
        function renderSlotChips() {
            const cal = document.getElementById('goku-slot-cal');
            if (!cal) return;
            const pad3 = n => String(n % 1000).padStart(3, '0');
            cal.style.gridTemplateColumns = currentGame === 'K3' ? 'repeat(4,1fr)' : 'repeat(3,1fr)';
            cal.innerHTML = currentSlots().map(r =>
                `<div class="goku-slot-chip" data-s="${r[0]}" data-e="${r[1]}"><b>${pad3(r[0])}–${pad3(r[1])}</b></div>`).join('');
        }
        let slotCache = { period: null, result: null };

        function periodLast3(periodStr) {
            const s = String(periodStr || '');
            return s.length >= 3 ? parseInt(s.slice(-3), 10) : NaN;
        }

        function slotLogicOf(periodStr) {
            const last3 = periodLast3(periodStr);
            if (isNaN(last3)) return null;
            if (currentGame === 'K3') {
                let minute = parseInt(String(periodStr).slice(-4), 10);
                if (isNaN(minute) || minute < 1 || minute > 1440) minute = last3 === 0 ? 1000 : last3;
                const inB = SLOT_K3_B.some(r => minute >= r[0] && minute <= r[1]);
                const inA = SLOT_K3_A.some(r => minute >= r[0] && minute <= r[1]);
                if (k3DemoMode) return inA && !inB ? 'K3A' : 'K3B'; // DEMO: slot limit OFF, A range me A warna B
                if (inB) return 'K3B';
                if (inA) return 'K3A';
                return null;
            }
            if (SLOT_LOGIC_A.some(r => last3 >= r[0] && last3 <= r[1])) return 'A';
            if (SLOT_LOGIC_B.some(r => last3 >= r[0] && last3 <= r[1])) return 'B';
            return null;
        }

        function isPredictionPeriodSlot(periodStr) {
            return slotLogicOf(periodStr) !== null;
        }

        function slotPredict(periodStr, history) {
            const logic = slotLogicOf(periodStr);
            if (!logic) return null;
            if (logic === 'K3A' || logic === 'K3B') {
                if (!history || history.length < 2) return null;
                const prev1 = history[0], prev2 = history[1]; // prev1 = period-1, prev2 = period-2
                // Dono previous period exact hone chahiye, warna data purana/galat hai -> no prediction
                try {
                    const cur = BigInt(periodStr);
                    if (BigInt(prev1.issueNumber) !== cur - 1n || BigInt(prev2.issueNumber) !== cur - 2n) return null;
                } catch (e) { return null; }
                const sum1 = Number(prev1.number), sum2 = Number(prev2.number);
                if (!(sum1 >= 3 && sum1 <= 18) || !(sum2 >= 3 && sum2 <= 18)) return null;
                if (logic === 'K3B') {
                    // Logic B: dono sum + karo, single digit tak + karte raho,
                    // final digit Even -> EVEN, Odd -> ODD (example 13+7=20->2 EVEN)
                    const total = sum1 + sum2;
                    let digit = total;
                    while (digit > 9) digit = String(digit).split('').reduce((a, d) => a + Number(d), 0);
                    return {
                        bs: digit % 2 === 0 ? 'EVEN' : 'ODD',
                        logic: 'K3B', digit: digit,
                        calc: sum1 + '+' + sum2 + '=' + total + '→' + digit
                    };
                }
                const product = sum1 * sum2;
                let digit = product;
                while (digit > 9) digit = String(digit).split('').reduce((a, d) => a + Number(d), 0);
                return {
                    bs: digit <= 4 ? 'SMALL' : 'BIG',
                    logic: 'K3A', digit: digit,
                    calc: sum1 + '×' + sum2 + '=' + product + '→' + digit
                };
            }
            if (!history || history.length < 10) return null;
            const last10 = history.slice(0, 10);
            const bigCount = last10.filter(h => h.size === 'BIG').length; // WinGo: number>=5, K3: sum>=11
            const isEven = (bigCount % 2 === 0);
            let bs;
            if (logic === 'A') bs = isEven ? 'SMALL' : 'BIG';
            else bs = isEven ? 'BIG' : 'SMALL';
            return { bs: bs, bigCount: bigCount, logic: logic };
        }

        function slotStatus(periodStr) {
            const SLOT_ALL = currentSlots();
            const last3 = periodLast3(periodStr);
            if (isNaN(last3)) return null;
            // Period ke last 4 digits = din ka minute number (1-1440).
            // Sirf last3 se raat aur subah alag nahi hote, isliye next slot ka
            // time/countdown hamesha is full minute number se niklega.
            let minute = parseInt(String(periodStr).slice(-4), 10);
            if (isNaN(minute) || minute < 1 || minute > 1440) minute = last3 === 0 ? 1000 : last3;
            // Har slot ke aaj ke occurrences (WinGo ke chhote slots raat ko repeat hote hain)
            const occ = [];
            for (const r of SLOT_ALL) {
                for (const base of [0, 1000]) {
                    const st = r[0] + base, en = Math.min(r[1] + base, 1440);
                    if (st >= 1 && st <= 1440) occ.push({ slot: r, start: st, end: en });
                }
            }
            occ.sort((a, b) => a.start - b.start);
            for (const o of occ) {
                if (minute >= o.start && minute <= o.end) {
                    return { active: true, start: o.slot[0], end: o.slot[1], now: last3, minute: minute,
                             left: o.end - minute,
                             pct: Math.round(((minute - o.start + 1) / (o.end - o.start + 1)) * 100) };
                }
            }
            const nextOcc = occ.find(o => o.start > minute);
            let next, periodsLeft, prevEnd;
            if (nextOcc) {
                next = nextOcc.slot;
                periodsLeft = nextOcc.start - minute;
                const prevs = occ.filter(o => o.end < minute);
                prevEnd = prevs.length ? prevs[prevs.length - 1].end : null;
            } else {
                // Aaj ke slot khatam — agla slot kal pehla wala
                next = occ[0].slot;
                periodsLeft = (1440 - minute) + occ[0].start;
                prevEnd = occ[occ.length - 1].end;
            }
            const elapsed = prevEnd !== null ? minute - prevEnd : 0;
            const gapTotal = periodsLeft + elapsed;
            const pct = gapTotal > 0 ? Math.max(2, Math.min(98, Math.round((elapsed / gapTotal) * 100))) : 2;
            return { active: false, nextStart: next[0], nextEnd: next[1], now: last3, minute: minute, periodsLeft: periodsLeft, pct: pct };
        }

        let prevSlotActive = null;
        function rdxRoyalEntry() {
            try {
                const sweep = document.createElement('div');
                sweep.className = 'goku-royal-sweep';
                document.body.appendChild(sweep);
                setTimeout(() => { if (sweep) sweep.remove(); }, 1600);
                const panel = document.getElementById('goku-panel');
                if (panel) {
                    panel.classList.remove('goku-royal-pulse');
                    void panel.offsetWidth;
                    panel.classList.add('goku-royal-pulse');
                    setTimeout(() => panel.classList.remove('goku-royal-pulse'), 1650);
                }
                if (typeof rdxFxSound === 'function') rdxFxSound('slot');
            } catch (e) {}
        }

        function updateSlotStrip() {
            const strip = document.getElementById('goku-slot-strip');
            const lbl = document.getElementById('goku-slot-lbl');
            const val = document.getElementById('goku-slot-val');
            const fill = document.getElementById('goku-slot-fill');
            if (!strip || !lbl || !val || !fill) return;
            if (currentGame === 'K3' && k3DemoMode) {
                strip.className = 'goku-slot-strip active';
                lbl.innerText = '🧪 DEMO MODE — SLOT LIMIT OFF';
                val.innerText = 'Har period bet lagega';
                fill.style.width = '100%';
                const calD = document.getElementById('goku-slot-cal');
                if (calD) calD.querySelectorAll('.goku-slot-chip').forEach(c => c.className = 'goku-slot-chip active');
                prevSlotActive = true;
                return;
            }
            const st = slotStatus(lastPeriodFetched);
            if (!st) { lbl.innerText = '⏳ NEXT SLOT'; val.innerText = '—'; fill.style.width = '0%'; strip.className = 'goku-slot-strip'; return; }
            const pad3 = n => String(n % 1000).padStart(3, '0');
            if (st.active) {
                strip.className = 'goku-slot-strip active';
                lbl.innerText = '🎯 SLOT ACTIVE ' + pad3(st.start) + '–' + pad3(st.end);
                val.innerText = pad3(st.now) + ' / ' + pad3(st.end) + ' • ' + st.left + ' bache';
            } else {
                strip.className = 'goku-slot-strip';
                lbl.innerText = '⏳ NEXT SLOT ' + pad3(st.nextStart) + '–' + pad3(st.nextEnd);
                // Next slot ka exact start time + live countdown (har second update)
                const secsLeftInPeriod = 60 - new Date().getSeconds();
                const totalSecs = (st.periodsLeft - 1) * 60 + secsLeftInPeriod;
                const startDate = new Date(Date.now() + totalSecs * 1000);
                let hh = startDate.getHours();
                const ampm = hh >= 12 ? 'PM' : 'AM';
                hh = hh % 12; if (hh === 0) hh = 12;
                const startTime = hh + ':' + String(startDate.getMinutes()).padStart(2, '0') + ' ' + ampm;
                const ch = Math.floor(totalSecs / 3600), cm = Math.floor((totalSecs % 3600) / 60), cs = totalSecs % 60;
                const countdown = (ch > 0 ? ch + 'h ' : '') + String(cm).padStart(2, '0') + ':' + String(cs).padStart(2, '0');
                val.innerText = 'Start ' + startTime + ' • ' + countdown + ' baad';
            }
            fill.style.width = st.pct + '%';
            // 9: calendar chips — active glow, nikal gaya to dim
            const cal = document.getElementById('goku-slot-cal');
            if (cal) {
                cal.querySelectorAll('.goku-slot-chip').forEach(chip => {
                    const cs = parseInt(chip.getAttribute('data-s'), 10);
                    const ce = parseInt(chip.getAttribute('data-e'), 10);
                    const m = st.minute;
                    const isActive = (m >= cs && m <= ce) || (m >= cs + 1000 && m <= ce + 1000);
                    const lastEndToday = (cs + 1000 <= 1440) ? Math.min(ce + 1000, 1440) : ce;
                    chip.className = 'goku-slot-chip' + (isActive ? ' active' : (m > lastEndToday ? ' done' : ''));
                });
            }
            // 1: slot shuru hote hi royal entry (sirf band -> chalu transition par)
            if (prevSlotActive === false && st.active) rdxRoyalEntry();
            prevSlotActive = st.active;
        }
        // Live countdown: har second slot strip refresh
        if (!window.__rdxSlotTick) window.__rdxSlotTick = setInterval(updateSlotStrip, 1000);

        // ===== PREDICTION DISPLAY (period slot logic) =====
        function updatePredictionDisplay() {
            updateSlotStrip();
            const pEl = document.getElementById('goku-pred');

            if (!isPredictionPeriodSlot(lastPeriodFetched)) {
                // Period slot ke bahar -> NO prediction, NO auto bet
                currentPredictionObj = null;
                pEl.innerHTML = 'SLOT LOCKED'; pEl.className = 'waiting';
                return;
            }

            if (!latestHistoryData || latestHistoryData.length === 0) {
                currentPredictionObj = null;
                pEl.innerHTML = 'WAITING...'; pEl.className = 'waiting';
                return;
            }

            let result = null;
            try {
                if (slotCache.period === lastPeriodFetched && slotCache.result) {
                    result = slotCache.result; // ek period = ek hi prediction lock
                } else {
                    result = slotPredict(lastPeriodFetched, latestHistoryData);
                    if (result) slotCache = { period: lastPeriodFetched, result: result };
                }
            } catch(e) { result = null; }

            if (!result) {
                currentPredictionObj = null;
                pEl.innerHTML = 'CHARGING...';
                pEl.className = 'waiting';
                return;
            }

            currentPredictionObj = { size: result.bs, bigCount: result.bigCount, logic: result.logic, calc: result.calc };
            pEl.innerHTML = result.bs;
            pEl.className = (result.bs === 'BIG' || result.bs === 'EVEN') ? 'big' : 'small';
            const announceKey = currentGame + ':' + lastPeriodFetched;
            if (announceKey !== lastAnnouncedKey) {
                lastAnnouncedKey = announceKey;
                rdxDiceReveal();
                rdxSpeak((currentGame === 'K3' ? 'K3 ' : 'WinGo ') + result.bs + ' lagao');
            }
        }

        // ===== FETCH API =====
        function k3SumOf(item) {
            if (!item || typeof item !== 'object') return NaN;
            // Alag-alag dice fields hon to unse sum
            const d1 = item.num1 ?? item.dice1 ?? item.firstNumber ?? item.number1;
            const d2 = item.num2 ?? item.dice2 ?? item.secondNumber ?? item.number2;
            const d3 = item.num3 ?? item.dice3 ?? item.thirdNumber ?? item.number3;
            if ([d1, d2, d3].every(d => Number(d) >= 1 && Number(d) <= 6)) {
                return Number(d1) + Number(d2) + Number(d3);
            }
            // Asli K3 API format (live check 2026-12-26):
            // {"issueNumber":"...","number":"","color":"","premium":"424","sum":10}
            // number khaali hota hai, dice "premium" me, total "sum" me hai.
            if (Number(item.sum) >= 3 && Number(item.sum) <= 18) return Number(item.sum);
            const rawVal = item.premium ?? item.openNumber ?? item.openNum ?? item.openResult ??
                           item.winNumber ?? item.result ?? item.total ?? item.dice ??
                           (item.number !== '' ? item.number : undefined) ?? '';
            const raw = Array.isArray(rawVal) ? rawVal.join(',') : String(rawVal);
            const parts = raw.split(/[^0-9]+/).filter(x => x !== '').map(Number);
            // "2,3,6" / "2+3+6" dice
            if (parts.length === 3 && parts.every(d => d >= 1 && d <= 6)) return parts[0] + parts[1] + parts[2];
            // "2+3+6=11" dice + sum
            if (parts.length === 4 && parts.slice(0, 3).every(d => d >= 1 && d <= 6)) return parts[0] + parts[1] + parts[2];
            // Seedha sum "11"
            if (parts.length === 1 && parts[0] >= 3 && parts[0] <= 18) return parts[0];
            // Compact dice "236"
            if (parts.length === 1 && /^[1-6]{3}$/.test(raw.trim())) {
                return raw.trim().split('').reduce((a, d) => a + Number(d), 0);
            }
            return NaN;
        }

        async function fetchApiData() {
            if (isFetchingApi) return;
            isFetchingApi = true;
            lastFetchAt = Date.now();
            const gameAtStart = currentGame; // race guard: mode badal jaye to purana response discard
            try {
                const urls = gameAtStart === 'K3'
                    ? [`https://draw.ar-lottery01.com/K3/K3_1M/GetHistoryIssuePage.json?ts=${Date.now()}`,
                       `https://draw.ar-lottery01.com/K3/K3_1M/GetHistoryIssuePage.json?ts=`]
                    : [`https://draw.ar-lottery01.com/WinGo/${currentApiMode}/GetHistoryIssuePage.json?_t=${Date.now()}`];
                let data = null, lastErr = null;
                for (const url of urls) {
                    try {
                        const res = await fetch(url, { cache: 'no-store' });
                        if (!res.ok) throw new Error('HTTP ' + res.status);
                        data = await res.json();
                        break;
                    } catch (e) { lastErr = e; }
                }
                if (currentGame !== gameAtStart) return; // mode badal gaya, ye data purani game ka hai
                if (!data) throw lastErr || new Error('no data');
                const rawList =
                    (data.data && Array.isArray(data.data.list)) ? data.data.list :
                    Array.isArray(data.list) ? data.list :
                    (data.data && Array.isArray(data.data.records)) ? data.data.records :
                    Array.isArray(data.records) ? data.records :
                    Array.isArray(data.data) ? data.data :
                    Array.isArray(data) ? data : [];

                if (rawList.length > 0) {
                    let historyList;
                    if (gameAtStart === 'K3') {
                        // K3 result = 3 dice ka sum (3-18). Small 3-10, Big 11-18.
                        historyList = rawList.map(item => {
                            const sum = k3SumOf(item);
                            if (isNaN(sum) || sum < 3 || sum > 18) return null;
                            return {
                                issueNumber: item.issueNumber || item.issue || item.period || item.issueNo || item.periodNumber,
                                number: sum, size: sum >= 11 ? 'BIG' : 'SMALL'
                            };
                        }).filter(x => x && x.issueNumber);
                    } else {
                        historyList = rawList.map(item => {
                            const num = parseInt(item.openNumber || item.number || 0);
                            return { issueNumber: item.issueNumber || item.issue, number: num, size: num >= 5 ? 'BIG' : 'SMALL' };
                        });
                    }
                    if (historyList.length === 0) {
                        const statusEl = document.getElementById('goku-status-txt');
                        if (statusEl && !currentPredictionObj) statusEl.innerText = 'RDX: ' + gameAtStart + ' DATA?';
                        return; // data samajh nahi aaya -> prediction/bet band
                    }
                    latestHistoryData = historyList;
                    const lastIssue = historyList[0];
                    const currentPeriodStr = (BigInt(lastIssue.issueNumber) + 1n).toString();

                    document.getElementById('goku-period').innerText = currentPeriodStr;
                    renderHistory(historyList);
                    if (!isBotRunning) {
                        const statusEl = document.getElementById('goku-status-txt');
                        if (statusEl) statusEl.innerText = 'RDX: STANDBY';
                    }

                    if (lastPeriodFetched && lastPeriodFetched !== currentPeriodStr) {
                        if (activeBetPending) checkWinLoss(lastIssue);

                        const pEl = document.getElementById('goku-pred');
                        pEl.innerHTML = 'CHARGING...';
                        pEl.className = 'waiting';

                        setTimeout(() => {
                            updatePredictionDisplay();
                            if (isBotRunning) setTimeout(() => executeAutoBetSequence(), 2000);
                        }, 1000);
                    }
                    const wasEmpty = !lastPeriodFetched;
                    lastPeriodFetched = currentPeriodStr;
                    if (wasEmpty) updatePredictionDisplay(); // pehli baar / mode switch ke baad turant prediction
                }
            } catch (e) {
                if (currentGame === gameAtStart && !latestHistoryData.length) {
                    const statusEl = document.getElementById('goku-status-txt');
                    if (statusEl) statusEl.innerText = 'RDX: ' + gameAtStart + ' API FAIL';
                }
            } finally {
                isFetchingApi = false;
                // Mode switch ke beech fetch atka tha to nayi game ka data turant lao
                if (currentGame !== gameAtStart) fetchApiData();
            }
        }

        function renderHistory(list) {
            const sig = list.slice(0, 5).map(i => i.number).join(',');
            if (sig === lastHistorySig) return;
            lastHistorySig = sig;
            const box = document.getElementById('goku-history-balls');
            box.innerHTML = list.slice(0, 5).map(item => getBall(item.number, 22)).join('');
        }

        // ===== LIVE CLOCK =====
        function startLiveClock() {
            const workerCode = `let t; self.onmessage=function(e){if(e.data==='start')t=setInterval(()=>postMessage('tick'),1000);};`;
            const blob = new Blob([workerCode], {type: 'application/javascript'});
            timerWorker = new Worker(URL.createObjectURL(blob));
            timerWorker.onmessage = function() {
                updateBalance();

                const now = new Date();

                const timeEl = document.getElementById('goku-live-time');
                if (timeEl) {
                    const dd = String(now.getDate()).padStart(2,'0');
                    const mo = String(now.getMonth()+1).padStart(2,'0');
                    const yy = now.getFullYear();
                    const hh = String(now.getHours()).padStart(2,'0');
                    const mn = String(now.getMinutes()).padStart(2,'0');
                    const ss = String(now.getSeconds()).padStart(2,'0');
                    timeEl.innerText = `${dd}/${mo}/${yy} ${hh}:${mn}:${ss}`;
                }

                const s = now.getSeconds(), m = now.getMinutes();
                let secondsLeft = 0;
                if (maxSeconds === 30) secondsLeft = 30 - (s % 30);
                else if (maxSeconds === 60) secondsLeft = 60 - s;
                else if (maxSeconds === 180) secondsLeft = 180 - ((m % 3) * 60 + s);
                else if (maxSeconds === 300) secondsLeft = 300 - ((m % 5) * 60 + s);

                document.getElementById('goku-time').innerText =
                    `${String(Math.floor(secondsLeft / 60)).padStart(2,'0')}:${String(secondsLeft % 60).padStart(2,'0')}`;

                if (isBotRunning && botStartedAt && safety.sessionAlert && !sessionWarned) {
                    if (Date.now() - botStartedAt > 60 * 60 * 1000) {
                        sessionWarned = true;
                        showToast('info', '⏰ SESSION ALERT', 'Bot has been running for 1 hour. Consider taking a break.');
                    }
                }

                updateLevelsPreview();

                const nearBoundary = secondsLeft <= 4 || (maxSeconds - secondsLeft) <= 3;
                const sinceLast = Date.now() - lastFetchAt;
                if (nearBoundary || sinceLast >= 5000) {
                    fetchApiData();
                }
            };
            timerWorker.postMessage('start');
        }

        function updateBalance() {
            const e = document.querySelector('.Wallet__C-balance-l1 div, .balance-amount, #balance, .balance, .money');
            let v = e ? e.innerText.replace(/[^\d.]/g,'') : "0.00";
            if (!parseFloat(v)) {
                // K3 page fallback: exact "₹123.45" wala element, phir label card
                try {
                    const amtEl = Array.from(document.querySelectorAll('div, span')).find(el =>
                        el.children.length === 0 && el.innerText && /^₹[\d,]+\.\d{2}$/.test(el.innerText.trim()) &&
                        !el.closest('#goku-app-root'));
                    if (amtEl) v = amtEl.innerText.replace(/[^\d.]/g, '');
                    const label = Array.from(document.querySelectorAll('div, span')).find(el =>
                        el.children.length === 0 && el.innerText && el.innerText.trim().toLowerCase() === 'wallet balance' &&
                        !el.closest('#goku-app-root'));
                    let node = label;
                    for (let i = 0; i < 4 && node && !parseFloat(v); i++) {
                        node = node.parentElement;
                        if (!node) break;
                        const m = (node.innerText || '').match(/\d[\d,]*\.\d{2}/);
                        if (m) v = m[0].replace(/,/g, '');
                    }
                } catch (err) {}
            }
            const nv = parseFloat(v) || 0;
            if (nv === lastBalVal) return;
            lastBalVal = nv;
            currentBalance = nv;
            if (currentBalance > ladderBaseBalance) ladderBaseBalance = currentBalance;
            document.getElementById('goku-bal-val').innerText = "₹" + currentBalance.toFixed(2);
            updateLevelsPreview();
        }

        // ===== SAFETY CONFIG =====
        function updateSafetyBadge() {
            const badge = document.getElementById('goku-safety-badge');
            const active = safety.confirmBeforeStart || safety.betPercentWarn || safety.sessionAlert;
            badge.style.background = active ? '#160d10' : '#26262b';
            badge.style.color = active ? '#ff4757' : '#9ca3af';
            badge.innerText = active ? 'ON' : 'OFF';
        }

        function applySafety() {
            safety.confirmBeforeStart = document.getElementById('sg-confirm-toggle').checked;
            safety.betPercentWarn = document.getElementById('sg-betwarn-toggle').checked;
            safety.sessionAlert = document.getElementById('sg-session-toggle').checked;
            updateSafetyBadge();
        }

        document.getElementById('sg-apply-btn').onclick = () => {
            applySafety();
            showToast('info', '🛡️ GUARDS UPDATED', 'Safety settings applied');
        };

        // ===== BET AMOUNT SYSTEM: 5 LEVEL LADDER =====
        // Balance 1000 -> L1 30 (3%), L2 60, L3 120, L4 240, L5 All Wallet
        // Amounts ladderBaseBalance (sabse zyada balance) se bante hain:
        // balance badhe to update, balance kam ho to amounts wahi rahenge.
        function generateBetLevels() {
            if (currentBalance > ladderBaseBalance) ladderBaseBalance = currentBalance;
            maxLevelsAllowed = 5;
            const l1 = Math.max(1, Math.round(ladderBaseBalance * 0.03));
            return [l1, l1 * 2, l1 * 4, l1 * 8, Math.max(1, Math.floor(currentBalance))];
        }

        function updateLevelsPreview() {
            const el = document.getElementById('goku-levels-preview');
            if (!el) return;
            const sig = ladderBaseBalance + '|' + currentBalance;
            if (sig === lastPreviewSig) return;
            lastPreviewSig = sig;
            if (!ladderBaseBalance) {
                el.innerHTML = 'Balance sync hone par 5 levels banenge';
                return;
            }
            const lv = generateBetLevels();
            el.innerHTML =
                `L1=₹${lv[0]} • L2=₹${lv[1]} • L3=₹${lv[2]} • L4=₹${lv[3]} • L5=All Wallet (₹${lv[4]})<br>` +
                `BASE BALANCE: <b>₹${ladderBaseBalance.toFixed(2)}</b> (sirf badhne par update)`;
        }

        // ===== MODAL =====
        function showModal(title, message, type, onConfirm) {
            const ov = document.createElement('div');
            ov.className = 'goku-modal-overlay';
            ov.innerHTML = `
                <div class="goku-modal">
                    <div class="goku-modal-icon ${type}">${type === 'warn' ? '⚠️' : '🛑'}</div>
                    <div class="goku-modal-title">${title}</div>
                    <div class="goku-modal-text">${message}</div>
                    <div class="goku-modal-btns">
                        <button class="goku-modal-btn cancel" id="goku-m-cancel">CANCEL</button>
                        <button class="goku-modal-btn confirm" id="goku-m-confirm">CONFIRM</button>
                    </div>
                </div>`;
            document.body.appendChild(ov);
            const closeModal = (cb) => {
                ov.classList.add('closing');
                setTimeout(() => { ov.remove(); if (cb) cb(); }, 240);
            };
            ov.querySelector('#goku-m-cancel').onclick = () => closeModal();
            ov.querySelector('#goku-m-confirm').onclick = () => closeModal(onConfirm);
        }

        // ===== TOAST (premium glass design; same calls, same timing) =====
        function rdxFxSound(type) {
            try {
                if (navigator.vibrate) navigator.vibrate(type === 'win' ? [55, 40, 90] : (type === 'slot' ? [80, 40, 130] : [85, 45, 85]));
            } catch (e) {}
            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                const ctx = rdxFxSound.ctx || (rdxFxSound.ctx = new AC());
                if (ctx.state === 'suspended') ctx.resume();
                const notes = type === 'win' ? [880, 1174, 1568] : (type === 'slot' ? [659, 880, 1318] : [220, 164]);
                notes.forEach((f, i) => {
                    const o = ctx.createOscillator(), g = ctx.createGain();
                    o.type = 'sine'; o.frequency.value = f;
                    const at = ctx.currentTime + i * 0.12;
                    g.gain.setValueAtTime(0.0001, at);
                    g.gain.exponentialRampToValueAtTime(0.11, at + 0.03);
                    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.24);
                    o.connect(g); g.connect(ctx.destination);
                    o.start(at); o.stop(at + 0.27);
                });
            } catch (e) {}
        }
        function rdxCelebrate() {
            try {
                const layer = document.createElement('div');
                layer.className = 'goku-fx-layer';
                const colors = ['#f5d67b', '#d4af37', '#34d399', '#f5c542', '#2ee6c8'];
                const winLevel = (typeof window !== 'undefined' && window.__rdxWinLevel) ? window.__rdxWinLevel : 0;
                const coinCount = 20 + winLevel * 18; // L1:20, L2:38, L3:56, L4:74, L5:92 gold coins
                for (let i = 0; i < coinCount; i++) {
                    const c = document.createElement('div');
                    c.className = 'goku-coin'; c.textContent = '₹';
                    const sz = 24 + Math.random() * 18;
                    c.style.width = sz + 'px'; c.style.height = sz + 'px';
                    c.style.fontSize = Math.round(sz * 0.5) + 'px';
                    c.style.left = (2 + Math.random() * 94) + '%';
                    c.style.animationDelay = (Math.random() * (0.35 + winLevel * 0.18)) + 's';
                    c.style.setProperty('--drift', ((Math.random() - 0.5) * 130) + 'px');
                    c.style.setProperty('--spin', (300 + Math.random() * 420) + 'deg');
                    layer.appendChild(c);
                }
                for (let i = 0; i < 22 + winLevel * 8; i++) {
                    const c = document.createElement('div');
                    c.className = 'goku-confetti';
                    c.style.left = (2 + Math.random() * 94) + '%';
                    c.style.background = colors[i % colors.length];
                    c.style.animationDelay = (Math.random() * 0.4) + 's';
                    c.style.setProperty('--drift', ((Math.random() - 0.5) * 170) + 'px');
                    c.style.setProperty('--spin', (360 + Math.random() * 540) + 'deg');
                    layer.appendChild(c);
                }
                document.body.appendChild(layer);
                setTimeout(() => { if (layer) layer.remove(); }, 2300 + winLevel * 350);
            } catch (e) {}
        }
        function rdxLossGlow() {
            try {
                const g = document.createElement('div');
                g.className = 'goku-loss-glow';
                document.body.appendChild(g);
                setTimeout(() => { if (g) g.remove(); }, 1000);
            } catch (e) {}
        }
        function rdxUpdateStreakBadge() {
            try {
                const b = document.getElementById('goku-streak-badge');
                if (!b || typeof stats === 'undefined') return;
                const s = stats.currentStreak;
                if (s >= 3) { b.className = 'fire'; b.textContent = '🔥 WIN STREAK x' + s; }
                else if (s <= -3) { b.className = 'cold'; b.textContent = '❄ LOSS STREAK x' + Math.abs(s); }
                else { b.className = ''; b.textContent = ''; }
            } catch (e) {}
        }
        function showToast(type, title, desc) {
            const t = document.createElement('div');
            t.className = 'goku-toast ' + type;
            const icon = type === 'win' ? 'fa-solid fa-trophy' : (type === 'loss' ? 'fa-solid fa-heart-crack' : 'fa-solid fa-shield-halved');
            const m = String(desc || '').match(/₹([\d.]+)/);
            const streak = (typeof stats !== 'undefined') ? stats.currentStreak : 0;
            const chip = ((type === 'win' && streak >= 2) || (type === 'loss' && streak <= -2))
                ? '<div class="goku-streak-chip">' + (type === 'win' ? '🔥 x' + streak : '❄ x' + Math.abs(streak)) + '</div>' : '';
            const body = (m && (type === 'win' || type === 'loss'))
                ? '<div class="goku-toast-amount" data-amt="' + m[1] + '">' + (type === 'win' ? '+₹0.00' : '-₹0.00') + '</div><div class="goku-toast-desc">' + (type === 'win' ? 'Profit credited this round' : 'Deducted this round') + '</div>'
                : '<div class="goku-toast-desc">' + desc + '</div>';
            t.innerHTML = '<div class="goku-toast-icon"><i class="' + icon + '"></i></div><div class="goku-toast-content"><div class="goku-toast-header"><div class="goku-toast-title">' + title + '</div>' + chip + '</div>' + body + '</div><div class="goku-toast-progress"></div>';
            document.body.appendChild(t);
            const amtEl = t.querySelector('.goku-toast-amount');
            if (amtEl) {
                const target = parseFloat(amtEl.getAttribute('data-amt')) || 0;
                const sign = type === 'win' ? '+₹' : '-₹';
                const t0 = performance.now();
                const tickAmt = (now) => {
                    const k = Math.min(1, (now - t0) / 650);
                    amtEl.textContent = sign + (target * (1 - Math.pow(1 - k, 3))).toFixed(2);
                    if (k < 1) requestAnimationFrame(tickAmt);
                };
                requestAnimationFrame(tickAmt);
            }
            if (type === 'win') { rdxCelebrate(); rdxFxSound('win'); }
            else if (type === 'loss') { rdxLossGlow(); rdxFxSound('loss'); }
            rdxUpdateStreakBadge();
            setTimeout(() => { if (t) t.remove(); }, 3550);
        }
        // ===== BALANCE / PROFIT COUNT-UP (display only) =====
        (function rdxCountUpInit() {
            try {
                ['goku-bal-val', 'st-pro'].forEach((id) => {
                    const el = document.getElementById(id);
                    if (!el || !window.MutationObserver) return;
                    let shown = 0, animating = false, raf = 0;
                    const parse = (txt) => {
                        const v = parseFloat(String(txt).replace(/[^\d.]/g, '')) || 0;
                        return String(txt).indexOf('-') > -1 ? -v : v;
                    };
                    shown = parse(el.textContent);
                    new MutationObserver(() => {
                        if (animating) return;
                        const target = parse(el.textContent);
                        if (target === shown) return;
                        const from = shown;
                        animating = true;
                        cancelAnimationFrame(raf);
                        const t0 = performance.now();
                        const fmt = (v) => id === 'st-pro'
                            ? (v >= 0 ? '+₹' : '-₹') + Math.abs(v).toFixed(2)
                            : '₹' + v.toFixed(2);
                        const tick = (now) => {
                            const k = Math.min(1, (now - t0) / 600);
                            const v = from + (target - from) * (1 - Math.pow(1 - k, 3));
                            el.textContent = fmt(v);
                            if (k < 1) { raf = requestAnimationFrame(tick); }
                            else { shown = target; el.textContent = fmt(target); animating = false; }
                        };
                        raf = requestAnimationFrame(tick);
                    }).observe(el, { childList: true, characterData: true, subtree: true });
                });
                const streakEl = document.getElementById('hist-stat-streak');
                if (streakEl && window.MutationObserver) {
                    new MutationObserver(rdxUpdateStreakBadge).observe(streakEl, { childList: true, characterData: true, subtree: true });
                }
            } catch (e) {}
        })();

        // ===== BOT START/STOP =====
        const botBtnUI = document.getElementById('goku-bot-btn');
        botBtnUI.onclick = () => {
            if (!isBotRunning) {
                const startBot = () => {
                    applySafety();
                    stats.profit = 0;
                    updateStatsUI();
                    isBotRunning = true;
                    activeBetPending = false;
                    botStartedAt = Date.now();
                    sessionWarned = false;
                    botBtnUI.innerText = "🛑 STOP";
                    botBtnUI.classList.add("running");
                    document.getElementById('goku-status-txt').innerText = 'RDX: ACTIVE ⚡';
                    if (currentPredictionObj && !activeBetPending) executeAutoBetSequence();
                };
                if (safety.confirmBeforeStart) {
                    applySafety();
                    showModal(
                        'START BOT?',
                        `You are about to start <b>auto-betting</b>.<br><br>Engine: <b>RDX ONI AUTO BET PREDICTION</b><br><br>Please ensure you are using funds you can afford to lose.`,
                        'warn',
                        startBot
                    );
                } else {
                    startBot();
                }
            } else {
                isBotRunning = false;
                botStartedAt = 0;
                botBtnUI.innerText = "⚡ START";
                botBtnUI.classList.remove("running");
                document.getElementById('goku-status-txt').innerText = 'RDX: STANDBY';
                const p = document.getElementById('goku-pred');
                p.innerHTML = 'WAITING...'; p.className = 'waiting';
            }
        };

        // ===== AUTO STOP =====
        function autoStopBot(reason) {
            if (!isBotRunning) return;
            isBotRunning = false;
            botStartedAt = 0;
            botBtnUI.innerText = "⚡ START";
            botBtnUI.classList.remove("running");
            document.getElementById('goku-status-txt').innerText = 'RDX: STANDBY';
            document.getElementById('goku-pred').className = 'waiting';
            document.getElementById('goku-pred').innerHTML = 'WAITING...';
            showToast('info', reason.title, reason.desc);
        }

        // ===== WIN/LOSS =====
        function checkWinLoss(lastIssueData) {
            const actualNum = parseInt(lastIssueData.number);
            const actualSize = lastIssueData.size;
            const predSize = pendingPredSize || (currentPredictionObj && currentPredictionObj.size);
            const actualParity = actualNum % 2 === 0 ? 'EVEN' : 'ODD';
            const isWin = (predSize === 'EVEN' || predSize === 'ODD')
                ? (predSize === actualParity)
                : (predSize === actualSize);

            stats.total++;
            const winLevel = pendingAmt ? pendingLevel : currentLevel;
            const amt = pendingAmt || betLevelsArray[currentLevel] || betLevelsArray[0];
            let totalProfitThisRound = 0;

            if (isWin) {
                stats.wins++;
                totalProfitThisRound += (amt * 0.96); // game 2% fee: ₹10 -> ₹9.80 place -> ₹19.60 back -> net +₹9.60
                currentLevel = 0;
            } else {
                stats.losses++;
                totalProfitThisRound -= amt;
                currentLevel++;
                if (currentLevel >= maxLevelsAllowed) currentLevel = 0;
            }
            stats.profit += totalProfitThisRound;

            if (totalProfitThisRound > 0) {
                stats.currentStreak = stats.currentStreak > 0 ? stats.currentStreak + 1 : 1;
                if (stats.currentStreak > stats.bestWinStreak) stats.bestWinStreak = stats.currentStreak;
                window.__rdxWinLevel = winLevel;
                showToast('win', winLevel >= 3 ? '👑 JACKPOT WIN!' : '⚡ POWER UP!', `Won: +₹${totalProfitThisRound.toFixed(2)}`);
                rdxSpeak('Win! Plus ' + Math.round(totalProfitThisRound) + ' rupees');
            } else {
                stats.currentStreak = stats.currentStreak < 0 ? stats.currentStreak - 1 : -1;
                if (Math.abs(stats.currentStreak) > stats.worstLossStreak) stats.worstLossStreak = Math.abs(stats.currentStreak);
                showToast('loss', '💀 DEFEATED', `Lost: -₹${Math.abs(totalProfitThisRound).toFixed(2)}`);
                rdxSpeak('Loss. Minus ' + Math.round(Math.abs(totalProfitThisRound)) + ' rupees');
            }

            const logFound = predictionLogs.find(l => l.period === activeBetPending);
            if (logFound) {
                logFound.number = actualNum;
                logFound.result = (predSize === 'EVEN' || predSize === 'ODD') ? actualParity : actualSize;
                logFound.status = totalProfitThisRound > 0 ? 'WIN' : 'LOSS';
            }
            activeBetPending = false;
            pendingPredSize = null; pendingAmt = 0;
            updateStatsUI();
            renderHistoryPageUI();

        }

        function updateStatsUI() {
            document.getElementById('st-tot').innerText = stats.total;
            document.getElementById('st-win').innerText = stats.wins;
            document.getElementById('st-los').innerText = stats.losses;
            const p = document.getElementById('st-pro');
            p.innerText = (stats.profit >= 0 ? "+₹" : "-₹") + Math.abs(stats.profit).toFixed(2);
            p.className = stats.profit >= 0 ? "goku-info-val green" : "goku-info-val red";
        }

        function renderHistoryPageUI() {
            const accRate = stats.total > 0 ? Math.round((stats.wins / stats.total) * 100) : 0;
            document.getElementById('hist-acc-val').innerText = `${accRate}%`;
            const prog = document.getElementById('goku-svg-progress');
            if (prog) prog.style.strokeDashoffset = 283 - (283 * (accRate / 100));

            document.getElementById('hist-stat-win').innerText = stats.wins;
            document.getElementById('hist-stat-loss').innerText = stats.losses;
            document.getElementById('hist-stat-rounds').innerText = stats.total;
            const streakEl = document.getElementById('hist-stat-streak');
            streakEl.innerText = stats.currentStreak > 0 ? `+${stats.currentStreak}` : `${stats.currentStreak}`;
            streakEl.style.color = stats.currentStreak >= 0 ? '#16a34a' : '#ef4444';

            document.getElementById('hist-best-win').innerText = stats.bestWinStreak;
            document.getElementById('hist-worst-loss').innerText = stats.worstLossStreak;
            const netEl = document.getElementById('hist-net-amount');
            netEl.innerText = (stats.profit >= 0 ? "+₹" : "-₹") + Math.abs(stats.profit).toFixed(2);
            netEl.style.color = stats.profit >= 0 ? "#16a34a" : "#ef4444";
            document.getElementById('hist-badge-total').innerText = predictionLogs.length;

            const flowBox = document.getElementById('goku-flow-bar-container');
            flowBox.innerHTML = '';
            predictionLogs.slice(0, 20).reverse().forEach(log => {
                const bar = document.createElement('div');
                bar.className = 'goku-flow-bar ' + (log.status === 'WIN' ? 'flow-win' : (log.status === 'LOSS' ? 'flow-loss' : 'flow-pending'));
                flowBox.appendChild(bar);
            });

            const logBox = document.getElementById('goku-prediction-log-list');
            logBox.innerHTML = '';
            predictionLogs.forEach(log => {
                const card = document.createElement('div');
                card.className = `goku-log-card ${log.status === 'WIN' ? 'win' : (log.status === 'LOSS' ? 'loss' : '')}`;
                const numHtml = (typeof log.number === 'number')
                    ? getBall(log.number, 34)
                    : `<div class="goku-log-ball pending" style="width:34px;height:34px;">?</div>`;
                card.innerHTML = `
                    <div class="goku-log-left">
                        ${numHtml}
                        <div class="goku-log-info">
                            <div class="goku-log-period"># <b>${log.period}</b></div>
                            <span class="goku-log-pred ${log.pred.toLowerCase()}">${log.pred}</span>
                        </div>
                    </div>
                    <div class="goku-log-right">
                        <span class="goku-log-tag tag-${log.status.toLowerCase()}">${log.status}</span>
                        <span class="goku-log-time">${log.time}</span>
                    </div>`;
                logBox.appendChild(card);
            });
        }


        // ===== K3 SAFE AUTO BET (fail-safe: shak ho to bet NAHI lagega) =====
        // K3 page par history table me bhi "Big"/"Small" likha hota hai, isliye
        // button sirf wahi mana jata hai jispar "Big/Small/Even/Odd + 2X" ho.
        // Charon buttons exactly ek-ek mile tabhi aage badhta hai.
        function k3FindButtons() {
            const norm = t => (t || '').replace(/\s+/g, '').toUpperCase();
            const all = Array.from(document.querySelectorAll('button, div, span, li, a')).filter(el => {
                if (el.closest('#goku-app-root')) return false;
                const r = el.getBoundingClientRect();
                if (r.width < 45 || r.height < 28) return false;
                const st = window.getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden') return false;
                return /^(SMALL|BIG|EVEN|ODD)2(\.0)?X$/.test(norm(el.innerText));
            });
            // Nested duplicates hatao: jo element dusre match ko andar rakhta hai wo bahar
            const innermost = all.filter(el => !all.some(o => o !== el && el.contains(o)));
            const found = {};
            innermost.forEach(el => {
                const label = norm(el.innerText).replace(/2(\.0)?X$/, '');
                (found[label] = found[label] || []).push(el);
            });
            return found;
        }

        async function forceBetK3(targetVal, amount) {
            if (!isBotRunning) return false;
            const dispatchForceClick = (node) => {
                if (!node) return;
                ['pointerdown','mousedown','touchstart','pointerup','mouseup','touchend','click'].forEach(evt => {
                    node.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }));
                });
            };
            const found = k3FindButtons();
            const labels = ['SMALL', 'BIG', 'EVEN', 'ODD'];
            // Charon buttons exactly ek-ek hone chahiye, warna page K3 betting
            // area nahi hai ya layout badal gaya — bet bilkul nahi lagega.
            if (!labels.every(l => found[l] && found[l].length === 1)) {
                showToast('info', '⛔ K3 BUTTON NAHI MILA', 'Bet nahi laga — K3 1Min page par ho aur mode K3 select hai, ye check karo');
                return false;
            }
            const targetBtn = found[targetVal.toUpperCase()][0];
            dispatchForceClick(targetBtn);
            await new Promise(r => setTimeout(r, 700));
            if (!isBotRunning) return false;

            // Bet slip verify (live structure 2026-12-26): title me label (Big/Small),
            // chips 1/10/100/1000, Quantity input, X1..X100, Cancel, "Total amount₹X.XX".
            const confirmNodes = Array.from(document.querySelectorAll('button, div, span, li, a')).filter(el =>
                !el.closest('#goku-app-root') && el.innerText && el.innerText.toLowerCase().includes('total amount'));
            if (confirmNodes.length === 0) {
                showToast('info', '⛔ BET SLIP NAHI KHULA', 'Bet nahi laga — confirm nahi dabaya gaya');
                return false;
            }
            // Confirm = "Total amount" + ₹ dono wala sabse andar ka element
            // (sirf label wala child alag hota hai, usme amount nahi hota)
            const withAmt = confirmNodes.filter(el => (el.innerText || '').includes('₹'));
            const pool = withAmt.length ? withAmt : confirmNodes;
            const confirmEl = pool.filter(el => !pool.some(o => o !== el && el.contains(o))).pop() || pool[pool.length - 1];
            let slip = confirmEl, inputField = null;
            for (let i = 0; i < 10 && slip; i++) {
                const inp = slip.querySelector && slip.querySelector('input[type="number"], input[type="tel"], input[type="text"], .van-field__control');
                const hasCancel = slip.querySelector && Array.from(slip.querySelectorAll('button, div, span, li, a')).some(el =>
                    el.innerText && el.innerText.trim().toLowerCase() === 'cancel');
                if (inp && hasCancel) { inputField = inp; break; }
                slip = slip.parentElement;
            }
            const slipText = ((slip && slip.innerText) || '').toUpperCase();
            const targetLabel = targetVal.toUpperCase();
            const wrongPick = ['SMALL', 'BIG', 'EVEN', 'ODD']
                .filter(l => l !== targetLabel)
                .some(l => new RegExp('\\b' + l + '\\b').test(slipText));
            const rightPick = new RegExp('\\b' + targetLabel + '\\b').test(slipText);
            if (wrongPick || !rightPick || !inputField) {
                // Slip band karne ki koshish, confirm bilkul nahi
                const cancelEl = slip && Array.from(slip.querySelectorAll('button, div, span')).find(el =>
                    el.innerText && /^(cancel|close|×|x)$/i.test(el.innerText.trim()));
                if (cancelEl) dispatchForceClick(cancelEl);
                showToast('info', '⛔ SELECTION VERIFY FAIL', 'Bet nahi laga — slip me ' + targetVal + ' confirm nahi hua');
                return false;
            }

            // Chip 1 aur X1 select karke normalize karo — purana chip 10/100
            // selected reh gaya to quantity x chip = galat amount lag jayega.
            const slipBtns = Array.from(slip.querySelectorAll('button, div, span, li, a'));
            const chip1 = slipBtns.find(el => el.children.length === 0 && el.innerText && el.innerText.trim() === '1');
            const mult1 = slipBtns.find(el => el.children.length === 0 && el.innerText && el.innerText.trim().toUpperCase() === 'X1');
            if (chip1) dispatchForceClick(chip1);
            if (mult1) dispatchForceClick(mult1);
            await new Promise(r => setTimeout(r, 250));
            try {
                const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                nativeSetter.call(inputField, amount);
                inputField.dispatchEvent(new Event('input', { bubbles: true }));
                inputField.dispatchEvent(new Event('change', { bubbles: true }));
            } catch (err) {
                inputField.value = amount;
                inputField.dispatchEvent(new Event('input', { bubbles: true }));
            }
            await new Promise(r => setTimeout(r, 500));
            if (!isBotRunning) return false;
            // Quantity aur Total amount dono verify — total galat ho to confirm nahi
            const totalMatch = (confirmEl.innerText || '').replace(/,/g, '').match(/₹\s*([\d.]+)/);
            const totalVal = totalMatch ? parseFloat(totalMatch[1]) : NaN;
            if (parseFloat(inputField.value) !== parseFloat(amount) || totalVal !== parseFloat(amount)) {
                const cancelEl = Array.from(slip.querySelectorAll('button, div, span, li, a')).find(el =>
                    el.innerText && el.innerText.trim().toLowerCase() === 'cancel');
                if (cancelEl) dispatchForceClick(cancelEl);
                showToast('info', '⛔ AMOUNT VERIFY FAIL', 'Bet nahi laga — total ₹' + amount + ' confirm nahi hua');
                return false;
            }
            dispatchForceClick(confirmEl);
            if (confirmEl.parentElement) dispatchForceClick(confirmEl.parentElement);
            await new Promise(r => setTimeout(r, 800));
            return true;
        }

        // ===== AUTO BET CLICKER (WinGo — pehle jaisa hi) =====
        async function forceBet(targetVal, amount) {
            if (!isBotRunning) return;

            const dispatchForceClick = (node) => {
                if (!node) return;
                ['pointerdown','mousedown','touchstart','pointerup','mouseup','touchend','click'].forEach(evt => {
                    node.dispatchEvent(new MouseEvent(evt, { bubbles: true, cancelable: true, view: window }));
                });
            };
            const allElements = Array.from(document.querySelectorAll('button, div, span'));
            const targetBtn = allElements.find(el => el.children.length === 0 && el.innerText && el.innerText.trim().toUpperCase() === targetVal.toUpperCase()) ||
                              allElements.find(el => el.innerText && el.innerText.trim().toUpperCase() === targetVal.toUpperCase());

            if (targetBtn) {
                dispatchForceClick(targetBtn);
                await new Promise(r => setTimeout(r, 600));
                if (!isBotRunning) return;

                const inputField = document.querySelector('input[type="number"], input[type="tel"], input[type="text"], .van-field__control');
                if (inputField) {
                    try {
                        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                        nativeSetter.call(inputField, amount);
                        inputField.dispatchEvent(new Event('input', { bubbles: true }));
                        inputField.dispatchEvent(new Event('change', { bubbles: true }));
                    } catch(err) {
                        inputField.value = amount;
                        inputField.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                }

                await new Promise(r => setTimeout(r, 600));
                if (!isBotRunning) return;

                const confirmNodes = Array.from(document.querySelectorAll('button, div, span')).filter(el => el.innerText && el.innerText.toLowerCase().includes('total amount'));
                if (confirmNodes.length > 0) {
                    const span = confirmNodes[confirmNodes.length - 1];
                    dispatchForceClick(span);
                    if (span.parentElement) {
                        dispatchForceClick(span.parentElement);
                        if (span.parentElement.parentElement) dispatchForceClick(span.parentElement.parentElement);
                    }
                }
                await new Promise(r => setTimeout(r, 800));
            }
        }

        async function executeAutoBetSequence() {
            if (!isBotRunning) return;
            if (!isPredictionPeriodSlot(lastPeriodFetched)) return; // period slot ke bahar auto bet band
            if (!currentPredictionObj || activeBetPending) return;
            if (lastBetPeriod === lastPeriodFetched) return; // is period bet lag chuka
            // Galat mode/page guard: K3 page par WinGo mode chala to purana clicker
            // history wale "Big" ko button samajh sakta hai — isliye yahi rok do.
            const k3Btns = k3FindButtons();
            const onK3Page = ['SMALL','BIG','EVEN','ODD'].every(l => k3Btns[l] && k3Btns[l].length === 1);
            if (currentGame === 'WINGO' && onK3Page) {
                showToast('info', '⛔ GALAT MODE', 'Ye K3 page hai — panel me K3 1 MIN select karo, bet nahi laga');
                return;
            }
            if (currentGame === 'K3' && !onK3Page) {
                showToast('info', '⛔ K3 PAGE NAHI MILA', 'Bet nahi laga — pehle K3 1Min game kholo');
                return;
            }
            // K3: period ke aakhri 10 second me bet nahi (lock ho sakta hai)
            if (currentGame === 'K3' && (60 - new Date().getSeconds()) < 10) return;

            betLevelsArray = generateBetLevels();
            const amt = betLevelsArray[currentLevel] || betLevelsArray[0];

            if (currentBalance > 0 && amt > currentBalance) {
                autoStopBot({ title: '💸 LOW BALANCE', desc: `Bet ₹${amt} > balance ₹${currentBalance.toFixed(2)}` });
                return;
            }

            activeBetPending = lastPeriodFetched;
            pendingPredSize = currentPredictionObj.size;
            pendingAmt = amt;
            pendingLevel = currentLevel;

            if (safety.betPercentWarn && currentBalance > 0 && amt > currentBalance * 0.25) {
                showToast('info', '⚠️ HIGH BET', `Bet ₹${amt} is ${Math.round((amt/currentBalance)*100)}% of balance`);
            }

            const logTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            predictionLogs.unshift({
                period: lastPeriodFetched, pred: currentPredictionObj.size,
                number: '?', result: 'WAITING', status: 'PENDING', time: logTime
            });
            if (predictionLogs.length > 100) predictionLogs.length = 100;
            renderHistoryPageUI();

            if (currentGame === 'K3') {
                const placed = await forceBetK3(currentPredictionObj.size, amt);
                if (placed) lastBetPeriod = activeBetPending;
                if (!placed) {
                    // Bet laga hi nahi -> pending aur log saaf, ladder level wahi rahega
                    activeBetPending = false;
                    predictionLogs = predictionLogs.filter(l => l.period !== lastPeriodFetched);
                    renderHistoryPageUI();
                }
            } else {
                await forceBet(currentPredictionObj.size, amt);
                lastBetPeriod = activeBetPending;
            }
        }

        // ===== VOICE ANNOUNCEMENT (feature 2) =====
        function rdxSpeak(text) {
            if (!voiceOn) return;
            try {
                if (!window.speechSynthesis) return;
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(text);
                u.lang = 'en-IN'; u.rate = 1.05; u.pitch = 1;
                window.speechSynthesis.speak(u);
            } catch (e) {}
        }

        // ===== DICE ROLL REVEAL (feature 1) =====
        function rdxDiceReveal() {
            const box = document.getElementById('goku-dice-reveal');
            const pEl = document.getElementById('goku-pred');
            if (currentGame !== 'K3' || !box) {
                if (pEl) { pEl.classList.remove('goku-pred-pop'); void pEl.offsetWidth; pEl.classList.add('goku-pred-pop'); }
                return;
            }
            const faces = ['⚀','⚁','⚂','⚃','⚄','⚅'];
            const dice = box.querySelectorAll('.goku-die');
            box.classList.add('show');
            if (pEl) pEl.style.opacity = '0.25';
            const iv = setInterval(() => {
                dice.forEach(d => d.innerText = faces[Math.floor(Math.random() * 6)]);
            }, 80);
            setTimeout(() => {
                clearInterval(iv);
                box.classList.remove('show');
                if (pEl) {
                    pEl.style.opacity = '';
                    pEl.classList.remove('goku-pred-pop'); void pEl.offsetWidth; pEl.classList.add('goku-pred-pop');
                }
            }, 700);
        }

        // ===== COPY SIGNAL (feature 7) + VOICE TOGGLE + DEMO BUTTON =====
        document.getElementById('goku-copy-btn').onclick = async () => {
            if (!currentPredictionObj || !lastPeriodFetched) {
                showToast('info', '📋 SIGNAL NAHI HAI', 'Pehle prediction aane do');
                return;
            }
            const levels = generateBetLevels();
            const amt = levels[currentLevel] || levels[0];
            const now = new Date();
            let hh = now.getHours(); const ampm = hh >= 12 ? 'PM' : 'AM'; hh = hh % 12 || 12;
            const timeStr = hh + ':' + String(now.getMinutes()).padStart(2, '0') + ' ' + ampm;
            const predEmoji = { BIG: '🟠', SMALL: '🔵', EVEN: '🟢', ODD: '🔴' }[currentPredictionObj.size] || '🎯';
            const stylish = t => t.replace(/[A-Z]/g, c => String.fromCodePoint(0x1D400 + c.charCodeAt(0) - 65));
            const text =
                '👑 ' + stylish('RDX ONI AUTO BET') + ' 👑\n' +
                '━━━━━━━━━━━━━━\n' +
                (currentGame === 'K3' ? '🎲 𝗚𝗮𝗺𝗲: K3 1 MIN' : '🎡 𝗚𝗮𝗺𝗲: WINGO 1 MIN') + '\n' +
                '🔢 𝗣𝗲𝗿𝗶𝗼𝗱: ' + lastPeriodFetched + '\n' +
                '🎯 𝗣𝗿𝗲𝗱𝗶𝗰𝘁𝗶𝗼𝗻: ' + predEmoji + ' ' + stylish(currentPredictionObj.size) + '\n' +
                '💰 𝗕𝗲𝘁: ₹' + amt + ' (Level ' + (currentLevel + 1) + ')\n' +
                '⏰ 𝗧𝗶𝗺𝗲: ' + timeStr + '\n' +
                '━━━━━━━━━━━━━━\n' +
                '🔥 @rdxpredictions';
            try {
                await navigator.clipboard.writeText(text);
                showToast('info', '📋 SIGNAL COPY HO GAYA', currentPredictionObj.size + ' • Period ' + String(lastPeriodFetched).slice(-3));
            } catch (e) {
                const ta = document.createElement('textarea');
                ta.value = text; document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); showToast('info', '📋 SIGNAL COPY HO GAYA', currentPredictionObj.size); }
                catch (e2) { showToast('info', '📋 COPY FAIL', 'Clipboard allow nahi hua'); }
                ta.remove();
            }
        };
        document.getElementById('goku-voice-btn').onclick = (e) => {
            voiceOn = !voiceOn;
            e.currentTarget.innerText = voiceOn ? '🔊 VOICE ON' : '🔇 VOICE OFF';
            e.currentTarget.classList.toggle('off', !voiceOn);
            if (voiceOn) rdxSpeak('Voice on');
            else if (window.speechSynthesis) window.speechSynthesis.cancel();
        };
        function refreshDemoBtn() {
            const btn = document.getElementById('goku-demo-btn');
            if (!btn) return;
            btn.style.display = currentGame === 'K3' ? 'block' : 'none';
            btn.innerText = k3DemoMode ? '🧪 DEMO ON' : '🧪 DEMO OFF';
            btn.classList.toggle('on', k3DemoMode);
        }
        document.getElementById('goku-demo-btn').onclick = () => {
            if (currentGame !== 'K3') return;
            if (k3DemoMode) {
                k3DemoMode = false;
                refreshDemoBtn();
                slotCache = { period: null, result: null };
                updatePredictionDisplay();
                showToast('info', '🧪 DEMO OFF', 'K3 slot limit wapas ON');
                return;
            }
            showModal('🧪 DEMO MODE ON KARUN?',
                'Demo ON hote hi K3 ki <b>period slot limit hat jayegi</b> — har period prediction banegi aur bot START ho to <b>har minute bet lagega</b>.<br><br>Ye sirf auto-bet test karne ke liye hai. Test ho jaye to DEMO OFF kar dena.',
                'warn', () => {
                    k3DemoMode = true;
                    refreshDemoBtn();
                    slotCache = { period: null, result: null };
                    lastAnnouncedKey = '';
                    updatePredictionDisplay();
                    showToast('info', '🧪 DEMO ON', 'Slot limit OFF — har period prediction + auto bet');
                    if (isBotRunning) setTimeout(() => executeAutoBetSequence(), 800);
                });
        };

        // ===== AUTO BET WATCHDOG =====
        // Period change wala ek hi execute miss ho jaye (API late, slip lock,
        // pending atka) to agla period bhi miss ho jata tha. Ye har 3 sec
        // check karta hai: purana pending history se settle, aur current
        // period me bet na laga ho to laga do (ek period = ek bet).
        setInterval(() => {
            try {
                if (!isBotRunning || !lastPeriodFetched) return;
                if (activeBetPending && activeBetPending !== lastPeriodFetched) {
                    const settled = (latestHistoryData || []).find(h => String(h.issueNumber) === String(activeBetPending));
                    if (settled) checkWinLoss(settled);
                    else if (BigInt(lastPeriodFetched) - BigInt(activeBetPending) > 2n) {
                        // Result history me hi nahi mila — pending chhodo, bot aage badhe
                        activeBetPending = false; pendingPredSize = null; pendingAmt = 0;
                    }
                }
                if (!activeBetPending && currentPredictionObj &&
                    lastBetPeriod !== lastPeriodFetched &&
                    isPredictionPeriodSlot(lastPeriodFetched) &&
                    (60 - new Date().getSeconds()) >= 12) {
                    executeAutoBetSequence();
                }
            } catch (e) {}
        }, 3000);

        // ===== INIT =====
        startLiveClock();
        updateBalance();
        renderSlotChips();
        fetchApiData();
        if (!window.__rdxFetchTick) window.__rdxFetchTick = setInterval(fetchApiData, 2500);
        renderHistoryPageUI();
        updateLevelsPreview();
        updateSafetyBadge();
    }
})();
