import { Cake, Gift, Candy } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { links } from "@/content/site";

const items = [
  { icon: Cake, title: "Bolos personalizados", text: "Do tema às cores, feito para a sua celebração." },
  { icon: Gift, title: "Kits de festa", text: "Praticidade para receber bem, sem complicação." },
  { icon: Candy, title: "Docinhos para eventos", text: "Mesas de doces para aniversários, casamentos e mais." },
];

export function SpecialOrders() {
  return (
    <section className="bg-rose-50 py-20 md:py-28" aria-labelledby="encomendas-titulo">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Encomendas especiais"
            title={<span id="encomendas-titulo">Para festas e momentos especiais</span>}
            text="Conte o que você está planejando e a nossa equipe prepara um orçamento para você."
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full rounded-[1.75rem] border border-rose-100 bg-white p-8 text-center">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-rose-100 text-rose-deep">
                    <item.icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[1.65rem] leading-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={links.whatsapp("Olá! Gostaria de solicitar um orçamento de encomenda.")} external size="lg">
            <WhatsAppIcon className="size-4" />
            Solicitar orçamento
          </Button>
          <Button href="/encomendas" variant="outline" size="lg">
            Ver encomendas
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
