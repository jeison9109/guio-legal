import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';
import { CheckCircle, ArrowRight, Building } from 'lucide-react';

const serviceDetails = {
  title: 'Insolvencia y Reestructuración Empresarial',
  subtitle: 'Soluciones para empresas en crisis financiera',
  description: 'Acompañamos a pequeños comerciantes y sociedades en crisis financiera en procesos de insolvencia, reorganización de pasivos y liquidaciones. Negociamos con acreedores, suspendemos embargos y diseñamos planes de pago que permitan la continuidad de la empresa o una liquidación ordenada.',
  benefits: [
    'Suspensión de procesos ejecutivos y embargos.',
    'Negociación con acreedores para reestructurar deudas.',
    'Diseño de planes de pago viables.',
    'Protección del patrimonio empresarial esencial.',
  ],
  process: [
    {
      step: '1. Diagnóstico Financiero',
      description: 'Analizamos la situación financiera de la empresa y evaluamos las opciones de reestructuración disponibles.',
    },
    {
      step: '2. Solicitud de Insolvencia',
      description: 'Presentamos la solicitud ante la Superintendencia de Sociedades o entidad competente.',
    },
    {
      step: '3. Negociación con Acreedores',
      description: 'Representamos a la empresa en las audiencias para lograr acuerdos de reestructuración favorables.',
    },
    {
      step: '4. Implementación del Acuerdo',
      description: 'Supervisamos el cumplimiento del plan de pagos o gestionamos la liquidación ordenada si es necesario.',
    },
  ],
};

const baseWhatsappUrl = 'https://wa.me/';
const predefinedMessage = 'Hola, quiero más información sobre el servicio de Insolvencia y Reestructuración Empresarial.';

export default function InsolvenciaEmpresarialPage() {
  return (
    <>
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <Building className="h-16 w-16 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{serviceDetails.title}</h1>
          <p className="mt-4 text-lg opacity-80">{serviceDetails.subtitle}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-semibold">Salva tu empresa de la crisis</h2>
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
                  <CardTitle className="font-headline text-2xl">¿Necesitas asesoría?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Contáctanos para evaluar las opciones de reestructuración de tu empresa.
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