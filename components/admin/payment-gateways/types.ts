export type PaymentProviderId = 'razorpay' | 'stripe' | 'payu' | 'cashfree' | 'phonepe'

export type GatewayEnvironment = 'test' | 'live'

export type PaymentMethodKey = 'upi' | 'credit_cards' | 'debit_cards' | 'net_banking' | 'wallets'

export interface PaymentMethodsConfig {
  upi: boolean
  credit_cards: boolean
  debit_cards: boolean
  net_banking: boolean
  wallets: boolean
}

export interface PaymentGatewayConfig {
  id: string
  provider: PaymentProviderId
  gatewayName: string
  keyIdPlaceholder: string
  keySecretMasked: string
  displayName: string
  description: string
  environment: GatewayEnvironment
  paymentMethods: PaymentMethodsConfig
  enabled: boolean
  isDefault: boolean
  updatedAt: string
}

export interface PaymentProviderMeta {
  id: PaymentProviderId
  name: string
  tagline: string
  description: string
  primary?: boolean
  supportedRegions: string
  keyIdLabel: string
  keyIdExample: string
  secretLabel: string
  defaultDisplayName: string
  defaultDescription: string
}

export const PAYMENT_PROVIDERS: PaymentProviderMeta[] = [
  {
    id: 'razorpay',
    name: 'Razorpay',
    tagline: 'Primary Recommended Gateway',
    description:
      'Unified payments suite for India & international clients supporting UPI, Credit/Debit Cards, Net Banking, and Wallets.',
    primary: true,
    supportedRegions: 'India & Global (100+ Currencies)',
    keyIdLabel: 'Key ID',
    keyIdExample: 'rzp_test_placeholder_key_id',
    secretLabel: 'Key Secret',
    defaultDisplayName: 'Razorpay Secure Checkout',
    defaultDescription: 'Pay securely via UPI, Credit/Debit Cards, Net Banking, or Digital Wallets.',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    tagline: 'Global Enterprise Billing',
    description:
      'International card processing, multi-currency invoicing, and milestone subscription billing for global clients.',
    supportedRegions: 'Global (135+ Currencies)',
    keyIdLabel: 'Publishable Key',
    keyIdExample: 'pk_test_placeholder_publishable',
    secretLabel: 'Secret Key',
    defaultDisplayName: 'Stripe Global Cards',
    defaultDescription: 'Pay in USD, GBP, EUR, CAD, or AUD using international cards.',
  },
  {
    id: 'payu',
    name: 'PayU',
    tagline: 'Enterprise Payment Processing',
    description:
      'High-availability checkout infrastructure with Indian bank rails, EMI options, and institutional billing support.',
    supportedRegions: 'India & Emerging Markets',
    keyIdLabel: 'Merchant Key',
    keyIdExample: 'payu_test_placeholder_key',
    secretLabel: 'Merchant Salt',
    defaultDisplayName: 'PayU Enterprise Checkout',
    defaultDescription: 'Fast checkout with Indian cards, UPI, Net Banking, and EMI plans.',
  },
  {
    id: 'cashfree',
    name: 'Cashfree',
    tagline: 'Instant Settlements & UPI',
    description:
      'Automated payment collections, instant vendor settlements, and direct UPI AutoPay workflows.',
    supportedRegions: 'India',
    keyIdLabel: 'App ID',
    keyIdExample: 'cf_test_placeholder_app_id',
    secretLabel: 'Secret Key',
    defaultDisplayName: 'Cashfree Instant Pay',
    defaultDescription: 'Instant UPI, Net Banking, and card payments with automated receipts.',
  },
  {
    id: 'phonepe',
    name: 'PhonePe',
    tagline: 'High-Conversion UPI Gateway',
    description:
      'Native UPI intent flow and digital wallet checkout optimized for rapid mobile and desktop conversions.',
    supportedRegions: 'India (INR)',
    keyIdLabel: 'Merchant ID',
    keyIdExample: 'phonepe_test_placeholder_mid',
    secretLabel: 'Salt Key',
    defaultDisplayName: 'PhonePe UPI & Cards',
    defaultDescription: 'One-tap UPI checkout via PhonePe, GPay, Paytm, and BHIM.',
  },
]

export const PAYMENT_METHOD_OPTIONS: {
  key: PaymentMethodKey
  label: string
  helper: string
}[] = [
  { key: 'upi', label: 'UPI', helper: 'GPay, PhonePe, Paytm, BHIM & QR' },
  { key: 'credit_cards', label: 'Credit Cards', helper: 'Visa, Mastercard, RuPay, Amex' },
  { key: 'debit_cards', label: 'Debit Cards', helper: 'All major domestic & international banks' },
  { key: 'net_banking', label: 'Net Banking', helper: '50+ retail & corporate Indian banks' },
  { key: 'wallets', label: 'Wallets', helper: 'Paytm, Amazon Pay, Mobikwik & Freecharge' },
]

/**
 * Sample frontend-only preview state.
 * IMPORTANT: Placeholder strings only — never store real API credentials in frontend code.
 */
export const INITIAL_SAMPLE_GATEWAYS: PaymentGatewayConfig[] = [
  {
    id: 'gw-razorpay-primary',
    provider: 'razorpay',
    gatewayName: 'Razorpay',
    keyIdPlaceholder: 'rzp_test_sample_placeholder',
    keySecretMasked: '••••••••••••••••••••••••',
    displayName: 'Razorpay Secure Checkout',
    description: 'Pay instantly via UPI, Credit/Debit Cards, Net Banking, or Wallets.',
    environment: 'test',
    paymentMethods: {
      upi: true,
      credit_cards: true,
      debit_cards: true,
      net_banking: true,
      wallets: true,
    },
    enabled: false,
    isDefault: true,
    updatedAt: 'Sample UI Config',
  },
  {
    id: 'gw-stripe-global',
    provider: 'stripe',
    gatewayName: 'Stripe Global',
    keyIdPlaceholder: 'pk_test_sample_placeholder',
    keySecretMasked: '••••••••••••••••••••••••',
    displayName: 'International Cards (USD/GBP/EUR)',
    description: 'Global multi-currency card payments for overseas project milestones.',
    environment: 'test',
    paymentMethods: {
      upi: false,
      credit_cards: true,
      debit_cards: true,
      net_banking: false,
      wallets: false,
    },
    enabled: false,
    isDefault: false,
    updatedAt: 'Sample UI Config',
  },
]
