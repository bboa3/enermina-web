interface Area {
  title: string;
  text: string;
  color: string;
  /** Vértices do triângulo na roda do logótipo, com o centro em (0, 0). */
  points: string;
  offset: [number, number];
  pointsUp: boolean;
}

// Mesma ordem e cores dos triângulos do logótipo.
const left: Area[] = [
  { title: 'Documentos', text: 'Livros, monografias, relatórios, normas e formulários, reunidos num só lugar.', color: '#ee4035', points: '0,0 -50,-86.6 50,-86.6', offset: [0, -12], pointsUp: false },
  { title: 'Empresas', text: 'Dê a conhecer a sua empresa a investidores, compradores e parceiros.', color: '#f59e0b', points: '0,0 -100,0 -50,-86.6', offset: [-10.4, -6], pointsUp: true },
  { title: 'Profissionais', text: 'Apresente o seu percurso e seja encontrado por quem recruta.', color: '#a3c614', points: '0,0 -50,86.6 -100,0', offset: [-10.4, 6], pointsUp: false },
];

const right: Area[] = [
  { title: 'Eventos', text: 'Conferências, workshops, seminários e feiras em Moçambique.', color: '#263238', points: '0,0 50,-86.6 100,0', offset: [10.4, -6], pointsUp: true },
  { title: 'Oportunidades', text: 'Concursos, emprego, bolsas de estudo, fundos e projectos.', color: '#0d9f86', points: '0,0 100,0 50,86.6', offset: [10.4, 6], pointsUp: false },
  { title: 'Messenger', text: 'Converse em privado e partilhe ficheiros com a sua equipa e os seus clientes.', color: '#34c46f', points: '0,0 50,86.6 -50,86.6', offset: [0, 12], pointsUp: true },
];

const AreaList = ({ areas }: { areas: Area[] }) => (
  <ul className="space-y-9 lg:space-y-12">
    {areas.map(({ title, text, color, pointsUp }) => (
      <li key={title} className="flex items-start gap-4">
        <svg viewBox="0 0 100 87" className="mt-1.5 w-7 shrink-0" aria-hidden="true">
          <polygon points={pointsUp ? '50,0 100,87 0,87' : '0,0 100,0 50,87'} fill={color} />
        </svg>
        <div>
          <h3 className="text-xl font-semibold text-black-900">{title}</h3>
          <p className="mt-1 leading-7 text-black-700">{text}</p>
        </div>
      </li>
    ))}
  </ul>
);

const AreasSection = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-black-900 sm:text-4xl">
          Seis áreas, uma só plataforma
        </h2>

        <div className="mt-12 grid items-center gap-9 md:grid-cols-2 md:gap-12 lg:grid-cols-[1fr_20rem_1fr] lg:gap-16">
          <AreaList areas={left} />
          <svg viewBox="-115 -102 230 204" className="hidden w-full lg:block" aria-hidden="true">
            {[...left, ...right].map(({ title, color, points, offset }) => (
              <polygon key={title} points={points} fill={color} transform={`translate(${offset.join(' ')})`} />
            ))}
          </svg>
          <AreaList areas={right} />
        </div>
      </div>
    </section>
  );
};

export default AreasSection;
