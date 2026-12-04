import { useEffect, useState } from 'react';
import { SettingsPage } from '../features/settings/SettingsPage.tsx';
import { defaults, settingsOperations } from '../modules/settings/public.ts';
import type { Settings } from '../modules/settings/public.ts';
export function App() {
  const [settings, setSettings] = useState<Settings>({...defaults});
  const [phase,setPhase] = useState<'loading'|'ready'|'failed'>('loading');
  const load = async () => { setPhase('loading'); const r=await settingsOperations.load(); if(r.ok){setSettings(r.value);setPhase('ready');} else setPhase('failed'); };
  useEffect(() => { void load(); }, []);
  useEffect(() => { document.documentElement.dataset.theme = settings.theme; document.documentElement.dataset.density = settings.density; }, [settings]);
  return <div className="workspace">
    <aside className="sidebar"><div className="brand"><span className="mark" aria-hidden="true">CD</span><div><strong>Content Deck</strong><small>Human Infrastructure</small></div></div><p className="eyebrow">WORKSPACE</p><nav aria-label="Workspace"><a href="#settings" aria-current="page">Configurações</a></nav><div className="sidebar-foot">Nano MVP · local-first<br/><small>v0.1.0 · scaffold</small></div></aside>
    <main id="settings"><header className="topline"><span>{settings.workspaceName}</span><span className="local">Armazenamento local</span></header><div className="content"><p className="eyebrow">WORKSPACE / SETTINGS</p><h1>Configurações</h1><p className="muted intro">Personalize o ambiente. As preferências são armazenadas neste navegador.</p>
      {phase==='loading'?<p role="status">Carregando preferências…</p>:phase==='failed'?<div role="alert">Não foi possível carregar as preferências. Nenhum dado foi sobrescrito. <button onClick={()=>void load()}>Tentar novamente</button></div>:<SettingsPage saved={settings} onSaved={setSettings}/>}
      <footer>Library, Lab, Studio e Creative Trace são capacidades prospectivas, não implementadas neste scaffold.</footer></div></main>
  </div>;
}
