import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';
import { CheckCircle, ArrowRight, Shield } from 'lucide-react';

const serviceDetails = {
  title: 'Seguridad Social y Pensiones',
  subtitle: 'Protección de tus derechos pensionales',
  description: 'Representamos a afiliados y pensionados frente a Colpensiones y fondos privados para lograr reliquidaciones, reconocimiento de semanas cotizadas y pensiones de vejez, invalidez o sobrevivencia. Cuando las entidades niegan injustamente derechos, interponemos demandas y tutelas para asegurar el cumplimiento.',
  benefits: [
    'Reliquidación de pensiones mal calculadas.',
    'Reconocimiento de semanas cotizadas no registradas.',
    'Tramitación de pensiones de vejez, invalidez y sobrevivencia.',
    'Tutelas contra negativas injustificadas de derechos.',
  ],
  process: [
    {
      step: '1. Revisión de Historia Laboral',
      description: 'Analizamos tu historia laboral y cotizaciones para identificar irregularidades o derechos no reconocidos.',
    },
    {
      step: '2. Solicitud Administrativa',
      description: 'Presentamos peticiones formales ante Colpensiones o fondos privados para el reconocimiento de derechos.',
    },
    {
      step: '3. Acciones Judiciales',
      description: 'Si es necesario, interponemos demandas ordinarias o tutelas para proteger tus derechos pensionales.',
    },
    {
      step: '4. Seguimiento y Cobro',
      description: 'Acompañamos el proceso hasta lograr el reconocimiento y pago efectivo de tu pensión.',
    },
  ],
};

const baseWhatsappUrl = 'https://wa.me/';
const predefinedMessage = 'Hola, quiero más información sobre el servicio de Seguridad Social y Pensiones.';

export default function SeguridadSocialPage() {
  return (
    <>
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <Shield className="h-16 w-16 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{serviceDetails.title}</h1>
          <p className="mt-4 text-lg opacity-80">{serviceDetails.subtitle}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-semibold">Asegura tu futuro pensional</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{serviceDetails.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-headline text-2xl font-semibold mb-6">Servicios Incluidos</h3>
              <ul className="space-y-4">
                {serviceDetails.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">¿Necesitas asesoría?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Contáctanos para proteger tus derechos pensionales y asegurar tu futuro financiero.
                  </p>
                  <a
                    href={`${baseWhatsappUrl}${CONTACT_INFO.phones[0].number}?text=${encodeURIComponent(predefinedMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      Contactar a un abogado <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-24">
            <h2 className="font-headline text-3xl font-semibold text-center mb-12">Pasos del Proceso</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {serviceDetails.process.map((item) => (
                    <Card key={item.step} className="text-center">
                        <CardHeader>
                            <CardTitle className="text-primary">{item.step.split('.')[0]}</CardTitle>
                            <p className="font-headline text-lg">{item.step.split('.')[1].trim()}</p>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}