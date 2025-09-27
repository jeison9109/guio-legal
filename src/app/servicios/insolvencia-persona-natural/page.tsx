import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';
import { CheckCircle, ArrowRight } from 'lucide-react';

const serviceDetails = {
  title: 'Insolvencia Persona Natural No Comerciante',
  subtitle: 'Ley 2445 de 2025 (Ejemplo)',
  description: 'Este procedimiento legal te permite reorganizar tus deudas y obtener un respiro financiero. Negocia con tus acreedores un nuevo acuerdo de pago o liquida tu patrimonio para empezar de cero, protegiendo tus bienes esenciales.',
  benefits: [
    'Suspensión de procesos ejecutivos y embargos.',
    'Protección de bienes inembargables como tu vivienda.',
    'Acuerdo de pago ajustado a tu capacidad real.',
    'Posibilidad de empezar una nueva vida financiera sin deudas.',
  ],
  process: [
    {
      step: '1. Asesoría y Documentación',
      description: 'Analizamos tu caso, te explicamos el proceso y reunimos los documentos necesarios.',
    },
    {
      step: '2. Solicitud de Insolvencia',
      description: 'Presentamos la solicitud ante un Centro de Conciliación o Notaría autorizada.',
    },
    {
      step: '3. Negociación con Acreedores',
      description: 'Te representamos en la audiencia para lograr el mejor acuerdo de pago posible.',
    },
    {
      step: '4. Cumplimiento o Liquidación',
      description: 'Se cumple el acuerdo o, si no es posible, se procede a la liquidación patrimonial.',
    },
  ],
};

const baseWhatsappUrl = 'https://wa.me/';
const predefinedMessage = 'Hola, quiero más información sobre el servicio de Insolvencia Persona Natural.';

export default function InsolvenciaPage() {
  return (
    <>
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{serviceDetails.title}</h1>
          <p className="mt-4 text-lg opacity-80">{serviceDetails.subtitle}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-semibold">Recupera tu tranquilidad financiera</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">{serviceDetails.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-headline text-2xl font-semibold mb-6">Beneficios Clave</h3>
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
                  <CardTitle className="font-headline text-2xl">¿Listo para empezar?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    No dejes que las deudas controlen tu vida. Contáctanos hoy para una asesoría personalizada y sin compromiso.
                  </p>
                  <a
                    href={`${baseWhatsappUrl}${CONTACT_INFO.phones[0].number}?text=${encodeURIComponent(predefinedMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      Hablar con un experto <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-24">
            <h2 className="font-headline text-3xl font-semibold text-center mb-12">Pasos del Proceso</h2>
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>
              {serviceDetails.process.map((item, index) => (
                <div key={item.step} className="md:grid md:grid-cols-2 md:gap-8 items-center mb-8 relative">
                  <div className={`md:text-right ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:col-start-2'}`}>
                    <h4 className="font-headline text-xl font-semibold text-primary">{item.step}</h4>
                    <p className="text-muted-foreground mt-2">{item.description}</p>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
