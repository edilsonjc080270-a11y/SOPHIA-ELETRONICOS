import { CreditCard, PackageCheck, QrCode, X } from 'lucide-react';
import { OrderRecord } from '../types/store';
import { formatBRL } from '../utils/formatters';

interface OrdersModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

export function OrdersModal({ isOpen, orders, onClose }: OrdersModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Histórico de pedidos"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PackageCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-slate-900">Meus Pedidos</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar histórico de pedidos"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orders.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-display text-base font-semibold text-slate-900">
                Você ainda não realizou pedidos
              </p>
              <p className="text-sm text-slate-500">
                Assim que concluir uma compra via PIX ou cartão de crédito, seu comprovante aparecerá aqui.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <p className="font-mono text-xs font-semibold text-blue-700">
                      Pedido #{order.id}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {new Date(order.createdAt).toLocaleString('pt-BR')} · {order.status}
                    </p>
                  </div>
                  <span className="font-display text-base font-bold text-slate-900 tabular-nums">
                    {formatBRL(order.total)}
                  </span>
                </div>

                <ul className="space-y-1.5 text-sm">
                  {order.items.map((item) => (
                    <li
                      key={`${order.id}-${item.productId}-${item.variantId}`}
                      className="flex items-center justify-between gap-2 text-slate-700"
                    >
                      <span className="truncate">
                        {item.quantity}× {item.name} ({item.variantLabel})
                      </span>
                      <span className="tabular-nums font-medium shrink-0">
                        {formatBRL(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                    {order.paymentMethod === 'pix' ? (
                      <>
                        <QrCode className="w-3.5 h-3.5 text-blue-600" />
                        <span>Pago via PIX</span>
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                        <span>
                          {order.cardBrand} •••• {order.cardLastFour} ({order.installments}×)
                        </span>
                      </>
                    )}
                  </span>
                  <span>
                    Entrega: {order.customer.city}/{order.customer.state}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
