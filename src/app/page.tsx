import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { SERVICES_PERSONAS } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Scale, Gavel, ShieldCheck } from 'lucide-react';
import { TeamSection } from '@/components/layout/TeamSection';

const featuredServices = [
  SERVICES_PERSONAS.find(s => s.title === 'Insolvencia Persona Natural'),
  SERVICES_PERSONAS.find(s => s.title === 'Derecho Laboral'),
  SERVICES_PERSONAS.find(s => s.title === 'Seguridad Social y Pensiones'),
].filter(Boolean);

const testimonials = [
  {
    name: 'Ana García',
    role: 'Cliente de Insolvencia',
    quote: 'El equipo de GUIO LEGAL me guió en cada paso de mi proceso de insolvencia. Su profesionalismo y empatía me dieron la tranquilidad que necesitaba en un momento difícil.',
  },
  {
    name: 'Carlos Rodriguez',
    role: 'Empresario',
    quote: 'Gracias a su asesoría en derecho laboral, hemos optimizado nuestros contratos y prevenido conflictos. Son verdaderos aliados estratégicos.',
  },
  {
    name: 'Luisa Fernanda',
    role: 'Pensionada',
    quote: 'Lucharon por mi pensión hasta el final y ganamos. Estaré eternamente agradecida por su compromiso y excelencia.',
  },
];

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] text-primary-foreground">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg text-primary-foreground">
            GUIO LEGAL
          </h1>
          <p className="mt-4 text-lg md:text-2xl max-w-3xl font-light drop-shadow-md">
            Porque tu derecho es nuestra causa.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 animate-pulse">
            <Link href="/contacto">
              Contactar Ahora <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl text-primary font-semibold">
            Aliados legales de confianza
          </h2>
          <div className="mt-8 grid gap-12 md:grid-cols-2 max-w-4xl mx-auto text-left">
            <div>
              <h3 className="font-headline text-2xl font-semibold mb-2">Nuestra Misión</h3>
              <p className="text-muted-foreground">
                Ser aliados legales de confianza, dedicados a la defensa de los derechos y el patrimonio de nuestros clientes con estrategias innovadoras y un compromiso inquebrantable.
              </p>
            </div>
            <div>
              <h3 className="font-headline text-2xl font-semibold mb-2">Nuestra Visión</h3>
              <p className="text-muted-foreground">
                Consolidarnos como una firma líder en Colombia, reconocida por nuestra excelencia, ética y por generar resultados que transforman positivamente la vida de las personas y el futuro de las empresas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold">
            Servicios Destacados
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos soluciones jurídicas especializadas para proteger tus intereses y asegurar tu tranquilidad.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => service && (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <CardHeader>
                  <div className="mx-auto bg-primary text-primary-foreground rounded-full p-4 w-fit">
                    {index === 0 && <Scale className="w-8 h-8" />}
                    {index === 1 && <Gavel className="w-8 h-8" />}
                    {index === 2 && <ShieldCheck className="w-8 h-8" />}
                  </div>
                  <CardTitle className="font-headline text-2xl pt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{service.description.substring(0, 100)}...</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="link" className="text-primary">
                    <Link href="/servicios">
                      Conocer más <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold">
            Lo que dicen nuestros clientes
          </h2>
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full max-w-4xl mx-auto mt-12"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1 h-full">
                    <Card className="bg-background/10 border-foreground/20 text-primary-foreground h-full flex flex-col">
                      <CardContent className="p-6 flex-grow flex flex-col justify-center items-center">
                        <p className="italic">"{testimonial.quote}"</p>
                        <p className="font-bold mt-4">{testimonial.name}</p>
                        <p className="text-sm opacity-80">{testimonial.role}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/20" />
            <CarouselNext className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/20" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
