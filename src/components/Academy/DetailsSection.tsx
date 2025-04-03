import { BuildingOfficeIcon, BuildingStorefrontIcon, CalendarDaysIcon, ChatBubbleLeftRightIcon, DocumentIcon, UserGroupIcon } from "@heroicons/react/24/outline";


const DetailsSection = () => {
  const features = [
    {
      Icon: DocumentIcon,
      title: "Documentos",
      description: "Livros, Relatórios, Monografias, Jornais, Leis, Publicações, Formulários e Comunicados."
    },
    {
      Icon: BuildingOfficeIcon,
      title: "Profissionais",
      description: "Estudantes, Graduados, Field Ready, Especialistas, Cientistas e Expatriados."
    },
    {
      Icon: UserGroupIcon,
      title: "Empresas",
      description: "Academias, PMEs, Conteúdo Local, Instituições Públicas, Multinacionais, Organizações da Sociedade Civil."
    },
    {
      Icon: BuildingStorefrontIcon,
      title: "Oportunidades",
      description: "Concursos, Emprego, Bolsas de Estudo, Fundos, Projectos e Commodities."
    },
    {
      Icon: CalendarDaysIcon,
      title: "Eventos",
      description: "Workshops, Webinars, Conferências, Seminários, Meetups."
    },
    {
      Icon: ChatBubbleLeftRightIcon,
      title: "Messenger",
      description: "Converse em privado e partilhe ficheiros em tempo real com sua equipa, clientes, família e amigos."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0 py-12">
      <section className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-black-950 mb-8">Plataforma Única do Conteúdo Local</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ title, description, Icon }, index) => (
            <div key={index} className="bg-white p-6 text-center rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className='bg-primary-50 w-12 h-12 flex justify-center items-center rounded-3xl'>
                <Icon className="w- h-7 text-primary-700" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-3 mt-1">{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 md:p-12 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-3">Academia</h2>
        <h3 className="text-xl font-semibold text-center text-blue-200 mb-8">Estratégia do Conteúdo Local</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-center">
          <div>
            <h4 className="text-2xl font-semibold mb-2 border-b-2 border-blue-400 pb-1 inline-block">Visão</h4>
            <p className="text-blue-100">Ser o ponto de convergência e veículo do conhecimento técnico e científico que orienta a gestão, desenvolvimento, digitalização e integração do conteúdo local na indústria extractiva e em Moçambique.</p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold mb-2 border-b-2 border-blue-400 pb-1 inline-block">Missão</h4>
            <p className="text-blue-100">Desenvolver e Integrar o Conteúdo Local nas cadeias de valor das indústrias de energia e minerais em Moçambique.</p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold mb-2 border-b-2 border-blue-400 pb-1 inline-block">Valores</h4>
            <p className="text-blue-100">Pátria, Ciência, Trabalho e Comunidade.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center text-black-900 mb-8">Objectivos do Conteúdo Local</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { text: "Desenvolver a capacidade locais: Capital Humano, Infra-estruturas, Instalações, Materiais Manufacturados, e Desenvolvimento de Fornecedores Locais", cite: 20 },
            { text: "Digitalizar as operações da indústria extractiva e conteúdo local em Moçambique", cite: 21 },
            { text: "Fiscalizar e Reportar o Compliance das normas do Conteúdo Local", cite: 22 },
            { text: "Rever, acessar e aprovar os planos de conteúdo local aprovados pelas operadoras", cite: 23 },
            { text: "Definir as linhas-guia e conteúdo local mínimo exigido nas cadeias de valor da indústria extractiva", cite: 24 },
            { text: "Elevar e Gerir o Fundo de Desenvolvimento do Conteúdo Local", cite: 25 },
            { text: "Estabelecimento, manutenção e operação do Sistema de Qualificação Conjunta em conjunção com outras entidades-chave da indústria", cite: 26 },
            { text: "Monitorar o compliance com as normas do conteúdo local pelos operadores e provedores de serviços, no âmbito de despesas gerais com a criação de emprego, e aquisição de produtos e serviços locais, e material utilizado nos projectos e operações", cite: 27 },
            { text: "Certificar e Autorizar o Compliance dos Projectos com as Normas do Conteúdo Local", cite: 28 },
            { text: "Conduzir Estudos, pesquisas, investigações, workshops e treinamentos para o desenvolvimento do conteúdo local", cite: 29 },
            { text: "Promover BSTEM (Business, Science, Society, Technology, Engineering and Mathematics) nas escolas Secundárias, Técnicas e Superiores em Moçambique (elevar as habilidades de negócio dos estudantes e profissionais STEM para estimular o auto-emprego)", cite: 30 },
            { text: "Pesquisar, Organizar e Disseminar informação essencial sobre Moçambique, energia, minerais e ambiente para elevar o conhecimento e participação do conteúdo local nos projectos de grande dimensão", cite: 31 },
            { text: "Organizar e Divulgar a legislação essencial para melhorar a transparência, compliance e reduzir grievances nos projectos de grande dimensão de energia e mineração em Moçambique", cite: 32 },
            { text: "Mapear e divulgar o potencial e oportunidades locais de energia, minerais e ambiente para atrair investimentos e estimular a participação do conteúdo local nos projectos de grande dimensão", cite: 33 },
            { text: "Elevar o acesso à informação essencial de energia, minerais e ambiente aos policy-makers para melhorar a formulação, implementação e fiscalização das normas", cite: 34 },
            { text: "Acelerar a integração do conteúdo local nas cadeias valor dos projectos de grande dimensão de energia e mineração em Moçambique", cite: 35 },
            { text: "Facilitar o due diligence ou pesquisa e análise privada dos mercados de energia, minerais e ambiente (identificar a concorrência ou parcerias)", cite: 36 },
            { text: "Facilitar o mapeamento de oportunidades (identificar os projectos de grande dimensão, zonas económicas especiais)", cite: 37 },
            { text: "Orientar operações de negócio e decisões finais de investimento provendo o mapa de recursos naturais, formulários e procedimentos para licenciamento e gestão de energia, minerais e ambiente de Moçambique", cite: 38 },
            { text: "Facilitar a integração social de expatriados em Moçambique provendo o perfil geográfico, político, social, cultural e económico do país", cite: 39 },
            { text: "Orientar a fiscalização de operações e fortalecimento normas na indústria extractiva, por via da harmonia da linguagem e informação essencial multi-sectorial (a integração de múltiplos sectores nos livros permite o acesso cruzado da informação, compreensão da linguagem por via dos conceitos, acrónimos e métricas, e domínio da matriz dos market-players).", cite: 40 }
          ].map((objetivo, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-primary-600 flex items-start space-x-3">
              <span className="flex-shrink-0 h-6 w-6 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">{index + 1}</span>
              <p className="text-black-900 text-sm">{objetivo.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DetailsSection;

const PlaceholderIcon = ({ className }: { className?: string }) => (
  <svg className={`inline-block h-6 w-6 ${className}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 110-12 6 6 0 010 12z" />
  </svg>
);