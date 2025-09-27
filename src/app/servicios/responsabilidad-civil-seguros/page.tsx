import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';
import { CheckCircle, ArrowRight, Car } from 'lucide-react';

const serviceDetails = {
  title: 'Responsabilidad Civil y Seguros',
  subtitle: 'Protección en accidentes y siniestros',
  description: 'Representamos en accidentes de tránsito, daños a terceros y siniestros cubiertos por aseguradoras. Gestionamos reclamaciones de pólizas y defendemos tus derechos frente a negativas injustificadas de pago, buscando siempre la indemnización justa.',
  benefits: [
    'Representación en accidentes de tránsito.',
    'Reclamación de daños a terceros.',
    'Gestión de reclamaciones de pólizas de seguros.',
    'Defensa contra negativas injustificadas de aseguradoras.',
  ],
  process: [
    {
      step: '1. Evaluación del Siniestro',
      description: 'Analizamos el accidente o daño, recopilamos evidencias y determinamos responsabilidades.',
    },
    {
      step: '2. Reclamación a la Aseguradora',
      description: 'Presentamos la reclamación formal ante la compañía de seguros con toda la documentación necesaria.',
    },
    {
      step: '3. Negociación o Demanda',
      description: 'Negociamos el monto de indemnización o, si es necesario, iniciamos proceso judicial.',
    },
    {
      step: '4. Cobro de Indemnización',
      description: 'Gestionamos el pago efectivo de la indemnización acordada o decretada judicialmente.',
    },
  ],
};

const baseWhatsappUrl = 'https://wa.me/';
const predefinedMessage = 'Hola, quiero más información sobre el servicio de Responsabilidad Civil y Seguros.';

export default function ResponsabilidadCivilPage() {
  return (
    <>
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <Car className="h-16 w-16 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{serviceDetails.title}</h1>
          <p className="mt-4 text-lg opacity-80">{serviceDetails.subtitle}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-semibold">Obtén la indemnización que mereces</h2>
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
                    Contáctanos para reclamar tus derechos en accidentes y obtener la compensación adecuada.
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