import BlogTitleGeneratorForm from "@/components/forms/BlogTitleGeneratorForm";
import { BrainCircuit } from "lucide-react";

export default function BlogGeneratorPage() {
  return (
    <>
      <section className="section-padding bg-primary/10">
        <div className="container mx-auto text-center">
          <BrainCircuit className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Generador de Títulos para Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Impulsa tu estrategia de contenido. Introduce palabras clave relevantes para tu nicho legal y deja que nuestra IA genere títulos atractivos y optimizados para SEO.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-2xl">
          <BlogTitleGeneratorForm />
        </div>
      </section>
    </>
  );
}
