/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    expertise: ''
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/tiagotaurian@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            Nome: formData.name,
            Email: formData.email,
            Expertise: formData.expertise,
            _subject: "Novo Lead - Avaliação Forja Ghostwriter Pro"
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', expertise: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const whatsappMessage = encodeURIComponent("Olá! Estou no site e gostaria de saber mais sobre o serviço executivo do FORJA Ghostwriter Pro.");
  const whatsappUrl = `https://wa.me/552170815569?text=${whatsappMessage}`;

  return (
    <div className="bg-[#0F1011] text-[#FFFFFF] font-sans min-h-screen flex flex-col antialiased relative overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#B68D68]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-[#1F2123]/50 rounded-full blur-[120px] pointer-events-none"></div>

      {/* TopNavBar (Semantic Shell) */}
      <header className="bg-[#0F1011]/80 backdrop-blur-md full-width top-0 border-b border-zinc-800 shadow-2xl transition-all duration-300 ease-in-out fixed left-0 w-full z-50 flex justify-between items-center px-12 py-5 hidden md:flex">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Ghostwriter Pro" className="h-10 w-auto" />
        </div>
        <nav className="flex gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
          <a className="hover:text-[#FFFFFF] transition-colors duration-300" href="#methodology">Metodologia</a>
          <a className="hover:text-[#FFFFFF] transition-colors duration-300" href="#testimonials">Depoimentos</a>
        </nav>
        <a href="#form" className="bg-[#B68D68] hover:bg-[#a37c59] text-[#0F1011] font-black text-xs uppercase tracking-tighter px-6 py-3 rounded-lg transition-colors">
          Garantir Meu Legado
        </a>
      </header>

      <main className="flex-grow pt-24 md:pt-32 z-10 flex flex-col relative">
        {/* Hero Section */}
        <section className="relative min-h-[819px] flex items-center justify-center px-6 md:px-12 z-10">
          <div className="absolute inset-0 z-0">
            <img 
              alt="High-end executive desk with a vintage typewriter, soft cinematic lighting, premium dark wood aesthetic" 
              className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9-FZm4kXtbKegEdJHE2acij8eXsYvo_Lbt8DyzPLJlO4NY-0lCmwwu7g8UcSixcuqgAJV3J7jfsLCVAOj8kJ8o2dCTe-xItlpGSQPTiAhf8nSduHbb5VQfF3poQjYxCsk6X-Nl8HXF1uMkmZkZo_uNNTVXt3RLfMatHUSFP4LX8ylXm-6RnIj-qETp3ZMDAj-O_aWkyCSgusxk9byfXOqXJY69JROoCZm6zmSs64up-G_ie7jFTY7bXj1clbWTWFe_GDvFkyHNwk"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1011] via-[#0F1011]/80 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-5xl mx-auto text-center px-4 pt-20">
            <span className="inline-block text-[#B68D68] font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase mb-6">Forja Ghostwriter Pro</span>
            <h1 className="text-5xl md:text-[80px] lg:text-[100px] font-black leading-[0.85] tracking-tighter text-[#FFFFFF] mb-6 uppercase">Seu livro em<br/><span className="text-[#B68D68]">Tempo Record</span></h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-medium">O serviço executivo de ghostwriting que transforma sua experiência em uma obra de autoridade, sem comprometer sua agenda.</p>
            <a href="#form" className="inline-flex items-center gap-3 bg-[#B68D68] hover:bg-[#a37c59] text-[#0F1011] font-bold py-4 px-8 rounded-full uppercase tracking-tighter transition-colors group">
              Agendar Call Estratégica <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
          </div>
        </section>

        {/* Pain Points */}
        <section id="methodology" className="py-24 px-6 md:px-12 bg-transparent z-10 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-[#FFFFFF] mb-4">Você está aqui hoje, pois...</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 rounded-3xl transition-colors hover:border-[#B68D68]/50 group">
                <span className="material-symbols-outlined text-[#B68D68] text-4xl mb-6 group-hover:scale-110 transition-transform block">schedule</span>
                <h3 className="text-2xl font-bold text-[#FFFFFF] mb-4 uppercase tracking-tighter">Falta de Tempo</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">Sua agenda executiva não permite dedicar dezenas de horas à escrita estruturada.</p>
              </div>
              <div className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 rounded-3xl transition-colors hover:border-[#B68D68]/50 group">
                <span className="material-symbols-outlined text-[#B68D68] text-4xl mb-6 group-hover:scale-110 transition-transform block">edit_off</span>
                <h3 className="text-2xl font-bold text-[#FFFFFF] mb-4 uppercase tracking-tighter">Bloqueio Criativo</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">Você tem o conhecimento, mas estruturar as ideias no papel é um desafio constante.</p>
              </div>
              <div className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 rounded-3xl transition-colors hover:border-[#B68D68]/50 group">
                <span className="material-symbols-outlined text-[#B68D68] text-4xl mb-6 group-hover:scale-110 transition-transform block">trending_down</span>
                <h3 className="text-2xl font-bold text-[#FFFFFF] mb-4 uppercase tracking-tighter">Perda de Autoridade</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">Concorrentes com menos experiência estão ganhando espaço por terem um livro publicado.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 px-6 md:px-12 bg-transparent z-10 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-[#FFFFFF] mb-4">O que Nossos Autores Dizem</h2>
              <p className="text-zinc-400 text-lg">Eles decidiram eternizar seus legados e recomendam o nosso trabalho executivo.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 rounded-3xl transition-colors hover:border-[#B68D68]/50 group">
                <span className="material-symbols-outlined text-[#B68D68] text-4xl mb-6 block">format_quote</span>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 italic">"O Forja Ghostwriter Pro foi essencial para estruturar meu livro sobre ser mãe de autista. A equipe conseguiu captar exatamente a minha essência e experiência, transformando em uma obra incrível e sensível."</p>
                <h3 className="text-lg font-bold text-[#FFFFFF] uppercase tracking-tighter">Soraia Mattos</h3>
                <p className="text-[#B68D68] text-[10px] uppercase tracking-widest font-bold">Autora sobre Maternidade e Autismo</p>
              </div>
              <div className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 rounded-3xl transition-colors hover:border-[#B68D68]/50 group">
                <span className="material-symbols-outlined text-[#B68D68] text-4xl mb-6 block">format_quote</span>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 italic">"Escrever sobre gestão de pessoas em eventos parecia um desafio por falta de tempo. O serviço executivo do Forja foi impecável e muito profissional do início ao fim. Fiquei muito satisfeita."</p>
                <h3 className="text-lg font-bold text-[#FFFFFF] uppercase tracking-tighter">Jussara Felix</h3>
                <p className="text-[#B68D68] text-[10px] uppercase tracking-widest font-bold">Autora sobre Gestão em Eventos</p>
              </div>
              <div className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 rounded-3xl transition-colors hover:border-[#B68D68]/50 group">
                <span className="material-symbols-outlined text-[#B68D68] text-4xl mb-6 block">format_quote</span>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 italic">"Produzir um livro sobre gestão de finanças para donas de casa mudou minha autoridade no mercado. O trabalho superou todas as expectativas e eu recomendo o Forja de olhos fechados!"</p>
                <h3 className="text-lg font-bold text-[#FFFFFF] uppercase tracking-tighter">Zilene Borges</h3>
                <p className="text-[#B68D68] text-[10px] uppercase tracking-widest font-bold">Autora sobre Gestão de Finanças</p>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Capture Form */}
        <section id="form" className="py-24 px-6 md:px-12 bg-transparent border-t border-zinc-800/50 z-10 relative">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-[#FFFFFF] mb-4">Inicie Seu Legado</h2>
              <p className="text-zinc-400 text-lg">Cadastre-se para receber um contato executivo sobre o seu projeto literário.</p>
            </div>
            <form onSubmit={handleFormSubmit} className="bg-[#1F2123]/80 backdrop-blur-xl border border-[#303031] p-8 md:p-10 rounded-3xl shadow-2xl space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Nome Completo</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-[#0F1011] border border-[#303031] rounded-lg py-3 px-4 focus:outline-none focus:border-[#B68D68] transition-colors text-[#FFFFFF]" 
                    placeholder="Seu nome" 
                    type="text"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">E-mail Corporativo</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-[#0F1011] border border-[#303031] rounded-lg py-3 px-4 focus:outline-none focus:border-[#B68D68] transition-colors text-[#FFFFFF]" 
                    placeholder="seu@email.com" 
                    type="email"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Área de Expertise</label>
                <input 
                  name="expertise"
                  value={formData.expertise}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F1011] border border-[#303031] rounded-lg py-3 px-4 focus:outline-none focus:border-[#B68D68] transition-colors text-[#FFFFFF]" 
                  placeholder="Ex: Negócios, Saúde, Tecnologia" 
                  type="text"
                  required
                />
              </div>
              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-[#B68D68] hover:bg-[#a37c59] text-[#0F1011] font-black py-4 px-8 rounded-lg uppercase tracking-tighter transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus === 'submitting' ? 'Enviando...' : 'Solicitar Avaliação'}
                </button>
                {formStatus === 'success' && (
                  <p className="text-emerald-500 text-sm mt-4 text-center font-bold">Sua solicitação foi enviada com sucesso!</p>
                )}
                {formStatus === 'error' && (
                  <p className="text-red-500 text-sm mt-4 text-center font-bold">Houve um erro ao enviar. Tente novamente.</p>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* Footer (Semantic Shell) */}
        <footer className="px-6 md:px-12 py-8 border-t border-[#303031] flex flex-col md:flex-row justify-between items-center gap-6 z-10 relative bg-[#0F1011] mt-auto">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Ghostwriter Pro" className="h-10 w-auto" />
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest hover:text-[#B68D68] transition-colors" href="#">Briefing Executivo</a>
            <a className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest hover:text-[#B68D68] transition-colors" href="#">Protocolos de Privacidade</a>
            <a className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest hover:text-[#B68D68] transition-colors" href="#">Termos de Serviço</a>
            <a className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest hover:text-[#B68D68] transition-colors" href="#">Contatar Ateliê</a>
          </div>
          <div className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest text-center">
            &copy; 2024 FORJA GHOSTWRITER PRO. TODOS OS DIREITOS RESERVADOS.
          </div>
        </footer>
      </main>

      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-8 right-8 bg-[#25D366] text-[#0F1011] p-4 rounded-full shadow-lg shadow-[#25D366]/20 hover:bg-[#128C7E] hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center group"
      >
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"></path>
        </svg>
      </a>
    </div>
  );
}

