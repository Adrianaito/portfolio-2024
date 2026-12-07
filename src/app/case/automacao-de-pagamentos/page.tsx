import type { Metadata } from "next";
import PaymentAutomationCase from "../_components/PaymentAutomationCase";
import { paymentAutomationMetadata } from "@/data/cases";

export const metadata: Metadata = paymentAutomationMetadata("pt");

export default function Page() {
  return <PaymentAutomationCase locale="pt" />;
}
