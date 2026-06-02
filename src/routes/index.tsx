import { createFileRoute } from "@tanstack/react-router";
import { Crown, MessageCircle, Users, Sparkles, ArrowRight, Phone } from "lucide-react";
import logoAsset from "@/assets/rf-logo.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RF Multimarcas | Funil de Vendas" },
      { name: "description", content: "Loja de roupas multimarcas — qualidade e estilo. Entre nos grupos exclusivos ou fale com um atendente." },
      { property: "og:title", content: "RF Multimarcas | Funil de Vendas" },
      { property: "og:description", content: "Organize seus atendimentos e grupos de forma profissional." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: logoAsset.url },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Montserrat:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

const groups = [
  { name: "Grupo VIP 01", members: "248 membros", tag: "Novidades" },
  { name: "Grupo VIP 02", members: "236 membros", tag: "Promoções" },
  { name: "Grupo VIP 03", members: "212 membros", tag: "Femininas" },
  { name: "Grupo VIP 04", members: "198 membros", tag: "Masculinas" },
  { name: "Grupo VIP 05", members: "174 membros", tag: "Acessórios" },
];

const attendants = [
  { name: "Rafaela", role: "Consultora de Moda", initial: "R" },
  { name: "Fernanda", role: "Atendimento Premium", initial: "F" },
  { name: "Camila", role: "Estilista Pessoal", initial: "C" },
];

function Index() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="container mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <img src={logoAsset.url} alt="RF Multimarcas" className="h-12 w-12 rounded-full" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-widest text-gold-shimmer">RF</span>
            <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">multimarcas</span>
          </div>
        </div>
        <a href="#atendentes" className="hidden items-center gap-2 rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold transition hover:bg-gold/10 sm:inline-flex">
          <Phone className="h-4 w-4" /> Falar agora
        </a>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 pb-20 pt-10 text-center">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="logo-glow mb-8 rounded-full">
            <img src={logoAsset.url} alt="RF Multimarcas logo" className="h-44 w-44 rounded-full sm:h-56 sm:w-56" />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold">
            <Crown className="h-3.5 w-3.5" /> Coleção Premium
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">
            Bem-vindo ao <span className="text-gold-shimmer">Funil de Vendas</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Organize seus atendimentos e grupos de forma profissional. Moda multimarcas com qualidade, estilo e atendimento de realeza.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#grupos"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.90_0.17_88)] to-[oklch(0.65_0.13_75)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.78_0.14_80/0.6)] transition hover:scale-105"
            >
              Ver Grupos <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#atendentes"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold/10"
            >
              <MessageCircle className="h-4 w-4" /> Falar com Atendente
            </a>
          </div>
        </div>
      </section>

      {/* Groups */}
      <section id="grupos" className="container mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">01 — Comunidade</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Nossos <span className="text-gold-shimmer">Grupos de Atendimento</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
            Escolha o grupo certo para você e receba lançamentos, descontos e novidades antes de todo mundo.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <div
              key={g.name}
              className="group relative overflow-hidden rounded-2xl border border-gold/20 bg-card p-7 transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-[var(--shadow-gold)]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/10 blur-3xl transition group-hover:bg-gold/25" />
              <div className="relative">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/5 font-display text-lg font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="rounded-full bg-gold/10 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-gold">{g.tag}</span>
                </div>
                <h3 className="font-display text-xl font-bold">{g.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" /> {g.members}
                </p>
                <a
                  href="#"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold/40 py-2.5 text-sm font-semibold text-gold transition group-hover:bg-gold group-hover:text-primary-foreground"
                >
                  Entrar no Grupo <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Attendants */}
      <section id="atendentes" className="container mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">02 — Consultoria</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            <span className="text-gold-shimmer">Atendentes</span> Exclusivas
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
            Atendimento personalizado para encontrar a peça perfeita para o seu estilo.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {attendants.map((a) => (
            <div
              key={a.name}
              className="group relative rounded-2xl border border-gold/20 bg-card p-8 text-center transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-[var(--shadow-gold)]"
            >
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[oklch(0.90_0.17_88)] to-[oklch(0.55_0.12_75)] font-display text-3xl font-bold text-primary-foreground shadow-[var(--shadow-gold)]">
                {a.initial}
              </div>
              <h3 className="font-display text-xl font-bold">{a.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{a.role}</p>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-gold-bright"
              >
                <MessageCircle className="h-4 w-4" /> Conversar agora
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-card p-10 text-center sm:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,oklch(0.78_0.14_80/0.18),transparent_70%)]" />
          <div className="relative">
            <Sparkles className="mx-auto h-8 w-8 text-gold" />
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Vista-se como <span className="text-gold-shimmer">realeza</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Entre para o universo RF Multimarcas e descubra coleções exclusivas todos os dias.
            </p>
            <a
              href="#grupos"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.90_0.17_88)] to-[oklch(0.65_0.13_75)] px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition hover:scale-105"
            >
              Começar agora <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold/15 py-10 text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-6">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Crown className="h-4 w-4 text-gold" />
            <span className="font-display tracking-widest text-gold">RF MULTIMARCAS</span>
          </div>
          <p>© 2026 RF Multimarcas — Todos os direitos reservados</p>
          <p className="mt-1 text-xs text-muted-foreground/70">Loja de Roupas Multimarcas • Qualidade e Estilo</p>
        </div>
      </footer>
    </div>
  );
}
