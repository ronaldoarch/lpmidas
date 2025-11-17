"use client";

import React, { useState, useEffect } from "react";

const faqData = [
  {
    question: "Funciona para casas pequenas?",
    answer: "Sim."
  },
  {
    question: "Em quanto tempo vejo resultado?",
    answer: "Dias, não meses."
  },
  {
    question: "Preciso ter equipe interna?",
    answer: "Não. A Midas pode ser sua equipe completa."
  }
];

const LandingMidasBet = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentCase, setCurrentCase] = useState(0);

  const handleWhatsAppClick = (source: string) => {
    // Disparar evento no Meta Pixel (Facebook)
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead', {
        content_name: 'WhatsApp Click',
        content_category: source,
        value: 1.00,
        currency: 'BRL'
      });
      (window as any).fbq('trackCustom', 'WhatsAppClick', { source });
    }
    
    // Google Analytics (opcional - descomente se usar GA4)
    // if (typeof window !== 'undefined' && (window as any).gtag) {
    //   (window as any).gtag('event', 'whatsapp_click', { event_source: source });
    // }
    
    console.log("CTA WhatsApp clicado:", source);
    const phone = "5575988863498"; // WhatsApp Midas Marketing
    const message = encodeURIComponent(
      "Fala Midas! Quero depositantes todo dia na minha casa de apostas."
    );
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const casesData = [
    {
      id: 1,
      depositos: "R$ 237.795",
      periodo: "30 dias (Jun/25)",
      ticketMedio: "R$ 42,98",
      quantidade: "5.533",
      nicho: "Cassino Online"
    },
    {
      id: 2,
      depositos: "R$ 188.370",
      periodo: "30 dias (Jun/25)",
      ticketMedio: "R$ 42,56",
      quantidade: "4.426",
      nicho: "Apostas Esportivas"
    },
    {
      id: 3,
      depositos: "R$ 12.142",
      periodo: "1 dia (05/Jun)",
      ticketMedio: "R$ 47,43",
      quantidade: "256",
      nicho: "Cassino"
    },
    {
      id: 4,
      depositos: "R$ 237.857",
      periodo: "30 dias",
      ticketMedio: "R$ 40,00",
      quantidade: "5.946",
      nicho: "Plataforma Bet"
    },
    {
      id: 5,
      depositos: "R$ 245.376",
      periodo: "30 dias (Jun/25)",
      ticketMedio: "R$ 42,83",
      quantidade: "5.729",
      nicho: "Casa de Apostas"
    },
    {
      id: 6,
      depositos: "R$ 44.080",
      periodo: "Mês Ago/25",
      ticketMedio: "—",
      quantidade: "16.293 apostas",
      nicho: "Jogo do Bicho"
    }
  ];

  const nextCase = () => {
    setCurrentCase((prev) => (prev + 1) % casesData.length);
  };

  const prevCase = () => {
    setCurrentCase((prev) => (prev - 1 + casesData.length) % casesData.length);
  };

  const goToCase = (index: number) => {
    setCurrentCase(index);
  };

  // Auto-play do carrossel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCase((prev) => (prev + 1) % casesData.length);
    }, 5000); // Muda a cada 5 segundos

    return () => clearInterval(interval);
  }, [casesData.length]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-slate-100 font-sans">
      {/* Glow de fundo */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        {/* HERO */}
        <section className="flex flex-col items-center text-center mb-14 md:mb-20 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-black/60 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-emerald-300 shadow-lg shadow-black/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Performance real em casas de apostas, raspadinha e JB
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-white drop-shadow-[0_0_25px_rgba(16,185,129,0.35)]">
                Quer depositantes{" "}
                <span className="bg-gradient-to-r from-yellow-300 via-emerald-300 to-lime-400 bg-clip-text text-transparent">
                  entrando TODO DIA
                </span>{" "}
                na sua casa de apostas?
              </h1>
              <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base text-slate-300">
                Em até <span className="font-semibold text-emerald-300">5 minutos</span>, um dos nossos especialistas entra em contato para mostrar como escalar sua banca, cassino ou rifa online.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <button
                onClick={() => handleWhatsAppClick("hero_main")}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-lime-400 to-yellow-300 px-7 py-3 text-sm sm:text-base font-semibold text-black shadow-[0_0_35px_rgba(190,242,100,0.55)] transition hover:scale-[1.02] hover:shadow-[0_0_55px_rgba(74,222,128,0.85)]"
              >
                <span className="text-lg">📲</span>
                <span>Falar agora com a Midas no WhatsApp</span>
              </button>

              <div className="flex flex-col text-[11px] text-slate-400 leading-relaxed">
                <span>Mais de 1.000 operações de apostas já escaladas</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 pt-2">
              {[
                "Cassinos ativos",
                "Jogo do bicho online",
                "Rifas digitais",
                "Afiliados e experts"
              ].map((label) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-950/60 to-emerald-900/20 px-3 py-2.5 text-xs sm:text-[13px] text-slate-200 shadow-lg shadow-black/60 transition hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-emerald-500/30"
                >
                  <p className="font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CASES DE SUCESSO - CARROSSEL */}
        <section className="mb-16 md:mb-20">
          <h2 className="text-lg md:text-2xl font-semibold text-white mb-2 text-center">
            Cases de Sucesso
          </h2>
          <p className="text-sm text-slate-400 text-center mb-8 max-w-2xl mx-auto">
            Resultados reais de clientes que escalaram suas operações com a Midas
          </p>

          <div className="relative max-w-3xl mx-auto">
            {/* Carrossel */}
            <div className="overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentCase * 100}%)` }}
              >
                {casesData.map((caseData) => (
                  <div
                    key={caseData.id}
                    className="min-w-full px-4"
                  >
                    <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-950/60 to-emerald-900/10 p-5 md:p-6 shadow-2xl shadow-black/70">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-emerald-300">
                          Case {caseData.id} de 6
                        </span>
                        <span className="rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3 py-1 text-[11px] text-emerald-300">
                          Dashboard real
                        </span>
                      </div>

                      {/* Área para imagem do dashboard */}
                      <div className="h-64 md:h-80 rounded-xl border border-slate-700/50 bg-black/80 overflow-hidden mb-4 relative flex items-center justify-center">
                        <img
                          src={`/cases/case-${caseData.id}.jpg`}
                          alt={`Dashboard Case ${caseData.id}`}
                          className="max-w-full max-h-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = `
                                <div class="w-full h-full flex items-center justify-center">
                                  <div class="text-center">
                                    <div class="text-4xl mb-2">📊</div>
                                    <p class="text-sm text-slate-400">
                                      Adicione: case-${caseData.id}.jpg<br />em /public/cases/
                                    </p>
                                  </div>
                                </div>
                              `;
                            }
                          }}
                        />
                      </div>

                      {/* Informações do case */}
                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-wider">Período</span>
                          <p className="text-sm md:text-base text-slate-200 font-semibold">{caseData.periodo}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-wider">Total Depositado</span>
                          <p className="text-sm md:text-base text-emerald-300 font-bold">{caseData.depositos}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-wider">Ticket Médio</span>
                          <p className="text-sm md:text-base text-slate-200 font-semibold">{caseData.ticketMedio}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] md:text-xs text-slate-400 uppercase tracking-wider">Nicho</span>
                          <p className="text-sm md:text-base text-emerald-200 font-semibold">{caseData.nicho}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Botões de navegação */}
            <button
              onClick={prevCase}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-5 bg-emerald-500/20 hover:bg-emerald-500/40 border border-emerald-400/40 rounded-full p-2.5 md:p-3 backdrop-blur-sm transition-all hover:scale-110 shadow-lg shadow-emerald-500/30"
              aria-label="Case anterior"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextCase}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-5 bg-emerald-500/20 hover:bg-emerald-500/40 border border-emerald-400/40 rounded-full p-2.5 md:p-3 backdrop-blur-sm transition-all hover:scale-110 shadow-lg shadow-emerald-500/30"
              aria-label="Próximo case"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Indicadores */}
            <div className="flex items-center justify-center gap-2 mt-5">
              {casesData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToCase(index)}
                  className={`transition-all ${
                    index === currentCase
                      ? 'w-8 h-2 bg-emerald-400 shadow-lg shadow-emerald-400/50'
                      : 'w-2 h-2 bg-slate-600 hover:bg-slate-500'
                  } rounded-full`}
                  aria-label={`Ir para case ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* MÉTODO COMPROVADO */}
        <section className="mb-16 md:mb-20">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950/90 via-black to-emerald-900/20 p-6 md:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.9)]">
            <h2 className="text-lg md:text-2xl font-semibold text-white mb-3">
              Método Comprovado
            </h2>
            <p className="text-sm text-slate-300">
              Existe um método científico para que sua operação nunca pare de receber depósitos.
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Se você seguir, sua banca vai crescer todos os dias.
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Se ignorar, vai continuar parada.
            </p>
          </div>
        </section>

        {/* AS 6 ETAPAS / ASSESSORIA MIDAS */}
        <section className="mb-16 md:mb-20">
          <h2 className="text-lg md:text-2xl font-semibold text-white mb-2">
            As 6 Etapas do Crescimento
          </h2>
          <p className="text-sm text-slate-300 max-w-xl">
            Assessoria Midas. Nós estruturamos o marketing da sua operação de apostas com base na sua real necessidade.
          </p>
          <p className="mt-1 text-sm text-slate-300 max-w-xl">
            Você pode ter nosso time ao seu lado ou terceirizar 100% com a Midas. Sem dor de cabeça com equipe, gestão ou burocracia.
          </p>
          <p className="mt-3 text-sm text-emerald-300 font-semibold">
            Você foca no caixa. Nós focamos em encher ele de depositantes.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-black/70 p-5 shadow-xl shadow-black/80">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
                Etapas 1 e 2
              </p>
              <h3 className="mt-2 text-sm font-semibold text-white">
                Diagnóstico e direção
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Entendemos a operação, definimos metas e rota de crescimento.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/10 via-slate-950 to-black p-5 shadow-xl shadow-emerald-500/30">
              <p className="text-xs uppercase tracking-[0.22em] text-emerald-300">
                Etapas 3 e 4
              </p>
              <h3 className="mt-2 text-sm font-semibold text-white">
                Tráfego e otimização
              </h3>
              <p className="mt-2 text-xs text-slate-200">
                Campanhas rodando, testes constantes e ajustes pelos KPIs.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-400/40 bg-gradient-to-br from-yellow-400/10 via-slate-950 to-black p-5 shadow-xl shadow-yellow-500/30">
              <p className="text-xs uppercase tracking-[0.22em] text-yellow-300">
                Etapas 5 e 6
              </p>
              <h3 className="mt-2 text-sm font-semibold text-white">
                Escala agressiva e segura
              </h3>
              <p className="mt-2 text-xs text-slate-100">
                Aumento de budget, novos criativos e expansão da operação.
              </p>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="mb-16 md:mb-20">
          <div className="rounded-3xl border border-emerald-400/50 bg-gradient-to-r from-emerald-500/15 via-black to-yellow-400/10 p-6 md:p-8 shadow-[0_25px_80px_rgba(16,185,129,0.4)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-emerald-300">
                Último passo
              </p>
              <h2 className="mt-2 text-lg md:text-2xl font-semibold text-white">
                Sua banca pode ser a próxima história de sucesso da Midas.
              </h2>
              <p className="mt-2 text-sm text-slate-200 max-w-xl">
                Pronto para parar de improvisar e operar com uma assessoria que vive o underground do tráfego para apostas?
              </p>
            </div>

            <button
              onClick={() => handleWhatsAppClick("final_cta")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-lime-400 to-yellow-300 px-7 py-3 text-sm md:text-base font-semibold text-black shadow-[0_0_45px_rgba(190,242,100,0.8)] transition hover:scale-[1.03] hover:shadow-[0_0_65px_rgba(74,222,128,1)]"
            >
              <span className="text-lg">⚡</span>
              <span>Quero falar com a Midas agora no WhatsApp</span>
            </button>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10 md:mb-14">
          <h2 className="text-lg md:text-2xl font-semibold text-white mb-4">
            FAQ
          </h2>
          <div className="space-y-3">
            {faqData.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-800 bg-black/70 p-4 shadow-lg shadow-black/70"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-medium text-slate-100">
                      {item.question}
                    </span>
                    <span className="text-emerald-300 text-xl leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-24 mt-2" : "max-h-0"
                    }`}
                  >
                    <p className="text-xs text-slate-300">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-900 pt-4 pb-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <span>Midas Marketing — Tráfego para nicho black & high-risk.</span>
          <span className="text-slate-500">
            Preparado para Pixel Meta, GA4 e eventos de WhatsApp.
          </span>
        </footer>
      </div>
    </div>
  );
};

export default LandingMidasBet;

