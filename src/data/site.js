// =====================================================================
// Conteúdo do site. Os textos vêm da planilha de respostas da academia.
// Itens marcados com TODO ainda precisam ser preenchidos.
// =====================================================================

// Número com DDI e DDD, só dígitos.
export const WHATSAPP = "5521998010627";

// Com o endereço preenchido, o mapa aparece no Contato e o "Como chegar" aponta para ele.
export const ENDERECO = "Av. Abílio Augusto Távora, 3264, Sobreloja 101 – Jardim Alvorada, Nova Iguaçu – RJ, 26265-090";
export const BAIRRO = "Jardim Alvorada, Nova Iguaçu – RJ";

// Primeira turma às 7h e última às 21h (ver CATEGORIAS).
// TODO: confirmar o horário em que a academia fecha e se abre aos sábados.
export const FUNCIONAMENTO = "Segunda a sexta · turmas das 7h às 21h";

export const INSTAGRAM_USER = "gfteam_novaiguacu";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USER}/`;

const MSG = "Olá! Vim pelo site e quero agendar uma aula experimental na GFTeam Nova Iguaçu.";
export const whatsappUrl = (mensagem = MSG) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
export const WHATSAPP_URL = whatsappUrl();
export const WHATSAPP_LABEL = WHATSAPP.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
export const WHATSAPP_FEMININO_URL = whatsappUrl("Olá! Vim pelo site e quero agendar uma aula experimental na turma feminina da GFTeam Nova Iguaçu.");

const turmaMsg = (turma) => `Olá! Vim pelo site e quero agendar uma aula experimental de ${turma} na GFTeam Nova Iguaçu.`;

// O nome da academia na busca faz o Maps abrir a ficha dela (com fotos e avaliações).
const LOCAL = `GFTeam Nova Iguaçu, ${ENDERECO || BAIRRO}`;
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCAL)}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(LOCAL)}&output=embed`;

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
  { valor: "2008", label: "Fundada em" },
  { valor: "150+", label: "Alunos ativos" },
  { valor: "4", label: "Faixas-pretas formadas" },
  { valor: "2½ anos", label: "Idade mínima" },
];

// Os dois parágrafos de abertura da seção Sobre (mesmo tamanho de letra).
export const SOBRE = [
  "Tudo começou em 2008, com um propósito que vai além de formar competidores: desenvolver pessoas pelo esporte. Desde 2012, estamos no bairro Jardim Alvorada.",
  "O resultado de verdade aparece na criança que ganha confiança, no jovem que encontra disciplina e no adulto que supera os próprios limites.",
];

export const HISTORIA = [
  "A história da GFTeam Nova Iguaçu começou com Matheus Dantas, filho da Valéria Dantas, que hoje comanda a academia. Foi competindo nas federações do Rio de Janeiro e em torneios internacionais que essa história ganhou força.",
  "A cada treino e a cada conquista, a academia criou raízes na região. Vieram novos atletas, novos talentos e, principalmente, novas histórias.",
  "Com o tempo, entendemos que o resultado não está só nas medalhas. Está em cada pessoa que descobre, no tatame, que é capaz de ir além.",
  "Hoje atendemos crianças a partir de 2 anos e meio, jovens e adultos, incluindo alunos com deficiência e necessidades específicas.",
  "Também crescemos para além do Jiu-Jitsu, com Muay Thai e outras atividades para o corpo e a mente.",
];

export const DIFERENCIAIS = [
  { icone: "pessoa", titulo: "Comandada por uma mulher", texto: "A professora Valéria Dantas lidera a academia e já formou a primeira mulher faixa-preta." },
  { icone: "coracao", titulo: "Aberta a todo mundo", texto: "Recebemos alunos com deficiência ou necessidades específicas." },
  { icone: "escudo", titulo: "Cada um no seu ritmo", texto: "Disciplina, respeito e autonomia, com atenção a cada aluno." },
  { icone: "trofeu", titulo: "Professores que competem", texto: "Pódios no Mundial, no Pan-Americano e no Sul-Americano IBJJF." },
];

// Por que o Jiu-Jitsu é importante para as mulheres.
export const FEMININO = [
  { icone: "escudo", titulo: "Defesa pessoal", texto: "Alavanca, controle e saída de agarrões para lidar com quem é maior ou mais forte." },
  { icone: "pessoa", titulo: "Autoconfiança", texto: "Cada técnica nova mostra do que você é capaz, dentro e fora do tatame." },
  { icone: "coracao", titulo: "Corpo e mente", texto: "Força, resistência e concentração num tempo só seu." },
  { icone: "trofeu", titulo: "Mulheres que se apoiam", texto: "Treinar entre mulheres dá troca, incentivo e vontade de continuar." },
];

// Alunos ativos e faixas-pretas formadas já aparecem no topo (HERO_STATS).
export const NUMEROS = [
  { valor: "3x", label: "campeões consecutivos da Liga Iguaçuana" },
  { valor: "5x+", label: "Matheus no topo do ranking de federações" },
  { valor: "120 m²", label: "de academia, com recepção, sala de troféus e 2 banheiros" },
  { valor: "90 m²", label: "de tatame" },
];

export const PROFESSORES = [
  {
    nome: "Valéria Dantas",
    cargo: "CEO · Professora",
    img: "prof-valeria",
    alt: "Professora Valéria Dantas, faixa-preta, de kimono branco GFTeam",
    faixa: "Faixa-preta 3º grau",
    tempo: "19 anos de Jiu-Jitsu",
    // TODO: confirmar se "2x campeã Sul-Americana" e "2x Sul-Americano IBJJF" são títulos diferentes
    // (na planilha um estava em inglês e o outro em português).
    titulos: ["3x campeã Pan-Americana IBJJF", "1x UAEJJF", "2x campeã Sul-Americana IBJJF", "2x Sul-Americano IBJJF", "3x campeã Brasileira CBJJO"],
    foco: "Forma pessoas pelo esporte desde a primeira infância, preparando crianças, jovens e adultos para a vida dentro e fora do tatame.",
    frase: "Seja muito bem-vindo ao nosso tatame! Aqui você será acolhido, respeitado e terá seu espaço para aprender no seu tempo. Vamos juntos, passo a passo, descobrir tudo o que o Jiu-Jitsu pode transformar em você.",
  },
  {
    nome: "Matheus Dantas",
    cargo: "Professor · Atleta",
    img: "prof-matheus",
    alt: "Professor Matheus Dantas, faixa-preta, de kimono branco, fazendo sinal de positivo",
    faixa: "Faixa-preta há mais de 2 anos",
    tempo: "20 anos de Jiu-Jitsu",
    titulos: ["2º lugar Mundial IBJJF", "2º lugar Pan-Americano IBJJF", "Grand Slam Kids: Brasileiro, Sul-Americano e Pan no mesmo ano", "2x Brasileiro CBJJ Kids · 1x Sul-Americano · 1x Pan Kids", "Mais de 5 vezes líder do ranking de federações (CBJJO, FJJRio)"],
    foco: "Desenvolve pessoas pelo Jiu-Jitsu e, como competidor, ajuda quem quer evoluir também nas competições.",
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
    id: "kids", label: "Kids", titulo: "Jiu-Jitsu Baby e Infantil", texto: "A partir de 2 anos e meio, com turmas separadas por idade.",
    mensagem: turmaMsg("Jiu-Jitsu Kids"),
    img: "turma-baby-infantil", alt: "Turma infantil de Jiu-Jitsu sentada no tatame, crianças sorrindo de kimono branco, rosa e azul", pos: "50% 65%", inteira: true,
    horarios: [
      { hora: "18h", turma: "Jiu-Jitsu Baby · Turma 1", detalhe: "A partir de 2 anos e meio", dias: ["ter", "qui"] },
      { hora: "18h", turma: "Jiu-Jitsu Baby · Turma 2", detalhe: "A partir de 2 anos e meio", dias: ["qua", "sex"] },
      { hora: "19h", turma: "Infantil 1", detalhe: "7 a 11 anos", dias: ["seg", "qua", "sex"] },
      { hora: "", turma: "Jiu-Jitsu + Psicomotricidade", detalhe: "Horário combinado pelo WhatsApp", dias: ["seg", "qua"] },
    ],
  },
  {
    id: "teen", label: "Teen", titulo: "Turma Teen", texto: "De 12 a 15 anos, três treinos por semana à noite.",
    mensagem: turmaMsg("Jiu-Jitsu Teen"),
    img: "turma-teen", alt: "Turma teen da GFTeam Nova Iguaçu de kimono, com faixas amarela, laranja e verde", pos: "50% 60%",
    horarios: [
      { hora: "19h", turma: "Turma Teen", detalhe: "12 a 15 anos", dias: ["sex"] },
      { hora: "20h", turma: "Turma Teen", detalhe: "12 a 15 anos", dias: ["seg", "qua"] },
    ],
  },
  {
    id: "adulto", label: "Adulto", titulo: "Jiu-Jitsu Adulto", texto: "Com kimono e NoGi, de manhã, à tarde e à noite.",
    mensagem: turmaMsg("Jiu-Jitsu Adulto"),
    img: "turma-adulto", alt: "Turma adulta de Jiu-Jitsu reunida de kimono diante do brasão da GFTeam", pos: "50% 60%", inteira: true,
    horarios: [
      { hora: "7h", turma: "Jiu-Jitsu Adulto", detalhe: "Manhã", dias: ["seg", "qua", "sex"] },
      { hora: "16h", turma: "Jiu-Jitsu Adulto", detalhe: "Tarde", dias: ["seg", "qua", "sex"] },
      { hora: "19h", turma: "NoGi", detalhe: "Sem kimono", dias: ["qui"] },
      { hora: "21h", turma: "Kimono", detalhe: "Noite", dias: ["seg", "ter", "qua", "qui"] },
    ],
  },
  {
    id: "feminina", label: "Feminina", titulo: "Turma Feminina", texto: "Jiu-Jitsu só para mulheres, às terças e quintas.",
    mensagem: "Olá! Vim pelo site e quero agendar uma aula experimental na turma feminina da GFTeam Nova Iguaçu.",
    img: "turma-feminina", alt: "Turma feminina de Jiu-Jitsu com a professora Valéria e alunas de várias faixas", pos: "50% 50%",
    horarios: [
      { hora: "20h", turma: "Turma Feminina", detalhe: "Noite", dias: ["ter", "qui"] },
    ],
  },
  {
    id: "outras", label: "Muay Thai e Cross Fight", titulo: "Muay Thai e Cross Fight", texto: "Muay Thai a partir de 8 anos. Cross Fight chega em breve.",
    mensagem: turmaMsg("Muay Thai"),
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
