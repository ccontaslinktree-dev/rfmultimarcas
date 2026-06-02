import { createFileRoute } from "@tanstack/react-router";
import { Crown, MessageCircle, ArrowRight, Flame, ShieldCheck, Headphones } from "lucide-react";
import logoAsset from "@/assets/rf-logo.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RF Multimarcas | Moda Masculina" },
      { name: "description", content: "Entre nos nossos grupos exclusivos e fique por dentro das ofertas. Moda masculina multimarcas — qualidade e estilo." },
      { property: "og:title", content: "RF Multimarcas | Moda Masculina" },
      { property: "og:description", content: "Entre nos grupos exclusivos e receba ofertas em primeira mão." },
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
  { name: "Grupo VIP 01", tag: "Lançamentos" },
  { name: "Grupo VIP 02", tag: "Promoções" },
  { name: "Grupo VIP 03", tag: "Streetwear" },
  { name: "Grupo VIP 04", tag: "Sociais" },
  { name: "Grupo VIP 05", tag: "Acessórios" },
];

const attendants = [
  { label: "Atendente 01", role: "Disponível agora" },
  { label: "Atendente 02", role: "Disponível agora" },
  { label: "Atendente 03", role: "Disponível agora" },
];

function Index() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="container mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <img src={logoAsset.url} alt="RF Multimarcas" className="h-11 w-11 rounded-full" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-widest text-gold">RF</span>
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">multimarcas</span>
          </div>
        </div>
        <a href="#atendentes" className="hidden items-center gap-2 rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold transition hover:bg-gold/10 sm:inline-flex">
          <Headphones className="h-4 w-4" /> Atendimento
        </a>
      </header>

      {/* Hero — floating logo, pure black */}
      <section className="container mx-auto px-6 pb-16 pt-8 text-center">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <div className="logo-glow mb-10 rounded-full">
            <img src={logoAsset.url} alt="RF Multimarcas logo" className="h-52 w-52 rounded-full sm:h-64 sm:w-64" />
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-6xl">
            Entre agora mesmo nos <br className="hidden sm:block" />
            <span className="text-gold-shimmer">nossos grupos</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Fique por dentro de ofertas exclusivas, lançamentos e promoções em primeira mão.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#grupos"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.90_0.17_88)] to-[oklch(0.62_0.13_75)] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.78_0.14_80/0.7)] transition hover:scale-105"
            >
              Entrar nos grupos <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#atendentes"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-gold transition hover:bg-gold/10"
            >
              <MessageCircle className="h-4 w-4" /> Atendentes
            </a>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto px-6">
        <div className="mx-auto h-px max-w-2xl bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      {/* Groups */}
      <section id="grupos" className="container mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-[0.7rem] uppercase tracking-[0.35em] text-gold">— Grupos VIP —</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Escolha seu <span className="text-gold-shimmer">grupo</span>
          </h2>
        </div>

        <div className="mx-auto grid max-w-4xl gap-3">
          {groups.map((g, i) => (
            <a
              key={g.name}
              href="#"
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-gold/20 bg-black px-6 py-5 transition hover:border-gold hover:bg-gold/5"
            >
              <div className="flex items-center gap-5">
                <span className="font-display text-2xl font-bold text-gold/60 transition group-hover:text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="text-left">
                  <h3 className="font-display text-lg font-bold text-foreground">{g.name}</h3>
                  <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold/80">{g.tag}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition group-hover:bg-gold-bright">
                Entrar <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto px-6">
        <div className="mx-auto h-px max-w-2xl bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      {/* Attendants */}
      <section id="atendentes" className="container mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-[0.7rem] uppercase tracking-[0.35em] text-gold">— Atendimento —</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Ou fale diretamente com <br className="hidden sm:block" />
            <span className="text-gold-shimmer">nossos atendentes</span>
          </h2>
        </div>

        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
          {attendants.map((a, i) => (
            <a
              key={a.label}
              href="#"
              className="group relative flex flex-col items-center rounded-2xl border border-gold/20 bg-black p-8 text-center transition hover:-translate-y-1 hover:border-gold"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/5 font-display text-xl font-bold text-gold transition group-hover:bg-gold group-hover:text-primary-foreground">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-lg font-bold">{a.label}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {a.role}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition group-hover:bg-gold-bright">
                <MessageCircle className="h-3.5 w-3.5" /> Chamar
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* CTA — Promo */}
      <section className="container mx-auto px-6 py-16">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gold/40 bg-black p-10 text-center sm:p-14">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <Flame className="mx-auto h-9 w-9 text-gold" />
          <p className="mt-5 text-[0.7rem] uppercase tracking-[0.4em] text-gold">Promoções Exclusivas</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            Não perca <span className="text-gold-shimmer">essa chance</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
            Ofertas limitadas liberadas apenas dentro dos nossos grupos. Entre agora e garanta o seu.
          </p>
          <a
            href="#grupos"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.90_0.17_88)] to-[oklch(0.62_0.13_75)] px-10 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.78_0.14_80/0.7)] transition hover:scale-105"
          >
            Quero participar <ArrowRight className="h-4 w-4" />
          </a>
          <div className="mt-8 flex items-center justify-center gap-2 text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" /> Entrada gratuita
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
          <p className="mt-1 text-xs text-muted-foreground/70">Moda Masculina Multimarcas • Qualidade e Estilo</p>
        </div>
      </footer>
    </div>
  );
}
