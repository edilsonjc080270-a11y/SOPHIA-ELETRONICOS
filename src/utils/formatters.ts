export const PIX_DISCOUNT_RATE = 0.05;
export const FREE_SHIPPING_THRESHOLD = 499;
export const STANDARD_SHIPPING_FEE = 29.9;
export const MAX_INSTALLMENTS = 12;

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function calculatePixPrice(value: number): number {
  return Number((value * (1 - PIX_DISCOUNT_RATE)).toFixed(2));
}

export function formatCPF(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }
  return digits
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

export function formatCEP(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  return digits.replace(/(\d{5})(\d)/, '$1-$2');
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export type CardBrand = 'Visa' | 'Mastercard' | 'Elo' | 'Amex' | 'Cartão';

export function detectCardBrand(cardNumber: string): CardBrand {
  const digits = cardNumber.replace(/\D/g, '');
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(digits)) return 'Mastercard';
  if (/^(4011|4312|4389|4514|4576|5041|5066|5090|6277|6362|6363|6504|6505|6516|6550)/.test(digits)) {
    return 'Elo';
  }
  if (/^3[47]/.test(digits)) return 'Amex';
  return 'Cartão';
}

export function validateCPF(cpf: string): boolean {
  const digits = cpf.replace(/\D/g, '');
  return digits.length === 11 && !/^(\d)\1+$/.test(digits);
}

function crc16CCITT(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function formatEMVField(id: string, value: string): string {
  const length = String(value.length).padStart(2, '0');
  return `${id}${length}${value}`;
}

export function generatePixPayload(amount: number, txId: string): string {
  const merchantKey = 'pagamentos@sophiaeletronicos.com.br';
  const merchantName = 'SOPHIA ELETRONICOS';
  const merchantCity = 'SAO PAULO';
  const cleanTxId = txId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 20) || 'SOPHIA001';
  const formattedAmount = amount.toFixed(2);

  const gui = formatEMVField('00', 'br.gov.bcb.pix');
  const key = formatEMVField('01', merchantKey);
  const merchantAccountInfo = formatEMVField('26', `${gui}${key}`);

  const additionalData = formatEMVField('62', formatEMVField('05', cleanTxId));

  const payloadWithoutCRC = [
    formatEMVField('00', '01'),
    merchantAccountInfo,
    formatEMVField('52', '0000'),
    formatEMVField('53', '986'),
    formatEMVField('54', formattedAmount),
    formatEMVField('58', 'BR'),
    formatEMVField('59', merchantName),
    formatEMVField('60', merchantCity),
    additionalData,
    '6304',
  ].join('');

  return `${payloadWithoutCRC}${crc16CCITT(payloadWithoutCRC)}`;
}
