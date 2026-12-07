:root {
  color-scheme: dark;
  --bg: #000000;
  --surface: #050505;
  --surface-hover: #0a0a0a;
  --border: #1f1f23;
  --text: #edf2f5;
  --muted: #8b9ba7;
  --accent: #249aa7;
}

* { 
  box-sizing: border-box; 
  backdrop-filter: none !important; 
  -webkit-backdrop-filter: none !important; 
}

html, body {
  margin: 0;
  min-height: 100vh;
  background: #000000 !important;
  background-image: none !important;
  color: var(--text);
  font-family: 'DM Sans', Arial, sans-serif;
}

/* MATA QUALQUER ANIMAÇÃO DE FUNDO */
body::before, body::after, html::before, html::after {
  display: none !important;
  content: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
}

/* Layout Principal */
.app-shell {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  min-height: 100vh;
  background: #000000 !important;
  position: relative;
  z-index: 1;
}

/* Sidebar */
.sidebar {
  height: 100vh;
  position: sticky;
  top: 0;
  overflow: auto;
  padding: 24px 18px 19px;
  background: #000000 !important;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 19px;
  z-index: 3;
  box-shadow: none;
}

.sidebar-brand { display: flex; align-items: center; gap: 12px; padding: 2px 7px 4px; }
.sidebar-logo { width: 40px; height: 40px; border-radius: 12px; background: #111; object-fit: contain; border: 1px solid var(--border); box-shadow: none; }
.sidebar-brand strong { display: block; font-size: 14px; color: #fff; letter-spacing: -.01em; }
.sidebar-brand span { display: block; font-size: 10px; color: var(--muted); margin-top: 3px; }

.account-controls { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 7px 8px; padding: 9px 10px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface); }
.account-controls[hidden] { display: none; }
.account-controls > span { color: #bac5cb; font-size: 9px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.account-controls > button { border: 0; background: transparent; color: #85939c; cursor: pointer; font: 600 9px 'DM Sans', sans-serif; }
.account-controls > button:hover { color: #fff; }

.module-nav { display: grid; gap: 7px; }
.module-link { min-height: 44px; padding: 0 12px; border: 1px solid transparent; border-radius: 9px; display: flex; align-items: center; gap: 9px; text-decoration: none; color: #b8c2c9; font-size: 12px; transition: background .15s; }
.module-link:hover { background: var(--surface-hover); color: #fff; }
.module-link[aria-current="page"] { background: #222; border-color: #333; color: #fff; font-weight: 700; }
.module-icon { width: 17px; text-align: center; font-size: 16px; }
.module-icon-image { height: 17px; object-fit: cover; border-radius: 4px; flex: none; }

.sidebar-stats { border: 1px solid var(--border); border-radius: 13px; background: var(--surface); padding: 8px 10px; display: grid; gap: 3px; }
.sidebar-stat { min-height: 41px; display: grid; grid-template-columns: 24px 1fr auto; align-items: center; gap: 7px; color: #c2cbd1; font-size: 12px; }
.stat-icon { width: 25px; height: 25px; border-radius: 8px; background: #111; display: grid; place-items: center; }
.stat-icon img { width: 22px; height: 22px; display: block; object-fit: contain; }
.sidebar-stat strong { font-size: 14px; color: #fff; }

.sidebar-history { border-top: 1px solid var(--border); padding: 13px 2px 0; }
.sidebar-history h2 { font-size: 9px; letter-spacing: .1em; color: #9ba9b1; margin: 0 0 10px; }
.history-list { display: grid; gap: 4px; }
.history-empty { font-size: 10px; color: #85949d; padding: 8px; }
.history-open { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 8px 9px; margin-top: 5px; border: 1px solid var(--border); border-radius: 7px; background: var(--surface); color: #c3cdd2; font: 600 10px 'DM Sans', sans-serif; cursor: pointer; text-align: left; }
.history-open:hover { background: var(--surface-hover); border-color: #333; }

/* Main Content */
.layout { width: min(1280px, calc(100% - 56px)); margin: 30px auto 38px; }
.intro { margin-bottom: 20px; }
.intro h1 { font: 750 clamp(32px, 2.5vw, 42px)/1.18 Manrope, sans-serif; color: #f0f5f7; margin: 0; letter-spacing: -.045em; }

.card { padding: 34px 36px; border: 1px solid var(--border); border-radius: 18px; background: var(--surface) !important; box-shadow: none; position: relative; z-index: 1; }
.card-heading { margin-bottom: 24px; }
.card-heading h2 { font: 700 19px Manrope, sans-serif; color: #edf3f6; margin: 0 0 6px; }
.card-heading p { font-size: 13px; color: var(--muted); margin: 0; }

.card > label, .field label { display: block; font-size: 12.5px; color: #d8e1e6; margin-bottom: 7px; letter-spacing: .01em; }

textarea, input { width: 100%; background: #030303 !important; color: #eef3f5; border: 1px solid #2a2a30; border-radius: 9px; font-size: 14px; outline: none; transition: border-color .18s; position: relative; z-index: 2; }
textarea:focus, input:focus { border-color: #555; box-shadow: none; }
textarea::placeholder, input::placeholder { color: #666; }

textarea { min-height: 250px; padding: 16px; line-height: 1.7; resize: none !important; }
input { height: 50px; padding: 0 14px; }

.dates-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; max-width: 100%; gap: 20px; margin-top: 24px; }
.field-note { font-size: 10.5px; color: var(--muted); margin-top: 6px; }

.form-actions { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-top: 24px; }
.primary-button { min-height: 52px; min-width: 210px; padding: 0 26px; border: 1px solid #444; border-radius: 10px; background: #222 !important; color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; box-shadow: none; transition: background .18s; }
.primary-button:hover { background: #333 !important; border-color: #666; transform: none; }

/* ATPV-e Specifics */
.atpve-card { background: var(--surface) !important; margin-bottom: 18px; border: 1px solid var(--border); }
.atpve-card .card-heading { padding-bottom: 15px; border-bottom: 1px solid var(--border); }
.atpve-card textarea { min-height: 230px; }
.atpve-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.atpve-fields .field { display: flex; flex-direction: column; gap: 8px; padding: 16px; border: 1px solid var(--border); border-radius: 12px; background: #09090b !important; }
.atpve-fields .field:hover { background: #0c0c0f !important; transform: none; }
.atpve-fields .field label { font-size: 11px; font-weight: 700; letter-spacing: .045em; color: #aebdc5; text-transform: uppercase; margin: 0; }
.atpve-fields .field input { height: 49px; background: #000 !important; }

/* CORREÇÃO DAS CAIXINHAS DE CHECK */
.atpve-check { display: flex; align-items: center; gap: 10px; padding: 14px; border: 1px solid var(--border); border-radius: 12px; background: #09090b !important; color: #dce5e9; font-size: 12px; font-weight: 650; cursor: pointer; }
.atpve-check:hover { border-color: #444; background: #0c0c0f !important; }

/* A caixinha em si (desmarcada) */
.atpve-check input { 
  appearance: none; 
  width: 18px; 
  height: 18px; 
  flex: none; 
  margin: 0; 
  border: 1px solid #666; 
  border-radius: 4px; 
  background: #000; 
  cursor: pointer; 
  position: relative;
}

/* A caixinha quando MARCADA (fundo branco e check preto) */
.atpve-check input:checked { 
  background: #ffffff !important; 
  border-color: #ffffff !important; 
}

/* O desenho do "check" (✓) */
.atpve-check input:checked::after {
  content: "✔";
  color: #000000;
  font-size: 13px;
  font-weight: bold;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.atpve-card .primary-button { min-width: 210px; }

/* Modal de Histórico */
.history-dialog { width: min(620px, calc(100% - 32px)); max-height: min(78vh, 760px); padding: 0; border: 1px solid #333; border-radius: 16px; background: #09090b; color: #fff; box-shadow: 0 24px 80px #000; }
.history-dialog::backdrop { background: rgba(0,0,0,.8); }
.history-dialog-head { position: sticky; top: 0; display: flex; justify-content: space-between; padding: 20px 22px; border-bottom: 1px solid var(--border); background: #09090b; z-index: 10; }
.history-dialog-head h2 { margin: 0; font: 700 17px Manrope, sans-serif; }
.history-dialog-head p { margin: 5px 0 0; color: var(--muted); font-size: 10px; }
.history-dialog-head button { width: 30px; height: 30px; border: 1px solid #333; border-radius: 8px; background: #111; color: #fff; font-size: 20px; cursor: pointer; }

.full-history-list { padding: 14px 18px; max-height: calc(100vh - 200px); overflow: auto; }
.full-history-entry { padding: 12px; border: 1px solid var(--border); border-radius: 10px; background: #050505; margin-bottom: 8px; }
.full-history-entry > div { display: flex; justify-content: space-between; gap: 12px; }
.full-history-entry strong { font-size: 14px; color: #fff; }
.full-history-entry time { font-size: 11px; color: var(--muted); }
.full-history-entry > span { display: block; margin-top: 5px; color: #aaa; font-size: 12px; }
.full-history-empty { padding: 20px; text-align: center; color: var(--muted); }

.history-delete-area { padding: 12px 18px 16px; border-top: 1px solid var(--border); background: #09090b; }
.history-delete-open { padding: 8px 11px; border: 1px solid #442a2a; border-radius: 8px; background: #1a0e0e; color: #e1b9ba; font: 600 10px 'DM Sans', sans-serif; cursor: pointer; }
.history-delete-open:hover { background: #2a1515; }
.history-delete-panel { margin-top: 12px; padding: 12px; border: 1px solid #333; border-radius: 10px; background: #111; }
.history-delete-actions { display: flex; gap: 8px; margin-top: 10px; }
.history-delete-actions button { padding: 8px 11px; border: 1px solid #333; border-radius: 7px; background: #1a1a1a; color: #fff; cursor: pointer; }
.history-delete-actions #history-delete-confirm { background: #442a2a; border-color: #663333; }
.history-delete-actions #history-delete-confirm:hover { background: #553333; }

/* Responsividade */
@media (max-width: 1100px) {
  .app-shell { grid-template-columns: 270px minmax(0, 1fr); }
  .layout { width: calc(100% - 40px); margin: 32px auto 36px; }
  .card { padding: 28px; }
  .dates-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 850px) {
  .app-shell { display: block; }
  .sidebar { display: none; width: 320px; }
  .layout { width: calc(100% - 32px); margin: 74px auto 28px; }
  .card { padding: 26px 22px; }
  .dates-grid, .atpve-fields { grid-template-columns: 1fr; }
  .primary-button { width: 100%; min-width: 0; }
}

/* --- BLOQUEIO TOTAL DE FUNDO ANIMADO E BOLINHAS --- */
html, body {
  background: #000000 !important;
  background-image: none !important;
  background-color: #000000 !important;
}
body::before, body::after, html::before, html::after {
  display: none !important;
  content: none !important;
  background: none !important;
  background-image: none !important;
  animation: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
}
.app-shell, .sidebar, .layout {
  background-image: none !important;
}
/* --- FIM DO BLOQUEIO --- */
