import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <Container className="text-center">
        <SectionHeading as="h1" eyebrow="Página não encontrada" title="Ops, essa receita não está aqui" />
        <div className="mt-10">
          <Button href="/">Voltar ao início</Button>
        </div>
      </Container>
    </section>
  );
}
