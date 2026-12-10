import { Headphones, ShieldCheck, Truck } from 'lucide-react';
import { CategoryId } from '../types/store';

interface TrustSectionProps {
  onSelectCategory: (category: CategoryId) => void;
  onOpenOrders: () => void;
}

export function TrustSection({ onSelectCategory, onOpenOrders }: TrustSectionProps) {
  return (
    <>
      {/* Curated Brand & Guarantee Section */}
      <section id="garantia" className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium uppercase tracking-wider text-blue-700">
                Padrão Sophia Eletrônicos
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                Hardware testado, nota fiscal e pós-venda sem burocracia.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cada equipamento enviado pelo nosso centro de distribuição passa por conferência de lacre, embalagem anti-impacto e rastreamento em tempo real até a entrega.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <Truck className="w-5 h-5 text-blue-600" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Despacho em 24h
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pedidos confirmados via PIX ou cartão até as 15h seguem no mesmo dia útil com seguro total.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <ShieldCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Troca Garantida
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  7 dias para arrependimento e cobertura direta de 12 a 36 meses conforme o fabricante.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <Headphones className="w-5 h-5 text-blue-600" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Suporte Técnico
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Especialistas reais para orientar sobre compatibilidade Thunderbolt, USB-C e áudio.
                </p>
              </div>
            </div>
          </div>

          {/* Attributable Customer Proof */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
            <blockquote className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-sm text-slate-700 leading-relaxed">
                “Comprei o Ultrabook Horizon 14 Pro no PIX com 5% de desconto e recebi em menos de 48 horas em Curitiba. A embalagem veio impecável e a nota fiscal chegou no e-mail na hora.”
              </p>
              <footer className="mt-4 text-xs text-slate-500">
                <strong className="text-slate-900 font-semibold">Rafael Mendes</strong> · Engenheiro de Software, Curitiba PR
              </footer>
            </blockquote>

            <blockquote className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-sm text-slate-700 leading-relaxed">
                “Parcelei o Monitor Studio 4K e o Teclado Tactile em 10× sem juros no cartão. O checkout foi direto e o atendimento tirou minhas dúvidas sobre o cabo USB-C de 90W antes do envio.”
              </p>
              <footer className="mt-4 text-xs text-slate-500">
                <strong className="text-slate-900 font-semibold">Camila Ferreira</strong> · Diretora de Arte, São Paulo SP
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Clean Architectural Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="font-display text-lg font-bold text-white tracking-tight block">
              SOPHIA ELETRÔNICOS
            </span>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Curadoria brasileira em notebooks, smartphones, áudio de alta fidelidade e periféricos de precisão.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Categorias
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#catalogo"
                  onClick={() => onSelectCategory('audio')}
                  className="hover:text-white transition-colors"
                >
                  Áudio & Fones
                </a>
              </li>
              <li>
                <a
                  href="#catalogo"
                  onClick={() => onSelectCategory('notebooks')}
                  className="hover:text-white transition-colors"
                >
                  Notebooks & Energia
                </a>
              </li>
              <li>
                <a
                  href="#catalogo"
                  onClick={() => onSelectCategory('smartphones')}
                  className="hover:text-white transition-colors"
                >
                  Smartphones 5G
                </a>
              </li>
              <li>
                <a
                  href="#catalogo"
                  onClick={() => onSelectCategory('perifericos')}
                  className="hover:text-white transition-colors"
                >
                  Periféricos & Monitores
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Atendimento
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Meus Pedidos
                </button>
              </li>
              <li>
                <a href="#garantia" className="hover:text-white transition-colors">
                  Política de Garantia
                </a>
              </li>
              <li className="text-slate-400 text-xs pt-1">
                contato@sophiaeletronicos.com.br
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Pagamentos Aceitos
            </h4>
            <p className="text-sm text-slate-300">
              PIX (5% de desconto à vista)
            </p>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Cartão de Crédito em até 12× sem juros · Visa, Mastercard, Elo e Amex.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} SOPHIA ELETRÔNICOS. Todos os direitos reservados.</p>
            <p>Preços em Reais (BRL) · Envio para todo o território nacional.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
