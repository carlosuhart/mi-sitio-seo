import { Metadata } from 'next';

// 1. AQUÍ DEFINES EL SEO (Metadatos nativos de Next.js)
export const metadata: Metadata = {
  title: 'Blog de SEO Técnico - Guías y Consejos',
  description: 'Aprende a optimizar aplicaciones modernas en Next.js para mejorar en Google.',
  alternates: {
    canonical: 'https://misitio.com/blog',
  },
};

// 2. AQUÍ DEFINES EL CONTENIDO VISUAL
export default function BlogPage() {
  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0070f3' }}>
        Nuestro Blog SEO
      </h1>
      <p style={{ marginTop: '16px', color: '#333' }}>
        Bienvenidos a la sección de contenidos. Esta página ya cuenta con etiquetas meta configuradas correctamente.
      </p>
    </main>
  );
}