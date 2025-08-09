// Payment SDK types (fallback definitions)
export interface PaymentWidgetInstance {
  renderPaymentMethods: (config: {
    selector: string
    variantKey: string
  }, amount: number) => any
}

export interface TossPaymentsInstance {
  requestPayment: (method: string, options: {
    amount: number
    orderId: string
    orderName: string
    customerName?: string
    successUrl: string
    failUrl: string
  }) => Promise<void>
}

export declare function loadTossPayments(clientKey: string): Promise<PaymentWidgetInstance>