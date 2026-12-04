import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Panel } from '@human-infrastructure/ui';
import { defaults, settingsOperations } from '../../modules/settings/public.ts';
import type { Settings } from '../../modules/settings/public.ts';
export function SettingsPage({ saved, onSaved }: { saved: Settings; onSaved: (value: Settings)=>void }) {
  const [draft,setDraft]=useState<Settings>(saved);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const [error,setError]=useState(false);
  const [confirmReset,setConfirmReset]=useState(false);
  const dirty=JSON.stringify(draft)!==JSON.stringify(saved);
  async function commit(reset=false) {
    if(busy)return;setBusy(true);setMessage('');setError(false);
    try { const result=reset?await settingsOperations.reset():await settingsOperations.save(draft);
      if(result.ok){onSaved(result.value);setDraft(result.value);setMessage(reset?'Preferências restauradas.':'Preferências salvas.');setConfirmReset(false);}
      else {setError(true);setMessage(result.reason==='invalid'?'Revise as configurações.':'Não foi possível persistir as preferências. Tente novamente.');}
    } catch {setError(true);setMessage('Falha inesperada ao salvar.');} finally {setBusy(false);}
  }
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();void commit();}
  return <form onSubmit={submit} className="settings-form">
    <fieldset disabled={busy}><legend className="sr-only">Preferências</legend>
    <Panel title="Identidade"><label htmlFor="workspace-name">Nome do workspace</label><p className="muted help">Entre 1 e 60 caracteres.</p><input id="workspace-name" required maxLength={60} value={draft.workspaceName} onChange={e=>setDraft({...draft,workspaceName:e.target.value})}/></Panel>
    <Panel title="Aparência"><div className="field"><label htmlFor="theme">Tema</label><select id="theme" value={draft.theme} onChange={e=>setDraft({...draft,theme:e.target.value as Settings['theme']})}><option value="system">Sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select></div><div className="field"><label htmlFor="density">Densidade</label><select id="density" value={draft.density} onChange={e=>setDraft({...draft,density:e.target.value as Settings['density']})}><option value="comfortable">Confortável</option><option value="compact">Compacta</option></select></div></Panel>
    <div className="actions"><Button type="submit" className="primary" disabled={!dirty||busy}>Salvar preferências</Button><Button type="button" disabled={!dirty||busy} onClick={()=>{setDraft(saved);setMessage('');setConfirmReset(false);}}>Descartar alterações</Button></div></fieldset>
    <p role={error?'alert':'status'} className={error?'error':'status'}>{busy?'Salvando…':message}</p>
    <Panel title="Restaurar padrões"><p className="muted">Redefine apenas estas preferências, não os futuros conteúdos do acervo.</p>{confirmReset?<div><p>Confirmar restauração para {defaults.workspaceName}?</p><div className="actions"><Button type="button" disabled={busy} onClick={()=>void commit(true)}>Confirmar restauração</Button><Button type="button" disabled={busy} onClick={()=>setConfirmReset(false)}>Cancelar</Button></div></div>:<Button type="button" disabled={busy} onClick={()=>setConfirmReset(true)}>Restaurar padrões</Button>}</Panel>
  </form>;
}
