import { ArrowRight, CreditCard, QrCode, ShieldCheck, Truck } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/products';

interface HeroProps {
  onExploreCatalog: () => void;
  onSelectCategory: (category: 'audio' | 'notebooks') => void;
}

export function Hero({ onExploreCatalog, onSelectCategory }: HeroProps) {
  return (
    <section id="topo" className="bg-slate-50 pt-6 sm:pt-8 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dominant Hero Split */}
        <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-blue-400">
                Curadoria em Tecnologia · Linha 2026
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
                Engenharia precisa para o seu setup diário.
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
                Notebooks ultraleves, áudio de estúdio, smartphones e periféricos selecionados com envio segurado e 5% de desconto imediato no PIX.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectCategory('notebooks')}
                className="inline-flex items-center justify-center h-11 px-5 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ver Notebooks
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[430px] bg-slate-800">
            <img
              src={HERO_IMAGE_URL}
              alt="Notebook ultrafino, fone studio wireless e smartphone azul titânio sobre bancada de pedra cinza"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:absolute lg:inset-0 object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-slate-900/60 lg:via-transparent lg:to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* 4-column Key Benefits Strip below the hero split */}
        <div
          id="destaques"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <QrCode className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">5% OFF no PIX</h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Aprovação instantânea via QR Code ou Copia e Cola.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Até 12x Sem Juros</h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Aceitamos Visa, Mastercard, Elo e American Express.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Frete Grátis Brasil</h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Entrega segurada gratuita em pedidos acima de R$ 499.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Garantia Oficial</h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Nota fiscal emitida e suporte técnico especializado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
