// =====================================================================
// Conteúdo do site. Os textos vêm da planilha de respostas da academia.
// Itens marcados com TODO ainda precisam ser preenchidos.
// =====================================================================

// TODO: número com DDI e DDD, só dígitos. Ex.: "5521999999999"
export const WHATSAPP = "";
// TODO: endereço completo da academia
export const ENDERECO = "";

export const INSTAGRAM_USER = "gfteam_novaiguacu";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USER}/`;

const MSG = "Olá! Vim pelo site e quero agendar uma aula experimental na GFTeam Nova Iguaçu.";
export const WHATSAPP_URL = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MSG)}`
  : `https://wa.me/?text=${encodeURIComponent(MSG)}`;
export const WHATSAPP_LABEL = WHATSAPP ? `+${WHATSAPP}` : "[NÚMERO DO WHATSAPP]";

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ENDERECO || "GFTeam Nova Iguaçu")}`;
export const ENDERECO_LABEL = ENDERECO || "[ENDEREÇO COMPLETO]";

export const foto = (nome) => `imagens/fotos/${nome}.jpg`;

export const NAV = [
  { id: "historia", label: "História" },
  { id: "modalidades", label: "Modalidades" },
  { id: "diferenciais", label: "Diferenciais", mobileOnly: true },
  { id: "professores", label: "Professores" },
  { id: "horarios", label: "Horários" },
  { id: "galeria", label: "Galeria" },
  { id: "conquistas", label: "Conquistas", mobileOnly: true },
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

export const MODALIDADES = [
  { titulo: "Jiu-Jitsu Baby e Infantil", detalhe: "Baby · Infantil 1 (7 a 11 anos)", texto: "A partir de 2 anos e meio.", img: "turma-baby-infantil", alt: "Turma infantil de Jiu-Jitsu sentada no tatame, crianças sorrindo de kimono branco, rosa e azul" },
  { titulo: "Turma Teen", detalhe: "12 a 15 anos", texto: "Três treinos por semana, à noite.", img: "turma-teen", alt: "Turma teen da GFTeam Nova Iguaçu de kimono, com faixas amarela, laranja e verde" },
  { titulo: "Jiu-Jitsu Adulto", detalhe: "Kimono · NoGi · Feminina", texto: "Manhã, tarde e noite.", img: "turma-adulto", alt: "Turma adulta de Jiu-Jitsu reunida de kimono diante do brasão da GFTeam" },
  { titulo: "Muay Thai", detalhe: "A partir de 8 anos", texto: "Manhã e noite.", img: "muay-thai", alt: "Duas alunas de Muay Thai com luvas, em posição de guarda, sorrindo na academia" },
];

export const MODALIDADES_EXTRA = [
  { tag: "Feminina", titulo: "Turma Feminina", texto: "Jiu-Jitsu só para mulheres, terça e quinta às 20h." },
  { tag: "Agendada", titulo: "Jiu-Jitsu + Psicomotricidade", texto: "Segunda e quarta, com horário agendado." },
  { tag: "Funcional", titulo: "Cross Fight", texto: "Treino funcional, segunda e quarta às 9h10." },
];

export const DIFERENCIAIS = [
  { icone: "pessoa", titulo: "Comandada por uma mulher", texto: "A professora Valéria Dantas lidera a academia e formou 4 faixas-pretas, entre elas a primeira mulher faixa-preta formada por ela." },
  { icone: "coracao", titulo: "Aberta a todo mundo", texto: "Crianças a partir de 2 anos e meio, jovens, adultos e alunos com deficiência ou necessidades específicas." },
  { icone: "escudo", titulo: "Cada um no seu ritmo", texto: "Disciplina, respeito e autonomia, com atenção à individualidade de cada aluno." },
  { icone: "trofeu", titulo: "Professores que competem", texto: "Pódios no Mundial, no Pan-Americano e no Sul-Americano IBJJF. Quem quer competir tem com quem aprender." },
];

export const ESTRUTURA = [
  { valor: "120 m²", label: "de espaço" },
  { valor: "90 m²", label: "de tatame" },
  { valor: "2", label: "banheiros" },
  { valor: "+", label: "recepção e sala de troféus" },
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

export const HORARIOS = [
  { blocos: [{ titulo: "Jiu-Jitsu Adulto", publico: "Kimono, NoGi e Turma Feminina", aulas: [
    ["Manhã", "Seg, qua e sex", "7h"], ["Tarde", "Seg, qua e sex", "16h"], ["Kimono", "Seg e qua", "21h"],
    ["Turma Feminina", "Ter e qui", "20h"], ["NoGi", "Qui", "19h"], ["Kimono", "Qui", "21h"]] }] },
  { blocos: [
    { titulo: "Jiu-Jitsu Baby", publico: "A partir de 2 anos e meio", aulas: [["Turma 1", "Ter e qui", "18h"], ["Turma 2", "Qua e sex", "18h"]] },
    { titulo: "Infantil 1", publico: "7 a 11 anos", aulas: [["Noite", "Seg, qua e sex", "19h"]] },
  ] },
  { blocos: [
    { titulo: "Turma Teen", publico: "12 a 15 anos", aulas: [["Noite", "Seg e qua", "20h"], ["Noite", "Sex", "19h"]] },
    { titulo: "Jiu-Jitsu + Psicomotricidade", publico: "", aulas: [["Seg e qua", "Horário agendado", "—"]] },
  ] },
  { blocos: [{ titulo: "Muay Thai", publico: "A partir de 8 anos", aulas: [["Noite", "Ter", "19h"], ["Noite", "Sex", "20h"], ["Manhã", "Qua e sex", "8h"]] }] },
  { blocos: [{ titulo: "Cross Fight", publico: "Funcional", aulas: [["Manhã", "Seg", "9h10"], ["Manhã", "Qua", "9h10"]] }] },
];

export const GALERIA = [
  { img: "turma-nogi", alt: "Turma NoGi de rash guard preto reunida no tatame da academia", span: "w2" },
  { img: "turma-infantil-juvenil", alt: "Turma infantil e teen com faixas coloridas posando diante do brasão GFTeam", span: "h2" },
  { img: "campeonato-medalhas", alt: "Aluno adulto de kimono azul e aluno criança com medalhas em um campeonato ao ar livre", span: "h2" },
  { img: "turma-feminina", alt: "Turma feminina de Jiu-Jitsu com a professora Valéria e alunas de várias faixas", pos: "50% 62%" },
  { img: "aluno-kids", alt: "Aluno pequeno de kimono sorrindo sentado no tatame", pos: "50% 55%" },
  { img: "evento-graduacao", alt: "Alunos da GFTeam Nova Iguaçu de kimono reunidos em evento de graduação", span: "w2" },
  { img: "turma-infantil-valeria", alt: "Professora Valéria com turma infantil e juvenil após o treino", pos: "50% 62%" },
  { img: "turma-adulto-3", alt: "Alunos adultos de kimono com punho fechado diante do brasão GFTeam", pos: "50% 55%" },
  { img: "faixas-pretas", alt: "Faixas-pretas e graduados da academia reunidos no tatame", pos: "50% 58%", span: "w2" },
  { img: "treino-rola", alt: "Aluna e aluno treinando Jiu-Jitsu de kimono no tatame", span: "w2" },
];

export const CONQUISTAS = [
  { valor: "150+", label: "alunos ativos hoje" },
  { valor: "4", label: "faixas-pretas formadas, incluindo a primeira mulher faixa-preta formada pela professora Valéria" },
  { valor: "3x", label: "campeões consecutivos da Liga Iguaçuana, entre outros eventos locais" },
  { valor: "5x+", label: "Matheus líder do ranking de várias federações" },
];
