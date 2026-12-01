// =====================================================================
// Conteúdo do site. Os textos vêm da planilha de respostas da academia.
// Itens marcados com TODO ainda precisam ser preenchidos.
// =====================================================================

// Número com DDI e DDD, só dígitos.
export const WHATSAPP = "5521998010627";
// TODO: endereço completo da academia
export const ENDERECO = "";

export const INSTAGRAM_USER = "gfteam_novaiguacu";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USER}/`;

const MSG = "Olá! Vim pelo site e quero agendar uma aula experimental na GFTeam Nova Iguaçu.";
export const WHATSAPP_URL = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MSG)}`
  : `https://wa.me/?text=${encodeURIComponent(MSG)}`;
export const WHATSAPP_LABEL = WHATSAPP
  ? WHATSAPP.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3")
  : "Enviar mensagem";

const MSG_FEMININA = "Olá! Vim pelo site e quero saber mais sobre o Jiu-Jitsu feminino na GFTeam Nova Iguaçu.";
export const WHATSAPP_FEMININO_URL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MSG_FEMININA)}`;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO || "GFTeam Nova Iguaçu")}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ENDERECO)}&output=embed`;

export const foto = (nome) => `imagens/fotos/${nome}.jpg`;

export const NAV = [
  { id: "sobre", label: "Sobre" },
  { id: "turmas", label: "Turmas" },
  { id: "feminino", label: "Feminino" },
  { id: "professores", label: "Professores" },
  { id: "galeria", label: "Galeria" },
  { id: "avaliacoes", label: "Avaliações" },
  { id: "contato", label: "Contato" },
];

export const HERO_STATS = [
  { valor: "2014", label: "Fundação" },
  { valor: "150+", label: "Alunos ativos" },
  { valor: "4", label: "Faixas-pretas formadas" },
  { valor: "2½ anos", label: "Idade mínima" },
];

export const HISTORIA = [
  "A história da GFTeam Nova Iguaçu começou com Matheus Dantas, filho da nossa atual CEO, Valéria Dantas. Foi através de sua trajetória nas competições oficiais das federações do Rio de Janeiro e também em competições internacionais que nasceu uma história que continuaria crescendo.",
  "A cada competição, a cada conquista e a cada treino, a GFTeam Nova Iguaçu foi se fortalecendo e criando raízes em nossa região. Vieram novos atletas, novos talentos e, principalmente, novas histórias.",
  "Ao longo dos anos, passamos a entender que o verdadeiro resultado não está apenas nas medalhas. Está na criança que ganha confiança, no jovem que encontra disciplina, no adulto que supera seus limites e em cada pessoa que descobre, dentro do tatame, que é capaz de ir além.",
  "Hoje, a GFTeam Nova Iguaçu atende crianças a partir dos 2 anos e meio, jovens e adultos, incluindo alunos com deficiência e necessidades específicas, promovendo esporte, inclusão, respeito e desenvolvimento.",
  "Nossa atuação também cresceu para além do Jiu-Jitsu, com outras modalidades e atividades voltadas ao desenvolvimento físico, técnico e pessoal.",
];

export const DIFERENCIAIS = [
  { icone: "pessoa", titulo: "Comandada por uma mulher", texto: "A professora Valéria Dantas lidera a academia e já formou a sua primeira mulher faixa-preta." },
  { icone: "coracao", titulo: "Aberta a todo mundo", texto: "Inclusive alunos com deficiência ou necessidades específicas." },
  { icone: "escudo", titulo: "Cada um no seu ritmo", texto: "Disciplina, respeito e autonomia, com atenção a cada aluno." },
  { icone: "trofeu", titulo: "Professores que competem", texto: "Pódios no Mundial, no Pan-Americano e no Sul-Americano IBJJF." },
];

// Por que o Jiu-Jitsu é importante para as mulheres.
export const FEMININO = [
  { icone: "escudo", titulo: "Defesa pessoal", texto: "Técnicas de alavanca, controle e saída de agarrões, pensadas para lidar com quem é maior ou mais forte." },
  { icone: "pessoa", titulo: "Autoconfiança", texto: "Cada técnica aprendida mostra do que você é capaz, dentro e fora do tatame." },
  { icone: "coracao", titulo: "Corpo e mente", texto: "O treino trabalha força, resistência e concentração, e é um tempo reservado para você." },
  { icone: "trofeu", titulo: "Mulheres que se apoiam", texto: "Treinar entre mulheres cria troca, incentivo e referências para continuar evoluindo." },
];

// Alunos ativos e faixas-pretas formadas já aparecem no topo (HERO_STATS).
export const NUMEROS = [
  { valor: "3x", label: "campeões consecutivos da Liga Iguaçuana" },
  { valor: "5x+", label: "Matheus líder do ranking de várias federações" },
  { valor: "120 m²", label: "de espaço, com recepção, sala de troféus e 2 banheiros" },
  { valor: "90 m²", label: "de tatame" },
];

export const PROFESSORES = [
  {
    nome: "Valéria Dantas",
    cargo: "CEO · Professora",
    img: "prof-valeria",
    alt: "Professora Valéria Dantas, faixa-preta, de kimono branco GFTeam",
    faixa: "Faixa preta 3º grau",
    tempo: "19 anos de Jiu-Jitsu",
    titulos: ["3x Pan Ams Champion IBJJF", "1x UAEJJF", "2x South American Champion IBJJF", "2x Sul-Americano IBJJF", "3x Campeã Brasileira CBJJO"],
    foco: "Foco: formar pessoas por meio do esporte, desde a primeira infância, preparando crianças, jovens e adultos para a vida dentro e fora do tatame.",
    frase: "Seja muito bem-vindo ao nosso tatame! Aqui você será acolhido, respeitado e terá seu espaço para aprender no seu tempo. Vamos juntos, passo a passo, descobrir tudo o que o Jiu-Jitsu pode transformar em você.",
  },
  {
    nome: "Matheus Dantas",
    cargo: "Professor · Atleta",
    img: "prof-matheus",
    alt: "Professor Matheus Dantas, faixa-preta, de kimono branco, fazendo sinal de positivo",
    faixa: "Faixa preta há pouco mais de 2 anos",
    tempo: "20 anos de Jiu-Jitsu",
    titulos: ["2º lugar Mundial IBJJF", "2º lugar Pan-Americano IBJJF", "Grand Slam Kids: Brasileiro, Sul-Americano e Pan no mesmo ano", "2x Brasileiro CBJJ Kids · 1x Sul-Americano · 1x Pan Kids", "Líder do ranking de várias federações (CBJJO, FJJRio) por mais de 5 vezes"],
    foco: "Foco: desenvolver pessoas através do Jiu-Jitsu e, como competidor, ajudar quem deseja evoluir também nas competições.",
    frase: "Seja muito bem-vindo à nossa família. Jiu-Jitsu é sobre paciência e perseverança. O resultado nos treinos e na vida sempre chega quando vence o processo. No tatame, somos todos parte da mesma família.",
  },
];

// Cada aba junta a descrição e os horários das turmas.
// Mantenha cada lista em ordem de horário. Hora vazia = aula com horário agendado.
export const DIAS = [
  { id: "seg", curto: "Seg", nome: "segunda" },
  { id: "ter", curto: "Ter", nome: "terça" },
  { id: "qua", curto: "Qua", nome: "quarta" },
  { id: "qui", curto: "Qui", nome: "quinta" },
  { id: "sex", curto: "Sex", nome: "sexta" },
];

export const CATEGORIAS = [
  {
    id: "kids", label: "Kids", titulo: "Jiu-Jitsu Baby e Infantil", texto: "A partir de 2 anos e meio.",
    img: "turma-baby-infantil", alt: "Turma infantil de Jiu-Jitsu sentada no tatame, crianças sorrindo de kimono branco, rosa e azul", pos: "50% 65%", inteira: true,
    horarios: [
      { hora: "18h", turma: "Jiu-Jitsu Baby · Turma 1", detalhe: "A partir de 2 anos e meio", dias: ["ter", "qui"] },
      { hora: "18h", turma: "Jiu-Jitsu Baby · Turma 2", detalhe: "A partir de 2 anos e meio", dias: ["qua", "sex"] },
      { hora: "19h", turma: "Infantil 1", detalhe: "7 a 11 anos", dias: ["seg", "qua", "sex"] },
      { hora: "", turma: "Jiu-Jitsu + Psicomotricidade", detalhe: "Horário agendado", dias: ["seg", "qua"] },
    ],
  },
  {
    id: "teen", label: "Teen", titulo: "Turma Teen", texto: "Três treinos por semana, à noite.",
    img: "turma-teen", alt: "Turma teen da GFTeam Nova Iguaçu de kimono, com faixas amarela, laranja e verde", pos: "50% 60%",
    horarios: [
      { hora: "19h", turma: "Turma Teen", detalhe: "12 a 15 anos", dias: ["sex"] },
      { hora: "20h", turma: "Turma Teen", detalhe: "12 a 15 anos", dias: ["seg", "qua"] },
    ],
  },
  {
    id: "adulto", label: "Adulto", titulo: "Jiu-Jitsu Adulto", texto: "Kimono e NoGi, de manhã, à tarde e à noite.",
    img: "turma-adulto", alt: "Turma adulta de Jiu-Jitsu reunida de kimono diante do brasão da GFTeam", pos: "50% 60%", inteira: true,
    horarios: [
      { hora: "7h", turma: "Jiu-Jitsu Adulto", detalhe: "Manhã", dias: ["seg", "qua", "sex"] },
      { hora: "16h", turma: "Jiu-Jitsu Adulto", detalhe: "Tarde", dias: ["seg", "qua", "sex"] },
      { hora: "19h", turma: "NoGi", detalhe: "Sem kimono", dias: ["qui"] },
      { hora: "21h", turma: "Kimono", detalhe: "Noite", dias: ["seg", "ter", "qua", "qui"] },
    ],
  },
  {
    id: "feminina", label: "Feminina", titulo: "Turma Feminina", texto: "Jiu-Jitsu só para mulheres.",
    img: "turma-feminina", alt: "Turma feminina de Jiu-Jitsu com a professora Valéria e alunas de várias faixas", pos: "50% 50%",
    horarios: [
      { hora: "20h", turma: "Turma Feminina", detalhe: "Noite", dias: ["ter", "qui"] },
    ],
  },
  {
    id: "outras", label: "Muay Thai e Cross Fight", titulo: "Muay Thai e Cross Fight", texto: "Muay Thai a partir de 8 anos. Cross Fight em breve.",
    img: "muay-thai", alt: "Duas alunas de Muay Thai com luvas, em posição de guarda, sorrindo na academia", pos: "50% 27%",
    horarios: [
      { hora: "8h", turma: "Muay Thai", detalhe: "A partir de 8 anos", dias: ["qua", "sex"] },
      { hora: "19h", turma: "Muay Thai", detalhe: "A partir de 8 anos", dias: ["ter"] },
      { hora: "20h", turma: "Muay Thai", detalhe: "A partir de 8 anos", dias: ["sex"] },
      { turma: "Cross Fight", detalhe: "Treino funcional", emBreve: true },
    ],
  },
];

// 6 fotos: preenchem uma grade 4x2 no computador e viram carrossel no celular.
export const GALERIA = [
  { img: "turma-nogi", alt: "Turma NoGi de rash guard preto reunida no tatame da academia" },
  { img: "aluno-kids", alt: "Aluno pequeno de kimono sorrindo sentado no tatame", pos: "50% 55%" },
  { img: "campeonato-medalhas", alt: "Aluno adulto de kimono azul e aluno criança com medalhas em um campeonato ao ar livre", pos: "50% 25%" },
  { img: "matheus-ensinando", alt: "Professor Matheus Dantas ensinando Jiu-Jitsu a um aluno pequeno, sentado no tatame", pos: "50% 40%" },
  { img: "turma-infantil-valeria", alt: "Professora Valéria com turma infantil e juvenil após o treino", pos: "50% 62%" },
  { img: "faixas-pretas", alt: "Faixas-pretas e graduados da academia reunidos no tatame", pos: "50% 64%" },
];
