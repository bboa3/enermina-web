import ContactForm from '@/components/Contact/ContactForm';
import Layout from '@/components/Layout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fale Connosco',
  description: 'Envie a sua dúvida, sugestão ou proposta de parceria à equipa da Enermina.',
  alternates: { canonical: '/fale-connosco/' },
};

export default function ContactUsPage() {
  return (
    <Layout>
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 md:py-20">
        <ContactForm />
      </div>
    </Layout>
  );
}
