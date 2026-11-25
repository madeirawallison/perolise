/*
 * ============================================================
 *  CONFIGURAÇÃO DO SITE PEROLISE — edite só este arquivo
 * ============================================================
 *  - Produtos: copie um bloco { ... } da lista "produtos" e troque os dados.
 *  - Foto: coloque o arquivo em img/produtos/ e informe o nome em "foto".
 *    Sem foto (foto: null) o card mostra uma ilustração elegante no lugar.
 *  - "ocasioes" e "tipo" precisam usar os ids definidos logo abaixo
 *    (são eles que alimentam os filtros do catálogo).
 *  - pedidoMinimo: número de unidades, ou null para "consulte".
 */
window.SITE_CONFIG = {
  whatsapp: "5531984281979",          // DDI + DDD + número, só dígitos
  instagram: "perolisepersonalizados",
  dominio: "perolise.com.br",

  // Meta Pixel (Gerenciador de Eventos). Deixe "" para desligar.
  metaPixelId: "",

  // Mensagem quando a pessoa chama no WhatsApp sem montar lista
  mensagemPadrao: "Olá, Perolise! Vim pelo site e quero fazer um orçamento de personalizados.",

  ocasioes: [
    { id: "casamento",   nome: "Casamento",        icone: "anel",
      texto: "Lembrancinhas para convidados, padrinhos e madrinhas." },
    { id: "corporativo", nome: "Corporativo",      icone: "maleta",
      texto: "Brindes com a sua marca para clientes e equipe." },
    { id: "eventos",     nome: "Eventos",          icone: "taca",
      texto: "Kits de boas-vindas, imersões, lançamentos e congressos." },
    { id: "mimos",       nome: "Mimos e datas",    icone: "coracao",
      texto: "Presentes únicos para aniversários e pessoas especiais." }
  ],

  tipos: [
    { id: "canecas",    nome: "Canecas e copos" },
    { id: "tacas",      nome: "Taças" },
    { id: "kits",       nome: "Kits presenteáveis" },
    { id: "papelaria",  nome: "Papelaria" },
    { id: "acessorios", nome: "Malas e acessórios" },
    { id: "homenagens", nome: "Homenagens" }
  ],

  produtos: [
    {
      id: "caneca-ceramica",
      nome: "Caneca de cerâmica personalizada",
      resumo: "Com nome, frase, foto ou a sua logo. Um clássico que agrada sempre.",
      foto: "caneca-sorriso.jpg",
      ocasioes: ["mimos", "corporativo", "eventos", "casamento"],
      tipo: "canecas",
      selo: "Mais pedido",
      destaque: 1,
      pedidoMinimo: 1,
      personaliza: ["Nome", "Frase", "Foto", "Logo"]
    },
    {
      id: "taca-mini-vinho",
      nome: "Taça com nome + mini vinho",
      resumo: "Taça gravada com o nome, mini vinho e caixa presente com laço. Pronto para entregar.",
      foto: "taca-vinho.jpg",
      ocasioes: ["casamento", "mimos", "corporativo"],
      tipo: "tacas",
      selo: "Presente pronto",
      destaque: 2,
      pedidoMinimo: 1,
      personaliza: ["Nome", "Caixa com a marca", "Cartão"]
    },
    {
      id: "kit-garrafa-caderno",
      nome: "Kit executivo: garrafa, caderno e caneta",
      resumo: "Garrafa térmica, caderno capa dura e caneta com gravação da sua marca.",
      foto: "kit-garrafa-caderno.jpg",
      ocasioes: ["corporativo", "eventos"],
      tipo: "kits",
      selo: "Corporativo",
      destaque: 3,
      pedidoMinimo: null,
      personaliza: ["Logo", "Nome do colaborador", "Embalagem"]
    },
    {
      id: "caneca-mousepad",
      nome: "Kit caneca + mouse pad",
      resumo: "Arte exclusiva combinando os dois itens. Ideal para lançamentos e homenagens.",
      foto: "caneca-mousepad.jpg",
      ocasioes: ["corporativo", "eventos", "mimos"],
      tipo: "kits",
      selo: null,
      destaque: 4,
      pedidoMinimo: 1,
      personaliza: ["Foto", "Arte exclusiva", "Logo"]
    },
    {
      id: "kit-evento",
      nome: "Kit para imersões e eventos",
      resumo: "Xícara, taça, espelho, pincéis e sacola com a identidade do seu evento.",
      foto: "kit-maternar.jpg",
      ocasioes: ["eventos", "corporativo"],
      tipo: "kits",
      selo: null,
      destaque: 5,
      pedidoMinimo: null,
      personaliza: ["Logo do evento", "Escolha dos itens", "Embalagem"]
    },
    {
      id: "caixa-homenagem",
      nome: "Caixa presente com placa de homenagem",
      resumo: "Placa gravada em caixa rígida com acabamento de luxo. Para reconhecer quem faz a diferença.",
      foto: "caixa-placa.jpg",
      ocasioes: ["corporativo", "eventos"],
      tipo: "homenagens",
      selo: null,
      destaque: 6,
      pedidoMinimo: 1,
      personaliza: ["Texto da placa", "Logo", "Cor da caixa"]
    },
    {
      id: "caneca-preta",
      nome: "Caneca preta com arte dourada",
      resumo: "Elegante e marcante. Perfeita para eventos, mentorias e comunidades.",
      foto: "caneca-preta.jpg",
      ocasioes: ["eventos", "corporativo"],
      tipo: "canecas",
      selo: null,
      destaque: 7,
      pedidoMinimo: null,
      personaliza: ["Logo", "Frase", "Nome"]
    },
    {
      id: "cadernos",
      nome: "Cadernos com capa personalizada",
      resumo: "Capa com nome ou marca, faixa de acabamento e caneta combinando.",
      foto: "cadernos.jpg",
      ocasioes: ["corporativo", "eventos"],
      tipo: "papelaria",
      selo: null,
      destaque: 8,
      pedidoMinimo: null,
      personaliza: ["Nome", "Logo", "Cor da faixa"]
    },
    {
      id: "caderno-capa-dura",
      nome: "Caderno capa dura com gravação",
      resumo: "Acabamento delicado com nome ou logo em destaque. Lindo para presentear.",
      foto: "caderno-livia.jpg",
      ocasioes: ["mimos", "corporativo"],
      tipo: "papelaria",
      selo: null,
      destaque: 9,
      pedidoMinimo: 1,
      personaliza: ["Nome", "Logo"]
    },
    {
      id: "caneca-estampa",
      nome: "Caneca com estampa exclusiva",
      resumo: "Estampas criadas pela Perolise para quem ama um presente com estilo.",
      foto: "caneca-geometrica.jpg",
      ocasioes: ["mimos"],
      tipo: "canecas",
      selo: null,
      destaque: 10,
      pedidoMinimo: 1,
      personaliza: ["Estampa", "Nome"]
    },
    {
      id: "copo-long",
      nome: "Copo long drink personalizado",
      resumo: "Para festas, formaturas, aniversários e casamentos. Ninguém esquece de levar para casa.",
      foto: "copo-long.jpg",
      ocasioes: ["eventos", "casamento", "mimos"],
      tipo: "canecas",
      selo: null,
      destaque: 11,
      pedidoMinimo: null,
      personaliza: ["Nome", "Tema da festa", "Data"]
    },
    {
      id: "brinde-cadeira",
      nome: "Brinde de boas-vindas na cadeira",
      resumo: "Sacolinha montada com mimos para receber cada convidado do seu evento.",
      foto: "evento-mesa.jpg",
      ocasioes: ["eventos", "corporativo", "casamento"],
      tipo: "kits",
      selo: null,
      destaque: 12,
      pedidoMinimo: null,
      personaliza: ["Itens do kit", "Tag com a marca"]
    },
    {
      id: "rotulos",
      nome: "Adesivos e rótulos personalizados",
      resumo: "Para embalagens, amostras, lembrancinhas e produtos da sua marca.",
      foto: "adesivos.jpg",
      ocasioes: ["corporativo", "eventos", "casamento"],
      tipo: "papelaria",
      selo: null,
      destaque: 13,
      pedidoMinimo: null,
      personaliza: ["Arte", "Formato", "Tamanho"]
    },
    {
      id: "mala",
      nome: "Mala de viagem personalizada",
      resumo: "Com nome ou iniciais. Presente sofisticado para noivas, debutantes e lua de mel.",
      foto: null,
      icone: "mala",
      ocasioes: ["casamento", "mimos"],
      tipo: "acessorios",
      selo: "Exclusivo",
      destaque: 14,
      pedidoMinimo: 1,
      personaliza: ["Nome", "Iniciais", "Data"]
    },
    {
      id: "necessaire",
      nome: "Nécessaire personalizada",
      resumo: "Mimo querido para madrinhas, daminhas e equipes. Com nome e cor à escolha.",
      foto: null,
      icone: "necessaire",
      ocasioes: ["casamento", "mimos", "eventos"],
      tipo: "acessorios",
      selo: null,
      destaque: 15,
      pedidoMinimo: 1,
      personaliza: ["Nome", "Cor", "Frase"]
    },
    {
      id: "kit-padrinhos",
      nome: "Kit convite para padrinhos e madrinhas",
      resumo: "Caixa com taça, mimos e cartão para fazer o convite mais especial do casamento.",
      foto: null,
      icone: "caixa",
      ocasioes: ["casamento"],
      tipo: "kits",
      selo: null,
      destaque: 16,
      pedidoMinimo: 1,
      personaliza: ["Nomes", "Cartão", "Cores do casamento"]
    },
    {
      id: "ecobag",
      nome: "Ecobag com a sua marca",
      resumo: "Sacola resistente que vira propaganda por onde passa.",
      foto: null,
      icone: "sacola",
      ocasioes: ["corporativo", "eventos"],
      tipo: "acessorios",
      selo: null,
      destaque: 17,
      pedidoMinimo: null,
      personaliza: ["Logo", "Cor"]
    }
  ]
};
