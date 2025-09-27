import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Gem, Target, Eye, Handshake } from 'lucide-react';

const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');

const values = [
  {
    icon: Gem,
    title: 'Transparencia',
    description: 'Comunicación clara y honesta en cada etapa del proceso legal.',
  },
  {
    icon: Target,
    title: 'Compromiso',
    description: 'Dedicación total para alcanzar los mejores resultados para nuestros clientes.',
  },
  {
    icon: Handshake,
    title: 'Ética',
    description: 'Actuamos con integridad y profesionalismo, respetando la confidencialidad.',
  },
  {
    icon: Eye,
    title: 'Excelencia',
    description: 'Búsqueda constante de la más alta calidad en nuestro servicio jurídico.',
  },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="section-padding bg-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Sobre GUIO LEGAL</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Conoce la historia, el propósito y los valores que nos impulsan a ser la mejor firma legal para ti.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl font-semibold mb-4">Historia y Propósito</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  GUIO LEGAL nació del deseo de crear una firma jurídica diferente en Colombia, una que combinara la excelencia técnica con un profundo sentido de servicio y humanidad. Nuestro propósito es ser verdaderos guías y aliados para nuestros clientes, ayudándolos a navegar por complejos desafíos legales con confianza y seguridad.
                </p>
                <p>
                  Creemos que el acceso a una justicia de calidad es un derecho fundamental. Por eso, nos dedicamos a defender los derechos y el patrimonio de personas y empresas con estrategias legales innovadoras y un compromiso inquebrantable.
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  data-ai-hint={aboutImage.imageHint}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              )}
            </div>
          </div>

          <div className="mt-24 grid md:grid-cols-2 gap-8 text-center">
            <Card className="p-6">
              <h3 className="font-headline text-2xl font-semibold">Misión</h3>
              <p className="mt-2 text-muted-foreground">
                Ser aliados legales de confianza, dedicados a la defensa de los derechos y el patrimonio de nuestros clientes con estrategias innovadoras y un compromiso inquebrantable.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-headline text-2xl font-semibold">Visión</h3>
              <p className="mt-2 text-muted-foreground">
                Consolidarnos como una firma líder en Colombia, reconocida por nuestra excelencia, ética y por generar resultados que transforman positivamente la vida de las personas y el futuro de las empresas.
              </p>
            </Card>
          </div>
        </div>
      </section>
      
      <section className="section-padding bg-card">
        <div className="container mx-auto text-center">
          <h2 className="font-headline text-3xl font-semibold">Nuestros Valores</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Estos son los pilares que guían cada una de nuestras acciones y decisiones.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col items-center text-center">
                <div className="bg-primary text-primary-foreground rounded-full p-4">
                  <value.icon className="h-8 w-8" />
                </div>
                <h4 className="mt-4 font-headline text-xl font-semibold">{value.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
