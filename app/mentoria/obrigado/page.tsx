import type { Metadata } from "next";
import { ObrigadoMentoria } from "@/components/landing/ObrigadoMentoria";
import "../mentoria.css";

export const metadata: Metadata = {
  title: "Quase lá | Mentoria Do Zero aos 10k",
  description: "Estamos te levando para o WhatsApp para continuar a conversa.",
  robots: { index: false, follow: true },
};

export default function MentoriaObrigadoPage() {
  return (
    <main className="mn">
      <ObrigadoMentoria />
    </main>
  );
}
