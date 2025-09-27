import ContactForm from '@/components/forms/ContactForm';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactoPage() {
  const baseWhatsappUrl = 'https://wa.me/';
  const predefinedMessage = 'Hola, me comunico desde la página web de GUIO LEGAL. Quiero más información.';

  return (
    <>
      <section className="section-padding bg-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Contacto</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            ¿Tienes una consulta? Estamos aquí para ayudarte. Completa el formulario o contáctanos directamente.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-card p-8 rounded-lg shadow-lg">
              <h2 className="font-headline text-3xl font-semibold mb-6">Envíanos un Mensaje</h2>
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="font-headline text-2xl font-semibold mb-4">Información de Contacto</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 mr-3 text-primary" />
                    <span>{CONTACT_INFO.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-primary" />
                    <span>{CONTACT_INFO.email}</span>
                  </div>
                   {CONTACT_INFO.phones.map(phone => (
                    <div className="flex items-center" key={phone.number}>
                      <Phone className="h-5 w-5 mr-3 text-primary" />
                      <span>{phone.display}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-headline text-2xl font-semibold mb-4">Contacto Directo por WhatsApp</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  {CONTACT_INFO.phones.map(phone => (
                     <a
                        key={phone.number}
                        href={`${baseWhatsappUrl}${phone.number}?text=${encodeURIComponent(predefinedMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        <Button variant="outline" className="w-full justify-center border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700">
                          <Phone className="mr-2 h-4 w-4" /> Contactar al {phone.display}
                        </Button>
                      </a>
                  ))}
                </div>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg h-80">
                <iframe
                    src={CONTACT_INFO.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de GUIO LEGAL"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
