import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso da plataforma Enermina.",
  alternates: { canonical: "/termos/" },
};

export default function TermsAndConditions() {
  return (
    <Layout>
      <div className="w-full h-full flex-col items-center justify-center">
        <div className="max-w-4xl p-4 pt-12 mx-auto  text-gray-900">
          <div className="text-center mb-8 border-b pb-4">
            <h1 className="text-3xl font-bold text-black-950 mb-2">ENERMINA SVP</h1>
            <h2 className="text-xl font-semibold text-gray-600 mb-4">PLATAFORMA ÚNICA DO CONTEÚDO LOCAL</h2>
            <h3 className="text-2xl font-bold text-primary-700 mb-2">TERMOS DE USO</h3>
            <p className="text-sm text-gray-500">quarta-feira, 2 de abril de 2025</p>
            <p className="text-sm text-gray-500 mt-1">Elaborado pela Enermina - Academia do Conteúdo Local</p>
            <p className="text-sm text-gray-500 mt-1">www.localcontent.org | Conectando Energias</p>
            <p className="text-xs text-gray-500 mt-2">NUIT: 400829810-NUEL: 100912414 | Cidade de Angoche, Nampula, Moçambique | Linha Verde: (+258) 846898928 | 840210169</p>
          </div>

          {/* Introduction */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Termos de Uso</h4>
            <p className="mb-3">
              Saudações Enérgicas, Vamos Conectar Energias? O uso do aplicativo Enermina - Plataforma Única do Conteúdo Local está sujeito a estes Termos de Serviço (ou "Termos"). Agradecemos a sua atenção e esperamos uso produtivo e rentável da Plataforma Única do Conteúdo Local.
            </p>
            <p className="mb-3">
              As perguntas e comentários sobre os termos e uso do aplicativo Enermina podem contactar-nos em www.localcontent.org, Linha Verde (+258) 846898928 ou acessando Menú, Termos e Condições.
            </p>
            <p className="mb-3">
              Ao usar Enermina, você concorda com os Termos estabelecidos entre você e Mozambique Energy Intelligence Limitada, empresa integralmente moçambicana com endereço na Rua de Muchelele 151, Angoche.
            </p>
            <p className="mb-3">
              A Plataforma Única do Conteúdo Local foi desenvolvida para servir de Ponto Seguro de Convergência (Integração Multi-Sectorial), Registo (Cadastro), Acesso à Informação (Relatórios, Livros, Monografias, Modelos, Normas, Publicações, Jornais, Projectos), Verificação Fiscalização (Profissionais e Empresas - Fornecedores), Comunicação Segura e Ligações Económicas (Contactos de Negócio e Eventos) e Central de Apoio Técnico (Informação Essencial, Projecto para Investidores, Chamadas, E-mail e Mensagens) do Conteúdo Local em Moçambique.
            </p>
          </section>

          {/* Enermina SVP Platform */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Enermina SVP - Plataforma Única do Conteúdo Local</h4>
            <p className="mb-3">
              Enermina SVP - Plataforma Única do Conteúdo Local é um sistema digital (android e iOS) desenvolvido pela Mozambique Energy Intelligence Limitada, para servir de Ponto Seguro de Convergência (Integração Multi-Sectorial), Registo (Cadastro), Acesso à Informação (Relatórios, Livros, Monografias, Modelos, Normas, Publicações, Jornais, Projectos), Verificação Fiscalização (Profissionais e Empresas), Comunicação (Messenger) e Ligações Económicas (Eventos) Locais em Moçambique.
            </p>
          </section>

          {/* Utilities */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Utilidades</h4>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Enermina permite acessar todos Documentos, Profissionais, Empresas, Eventos e Oportunidades de Negócios, Emprego e Carreira em Moçambique (Ponto Seguro de Convergência e Integração Multi-Sectorial).
              </li>
              <li>
                Registar (Cadastrar), Acessar e Divulgar Informação Essencial (Relatórios, Livros, Monografias, Modelos, Normas, Publicações, Jornais, Projectos), Profissionais, Eventos e Empresas Locais.
              </li>
              <li>
                Verificar e Fiscalizar Relatórios de Exercício Empresarial (Reforço do Compliance Normativo e Responsabilidade Social).
              </li>
              <li>
                Verificar a Identidade, Credenciais Académicas e Experiência dos Profissionais Locais (Simplificar o Recrutamento).
              </li>
              <li>
                Verificar a Identidade Comercial, Licenças e Experiência das Empresas Locais (Simplificar o Procurement e Contratação).
              </li>
              <li>
                Divulgar e Acessar Eventos Locais (Encontre Todas Conferências, Workshops, Festivais, Seminários e Encontros Públicos e Privados de Moçambique).
              </li>
              <li>
                Comunicação Local Privada e Instantânea (Enermina Messenger); Gerir o Perfil Profissional e Reputação Social de Empresas Locais e Globais Operando em Moçambique.
              </li>
              <li>
                Marketing e Publicidade (Enermina Status).
              </li>
              <li>
                Enermina permite Massificar e Melhorar Educação (Extensão Científica); Gerar Renda para Pesquisadores (Gestão de Conteúdo Documental). Harmonizar o Conhecimento Local (Divulgação de Informação Essencial). Melhorar a Transparência Multi-Industrial (Monitoria de Relatorios e Normas). Posicionar Empresas no Mercado Local (Perfil Empresarial). Simplificar o Procurement Local (Mapa e Directório de Empresas). Gerar Negócios e Parcerias através de Ligações Económicas. Gerar Renda para os Profissionais Locais através da Gestão da Plataforma Única do Conteúdo Local. Facilitar e Simplificar a Contratação do Conteúdo Local. Desenvolver Ligações de Carreira (Conectar Empresas aos Profissionais Locais). Gerar Relatórios de Emprego. Gerar Relatórios de Responsabilidade Social Empresarial. Gerar Negócios e Parcerias Rentáveis às Entidades Registadas. Atrair Investimento Nacional e Global. Localizar e Facilitar a Comunicação Local no Espaço Digital (Online). Facilitar Negociações e Acordos no Mercado Local. Facilitar o Desenvolvimento e Integração do Conteúdo Local e Investimento Global na Indústria Nacional.
              </li>
            </ul>
          </section>

          {/* Services Provided */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Os Serviços que Fornecemos</h4>
            <p className="mb-3">
              A nossa missão é desenvolver, digitalizar, integrar e conectar pessoas e empresas às oportunidades do mercado em Moçambique.
            </p>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Garantimos acesso ilimitado à informação do mercado local: Partilhe suas pesquisas e encontre todos documentos locais para assegurar o sucesso académico, carreira e negócios no mercado local.
              </li>
              <li>
                Colocamos você visível no mercado local: Posicione o seu perfil profissional com o poder de conectar (contactar) pessoas e empresas (usuários subscritos) para elevar o potencial de ligações científicas, profissionais e económicas no mercado local.
              </li>
              <li>
                Fornecemos acesso ilimitado às Oportunidades do mercado local: A tua experiência na Plataforma Única do Conteúdo Local é sempre ilimitada, única, inovadora e valiosa: desde recursos e oportunidades de carreira (vagas, bolsas de estudo, rede de profissionais, eventos) e negócios (concursos, fundos, commodities, rede de Empresas Locais).
              </li>
              <li>
                Asseguramos total controle e privacidade na comunicação digital: Tome total controle da sua comunicação social no Messenger encriptado para conversar, trabalhar e partilhar todos ficheiros em privada.
              </li>
            </ol>
          </section>

          {/* Subscription */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Subscrição</h4>
            <p className="mb-3">
              Alguns dos nossos produtos e serviços cobramos automaticamente no período anual na base de subscrição. Isso significa que você será cobrado em avanço (adiantado), numa base recorrente designada ciclo de cobrança. O ciclo de cobrança é geralmente anual dependendo do Plano de Subscrição por si escolhido no acto de registo. Sua subscrição será automaticamente renovada ao fim do ciclo de cobrança. Poderá cancelar a sua subscrição, mantendo seus direitos de uso do produto até terminar o período de subscrição. Ao cancelar a subscrição, terá acesso básico ao produto ou serviço, sendo necessário solicitar o Reactivar através da Linha Verde (+258) 846898928.
            </p>
            <p className="mb-3">
              Acesse www.localcontent.org, App Store, Google Play Store, e baixe o aplicativo Enermina SVP - Plataforma Única do Conteúdo Local. Conecte-se à internet e Cadastre a sua Conta com E-mail e Password. Após registar-se torne o seu perfil profissional e visível no mercado actualizando o Plano de Subscrição.
            </p>
          </section>

          {/* User Categories */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Categoria de Usuários</h4>
            <p className="mb-3">
              Profissionais Estudantes, Graduados, Técnicos e Especialistas Multi-Sectoriais; Associações Empresariais - Câmaras de Comércio, Ordens Profissionais, Sociedade Civil (organizações sem fins lucrativos); Empresas Micro, Pequenas, Médias e Grandes Empresas (Fornecedores Locais); Academia Centros de Pesquisa, Universidades, Editoras, Mídia; Multinacionais Contratadas, Sub-Contratadas, Organizações Internacionais.
            </p>
          </section>

          {/* Account */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Conta</h4>
            <p className="mb-3">
              Quando as pessoas e empresas assumem sua informação e opiniões, a nossa comunidade torna-se mais segura, transparente e responsável, por isso que é compromisso primário: Facultar para a tua conta o seu nome real, fornecer informações pessoais precisas, criar apenas uma conta (a tua conta) e utilizá-la para fins destinados, e virar partilhar o teu código, conceder acesso a outras pessoas à tua conta Enermina ou transferir a sua conta para outra pessoa (sem a nossa permissão).
            </p>
            <p className="mb-3">
              Enermina é uma ferramenta académica e negócios desenvolvida para estudantes, pesquisadores, profissionais e empresas.
            </p>
          </section>

          {/* Data Collected */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Dados Colectados</h4>
            <p className="mb-3">
              Agrupamos os usuários ou consumidores em cinco (5) grupos principais: Profissionais (Estudantes, Especialistas, Graduados, Cientistas, Expatriados), Empresas (Micro, Pequenas, Médias e Grandes Empresas, Sociedade Civil), Instituições Públicas, Multinacionais (Investidores, Organizações e Fornecedores Internacionais), Traders (Agricultura, Mineração, Energia). Destas entidades, colectamos informação pessoal (identidade, formação académica, experiência de trabalho, certificações e contactos), e comercial (informação de registo empresarial, NUIT, Perfil Empresarial, Contactos).
            </p>
          </section>

          {/* Privacy */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Privacidade</h4>
            <p className="mb-3">
              Somos de Confiança. Sabemos que ao partilhar a sua informação pessoal, profissional e de negócios connosco, confia-nos para geri-la e tratá-la com o devido rigor e cuidado. O seu conteúdo é somente utilizado para viabilizar ligações económicas, profissionais e científicas dentro do ecossistema Enermina. Todos dados e informações fornecidas ao provedor do serviço serão geridas pelo provedor do serviço. As informações fornecidas serão usadas para gerar ligações económicas locais e internacionais. As Partes não oferecerão vantagens a terceiros, e nem solicitar, prometer ou aceitar, para benefício próprio ou de outrem, ofertas com o propósito de obter julgamento favorável sobre serviços a prestar, ou produtos e equipamentos a fornecer. Cada Parte manterá estrita confidencialidade e não divulgará a terceiros qualquer informação recebida da outra Parte ou as transacções contempladas no presente Termos e Condições, incluindo a sua existência e o respectivo conteúdo.
            </p>
          </section>

          {/* Confidentiality */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Confidencialidade</h4>
            <p className="mb-3">
              Mantemos o seu conteúdo confidencial excepto e circunstâncias limitadas exigidas por lei, mas só após a Enermina, se permitida por lei, usar os seus esforços razoáveis para the notificar e conceder-lhe a oportunidade para contestar a solicitação de divulgação. Algumas Circunstâncias especiais. Se a informação se tornar pública, se for do conhecimento prévio da Enermina antes de receber de si, se for recebida por uma terceira parte sem conhecimento da ruptura da obrigação devida à si, tenha sido desenvolvida de forma independente pela Enermina sem a sua intervenção.
            </p>
          </section>

          {/* Security */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Segurança</h4>
            <p className="mb-3">
              A segurança dos dados processados pela Enermina é nossa prioridade crítica. Seguimos as regulações e melhores práticas da indústria. As pessoas e empresas só vão criar uma conta na Plataforma Única do Conteúdo Local caso se sintam seguras e protegidas. Se a Enermina tomar consciência sobre qualquer acesso para, ou aquisição, ou alteração, uso, divulgação, ou destruição de Dados Pessoais relacionados com a sua conta (Incidente de Segurança), Enermina irá tomar as medidas razoáveis para lhe notificar atempadamente. Você é responsável por gerir o que partilha com a Comunidade do Conteúdo Local.
            </p>
          </section>

          {/* Account Code */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Código da Conta</h4>
            <p className="mb-3">
              Você é responsável por escolher o código da tua conta no acto de registo e subscrição ao serviço ou produto. O código da sua conta é confidencial, não partilhe com ninguém.
            </p>
          </section>

          {/* What you cannot share */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">O que não podes partilhar?</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Pretendemos que as pessoas e empresas utilizem Enermina para se expressar e partilhar conteúdos importantes para si, e conectar-se às oportunidades do mercado local mas não à custa da segurança e do bem-estar de outras pessoas, empresas ou da integridade da nossa comunidade local.
              </li>
              <li>
                Não podes utilizar nossos Produtos e Serviços para fazer ou partilhar informação falsa, enganadora, não verificada, não detenha propriedade nem os direitos necessários para partilhar, que infra os direitos de terceiros (incluindo direitos de propriedade intelectual (como direitos de autor ou de marca comercial de outra pessoa ou a distribuição ou venda de bens pirateados ou contrafeitos), nem algo que seja ilegal na República de Moçambique, no quadro dos presentes Termos, os ou que se apliquem à tua utilização dos nossos Produtos e Serviços, ou auxilie outra pessoa ou empresa na utilização dos nossos Produtos Serviços dessa forma.
              </li>
              <li>
                Não pode carregar vírus ou código malicioso, utilizar os serviços para enviar spam ou fazer algo que possa desactivar, sobrecarregar, interferir com ou impedir o bom funcionamento, integridade, operação ou aspecto dos nossos serviços, sistemas ou Produtos. Não podes aceder nem recolher dados dos nossos Produtos, Sistemas e Serviços através de meios automatizados (sem a nossa autorização prévia) ou tentar aceder a dados aos quais não tens permissão para aceder, independentemente de essa recolha ou acesso automatizado ter sido feito enquanto tens sessão iniciada numa conta Enermina. Não podes pedir, recolher ou representar através de mandato nomes de utilizadores ou palavras-passe do Produto.
              </li>
              <li>
                Não pode vender, licenciar ou comprar quaisquer dados obtidos através de nós ou dos nossos serviços, independentemente de esses dados terem sido obtidos enquanto tens sessão iniciada numa conta do Enermina. Não podes utilizar indevidamente qualquer canal de denúncia, sinalização, contestação ou recurso, como através do envio de denúncias ou recursos fraudulentos, duplicados ou infundados. Não podes realizar acções ou tentativas para contornar ou substituir quaisquer medidas tecnológicas que a Enermina utiliza para controlar ou limitar o acesso aos nossos Produtos ou dados.
              </li>
            </ol>
          </section>

          {/* Account and Content Limitation/Suspension */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Limitação e Suspensão da Conta e Conteúdo</h4>
            <p className="mb-3">
              Se removermos conteúdos que partilhaste por infringirem os, vamos informar-te e explicar-te as opções que tens para pedir outra revisão, a menos que desrespeites de forma séria ou repetida os presentes Termos e caso isso nos possa expor, a nós ou a outras pessoas, a responsabilidades legais; prejudique a nossa comunidade de utilizadores; comprometa ou interfira com a integridade ou funcionamento de qualquer um dos nossos serviços, sistemas, produtos ou serviços; quando estejamos restringidos devido a limitações técnicas; ou quando nos seja proibido fazê-lo por motivos legais. Também podemos remover ou restringir o acesso a conteúdos, funcionalidades, serviços ou informações se determinarmos que essa acção é razoavelmente necessária para evitar ou mitigar a utilização indevida dos nossos serviços ou impactos regulamentares ou legais adversos para a Enermina.
            </p>
          </section>

          {/* Content Deletion */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Eliminação de Conteúdos</h4>
            <p className="mb-3">
              Você pode eliminar os conteúdos individuais e profissionais que partilha, publica e carrega a qualquer altura. Ademais, todos os conteúdos publicados na tua conta pessoal vão ser eliminados se eliminares a tua conta. A eliminação da conta não elimina imediatamente os conteúdos que publicaste enquanto administrador de uma Página (Empresa), ou os conteúdos que criaste coletivamente com outros utilizadores, como fotos em álbuns partilhados, que podem continuar a estar visíveis para outros membros da comunidade.
            </p>
            <p className="mb-3">
              Pode demorar até 180 dias para que os conteúdos sejam eliminados após iniciar o processo de eliminação de conta ou recebermos um pedido de eliminação de conteúdos. Enquanto o processo de eliminação desses conteúdos estiver a decorrer, estes vão deixar de estar visíveis para outros utilizadores. Depois de os conteúdos serem eliminados, podemos demorar mais 365 dias a removê-los das cópias de segurança e dos sistemas de recuperação do bunker de dados.
            </p>
          </section>

          {/* Permissions */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Permissões</h4>
            <p className="mb-3">
              Precisamos que nos concedas determinadas permissões para que te possamos fornecer com rigor e qualidade os nossos sistemas, produtos e serviços.
            </p>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Nos permite utilizar o teu nome, foto de perfil e informações sobre as tuas acções com anúncios e conteúdos patrocinados ou comerciais realizadas a Enermina.
              </li>
              <li>
                Nos permite actualizar e instalar actualizações ao software quando disponíveis.
              </li>
              <li>
                Alguns conteúdos que partilhas ou carregas, como fotos ou vídeos, podem estar protegidos por leis de propriedade intelectual. Você conserva a propriedade dos direitos de propriedade intelectual (elementos como direitos de autor ou marcas comerciais) em quaisquer conteúdos que cries e partilhes com a Enermina. Nada nos presentes Termos the retira os direitos que detém sobre os teus próprios conteúdos. Para lhe fornecermos os nossos serviços, tens de nos conceder permissões legais ("licença") para utilizarmos estes conteúdos. Isto destina-se unicamente a fins de fornecimento e melhoria dos nossos Produtos e serviços.
              </li>
              <li>
                A sua Permissão nos no concede uma licença não exclusiva, transmissível, sub-licenciável, de aplicação nacional, regional, mundial e isenta de royalties para alojar, utilizar, distribuir, modificar, executar, copiar, reproduzir ou exibir de forma pública, traduzir e criar obras derivadas dos teus conteúdos (de acordo com as tuas definições). Isto significa que, por exemplo, se partilhares uma informação, foto, documento ou oportunidade com Enermina, concedes-nos permissão para armazenar, copiar e partilhar esse conteúdo com outras pessoas (novamente, de acordo com as tuas definições), como os Produtos da Enermina ou fornecedores de serviços que suportam esses produtos e serviços. A presente licença vai terminar quando os teus conteúdos forem eliminados dos nossos sistemas.
              </li>
            </ol>
          </section>

          {/* Liability Limits */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Limites à Responsabilidade</h4>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Esforçamo-nos para fornecer os melhores Produtos possíveis e para especificar normas claras para todas as pessoas que os utilizam. No entanto, os nossos produtos são fornecidos "tal como estão" e nos limites permitidos por lei, não garantimos que sejam sempre seguros, protegidos ou isentos de erros ou que funcionem sem interrupções, atrasos ou imperfeições.
              </li>
              <li>
                Não controlamos nem dirigimos as acções ou afirmações das outras pessoas ou empresas, e nem somos responsáveis pela conduta ou por quaisquer conteúdos que partilhem (incluindo conteúdos ofensivos, inadequados, obscenos, ilegais e outros conteúdos censuráveis).
              </li>
              <li>
                Não podemos prever o aparecimento de problemas nos nossos Produtos. Portanto, a nossa responsabilidade vai ser limitada na extensão máxima permitida pela lei aplicável. Na extensão máxima permitida pela lei aplicável, em circunstância alguma vamos ser responsáveis, perante ti, por quaisquer lucros cessantes, receitas, informações ou dados, ou por danos consequentes, especiais, indiretos, exemplares, punitivos ou incidentais decorrentes de ou relacionados com os presentes Termos ou com os Produtos da Enermina (independentemente da respetiva causa e segundo qualquer teoria de responsabilidade, incluindo negligência), mesmo se tivermos recebido um aviso acerca da possibilidade desses danos.
              </li>
            </ol>
          </section>

          {/* Fees and Payment */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Taxas e Pagamento</h4>
            <p className="mb-3">
              Você concorda pagar a Mozambique Energy Intleligence (Enermina - Academia do Conteúdo Local) pela compra ou uso dos serviços (incluindo as taxas de excesso), de acordo com os termos de pagamento apresentados a si no momento da compra e essas taxas podem ser actualizadas de tempos em tempos, e os pagamentos não são reembolsáveis. Sempre que possível, será cobrado usando o meio de pagamento escolhido por si. Ao escolher pagar as taxas por cartão de crédito, garante que a informação contida nesse cartão é correcta e você reportará atempadamente a Mozambique Energy Intelligence sobre quaisquer mudanças sobre tais informações. Sempre que fizer a requisição de produto ou serviço, a nossa equipa enviará uma factura para os seus canais de contacto fornecidos. A falha de pagamento do produto ou serviço resultará na imediata suspensão da subscrição do produto ou serviço por si requisitado.
            </p>
            <p className="mb-3">
              Enermina SVP é um sistema aberto com dois (2) mecanismos de Subscrição: 1) Limitada, e 2) Profissional. A Subscrição Limitada é temporária (30 dias), e feita feita no acto de registo. Esta subscrição permite visualizar o Conteúdo Promocional, e avaliar empresas e documentos Registadas Plataforma Única do Conteúdo Local. A subscrição limitada não permite visualizar o perfil ou dados sobre o usuário. A Subscrição Profissional permite o usuário actualizar e tornar visível o perfil profissional ao mercado, criar empresa, publicar documentos, eventos e oportunidades (concursos, commodities, fundosm bolsas de estudo e emprego) locais.
            </p>
          </section>

          {/* Fees and Taxes */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Taxas e Impostos</h4>
            <p className="mb-3">
              As taxas são sua responsabilidade. Se for isento de pagar impostos, por favor envie-nos prova e nós faremos o ajuste da factura da sua conta em conformidade. Os nossos preços listados não incluem nenhuma taxa, impostos ou avaliações governamentais de nenhuma natureza como valor agregado, venda, taxa uso ou retenção, avaliáveis por quaisquer jurisdição (colectivamente "impostos"), a menos que indicado ou exigido de outra forma pela lei aplicável. Você é responsável por por pagar as taxas (impostos) associadas com a sua compra e de manter a informação financeira actualizada.
            </p>
          </section>

          {/* Price Updates */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Actualização de Preços</h4>
            <p className="mb-3">
              As actualizações de preços serão somente Efectivos no fim da subscrição vigente, e nós iremos the notificar ou informar sobre tal actualização. A Enermina poderá actualizar os preços cobrados à si pelos produtos e serviços à qualquer momento, isto posto, para Subscrição, a mudança será efectiva somente no fim da sua subscrição corrente. Se não concordar com as taxas, poderá cancelar a sua subscrição antes que tome efeito.
            </p>
          </section>

          {/* Excess Fees */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Taxas de Excessos</h4>
            <p className="mb-3">
              Toda Subscrição contém um conjunto limitado de funções e recursos. Ao exceder o uso da sua subscrição paga durante ciclo de cobrança, será cobrado uma taxa de excesso pelo uso adicional de cada função. Você concorda que as funções e recursos não utilizados não são revertidas. Os excessos não pagos por dez (10) dias após a cobrança são considerados atrasados. A falha no pagamento das taxas de excesso poderá resultar na limitação, suspensão, ou cancelamento do serviço (sujeito à legislação aplicável), o que poderá resultar na perda de seus dados associados com esse serviço sujeito à lei aplicável.
            </p>
          </section>

          {/* Commercial Entity */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Entidade Comercial</h4>
            <p className="mb-3">
              A marca, serviços, sistemas e produtos Enermina são propriedades registadas e operadas pela Mozambique Energy Intelligence Limitada (MEI LDA), entidade privada estabelecida sob as leis da República de Moçambique. A Mozambique Energy Intelligence Limitada (MEI LDA) determina os canais e contas para o pagamento de serviços. Os produtos, serviços e sistemas são pagos em metical, moeada oficial da República de Moçambique.
            </p>
          </section>

          {/* Applicable Law */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Legislação Aplicável</h4>
            <p className="mb-3">
              O presente Termos e Condições foi elaborado e será regulado ao abrigo da Lei Moçambicana. Na eventualidade de qualquer disputa, controvérsia ou reclamação emergente, as partes deverão usar todos os esforços razoáveis para resolver tais disputas através de negociações amigáveis e de boa-fé. As Partes expressamente acordam que a resolução de qualquer litígio ou disputa resultante da interpretação, aplicação ou relacionado com o presente Memorando de Entendimento será dirimido pelo Tribunal Judicial de Angoche, com expressa renúncia a qualquer outro.
            </p>
          </section>

          {/* Contacts */}
          <section className="mb-6">
            <h4 className="text-xl font-semibold mb-3 text-black-900">Contactos</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border px-4 py-2 text-left">Unidade</th>
                    <th className="border px-4 py-2 text-left">Contacto</th>
                    <th className="border px-4 py-2 text-left">Atribuições</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-4 py-2">Download</td>
                    <td className="border px-4 py-2">www.localcontent.org</td>
                    <td className="border px-4 py-2">Baixar Software (Android e iOS)</td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Comercial</td>
                    <td className="border px-4 py-2">Linha Verde (+258) 846898928</td>
                    <td className="border px-4 py-2">Pagamentos, Publicidade e Pagamentos</td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Parcerias</td>
                    <td className="border px-4 py-2">Linha Verde (+258) 846898928</td>
                    <td className="border px-4 py-2">Solitação, Gestão e Renovação de Parcerias</td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Apoio</td>
                    <td className="border px-4 py-2">Linha Verde (+258) 846898928</td>
                    <td className="border px-4 py-2">Baixar, Instalação, Registo e Uso Geral</td>
                  </tr>
                  <tr>
                    <td className="border px-4 py-2">Contas</td>
                    <td className="border px-4 py-2">Linha Verde (+258) 846898928</td>
                    <td className="border px-4 py-2">Cancelar Subscrição, Eliminar Contar</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
