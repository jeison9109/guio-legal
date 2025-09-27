import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="150" height="40" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#clip0_405_2)">
        <path d="M22.2 13.4H15.6V26.6H22.2C26.8 26.6 29 24.4 29 20C29 15.6 26.8 13.4 22.2 13.4ZM22.2 23.6H18.6V16.4H22.2C24.4 16.4 25.8 17.8 25.8 20C25.8 22.2 24.4 23.6 22.2 23.6Z" className="fill-primary" />
        <path d="M30.6 13.4H39.6V16H33.6V18.8H38.8V21.4H33.6V24H39.8V26.6H30.6V13.4Z" className="fill-primary" />
        <path d="M41.4 13.4H44.4L48.8 22L53.2 13.4H56.2L50.4 26.6H47.2L41.4 13.4Z" className="fill-primary" />
        <text x="60" y="27" fontFamily="'Playfair Display', serif" fontSize="20" className="fill-foreground font-headline">
          LEGAL
        </text>
        <rect x="0" y="10" width="8" height="20" className="fill-accent" />
      </g>
      <defs>
        <clipPath id="clip0_405_2">
          <rect width="150" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M16.1 2.5c-7.5 0-13.6 6.1-13.6 13.6s6.1 13.6 13.6 13.6c2.4 0 4.7-.6 6.7-1.8l7 2.3-2.4-6.8c1.3-2.1 2-4.6 2-7.2.1-7.5-6-13.7-13.5-13.7zm0 24.9c-2.1 0-4.1-.6-5.8-1.6l-6.2 2 1.9-6c-1.1-1.8-1.8-4-1.8-6.2.1-6.2 5.1-11.3 11.3-11.3 6.2 0 11.3 5.1 11.3 11.3s-5.1 11.3-11.3 11.3zm6.6-9.5c-.3-.2-1.8-1-2.1-1.1-.3-.1-.6-.2-.8.1-.2.3-.8 1-.9 1.1s-.3.3-.6.1c-.2-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6s.3-.4.4-.5c.1-.1.2-.3.3-.4.1-.1.1-.3 0-.5-.1-.1-.8-1.8-.9-2.5-.2-.7-.4-.6-.5-.6h-.5c-.2 0-.4.1-.7.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.1 3.2 5.1 4.5 2.1.9 2.8.9 3.5.7.8-.2 1.8-.7 2-1.4.2-.7.2-1.2.1-1.4-.1-.3-.3-.4-.6-.6z"
                fill="currentColor"
            />
        </svg>
    );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
