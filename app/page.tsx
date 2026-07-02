import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold' }}>
        Mi primer sitio en Next.js
      </h1>
      <p style={{ marginTop: '16px', color: '#666' }}>
        Hola Mundo. Soy SEO y este es el inicio de mi aplicación optimizada.
      </p>
      
      {/* ENLACE OPTIMIZADO */}
      <div style={{ marginTop: '24px' }}>
        <Link href="/blog" style={{ color: '#0070f3', textDecoration: 'underline', fontWeight: '500' }}>
          Ir al Blog de SEO →
        </Link>
      </div>
    </main>
  );
}