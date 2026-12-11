/**
 * Payment providers. Today only MANUAL is live: the student pays by QR / transfer,
 * submits the transaction reference, and an admin approves the order in /admin/orders.
 *
 * To add the PhonePe / Fonepay gateway later: implement `startPayment` for the
 * provider (create the gateway order, redirect to its pay page), add a callback
 * route at app/api/payments/<provider>/callback that verifies the signature and
 * calls `markOrderPaid(orderId, gatewayTxnId)` from lib/enroll.ts.
 */
export const paymentProviders = [
  { id: "MANUAL", name: "QR / Bank transfer", live: true },
  { id: "PHONEPE", name: "PhonePe / Fonepay QR (online)", live: false },
] as const;

export const manualPayment = {
  qrImage: process.env.NEXT_PUBLIC_PAYMENT_QR ?? "", // e.g. /img/payment-qr.png
  accountName: process.env.NEXT_PUBLIC_PAYMENT_ACCOUNT_NAME ?? "Pratik Chaudhary Academy",
  note: "Payment remarks मा आफ्नो email लेख्नुहोस्।",
};
