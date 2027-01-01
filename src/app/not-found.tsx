import { PrimaryButtonLink } from '@/components/Buttons/Primary';
import Layout from '@/components/Layout';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Página não encontrada' };

export default function NotFound() {
  return (
    <Layout>
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
        <p className="text-lg font-semibold text-primary-700">404</p>
        <h1 className="mt-2 text-3xl font-bold">Página não encontrada</h1>
        <p className="mt-4 mb-8 text-black-700">O endereço que procura não existe ou foi alterado.</p>
        <PrimaryButtonLink href="/" className="w-auto px-8">Voltar à página inicial</PrimaryButtonLink>
      </div>
    </Layout>
  );
}
