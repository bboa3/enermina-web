import { BuildingOfficeIcon, BuildingStorefrontIcon, CalendarDaysIcon, ChatBubbleLeftRightIcon, DocumentIcon, UserGroupIcon } from "@heroicons/react/24/outline";


const DetailsSection = () => {
  const features = [
    {
      Icon: DocumentIcon,
      title: "Documentos",
      description: "Livros, Relatórios, Monografias, Jornais, Leis, Publicações, Formulários e Comunicados."
    },
    {
      Icon: UserGroupIcon,
      title: "Profissionais",
      description: "Estudantes, Graduados, Field Ready, Especialistas, Cientistas e Expatriados."
    },
    {
      Icon: BuildingOfficeIcon,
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
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <section className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-black-950 mb-8">Plataforma Única do Conteúdo Local</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ title, description, Icon }, index) => (
            <div key={index} className="bg-white p-6 text-center rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className='bg-primary-50 w-12 h-12 mx-auto mb-3 flex justify-center items-center rounded-3xl'>
                <Icon className="w-7 h-7 text-primary-700" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-3 mt-1">{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 bg-gradient-to-r from-primary-800 to-primary-950 text-white p-8 md:p-12 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-3">Academia</h2>
        <h3 className="text-xl font-semibold text-center text-primary-200 mb-8">Estratégia do Conteúdo Local</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-center">
          <div>
            <h4 className="text-2xl font-semibold mb-2 border-b-2 border-primary-400 pb-1 inline-block">Visão</h4>
            <p className="text-primary-100">Ser o ponto de convergência e veículo do conhecimento técnico e científico que orienta a gestão, desenvolvimento, digitalização e integração do conteúdo local na indústria extractiva e em Moçambique.</p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold mb-2 border-b-2 border-primary-400 pb-1 inline-block">Missão</h4>
            <p className="text-primary-100">Desenvolver e Integrar o Conteúdo Local nas cadeias de valor das indústrias de energia e minerais em Moçambique.</p>
          </div>
          <div>
            <h4 className="text-2xl font-semibold mb-2 border-b-2 border-primary-400 pb-1 inline-block">Valores</h4>
            <p className="text-primary-100">Pátria, Ciência, Trabalho e Comunidade.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center text-black-900 mb-8">Objectivos do Conteúdo Local</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { text: "Desenvolver as capacidades locais: Capital Humano, Infra-estruturas, Instalações, Materiais Manufacturados, e Desenvolvimento de Fornecedores Locais" },
            { text: "Digitalizar as operações da indústria extractiva e conteúdo local em Moçambique" },
            { text: "Fiscalizar e Reportar o Compliance das normas do Conteúdo Local" },
            { text: "Rever, acessar e aprovar os planos de conteúdo local aprovados pelas operadoras" },
            { text: "Definir as linhas-guia e o conteúdo local mínimo exigido nas cadeias de valor da indústria extractiva" },
            { text: "Elevar e Gerir o Fundo de Desenvolvimento do Conteúdo Local" },
            { text: "Estabelecimento, manutenção e operação do Sistema de Qualificação Conjunta em conjunção com outras entidades-chave da indústria" },
            { text: "Monitorar o compliance com as normas do conteúdo local pelos operadores e provedores de serviços, no âmbito de despesas gerais com a criação de emprego, e aquisição de produtos e serviços locais, e material utilizado nos projectos e operações" },
            { text: "Certificar e Autorizar o Compliance dos Projectos com as Normas do Conteúdo Local" },
            { text: "Conduzir Estudos, pesquisas, investigações, workshops e treinamentos para o desenvolvimento do conteúdo local" },
            { text: "Promover BSTEM (Business, Science, Society, Technology, Engineering and Mathematics) nas escolas Secundárias, Técnicas e Superiores em Moçambique (elevar as habilidades de negócio dos estudantes e profissionais STEM para estimular o auto-emprego)" },
            { text: "Pesquisar, Organizar e Disseminar informação essencial sobre Moçambique, energia, minerais e ambiente para elevar o conhecimento e participação do conteúdo local nos projectos de grande dimensão" },
            { text: "Organizar e Divulgar a legislação essencial para melhorar a transparência, compliance e reduzir grievances nos projectos de grande dimensão de energia e mineração em Moçambique" },
            { text: "Mapear e divulgar o potencial e oportunidades locais de energia, minerais e ambiente para atrair investimentos e estimular a participação do conteúdo local nos projectos de grande dimensão" },
            { text: "Elevar o acesso à informação essencial de energia, minerais e ambiente aos policy-makers para melhorar a formulação, implementação e fiscalização das normas" },
            { text: "Acelerar a integração do conteúdo local nas cadeias de valor dos projectos de grande dimensão de energia e mineração em Moçambique" },
            { text: "Facilitar o due diligence ou pesquisa e análise privada dos mercados de energia, minerais e ambiente (identificar a concorrência ou parcerias)" },
            { text: "Facilitar o mapeamento de oportunidades (identificar os projectos de grande dimensão, zonas económicas especiais)" },
            { text: "Orientar operações de negócio e decisões finais de investimento provendo o mapa de recursos naturais, formulários e procedimentos para licenciamento e gestão de energia, minerais e ambiente de Moçambique" },
            { text: "Facilitar a integração social de expatriados em Moçambique provendo o perfil geográfico, político, social, cultural e económico do país" },
            { text: "Orientar a fiscalização de operações e fortalecimento das normas na indústria extractiva, por via da harmonia da linguagem e informação essencial multi-sectorial (a integração de múltiplos sectores nos livros permite o acesso cruzado da informação, compreensão da linguagem por via dos conceitos, acrónimos e métricas, e domínio da matriz dos market-players)." }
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
