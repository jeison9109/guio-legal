import type { LucideIcon } from 'lucide-react';
import { Scale, Gavel, ShieldCheck, Handshake, Landmark, Briefcase, FileText, Building, Banknote, Users } from 'lucide-react';

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/servicios', label: 'Servicios' },
  // { href: '/blog', label: 'Blog' },
  { href: '/contacto', label: 'Contacto' },
];

interface Service {
  title: string;
  description: string;
  longDescription?: string;
  benefits?: string[];
  process?: string[];
  icon: LucideIcon;
  href: string;
}

export const SERVICES_PERSONAS: Service[] = [
  {
    title: 'Insolvencia Persona Natural',
    description: 'Renegocia tus deudas y reorganiza tus finanzas personales.',
    icon: Scale,
    href: '/servicios/insolvencia-persona-natural',
  },
  {
    title: 'Derecho Laboral',
    description: 'Defensa de tus derechos como trabajador: despidos, salarios, acoso.',
    icon: Gavel,
    href: '/servicios/derecho-laboral',
  },
  {
    title: 'Seguridad Social y Pensiones',
    description: 'Aseguramos el reconocimiento y pago justo de tu pensión.',
    icon: ShieldCheck,
    href: '/servicios/seguridad-social-pensiones',
  },
  {
    title: 'Sucesiones',
    description: 'Asesoría en la repartición de bienes y herencias.',
    icon: Handshake,
    href: '/servicios',
  },
  {
    title: 'Prescripción adquisitiva de dominio',
    description: 'Adquiere la propiedad de un bien por el paso del tiempo.',
    icon: Landmark,
    href: '/servicios',
  },
  {
    title: 'Responsabilidad Civil y Seguros',
    description: 'Reclamaciones por daños y perjuicios y conflictos con aseguradoras.',
    icon: Briefcase,
    href: '/servicios/responsabilidad-civil-seguros',
  },
  {
    title: 'Derecho Disciplinario y Responsabilidad Fiscal',
    description: 'Defensa para servidores públicos en procesos disciplinarios.',
    icon: FileText,
    href: '/servicios/derecho-disciplinario-fiscal',
  },
   {
    title: 'Divorcio Express',
    description: 'Trámite ágil y de mutuo acuerdo para disolver el matrimonio.',
    icon: Users,
    href: '/servicios/divorcio-express',
  },
];

export const SERVICES_EMPRESAS: Service[] = [
  {
    title: 'Insolvencia y Reestructuración',
    description: 'Soluciones para empresas en crisis financiera.',
    icon: Building,
    href: '/servicios/insolvencia-reestructuracion',
  },
  {
    title: 'Derecho Laboral Empresarial',
    description: 'Asesoría preventiva y defensa en conflictos laborales.',
    icon: Gavel,
    href: '/servicios/derecho-laboral-empresarial',
  },
  {
    title: 'Derecho Corporativo y Comercial',
    description: 'Constitución, contratos, fusiones y adquisiciones.',
    icon: Briefcase,
    href: '/servicios',
  },
  {
    title: 'Recaudo de Cartera Morosa',
    description: 'Gestión eficiente para el cobro de deudas.',
    icon: Banknote,
    href: '/servicios/recaudo-cartera',
  },
  {
    title: 'Derecho Administrativo Empresarial',
    description: 'Representación en licitaciones y contratos con el Estado.',
    icon: Landmark,
    href: '/servicios/derecho-administrativo',
  },
  {
    title: 'Responsabilidad Civil y Seguros Empresariales',
    description: 'Defensa y reclamaciones por daños en la operación empresarial.',
    icon: ShieldCheck,
    href: '/servicios/responsabilidad-civil-seguros-empresariales',
  },
];


export const CONTACT_INFO = {
  phones: [
    { display: '316 821 5321', number: '573168215321' },
    { display: '316 756 2247', number: '573167562247' },
  ],
  email: 'contacto@guiolegal.com',
  address: 'Oficina en Bucaramanga, Colombia',
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126633.99968864112!2d-73.1843510513903!3d7.12091936302781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e683fd34323c5bb%3A0x6271b392e93c66c6!2sBucaramanga%2C%20Santander!5e0!3m2!1sen!2sco!4v1698772398542!5m2!1sen!2sco"
};

export const SOCIAL_LINKS = {
    linkedin: "https://linkedin.com/company/guio-legal",
    instagram: "https://instagram.com/guio_legal",
    facebook: "https://facebook.com/guiolegal"
};
