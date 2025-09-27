import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';
import { CheckCircle, ArrowRight, CreditCard } from 'lucide-react';

const serviceDetails = {
  title: 'Recaudo de Cartera Morosa',
  subtitle: 'Recuperación efectiva de cartera vencida',
  description: 'Recuperamos cartera vencida de manera efectiva en el ámbito corporativo y de propiedad horizontal. Gestionamos cobros extrajudiciales y judiciales, trasladando los costos al deudor cuando es posible. Acompañamos a empresas, constructoras y conjuntos residenciales en la recuperación de sus recursos.',
  benefits: [
    'Cobro extrajudicial y judicial de cartera morosa.',
    'Traslado de costos procesales al deudor.',
    'Especialización en propiedad horizontal.',
    'Recuperación efectiva para empresas y constructoras.',
  ],
  process: [
    {
      step: '1. Análisis de Cartera',
      description: 'Evaluamos la cartera morosa, verificamos documentación y determinamos la viabilidad de cobro.',
    },
    {
      step: '2. Gestión Extrajudicial',
      description: 'Iniciamos gestiones de cobro directo con el deudor para lograr acuerdos de pago voluntarios.',
    },
    {
      step: '3. Proceso Judicial',
      description: 'Si es necesario, iniciamos procesos ejecutivos o monitorio para el cobro forzoso de la deuda.',
    },
    {
      step: '4. Recuperación y Pago',
      description: 'Gestionamos embargos y remates hasta lograr la recuperación efectiva de los recursos adeudados.',
    },
  ],
};

const baseWhatsappUrl = 'https://wa.me/';
const predefinedMessage = 'Hola, quiero más información sobre el servicio de Recaudo de Cartera Morosa.';

export default function RecaudoCarteraPage() {
  return (
    <>
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <CreditCard className="h-16 w-16 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{serviceDetails.title}</h1>
          <p className="mt-4 text-lg opacity-80">{serviceDetails.subtitle}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-semibold">Recupera lo que te deben</h2>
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
                    Contáctanos para recuperar tu cartera morosa de manera efectiva y legal.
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