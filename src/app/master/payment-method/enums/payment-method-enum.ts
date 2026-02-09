export enum PaymentMethodTypeEnum {
  CREDIT_CARD = 1,
  BANK_TRANSFER = 2,
  DELIVERY_CASH = 3,
  CONVENIENCE_STORE = 4,
  PAY_PAY = 5,
  NO_PAYMENT = 9,
}

export function paymentMethodStripe(
  paymentMethodTypeId: PaymentMethodTypeEnum,
): string {
  const labels: Partial<Record<PaymentMethodTypeEnum, string>> = {
    [PaymentMethodTypeEnum.CREDIT_CARD]: 'card',
    [PaymentMethodTypeEnum.BANK_TRANSFER]: 'customer_balance',
    [PaymentMethodTypeEnum.DELIVERY_CASH]: 'delivery cash',
    [PaymentMethodTypeEnum.CONVENIENCE_STORE]: 'konbini',
    [PaymentMethodTypeEnum.PAY_PAY]: 'paypay',
    [PaymentMethodTypeEnum.NO_PAYMENT]: 'no payment',
  };
  return labels[paymentMethodTypeId] ?? '';
}

export function paymentMethodLabel(
  paymentMethodTypeId: PaymentMethodTypeEnum,
): string {
  const labels: Partial<Record<PaymentMethodTypeEnum, string>> = {
    [PaymentMethodTypeEnum.CREDIT_CARD]: 'Credit Card',
    [PaymentMethodTypeEnum.BANK_TRANSFER]: 'Bank Transfer',
    [PaymentMethodTypeEnum.DELIVERY_CASH]: 'Delivery Cash',
    [PaymentMethodTypeEnum.CONVENIENCE_STORE]: 'Convenience Store',
    [PaymentMethodTypeEnum.PAY_PAY]: 'PayPay',
    [PaymentMethodTypeEnum.NO_PAYMENT]: 'No Payment',
  };
  return labels[paymentMethodTypeId] ?? '';
}
