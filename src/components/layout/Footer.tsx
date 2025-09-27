import Link from 'next/link';
import { Logo, LinkedInIcon, InstagramIcon, FacebookIcon } from '@/components/icons';
import { NAV_LINKS, CONTACT_INFO, SOCIAL_LINKS, SERVICES_PERSONAS, SERVICES_EMPRESAS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Logo className="h-10 w-auto" />
            <p className="text-muted-foreground text-sm max-w-xs">
              Aliados legales de confianza, dedicados a la defensa de tus derechos y tu patrimonio.
            </p>
            <div className="flex space-x-4">
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <LinkedInIcon className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <InstagramIcon className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                <FacebookIcon className="h-6 w-6" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-headline font-semibold">Navegación</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-headline font-semibold">Servicios</h4>
            <ul className="mt-4 space-y-2">
              {SERVICES_PERSONAS.slice(0, 4).map(service => (
                <li key={service.title}>
                  <Link href={service.href} className="text-sm text-muted-foreground hover:text-primary">
                    {service.title}
                  </Link>
                </li>
              ))}
               <li>
                  <Link href="/servicios" className="text-sm text-primary hover:underline">
                    Ver más...
                  </Link>
                </li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold">Contacto</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>{CONTACT_INFO.address}</li>
              <li>{CONTACT_INFO.email}</li>
              {CONTACT_INFO.phones.map(phone => <li key={phone.number}>{phone.display}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} GUIO LEGAL. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
