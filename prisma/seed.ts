import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export const POST_WAR_EDITION = {
  number: "#001",
  title: "A Nova Era do Mundo Bruxo — Anos Após a Batalha de Hogwarts",
  dateLabel: "Sexta-Feira • 11 de Dezembro • 2026",
  subtitle: "Edição Especial Pós-Guerra • A Nova Geração da Magia",
  priceLabel: "5 Nuques",
  weatherLabel: "Névoa Dourada sobre Hogsmeade • 14°C",
  tickerText:
    "MINISTÉRIO DA MAGIA (GESTÃO HERMIONE GRANGER): Nova geração de Aurores assume fronteiras mágicas  ✦  Expresso de Hogwarts com 50% OFF para a temporada de verão  ✦  Luna Scamander revela criaturas inéditas na Escócia  ✦  Arquivos da Batalha de Hogwarts: homenagem póstuma a Sirius Black e dossiê definitivo sobre a queda de Bellatriz Lestrange em combate",
  isCurrent: true,
  published: true,
};

export function getPostWarArticles(editionId: string) {
  return [
    {
      editionId,
      slug: "nova-era-pomo-de-ouro-e-geracao-pos-hogwarts",
      title:
        "A Nova Era dos Bruxos: Pomo Ancestral Descoberto por Harry Potter Une a Próxima Geração",
      subtitle:
        "Ministra Hermione Granger e o Chefe dos Aurores convocam Teddy Lupin, Neville Longbottom e jovens estudiosos para decifrar a herança das Relíquias",
      excerpt:
        "Anos após a vitória definitiva na Batalha de Hogwarts, uma descoberta extraordinária volta a mobilizar o mundo bruxo. Durante uma expedição de preservação em Godric's Hollow ao lado de seu afilhado Teddy Lupin, Harry Potter — hoje Chefe do Departamento de Execução das Leis da Magia — encontrou um Pomo de Ouro ancestral gravado com runas ligadas à história das Relíquias da Morte.",
      content: `Anos após a vitória definitiva na Batalha de Hogwarts, uma descoberta extraordinária volta a mobilizar o mundo bruxo. Durante uma expedição de preservação em Godric's Hollow ao lado de seu afilhado Teddy Lupin, Harry Potter — hoje Chefe do Departamento de Execução das Leis da Magia — encontrou um Pomo de Ouro ancestral gravado com runas ligadas à história das Relíquias da Morte.

Diferente dos tempos sombrios da Segunda Guerra Bruxa, o achado não representa uma ameaça das trevas, mas sim a abertura de um novo capítulo para a geração que cresceu em paz. A pedido da Ministra da Magia, Hermione Granger, uma comissão intergeracional foi formada reunindo o Professor Neville Longbottom, a naturalista Luna Scamander e jovens pesquisadores recém-formados em Hogwarts — incluindo Alvo Severo Potter, Rosa Granger-Weasley e Escórpio Malfoy.

"A história do nosso mundo não terminou na Batalha de Hogwarts; ela apenas mudou de mãos", declarou Hermione Granger na escadaria do Ministério. "Cabe agora aos novos bruxos e bruxas investigar nossa magia antiga com transparência, coragem e espírito de união."

Segundo os primeiros laudos do Departamento de Mistérios, as inscrições em ouro antigo revelam um mapa estelar encantado que aponta para antigos santuários de magia esquecida nas Terras Altas da Escócia — uma jornada que promete inaugurar a maior expedição mágica do século.

O Profeta Diário acompanhará cada descoberta desta nova geração e enviará Edições Extras pelo Correio Coruja a todos os assinantes.`,
      author: "Gina Potter & Redação Especial",
      category: "MANCHETE",
      slot: "HERO",
      imageUrl: "/media/harry-potter.gif",
      imageCaption:
        "Registro encantado: Harry Potter examina o Pomo de Ouro ancestral que inaugura uma nova jornada para a geração pós-guerra.",
      badgeText: "EXCLUSIVO • NOVA ERA",
      isAnimated: true,
      order: 1,
      published: true,
    },
    {
      editionId,
      slug: "nova-direcao-e-geracao-em-hogwarts",
      title: "Nova Direção e Nova Geração em Hogwarts",
      subtitle:
        "Com o apoio do Prof. Neville Longbottom, o novo Diretor Alastor Prewett moderniza o castelo para os herdeiros da paz bruxa",
      excerpt:
        "Após a histórica gestão de Minerva McGonagall na reconstrução pós-guerra, a Escola de Magia e Bruxaria de Hogwarts inicia um novo ciclo sob a liderança do Professor Alastor Prewett, ao lado de Neville Longbottom como Vice-Diretor e Mestre de Herbologia. Novas cadeiras de Magia Antiga e Cooperação com Criaturas Mágicas estreiam neste trimestre.",
      content: `Após a histórica gestão de Minerva McGonagall na reconstrução pós-guerra, a Escola de Magia e Bruxaria de Hogwarts inicia um novo ciclo sob a liderança do Professor Alastor Prewett, ao lado de Neville Longbottom como Vice-Diretor e Mestre de Herbologia.

A cerimônia no Salão Principal reuniu ex-alunos lendários, famílias de todas as quatro Casas e uma vibrante geração de novos bruxos que nunca precisaram temer o retorno das trevas — entre eles jovens prodígios de Grifinória, Sonserina, Corvinal e Lufa-Lufa que agora estudam lado a lado sem antigas rivalidades.

"Honramos cada bruxo que lutou por este castelo garantindo que Hogwarts continue sendo um farol de curiosidade, inclusão e excelência mágica", afirmou o Diretor Prewett sob aplausos. Neville Longbottom acrescentou que as novas estufas encantadas e a ampliação da Biblioteca de Runas receberão intercâmbios diretos com Beauxbatons e Ilvermorny.`,
      author: "Correspondente de Hogwarts",
      category: "HOGWARTS",
      slot: "FEATURED",
      imageUrl:
        "/media/tumblr_7876be44242e92b834f8b243df7659fa_d903c243_540.gif",
      imageCaption:
        "O Castelo de Hogwarts totalmente restaurado e iluminado na abertura do novo ano letivo pós-guerra.",
      badgeText: "HOGWARTS • NOVA GERAÇÃO",
      isAnimated: true,
      order: 2,
      published: true,
    },
    {
      editionId,
      slug: "bilhete-hogwarts-express-50-off",
      title: "Bilhete para Hogwarts Express",
      subtitle: "Plataforma 9¾ • Londres — Hogsmeade",
      excerpt:
        "50% de desconto na temporada comemorativa da Nova Era! Embarque na Plataforma 9¾ com direito a Sapo de Chocolate e vagão panorâmico encantado.",
      content: `Em celebração à nova geração de estudantes e viajantes do mundo bruxo, a Companhia Ferroviária Mágica anuncia 50% de desconto nos bilhetes de 1ª Classe do lendário Expresso de Hogwarts partindo da Plataforma 9¾, em King's Cross, rumo ao vilarejo de Hogsmeade.

O trajeto pelas montanhas escocesas conta com o clássico carrinho de doces renovado pela Dedosdemel e vagões panorâmicos encantados com vista limpa das auroras mágicas.

Basta apresentar este recorte encantado de O Profeta Diário no guichê da Plataforma 9¾. Corujas, sapos e gatos viajam gratuitamente!`,
      author: "Departamento de Transportes Mágicos",
      category: "ANUNCIO",
      slot: "PROMO_TICKET",
      imageUrl: "/media/icon-harry-potter.webp",
      imageCaption: "Plataforma 9¾ • Estação King's Cross",
      badgeText: "50% OFF • TEMPO LIMITADO",
      isAnimated: false,
      order: 3,
      published: true,
    },
    {
      editionId,
      slug: "banco-gringotts-alianca-pos-guerra",
      title: "Banco Gringotts & Gui Weasley",
      subtitle: "Nova aliança com duendes e finanças para jovens bruxos",
      excerpt:
        "Sob consultoria do quebrador de maldições Gui Weasley, o Banco Gringotts inaugurou uma nova fase de cooperação entre bruxos e duendes com o programa 'Finanças Mágicas para Jovens', ensinando a nova geração a proteger cofres e gerir Galeões com segurança.",
      content: `Sob consultoria especial do renomado quebrador de maldições Gui Weasley, o Banco Gringotts inaugurou uma nova fase histórica de cooperação diplomática entre bruxos e duendes após os eventos da guerra.

O recém-lançado programa "Finanças Mágicas para Jovens" oferece oficinas práticas no Beco Diagonal sobre gestão de Galeões, Sicles e Nuques, financiamento de novas lojas mágicas e proteção contra feitiços de duplicação ilegal.

Jovens empreendedores bruxos já podem solicitar cofres estudantis sem tarifas de manutenção durante todo o primeiro ano.`,
      author: "Caderno de Economia do Beco Diagonal",
      category: "BECO_DIAGONAL",
      slot: "GRID_SMALL",
      imageUrl: null,
      imageCaption: null,
      badgeText: "BECO DIAGONAL",
      isAnimated: false,
      order: 4,
      published: true,
    },
    {
      editionId,
      slug: "olivaras-e-gemialidades-weasley",
      title: "Olivaras & Gemialidades Weasley",
      subtitle: "Tradição e inovação revitalizam o novo Beco Diagonal",
      excerpt:
        "Enquanto Jorge Weasley e Rony expandem a Gemialidades Weasley com uma linha de artefatos defensivos de bolso, a lendária Loja Olivaras — agora com novos aprendizes de varinhologia — anuncia temporada especial de manutenção e polimento de varinhas.",
      content: `O Beco Diagonal vive seu período mais vibrante em décadas. Jorge Weasley — agora em parceria com Rony Weasley na expansão da Gemialidades Weasley — lançou uma coleção inédita de amuletos lúdicos e escudos de bolso inspirados em feitiços de proteção desenvolvidos após a guerra.

A poucos passos dali, a histórica Loja Olivaras (desde 382 a.C.) abriu sua temporada de verão com inspeções gratuitas de núcleos de pena de fênix, fibra de coração de dragão e pelo de unicórnio, conduzidas pela nova geração de artesãos treinados pessoalmente por Garrick Olivaras.`,
      author: "Classificados do Beco Diagonal",
      category: "BECO_DIAGONAL",
      slot: "GRID_SMALL",
      imageUrl: null,
      imageCaption: null,
      badgeText: "DESDE 382 a.C.",
      isAnimated: false,
      order: 5,
      published: true,
    },
    {
      editionId,
      slug: "festival-hogsmeade-e-novos-talentos-quadribol",
      title: "Festival de Hogsmeade & Quadribol",
      subtitle: "Tiago Sirius Potter brilha nos treinos abertos de verão",
      excerpt:
        "O Festival Anual de Verão ilumina Hogsmeade com lanternas flutuantes, torneios amistosos de feitiços e uma exibição especial de Quadribol juvenil acompanhada por Gina Potter, revelando promessas como Tiago Sirius Potter e novos batedores das quatro Casas.",
      content: `O encantador vilarejo de Hogsmeade está em plena celebração do seu Festival Anual de Verão, reunindo bruxos de toda a Europa em um clima de paz e festa.

O grande destaque esportivo foi a exibição de Quadribol juvenil narrada pela ex-artilheira das Harpias de Holyhead e hoje editora de esportes do Profeta, Gina Potter. A arquibancada vibrou com as manobras ousadas da nova geração, incluindo o jovem artilheiro Tiago Sirius Potter e talentos vindos da Irlanda e da Bulgária.

No Três Vassouras, Madame Rosmerta serve uma safra comemorativa de Cerveja Amanteigada gelada ao som ao vivo das Esquisitonas.`,
      author: "Gina Potter • Esportes & Cultura",
      category: "EVENTOS",
      slot: "GRID_SMALL",
      imageUrl: null,
      imageCaption: null,
      badgeText: "CULTURA & ESPORTES",
      isAnimated: false,
      order: 6,
      published: true,
    },
    {
      editionId,
      slug: "luna-scamander-expedicao-hogsmeade",
      title: "Luna Scamander Lidera Cobertura Mágica no Festival de Hogsmeade",
      subtitle:
        "Naturalista renomada une-se aos fotógrafos de O Profeta Diário para documentar criaturas raras nas montanhas escocesas",
      excerpt:
        "Em uma parceria inédita entre O Profeta Diário e a célebre magizoologista Luna Scamander, nossa edição especial traz registros inéditos das celebrações de Hogsmeade e das novas espécies mágicas preservadas nos bosques ao redor de Hogwarts.",
      content: `Em uma parceria histórica que surpreendeu positivamente os leitores de toda a Grã-Bretanha, a renomada magizoologista Luna Scamander (em intervalo de suas expedições ao lado de Rolf Scamander) uniu-se à equipe de fotografia encantada de O Profeta Diário para cobrir o Festival Anual de Hogsmeade.

Além de registrar o brilho das feiras artesanais e das apresentações musicais, Luna conduziu jovens bruxos em uma caminhada educativa pelas bordas da Floresta Proibida — hoje protegida por tratados de convivência com os centauros — apresentando criaturas raras que voltaram a florescer na Escócia após o fim da guerra.

Assinantes do Correio Coruja receberão um suplemento exclusivo ilustrado com fotografias em movimento desta expedição!`,
      author: "Luna Scamander • Convidada Especial",
      category: "EVENTOS",
      slot: "WIDE_FEATURE",
      imageUrl: "/media/hogsmeade-david-lee-thompson.jpg",
      imageCaption:
        "Vista panorâmica de Hogsmeade iluminada para a celebração da Nova Era Bruxa.",
      badgeText: "COBERTURA ESPECIAL",
      isAnimated: false,
      order: 7,
      published: true,
    },
    {
      editionId,
      slug: "homenagem-postuma-sirius-black",
      title: "Sirius Black",
      subtitle: "Memórias da Guerra & Legado Pós-Hogwarts",
      excerpt:
        "Inocentado definitivamente e homenageado com a Ordem de Merlim (Primeira Classe) póstuma pela gestão de Hermione Granger, Sirius Black segue inspirando os novos bruxos como símbolo eterno de lealdade e coragem.",
      content: `Em cerimônia solene no Átrio do Ministério da Magia, a Ministra Hermione Granger entregou a Harry Potter e a Teddy Lupin a medalha póstuma da Ordem de Merlim, Primeira Classe, em homenagem a Sirius Black.

Injustamente encarcerado em Azkaban por doze anos e tombado heroicamente no Departamento de Mistérios lutando ao lado da Ordem da Fênix, Sirius teve cada página de sua história oficialmente restaurada nos livros escolares de História da Magia.

"Sirius mostrou que a nossa linhagem não define quem somos — nossas escolhas sim", emocionou-se Harry Potter ao receber a honraria diante da nova geração de estudantes.`,
      author: "Arquivos Oficiais do Ministério",
      category: "DOSSIE",
      slot: "SIDEBAR_MAIN",
      imageUrl: "/media/sirus.jpeg",
      imageCaption: "Sirius Black — Homenagem Póstuma da Ordem de Merlim",
      badgeText: "ORDEM DE MERLIM • IN MEMORIAM",
      isAnimated: false,
      order: 8,
      published: true,
    },
    {
      editionId,
      slug: "legado-transformado-familia-black-teddy-lupin",
      title: "O Novo Capítulo da Casa dos Black",
      subtitle: "De reduto sombrio a memorial da Ordem da Fênix",
      excerpt:
        "A antiga residência no Largo Grimmauld nº 12 deixou para trás séculos de preconceito de sangue puro. Hoje, sob a guarda das novas gerações ligadas a Andrômeda Tonks e Teddy Lupin, a memória da família simboliza superação e reconciliação no mundo bruxo.",
      content: `Por séculos, a Nobre e Antiga Casa dos Black simbolizou a obsessão pela pureza de sangue no mundo bruxo. No entanto, na era pós-Harry Potter, o destino da linhagem foi transformado pelas mãos daqueles que ousaram desafiar o passado.

Com o apoio de Andrômeda Tonks — avó de Teddy Lupin — e da família Potter, os antigos acervos do Largo Grimmauld nº 12 foram abertos a historiadores da paz para educar os jovens bruxos sobre os perigos do preconceito e homenagear heróis como Sirius Black, Ninfadora Tonks e Remo Lupin.`,
      author: "Instituto de História Mágica Pós-Guerra",
      category: "DOSSIE",
      slot: "SIDEBAR_ITEM",
      imageUrl: null,
      imageCaption: null,
      badgeText: "HISTÓRIA VIVA",
      isAnimated: false,
      order: 9,
      published: true,
    },
    {
      editionId,
      slug: "queda-bellatriz-lestrange-em-combate",
      title: "A Queda de Bellatriz Lestrange",
      subtitle: "Morta em combate na Batalha de Hogwarts",
      excerpt:
        "Encerrando anos de terror como a mais implacável tenente de Voldemort, Bellatriz Lestrange morreu em combate no Salão Principal de Hogwarts, derrotada em um duelo histórico por Molly Weasley em defesa de sua filha Gina.",
      content: `Nenhuma crônica da era pós-guerra estaria completa sem registrar o fim definitivo de Bellatriz Lestrange — a mais temida Comensal da Morte de sua geração.

Durante o clímax da Batalha de Hogwarts, no coração do Salão Principal, Bellatriz encontrou sua derrota final em combate direto contra Molly Weasley, que a enfrentou sem hesitar após a bruxa das trevas tentar atingir Gina Weasley. Com sua morte em combate, encerrou-se um dos capítulos mais sombrios da história mágica britânica.

Seus antigos cartazes de fuga foram oficialmente recolhidos e selados no Arquivo Histórico dos Aurores como registro documental de uma era que nunca mais retornará.`,
      author: "Departamento de Execução das Leis da Magia",
      category: "DOSSIE",
      slot: "SIDEBAR_ITEM",
      imageUrl: null,
      imageCaption: null,
      badgeText: "CRÔNICA HISTÓRICA",
      isAnimated: false,
      order: 10,
      published: true,
    },
    {
      editionId,
      slug: "arquivo-guerra-bellatriz-morta-em-combate",
      title: "BELLATRIZ LESTRANGE",
      subtitle: "Arquivo Encerrado • Batalha de Hogwarts",
      excerpt:
        "Registro fotográfico encantado preservado nos arquivos selados dos Aurores. Caso encerrado permanentemente após sua morte em combate contra Molly Weasley no Salão Principal.",
      content: `DOSSIÊ OFICIAL DO ESCRITÓRIO DOS AURORES — STATUS: ENCERRADO DEFINITIVAMENTE.

Nome: Bellatriz Black Lestrange (antiga prisioneira Azkaban Nº 390).
Desfecho oficial: Morta em combate durante a Batalha de Hogwarts (2 de maio de 1998), derrotada em duelo legítimo por Molly Weasley no Salão Principal.

Este retrato encantado permanece preservado nos arquivos históricos de O Profeta Diário e do Ministério da Magia exclusivamente para fins de memória histórica, relembrando às novas gerações de bruxos o valor da coragem que trouxe a paz ao mundo mágico.`,
      author: "Arquivo Histórico dos Aurores",
      category: "MINISTERIO",
      slot: "SIDEBAR_WANTED",
      imageUrl: "/media/bellalestrange.gif",
      imageCaption:
        "ARQUIVO HISTÓRICO DOS AURORES — CASO ENCERRADO NA BATALHA DE HOGWARTS",
      badgeText: "MORTA EM COMBATE • CASO ENCERRADO",
      isAnimated: true,
      order: 11,
      published: true,
    },
    // === BOLETIM DAS 4 CASAS DE HOGWARTS (NOVA ERA) ===
    {
      editionId,
      slug: "grifinoria-tiago-sirius-quadribol-torre",
      title: "Tiago Sirius Potter Lidera Treinos da Grifinória com Manobra Inédita",
      subtitle: "Torre da Grifinória comemora favoritismo na abertura da Taça de Quadribol",
      excerpt:
        "Sob o olhar atento da ex-artilheira Gina Potter, o time da Grifinória surpreendeu Hogwarts com uma formação aérea de alta velocidade liderada por Tiago Sirius Potter, reacendendo o espírito destemido da Torre.",
      content: `A Torre da Grifinória amanheceu em festa após o treino aberto de Quadribol que revelou a nova formação ofensiva da Casa para a temporada da Nova Era.

Liderado por Tiago Sirius Potter, o esquadrão escarlate e dourado apresentou uma manobra sincronizada batizada pelos colegas de "Voo do Grifo", combinando velocidade de fogo com passes quase telepáticos entre os artilheiros.

"Coragem não é voar sem medo, é confiar em cada companheiro da sua Casa", afirmou o capitão grifinório sob aplausos no campo encantado de Hogwarts.`,
      author: "Correspondente da Torre da Grifinória",
      category: "GRIFINORIA",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "GRIFINÓRIA • QUADRIBOL",
      isAnimated: false,
      order: 12,
      published: true,
    },
    {
      editionId,
      slug: "grifinoria-sala-estudos-espada-godric",
      title: "Espada de Godric Gryffindor Inspira Nova Ala de Defesa Mágica",
      subtitle: "Jovens grifinórios organizam clube de duelos cooperativos no castelo",
      excerpt:
        "Inspirados pela coragem demonstrada por Neville Longbottom na Batalha de Hogwarts, estudantes da Grifinória inauguraram um núcleo aberto de feitiços defensivos voltado para calouros das quatro Casas.",
      content: `Inspirados pelo momento lendário em que Neville Longbottom empunhou a Espada de Godric Gryffindor na Batalha de Hogwarts, monitores da Grifinória criaram um clube semanal de feitiços defensivos no terceiro andar.

Diferente das antigas rivalidades do século passado, a iniciativa convida calouros de todas as Casas a praticarem o Feitiço do Patrono e encantamentos de escudo sob supervisão dos professores.`,
      author: "Crônicas da Grifinória",
      category: "GRIFINORIA",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "GRIFINÓRIA • LEGADO",
      isAnimated: false,
      order: 13,
      published: true,
    },
    {
      editionId,
      slug: "sonserina-escorpio-alvo-clube-pocoes",
      title: "Escórpio Malfoy e Alvo Potter Inauguram Clube de Poções Avançadas",
      subtitle: "Nova geração da Sonserina redefine ambição com ciência mágica e amizade",
      excerpt:
        "Nas masmorras iluminadas pelo brilho esmeralda do Lago Negro, Escórpio Malfoy e Alvo Severo Potter lideram um laboratório de alquimia moderna focado em antídotos raros e poções curativas para o St. Mungus.",
      content: `Uma nova e brilhante geração está reescrevendo a fama da Sonserina em Hogwarts. Liderados por Escórpio Malfoy e Alvo Severo Potter, jovens sonserinos inauguraram o Clube de Poções e Alquimia Aplicada em parceria com curandeiros do Hospital St. Mungus.

Entre os primeiros sucessos do grupo está uma fórmula aprimorada de Poção Calmante sem efeitos colaterais, elogiada publicamente pelo próprio Professor Horácio Slughorn em visita especial ao castelo.

"Ambição e astúcia alcançam sua verdadeira grandeza quando usadas para construir o futuro", comentou Escórpio diante dos caldeirões de prata.`,
      author: "Correspondente das Masmorras",
      category: "SONSERINA",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "SONSERINA • ALQUIMIA",
      isAnimated: false,
      order: 14,
      published: true,
    },
    {
      editionId,
      slug: "sonserina-observatorio-lago-negro",
      title: "Janela Encantada do Lago Negro Revela Santuário dos Sereianos",
      subtitle: "Sala Comunal da Sonserina ganha projeto de diplomacia subaquática",
      excerpt:
        "Um feitiço de tradução aquática desenvolvido por alunos do 6º ano da Sonserina permitiu diálogos pacíficos inéditos com o povo sereiano do Lago Negro diretamente das janelas esmeraldas da sala comunal.",
      content: `As icônicas janelas submersas da Sala Comunal da Sonserina tornaram-se o centro de uma descoberta fascinante: com um encanto acústico de tradução de sereiano criado por estudantes do 6º ano, a Casa estabeleceu um canal de intercâmbio cultural com a colônia do Lago Negro.

A Ministra da Magia Hermione Granger elogiou o projeto como exemplo brilhante de diplomacia mágica liderada por estudantes.`,
      author: "Diário do Lago Negro",
      category: "SONSERINA",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "SONSERINA • LAGO NEGRO",
      isAnimated: false,
      order: 15,
      published: true,
    },
    {
      editionId,
      slug: "corvinal-observatorio-luna-scamander",
      title: "Torre de Corvinal Estreia Mapa Estelar Doado por Luna Scamander",
      subtitle: "Planisfério encantado flutua sob o teto azul-safira da sala comunal",
      excerpt:
        "Ex-aluna ilustre da Casa, Luna Scamander presenteou a Torre de Corvinal com um planisfério celestial vivo que acompanha constelações mágicas e auxilia pesquisas sobre o Pomo de Ouro ancestral.",
      content: `A Torre de Corvinal ganhou um novo tesouro digno da sabedoria de Rowena Ravenclaw. Em visita emocionada à sua antiga Casa, Luna Scamander instalou um mapa estelar tridimensional que gira suavemente em bronze e safira no centro da sala comunal.

Estudantes de Astronomia e Runas Antigas já utilizam o artefato para cruzar as inscrições do Pomo de Ouro descoberto por Harry Potter com antigas rotas celestiais da Escócia.`,
      author: "Correspondente da Torre de Corvinal",
      category: "CORVINAL",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "CORVINAL • ASTRONOMIA",
      isAnimated: false,
      order: 16,
      published: true,
    },
    {
      editionId,
      slug: "corvinal-enigma-aguia-de-bronze",
      title: "Desafio Anual da Águia de Bronze Encanta Jovens Inventores",
      subtitle: "Feitiços de memória criativa e livros flutuantes dominam a mostra da Casa",
      excerpt:
        "O tradicional torneio de enigmas da aldrava de bronze da Corvinal ganhou uma edição especial aberta à biblioteca, premiando pergaminhos auto-ilustrados criados por estudantes do 5º ano.",
      content: `Conhecida por desafiar a mente de cada visitante antes mesmo de abrir sua porta, a Torre de Corvinal promoveu sua Mostra Anual da Águia de Bronze com recorde de invenções mágicas estudantis.

O destaque da noite foi um conjunto de penas encantadas capazes de traduzir instantaneamente manuscritos em runas antigas para o português bruxo contemporâneo.`,
      author: "Crônicas de Bronze e Safira",
      category: "CORVINAL",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "CORVINAL • SABEDORIA",
      isAnimated: false,
      order: 17,
      published: true,
    },
    {
      editionId,
      slug: "lufa-lufa-estufas-neville-longbottom",
      title: "Lufanos e Prof. Neville Longbottom Batem Recorde nas Estufas",
      subtitle: "Nova safra de Mimbulus Mimbletonia e ervas curativas abastece o St. Mungus",
      excerpt:
        "Com a dedicação lendária da Casa de Helga Hufflepuff, os alunos da Lufa-Lufa cultivaram ao lado do Prof. Neville Longbottom uma safra rara de plantas medicinais enviadas gratuitamente ao Hospital St. Mungus.",
      content: `Os porões acolhedores da Lufa-Lufa celebram uma conquista que encheu toda Hogwarts de orgulho: sob a mentoria do Vice-Diretor e Mestre de Herbologia Neville Longbottom, o mutirão de jovens lufanos colheu a maior safra de Ditamno e ervas regenerativas da década.

Toda a produção foi enviada por transporte encantado ao Hospital St. Mungus para Doenças e Acidentes Mágicos, reforçando a tradição de generosidade e justiça da Casa.`,
      author: "Correspondente das Estufas",
      category: "LUFA_LUFA",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "LUFA-LUFA • HERBOLOGIA",
      isAnimated: false,
      order: 18,
      published: true,
    },
    {
      editionId,
      slug: "lufa-lufa-teddy-lupin-palestra-aurores",
      title: "Teddy Lupin Visita a Lufa-Lufa e Inspira Futuros Aurores",
      subtitle: "Ex-monitor-chefe compartilha lições de lealdade, metamorfomagia e coragem",
      excerpt:
        "Afilhado de Harry Potter e eterno orgulho dos lufanos, Teddy Lupin retornou à Sala Comunal perto das cozinhas para conversar com estudantes sobre a expedição em Godric's Hollow e a nova geração de protetores da paz.",
      content: `Com o cabelo alternando alegremente entre o azul-turquesa e o amarelo-ouro da sua amada Casa, Teddy Lupin foi recebido com aplausos calorosos na Sala Comunal da Lufa-Lufa.

Ex-monitor-chefe de Hogwarts, Teddy contou bastidores da expedição em Godric's Hollow ao lado de seu padrinho Harry Potter e incentivou os jovens bruxos a valorizarem a lealdade e o trabalho em equipe como a forma mais poderosa de magia.`,
      author: "Crônicas da Lufa-Lufa",
      category: "LUFA_LUFA",
      slot: "HOUSE_NEWS",
      imageUrl: null,
      imageCaption: null,
      badgeText: "LUFA-LUFA • ORGULHO",
      isAnimated: false,
      order: 19,
      published: true,
    },
  ];
}

async function main() {
  console.log("🦉 Iniciando encantamento do banco de dados de O Profeta Diário...");

  // 1. Seed Admin User
  const adminEmail = (
    process.env.ADMIN_EMAIL || "admin@profetadiario.com"
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Alohomora2026!";
  const adminName = process.env.ADMIN_NAME || "Editor-Chefe Barnabas Cuffe";

  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        name: adminName,
        passwordHash: hashPassword(adminPassword),
        role: "EDITOR_CHEFE",
      },
    });
    console.log(`✨ Editor-Chefe criado: ${adminEmail}`);
  }

  // 2. Seed or refresh Edition #001
  const existingEditions = await prisma.edition.count();
  if (existingEditions === 0) {
    const edition = await prisma.edition.create({
      data: POST_WAR_EDITION,
    });

    const initialArticles = getPostWarArticles(edition.id);
    for (const art of initialArticles) {
      await prisma.article.create({ data: art });
    }

    console.log(
      `📰 Edição ${edition.number} (Era Pós-Harry Potter) criada com ${initialArticles.length} matérias!`
    );
  } else {
    console.log("📰 Edições já existem no banco de dados.");
  }

  // 3. Seed sample subscribers if empty
  const subCount = await prisma.subscriber.count();
  if (subCount === 0) {
    await prisma.subscriber.createMany({
      data: [
        {
          name: "Teddy Lupin",
          email: "teddy.lupin@hogwarts.ac.uk",
          house: "Lufa-Lufa",
          owlDeliveryTime: "Amanhecer",
          frequency: "DIARIO",
          certificateCode: "PD-2026-0001",
        },
        {
          name: "Luna Scamander",
          email: "luna@opasquim.wiz",
          house: "Corvinal",
          owlDeliveryTime: "Crepúsculo",
          frequency: "EDICAO_EXTRA",
          certificateCode: "PD-2026-0002",
        },
      ],
    });
    console.log("🦉 Assinantes iniciais criados.");
  }

  console.log("✅ Seed concluído com sucesso!");
}

main()
  .catch((err) => {
    console.error("❌ Erro no seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
