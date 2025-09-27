import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';
import { CheckCircle, ArrowRight, HeartHandshake } from 'lucide-react';

const serviceDetails = {
  title: 'Divorcio Express – Nueva Ley',
  subtitle: 'Disolución de mutuo acuerdo ante notaría',
  description: 'El divorcio express es la vía más rápida y económica para disolver el vínculo matrimonial cuando ambos cónyuges están de acuerdo. Nuestro equipo se encarga de todo el trámite notarial para garantizar un proceso sin complicaciones.',
  benefits: [
    'Proceso ágil que puede concluir en pocos días.',
    'Menor costo en comparación con un divorcio contencioso.',
    'Evita el desgaste emocional de un litigio largo.',
    'Totalmente confidencial y privado.',
  ],
  process: [
    {
      step: '1. Consulta y Acuerdo',
      description: 'Verificamos que ambos estén de acuerdo y definimos los términos de la disolución (bienes, hijos, etc.).',
    },
    {
      step: '2. Elaboración de Documentos',
      description: 'Redactamos el acuerdo de divorcio y preparamos todos los documentos para la notaría.',
    },
    {
      step: '3. Trámite Notarial',
      description: 'Presentamos la solicitud y gestionamos la firma de la escritura pública de divorcio.',
    },
    {
      step: '4. Registro',
      description: 'Nos encargamos de registrar el divorcio en las oficinas correspondientes para que sea legalmente válido.',
    },
  ],
};

const baseWhatsappUrl = 'https://wa.me/';
const predefinedMessage = 'Hola, quiero más información sobre el servicio de Divorcio Express.';

export default function DivorcioPage() {
  return (
    <>
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
            <HeartHandshake className="h-16 w-16 mx-auto mb-4" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{serviceDetails.title}</h1>
          <p className="mt-4 text-lg opacity-80">{serviceDetails.subtitle}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl font-semibold">Una solución rápida y amigable</h2>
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
                    Contáctanos para resolver tus dudas y dar el primer paso hacia una nueva etapa en tu vida.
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
