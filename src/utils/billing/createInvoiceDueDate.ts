import { PaymentTermsType } from "@shared/types/schema";

export function createInvoiceDueDate(date: Date, paymentTerms: PaymentTermsType) {
  const days = parseInt(paymentTerms.split('_')[1])

  const dueDate = new Date(date)
  dueDate.setDate(dueDate.getDate() + days)
  return dueDate
}