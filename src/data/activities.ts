// Registros de encontros e eventos, exibidos na página inicial ("A LIA em movimento").
// Por enquanto as imagens são ilustrações; troque `image` pela foto real quando ela chegar
// (ex.: '/images/atividades/encontro-2027-02-16.jpg') e ajuste o `imageAlt`.

import { meeting } from './calendar';

export type Activity = {
  kind: string;
  title: string;
  description: string;
  meta: string;
  image: string;
  imageAlt: string;
};

export const activities: Activity[] = [
  {
    kind: 'Encontro semanal',
    title: 'Toda semana no laboratório',
    description:
      'É onde a liga acontece: estudo em grupo, avanço dos projetos e troca de ideias entre as equipes.',
    meta: `${meeting.weekdaysLabel} · ${meeting.time} · ${meeting.place}`,
    image: '/images/atividades/encontro-semanal.webp',
    imageAlt: 'Ilustração de um notebook com uma rede neural na tela, entre duas pessoas',
  },
  {
    kind: 'Evento',
    title: 'A liga fora da sala',
    description:
      'O próximo passo é levar a liga a eventos acadêmicos e de tecnologia, para aprender com outras pessoas e mostrar o que construímos.',
    meta: 'Em breve',
    image: '/images/atividades/evento.webp',
    imageAlt:
      'Ilustração de uma pessoa falando em um púlpito, sob um holofote, diante de uma plateia',
  },
];
