import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Lock,
  QrCode,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import {
  CartItem,
  CreditCardForm,
  CustomerInfo,
  OrderRecord,
  PaymentMethod,
} from '../types/store';
import {
  calculatePixPrice,
  detectCardBrand,
  formatBRL,
  formatCardNumber,
  formatCEP,
  formatCPF,
  formatExpiry,
  formatPhone,
  FREE_SHIPPING_THRESHOLD,
  generatePixPayload,
  MAX_INSTALLMENTS,
  STANDARD_SHIPPING_FEE,
  validateCPF,
} from '../utils/formatters';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderConfirmed: (order: OrderRecord) => void;
  onOpenOrders: () => void;
}

const INITIAL_CUSTOMER: CustomerInfo = {
  fullName: '',
  email: '',
  cpf: '',
  phone: '',
  cep: '',
  street: '',
  number: '',
  complement: '',
  city: '',
  state: 'SP',
};

const INITIAL_CARD: CreditCardForm = {
  number: '',
  holderName: '',
  expiry: '',
  cvv: '',
  installments: 1,
};

const BRAZIL_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS',
  'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO',
];

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderConfirmed,
  onOpenOrders,
}: CheckoutModalProps) {
  const [customer, setCustomer] = useState<CustomerInfo>(INITIAL_CUSTOMER);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [card, setCard] = useState<CreditCardForm>(INITIAL_CARD);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pixQrUrl, setPixQrUrl] = useState<string>('');
  const [pixCopied, setPixCopied] = useState(false);
  const [pixSecondsLeft, setPixSecondsLeft] = useState(900);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items],
  );
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const pixSubtotal = calculatePixPrice(subtotal);
  const pixDiscount = Number((subtotal - pixSubtotal).toFixed(2));
  const totalPix = Number((pixSubtotal + shipping).toFixed(2));
  const totalCard = Number((subtotal + shipping).toFixed(2));
  const finalTotal = paymentMethod === 'pix' ? totalPix : totalCard;

  const txId = useMemo(
    () => `SE${Date.now().toString().slice(-8)}`,
    [isOpen],
  );

  const pixPayload = useMemo(
    () => generatePixPayload(totalPix, txId),
    [totalPix, txId],
  );

  // Generate scannable QR code data URL for PIX
  useEffect(() => {
    if (!isOpen || paymentMethod !== 'pix' || confirmedOrder) return;
    let active = true;
    QRCode.toDataURL(pixPayload, {
      width: 220,
      margin: 1,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setPixQrUrl(url);
      })
      .catch(() => {
        if (active) setPixQrUrl('');
      });
    return () => {
      active = false;
    };
  }, [isOpen, paymentMethod, pixPayload, confirmedOrder]);

  // Countdown timer for PIX payment window
  useEffect(() => {
    if (!isOpen || paymentMethod !== 'pix' || confirmedOrder) return;
    setPixSecondsLeft(900);
    const interval = window.setInterval(() => {
      setPixSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isOpen, paymentMethod, confirmedOrder]);

  if (!isOpen) return null;

  const cardBrand = detectCardBrand(card.number);

  const handleCepChange = (raw: string) => {
    const formatted = formatCEP(raw);
    const digits = formatted.replace(/\D/g, '');
    setCustomer((prev) => {
      const next = { ...prev, cep: formatted };
      if (digits.length === 8 && !prev.street) {
        // Helpful local lookup fallback for smooth Brazilian checkout UX
        if (digits.startsWith('01') || digits.startsWith('04')) {
          next.city = 'São Paulo';
          next.state = 'SP';
          next.street = 'Av. Paulista';
        } else if (digits.startsWith('20') || digits.startsWith('22')) {
          next.city = 'Rio de Janeiro';
          next.state = 'RJ';
          next.street = 'Av. Rio Branco';
        } else if (digits.startsWith('30')) {
          next.city = 'Belo Horizonte';
          next.state = 'MG';
          next.street = 'Av. Afonso Pena';
        }
      }
      return next;
    });
    if (errors.cep) setErrors((e) => ({ ...e, cep: '' }));
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixPayload);
      setPixCopied(true);
      window.setTimeout(() => setPixCopied(false), 2500);
    } catch {
      setPixCopied(false);
    }
  };

  const validateCheckout = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (customer.fullName.trim().length < 3) {
      nextErrors.fullName = 'Informe seu nome completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      nextErrors.email = 'Informe um e-mail válido.';
    }
    if (!validateCPF(customer.cpf)) {
      nextErrors.cpf = 'Informe um CPF válido com 11 dígitos.';
    }
    if (customer.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Informe um telefone com DDD.';
    }
    if (customer.cep.replace(/\D/g, '').length !== 8) {
      nextErrors.cep = 'CEP deve ter 8 dígitos.';
    }
    if (customer.street.trim().length < 3) {
      nextErrors.street = 'Informe o endereço de entrega.';
    }
    if (!customer.number.trim()) {
      nextErrors.number = 'Informe o número.';
    }
    if (customer.city.trim().length < 2) {
      nextErrors.city = 'Informe a cidade.';
    }

    if (paymentMethod === 'credit_card') {
      const cardDigits = card.number.replace(/\D/g, '');
      if (cardDigits.length < 13 || cardDigits.length > 16) {
        nextErrors.cardNumber = 'Número do cartão inválido.';
      }
      if (card.holderName.trim().length < 3) {
        nextErrors.cardHolder = 'Informe o nome impresso no cartão.';
      }
      const [mm, yy] = card.expiry.split('/');
      const monthNum = Number(mm);
      const yearNum = Number(yy);
      if (!mm || !yy || monthNum < 1 || monthNum > 12 || yy.length !== 2 || yearNum < 26) {
        nextErrors.cardExpiry = 'Validade MM/AA inválida.';
      }
      if (card.cvv.replace(/\D/g, '').length < 3) {
        nextErrors.cardCvv = 'CVV inválido.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitOrder = () => {
    if (!validateCheckout()) return;
    setIsProcessing(true);

    window.setTimeout(() => {
      const orderId = `SE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const installmentValue =
        paymentMethod === 'credit_card'
          ? Number((totalCard / card.installments).toFixed(2))
          : undefined;
      const digits = card.number.replace(/\D/g, '');

      const newOrder: OrderRecord = {
        id: orderId,
        createdAt: new Date().toISOString(),
        status: 'Pagamento Confirmado',
        paymentMethod,
        installments: paymentMethod === 'credit_card' ? card.installments : undefined,
        installmentValue,
        subtotal,
        discount: paymentMethod === 'pix' ? pixDiscount : 0,
        shipping,
        total: finalTotal,
        customer,
        items: [...items],
        pixCode: paymentMethod === 'pix' ? pixPayload : undefined,
        cardLastFour: paymentMethod === 'credit_card' ? digits.slice(-4) : undefined,
        cardBrand: paymentMethod === 'credit_card' ? cardBrand : undefined,
      };

      setIsProcessing(false);
      setConfirmedOrder(newOrder);
      onOrderConfirmed(newOrder);
    }, 650);
  };

  const handleCloseModal = () => {
    setConfirmedOrder(null);
    setErrors({});
    onClose();
  };

  const minutes = String(Math.floor(pixSecondsLeft / 60)).padStart(2, '0');
  const seconds = String(pixSecondsLeft % 60).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Finalizar compra"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-slate-50 rounded-2xl border border-slate-200 shadow-2xl">
        {/* Top Checkout Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-blue-600" aria-hidden="true" />
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
              {confirmedOrder ? 'Pedido Confirmado' : 'Finalizar Compra — SOPHIA ELETRÔNICOS'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Fechar checkout"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Post-Order Confirmation View */}
        {confirmedOrder ? (
          <div className="p-6 sm:p-10 max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-blue-700 font-semibold">
                  Pedido #{confirmedOrder.id} · {confirmedOrder.status}
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-900 mt-1.5">
                  Obrigado pela sua compra, {confirmedOrder.customer.fullName.split(' ')[0]}!
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Enviamos os detalhes e a nota fiscal eletrônica para{' '}
                  <strong className="text-slate-900">{confirmedOrder.customer.email}</strong>.
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 text-left space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Forma de pagamento</span>
                  <span className="font-semibold text-slate-900">
                    {confirmedOrder.paymentMethod === 'pix'
                      ? 'PIX Instantâneo (5% OFF)'
                      : `${confirmedOrder.cardBrand} •••• ${confirmedOrder.cardLastFour} (${confirmedOrder.installments}× de ${formatBRL(confirmedOrder.installmentValue || confirmedOrder.total)})`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Entrega para</span>
                  <span className="font-medium text-slate-900 text-right">
                    {confirmedOrder.customer.street}, {confirmedOrder.customer.number} —{' '}
                    {confirmedOrder.customer.city}/{confirmedOrder.customer.state}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Total pago</span>
                  <span className="font-display text-lg font-bold text-blue-700 tabular-nums">
                    {formatBRL(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    handleCloseModal();
                    onOpenOrders();
                  }}
                  className="w-full sm:w-auto h-11 px-6 rounded-lg border border-slate-300 hover:border-slate-400 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Ver Meus Pedidos
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="w-full sm:w-auto h-11 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Continuar Comprando
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Customer Data & Integrated Payment */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Delivery & Identification */}
              <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    1. Dados do Comprador e Entrega
                  </h3>
                  <span className="text-xs text-slate-500">Campos obrigatórios</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) => {
                        setCustomer({ ...customer, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      placeholder="Ex.: Mariana Almeida Santos"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      E-mail para nota fiscal
                    </label>
                    <input
                      type="email"
                      value={customer.email}
                      onChange={(e) => {
                        setCustomer({ ...customer, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="mariana@exemplo.com.br"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      CPF
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={customer.cpf}
                      onChange={(e) => {
                        setCustomer({ ...customer, cpf: formatCPF(e.target.value) });
                        if (errors.cpf) setErrors({ ...errors, cpf: '' });
                      }}
                      placeholder="000.000.000-00"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.cpf && (
                      <p className="text-xs text-red-600 mt-1">{errors.cpf}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Telefone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => {
                        setCustomer({ ...customer, phone: formatPhone(e.target.value) });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="(11) 99999-9999"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      CEP
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={customer.cep}
                      onChange={(e) => handleCepChange(e.target.value)}
                      placeholder="01310-100"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.cep && (
                      <p className="text-xs text-red-600 mt-1">{errors.cep}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Rua / Avenida
                      </label>
                      <input
                        type="text"
                        value={customer.street}
                        onChange={(e) => {
                          setCustomer({ ...customer, street: e.target.value });
                          if (errors.street) setErrors({ ...errors, street: '' });
                        }}
                        placeholder="Av. Paulista"
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                      {errors.street && (
                        <p className="text-xs text-red-600 mt-1">{errors.street}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Número
                      </label>
                      <input
                        type="text"
                        value={customer.number}
                        onChange={(e) => {
                          setCustomer({ ...customer, number: e.target.value });
                          if (errors.number) setErrors({ ...errors, number: '' });
                        }}
                        placeholder="1500"
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                      />
                      {errors.number && (
                        <p className="text-xs text-red-600 mt-1">{errors.number}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Cidade
                    </label>
                    <input
                      type="text"
                      value={customer.city}
                      onChange={(e) => {
                        setCustomer({ ...customer, city: e.target.value });
                        if (errors.city) setErrors({ ...errors, city: '' });
                      }}
                      placeholder="São Paulo"
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    {errors.city && (
                      <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        UF
                      </label>
                      <select
                        value={customer.state}
                        onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                        className="w-full h-10 px-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-blue-600"
                      >
                        {BRAZIL_STATES.map((uf) => (
                          <option key={uf} value={uf}>
                            {uf}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Compl.
                      </label>
                      <input
                        type="text"
                        value={customer.complement}
                        onChange={(e) => setCustomer({ ...customer, complement: e.target.value })}
                        placeholder="Apto 42"
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 2: Integrated Payment Methods (PIX & Credit Card) */}
              <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    2. Forma de Pagamento
                  </h3>
                </div>

                {/* Method Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="Selecionar método de pagamento"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={paymentMethod === 'pix'}
                    onClick={() => setPaymentMethod('pix')}
                    className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      paymentMethod === 'pix'
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          paymentMethod === 'pix'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">PIX</p>
                        <p className="text-xs text-blue-700 font-medium">5% de desconto</p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {formatBRL(totalPix)}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={paymentMethod === 'credit_card'}
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      paymentMethod === 'credit_card'
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          paymentMethod === 'credit_card'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Cartão de Crédito</p>
                        <p className="text-xs text-slate-600">Até 12× sem juros</p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {formatBRL(totalCard)}
                    </span>
                  </button>
                </div>

                {/* PIX Panel */}
                {paymentMethod === 'pix' ? (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-5">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="w-44 h-44 rounded-xl bg-white border border-slate-200 p-2.5 flex items-center justify-center shrink-0">
                        {pixQrUrl ? (
                          <img
                            src={pixQrUrl}
                            alt="QR Code PIX para pagamento do pedido"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <QrCode className="w-16 h-16 text-slate-300" />
                        )}
                      </div>

                      <div className="flex-1 space-y-3 text-center sm:text-left">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                            Pagamento Instantâneo · Expira em {minutes}:{seconds}
                          </p>
                          <h4 className="font-display text-base font-bold text-slate-900 mt-1">
                            Escaneie o QR Code ou copie o código PIX
                          </h4>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Abra o aplicativo do seu banco, escolha pagar com PIX e aponte a câmera ou cole a chave abaixo.
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            readOnly
                            value={pixPayload}
                            aria-label="Código PIX Copia e Cola"
                            className="flex-1 h-9 px-2.5 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-700 truncate"
                          />
                          <button
                            type="button"
                            onClick={handleCopyPix}
                            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {pixCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copiar código</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleSubmitOrder}
                      className="w-full h-11 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {isProcessing
                        ? 'Verificando pagamento PIX...'
                        : `Confirmar Pedido e Pagamento PIX (${formatBRL(totalPix)})`}
                    </button>
                  </div>
                ) : (
                  /* Credit Card Panel */
                  <div className="space-y-5">
                    {/* Interactive Slate & Blue Card Preview */}
                    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white p-6 shadow-md max-w-md mx-auto">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-xs uppercase tracking-widest text-slate-300 font-medium">
                          Cartão de Crédito
                        </span>
                        <span className="font-display text-sm font-bold text-blue-300">
                          {cardBrand}
                        </span>
                      </div>
                      <p className="font-mono text-lg sm:text-xl tracking-widest tabular-nums mb-6">
                        {card.number || '•••• •••• •••• ••••'}
                      </p>
                      <div className="flex items-end justify-between gap-4 text-xs">
                        <div className="min-w-0">
                          <span className="block text-[10px] uppercase text-slate-400">
                            Titular
                          </span>
                          <span className="font-medium uppercase tracking-wide truncate block">
                            {card.holderName || 'NOME COMO NO CARTÃO'}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="block text-[10px] uppercase text-slate-400">
                            Validade
                          </span>
                          <span className="font-mono font-medium tabular-nums">
                            {card.expiry || 'MM/AA'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Número do cartão
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={card.number}
                          onChange={(e) => {
                            setCard({ ...card, number: formatCardNumber(e.target.value) });
                            if (errors.cardNumber) setErrors({ ...errors, cardNumber: '' });
                          }}
                          placeholder="4000 1234 5678 9010"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                        />
                        {errors.cardNumber && (
                          <p className="text-xs text-red-600 mt-1">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Nome impresso no cartão
                        </label>
                        <input
                          type="text"
                          value={card.holderName}
                          onChange={(e) => {
                            setCard({ ...card, holderName: e.target.value.toUpperCase() });
                            if (errors.cardHolder) setErrors({ ...errors, cardHolder: '' });
                          }}
                          placeholder="MARIANA A SANTOS"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                        />
                        {errors.cardHolder && (
                          <p className="text-xs text-red-600 mt-1">{errors.cardHolder}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Validade (MM/AA)
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={card.expiry}
                          onChange={(e) => {
                            setCard({ ...card, expiry: formatExpiry(e.target.value) });
                            if (errors.cardExpiry) setErrors({ ...errors, cardExpiry: '' });
                          }}
                          placeholder="08/30"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                        />
                        {errors.cardExpiry && (
                          <p className="text-xs text-red-600 mt-1">{errors.cardExpiry}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Código de segurança (CVV)
                        </label>
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={card.cvv}
                          onChange={(e) => {
                            setCard({
                              ...card,
                              cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                            });
                            if (errors.cardCvv) setErrors({ ...errors, cardCvv: '' });
                          }}
                          placeholder="123"
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                        />
                        {errors.cardCvv && (
                          <p className="text-xs text-red-600 mt-1">{errors.cardCvv}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Parcelamento sem juros
                        </label>
                        <select
                          value={card.installments}
                          onChange={(e) =>
                            setCard({ ...card, installments: Number(e.target.value) })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-blue-600 tabular-nums"
                        >
                          {Array.from({ length: MAX_INSTALLMENTS }, (_, idx) => idx + 1).map(
                            (count) => (
                              <option key={count} value={count}>
                                {count}× de {formatBRL(totalCard / count)} sem juros (Total{' '}
                                {formatBRL(totalCard)})
                              </option>
                            ),
                          )}
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleSubmitOrder}
                      className="w-full h-11 px-5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {isProcessing
                        ? 'Processando transação segura...'
                        : `Pagar ${card.installments}× de ${formatBRL(totalCard / card.installments)}`}
                    </button>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Persistent Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-20 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <h3 className="font-display text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                  Resumo do Pedido
                </h3>

                <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 truncate">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.quantity}× · {item.variantLabel}
                        </p>
                      </div>
                      <span className="font-medium text-slate-900 tabular-nums shrink-0">
                        {formatBRL(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-200 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-slate-900">{formatBRL(subtotal)}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-slate-400" aria-hidden="true" />
                      <span>Frete segurado</span>
                    </span>
                    <span className="tabular-nums text-slate-900">
                      {shipping === 0 ? 'Grátis' : formatBRL(shipping)}
                    </span>
                  </div>

                  {paymentMethod === 'pix' && (
                    <div className="flex items-center justify-between text-blue-700 font-medium">
                      <span>Desconto PIX (5%)</span>
                      <span className="tabular-nums">- {formatBRL(pixDiscount)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <span className="font-display font-bold text-slate-900">Total</span>
                    <span className="font-display text-2xl font-bold text-blue-700 tabular-nums">
                      {formatBRL(finalTotal)}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    Ambiente criptografado com garantia oficial de 12 a 36 meses e nota fiscal emitida no CPF informado.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
