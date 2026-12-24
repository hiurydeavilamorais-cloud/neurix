"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [status, setStatus] = useState("Verificando configuração...");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setStatus("Aguardando configuração segura das variáveis do Supabase.");
      return;
    }
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setStatus("Não foi possível verificar a sessão.");
      else {
        setLogged(data.session?.user.email ?? null);
        setStatus("Cliente Supabase inicializado. A sessão foi verificada.");
      }
    });
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return setStatus("A conexão ainda não foi configurada.");
    setStatus("Tentando entrar...");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setStatus("Login não realizado. Confira as credenciais e a configuração do Supabase.");
    else {
      setLogged(data.user.email ?? email);
      setStatus("Login realizado. Próximo passo: validar perfil e permissões.");
    }
  }

  async function logout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setLogged(null);
    setStatus("Sessão encerrada.");
  }

  return <main style={{minHeight:"100vh",padding:"30px 18px",boxSizing:"border-box",background:"radial-gradient(circle at 50% 0%,#241044,#090912 55%,#050509)",color:"#f5f3ff",fontFamily:"Arial,sans-serif"}}>
    <div style={{maxWidth:760,margin:"0 auto"}}>
      <header style={{display:"flex",alignItems:"center",gap:14,marginBottom:34}}>
        <div style={{width:54,height:54,borderRadius:18,display:"grid",placeItems:"center",background:"linear-gradient(135deg,#8b5cf6,#22d3ee)",fontSize:27}}>✳</div>
        <div><div style={{fontSize:28,fontWeight:800,letterSpacing:5}}>NEURIX</div><div style={{fontSize:11,color:"#a5a0b8",letterSpacing:2}}>INTELIGÊNCIA EM MOVIMENTO</div></div>
      </header>
      <section style={panel}>
        <h1 style={{marginTop:0}}>Painel inicial</h1>
        <p style={{color:"#c4b5fd",lineHeight:1.6}}>{status}</p>
        <p style={{fontSize:12,color:"#9ca3af"}}>Esta é a primeira base de integração. Ainda não é a plataforma final e não processa pagamentos.</p>
      </section>
      <section style={{...panel,marginTop:18}}>
        <h2>Acesso administrativo</h2>
        {logged ? <><p>Sessão ativa: {logged}</p><button style={btn} onClick={logout}>Sair</button></> :
          <form onSubmit={login} style={{display:"grid",gap:12}}>
            <input style={field} type="email" placeholder="E-mail cadastrado no Supabase" value={email} onChange={e=>setEmail(e.target.value)} required/>
            <input style={field} type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} required/>
            <button style={btn}>Entrar</button>
          </form>}
        <p style={{fontSize:12,color:"#9ca3af"}}>Nunca coloque senhas ou chaves secretas no GitHub.</p>
      </section>
    </div>
  </main>;
}

const panel: React.CSSProperties = {border:"1px solid #39304f",background:"#11101ddd",borderRadius:20,padding:22,boxShadow:"0 0 35px #6d28d922"};
const field: React.CSSProperties = {width:"100%",boxSizing:"border-box",padding:13,borderRadius:10,border:"1px solid #51466d",background:"#090812",color:"#fff"};
const btn: React.CSSProperties = {padding:13,border:0,borderRadius:10,background:"linear-gradient(90deg,#7c3aed,#0891b2)",color:"#fff",fontWeight:700};
