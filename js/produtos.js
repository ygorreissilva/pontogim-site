/* ==========================================================
   Ponto GIM | DADOS do catálogo
   Para adicionar, trocar ou remover um item, edite só este arquivo.
   Não precisa mexer no HTML. A própria loja pode atualizar preços aqui.

   Cada produto tem:
     nome       título do cartão
     categoria  precisa ser igual a um "id" da lista CATEGORIAS
     descricao  frase curta
     imagem     nome do arquivo dentro de img/produtos/ (se não existir, usa a ilustração de img/demo/ no modo demonstração, ou só a cor)
     prazo      prazo de produção em dias úteis, ex.: '2 dias úteis'. Deixe '' para não mostrar
     precoDemo  valor INVENTADO, só aparece com MODO_DEMO = true (js/comum.js). Apague quando tiver o preço real
     preco      deixe '' para mostrar "Consulte o valor". Ou escreva, ex.: 'R$ 35,00' ou 'A partir de R$ 35,00'

   Inclui produtos aprovados e novos modelos enviados pela loja.
   ========================================================== */

const CATEGORIAS = [
  { id: 'canecas',     nome: 'Canecas e copos',                bg: '#7b3ff2', fg: '#ffffff' },
  { id: 'vestuario',   nome: 'Vestuário',                      bg: '#ff8a1f', fg: '#120d1f' },
  { id: 'adesivos',    nome: 'Adesivos e etiquetas',           bg: '#ff3d8b', fg: '#120d1f' },
  { id: 'festas',      nome: 'Convites e topos de bolo',       bg: '#2e6bff', fg: '#ffffff' },
  { id: 'banners',     nome: 'Banners',                        bg: '#ffc23d', fg: '#120d1f' },
  { id: 'casa',        nome: 'Casa e decoração',               bg: '#2a2045', fg: '#ffffff' },
  { id: 'acessorios',  nome: 'Mouse pads e capas de celular',  bg: '#d1349a', fg: '#ffffff' },
  { id: 'corporativo', nome: 'Para empresas',                  bg: '#e4daf7', fg: '#120d1f' },
  { id: 'presentes',    nome: 'Presentes e acessórios',          bg: '#d1349a', fg: '#ffffff' },
];

const PRODUTOS = [
  // ----- Canecas e copos -----
  {
    nome: 'Canecas personalizadas',
    categoria: 'canecas',
    descricao: 'Com foto, frase, nome ou logo. Para presentear, para vender, para o dia a dia.',
    imagem: 'canecas.jpg',
    prazo: '2 dias úteis',
    preco: 'A partir de R$ 35,00',
  },
  {
    nome: 'Copos personalizados',
    categoria: 'canecas',
    descricao: 'Copos com nome, frase ou arte do jeito que você escolher.',
    imagem: 'copos-com-canudo.jpg',
    galeriaTitulo: 'copos e garrafas',
    modelos: [
      { nome: 'Copo com canudo e alça', imagem: 'copos-com-canudo.jpg' },
      { nome: 'Garrafa térmica personalizada', imagem: 'garrafa-termica-personalizada.jpg' },
    ],
    prazo: '3 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 45,00',
  },

  // ----- Vestuário -----
  {
    nome: 'Camisetas tradicionais',
    categoria: 'vestuario',
    descricao: 'Do P ao G3, com a sua foto, nome ou arte.',
    imagem: 'camisetas-frases.jpg',
    galeriaTitulo: 'camisetas tradicionais',
    modelos: [
      { nome: 'Camisetas com frases', imagem: 'camisetas-frases.jpg' },
      { nome: 'Camiseta personalizada para evento', imagem: 'camiseta-cpclc.jpg' },
      { nome: 'Camiseta preta estampada', imagem: 'camiseta-bodyk-preta.jpg' },
      { nome: 'Camiseta preta com estampa Body K', imagem: 'camiseta-bodyk-estampa-preta.jpg' },
      { nome: 'Modelos tradicionais e oversized', imagem: 'camisetas-basicas.jpg' },
      { nome: 'Opções de cores', imagem: 'cores-camisetas.jpg' },
    ],
    prazo: '3 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 49,90',
  },
  {
    nome: 'Baby looks e regatas',
    categoria: 'vestuario',
    descricao: 'Modelos femininos e regatas personalizados.',
    imagem: 'camisetas-bodyk-laranja.jpg',
    galeriaTitulo: 'baby looks e regatas',
    modelos: [
      { nome: 'Modelos laranja', imagem: 'camisetas-bodyk-laranja.jpg' },
      { nome: 'Modelos cinza', imagem: 'camisetas-bodyk-cinza.jpg' },
      { nome: 'Modelos azuis', imagem: 'camisetas-bodyk-azul.jpg' },
    ],
    prazo: '3 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 54,90',
  },
  {
    nome: 'Camisetas infantis e body infantil',
    categoria: 'vestuario',
    descricao: 'Peças infantis personalizadas, de camiseta a body.',
    imagem: 'infantil.jpg',
    prazo: '3 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 44,90',
  },
  {
    nome: 'Sublimação e DTF',
    categoria: 'vestuario',
    descricao: 'Personalização de vestuário por sublimação ou DTF, conforme a peça e a arte.',
    imagem: 'sublimacao-dtf.jpg',
    prazo: '3 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 59,90',
  },

  // ----- Adesivos e etiquetas -----
  {
    nome: 'Adesivos e etiquetas',
    categoria: 'adesivos',
    descricao: 'Com a sua arte ou com uma criada pela gente, sem custo.',
    imagem: 'adesivos.jpg',
    prazo: '4 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 12,00',
  },

  // ----- Convites e topos de bolo -----
  {
    nome: 'Convites digitais e interativos',
    categoria: 'festas',
    descricao: 'Convites para festas e eventos, para enviar direto pelo celular.',
    imagem: 'convites.jpg',
    prazo: '',
    preco: '',
    precoDemo: 'A partir de R$ 60,00',
  },
  {
    nome: 'Topos de bolo',
    categoria: 'festas',
    descricao: 'Topos personalizados com o tema e o nome da sua festa.',
    imagem: 'topos-de-bolo.jpg',
    prazo: '5 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 25,00',
  },

  // ----- Banners -----
  {
    nome: 'Banners',
    categoria: 'banners',
    descricao: 'Para festas, eventos e lojas.',
    imagem: 'banner-dia-das-criancas.jpg',
    galeriaTitulo: 'banners e wind banners',
    modelos: [
      { nome: 'Banner para evento', imagem: 'banner-dia-das-criancas.jpg' },
      { nome: 'Wind banner', imagem: 'wind-banner-academia.jpg' },
    ],
    prazo: '5 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 89,90',
  },

  // ----- Relógios e azulejos -----
  {
    nome: 'Relógios personalizados',
    categoria: 'casa',
    descricao: 'Relógio com a sua foto ou arte, para casa, escritório ou presente.',
    imagem: 'relogios.jpg',
    prazo: '5 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 69,90',
  },
  {
    nome: 'Azulejos personalizados',
    categoria: 'casa',
    descricao: 'Azulejo com a sua foto ou arte. Pergunte pelos tamanhos disponíveis.',
    imagem: 'azulejo-pet.jpg',
    galeriaTitulo: 'azulejos personalizados',
    modelos: [
      { nome: 'Azulejo com tema pet', imagem: 'azulejo-pet.jpg' },
      { nome: 'Azulejo imantado', imagem: 'azulejo-pet-imantado.jpg' },
      { nome: 'Azulejo de Natal', imagem: 'azulejo-natal.jpg' },
    ],
    prazo: '5 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 39,90',
  },

  // ----- Mouse pads e capas de celular -----
  {
    nome: 'Mouse pads',
    categoria: 'acessorios',
    descricao: 'Para a mesa de trabalho ou para presentear, com a arte que você quiser.',
    imagem: 'mouse-pads.jpg',
    prazo: '5 dias úteis',
    preco: 'A partir de R$ 35,00',
  },
  {
    nome: 'Capas de celular',
    categoria: 'acessorios',
    descricao: 'Com a sua foto ou arte. Informe o modelo do seu celular ao pedir.',
    imagem: 'capas-de-celular.jpg',
    prazo: '5 dias úteis',
    preco: '',
    precoDemo: 'A partir de R$ 49,90',
  },

  // ----- Para empresas -----
  {
    nome: 'Brindes corporativos',
    categoria: 'corporativo',
    descricao: 'Brindes com a sua marca para clientes e equipe. Não há quantidade mínima fixa.',
    imagem: 'kits-caderno-caneta.jpg',
    galeriaTitulo: 'brindes corporativos',
    modelos: [
      { nome: 'Kit de caderno e caneta', imagem: 'kits-caderno-caneta.jpg' },
      { nome: 'Ecobag personalizada', imagem: 'ecobag-luzdosol.jpg' },
      { nome: 'Ecobag com estampa natalina', imagem: 'ecobags-natal.jpg' },
    ],
    prazo: '',
    preco: 'Orçamento personalizado',
  },
  {
    nome: 'Personalizados para empresas',
    categoria: 'corporativo',
    descricao: 'Canecas, camisetas, banners e outros itens com a identidade da sua empresa.',
    imagem: 'empresas.jpg',
    prazo: '',
    preco: 'Orçamento personalizado',
  },

  // ----- Novos tipos de produto recebidos da loja -----
  // Quadros são um tipo novo de produto sem cartão correspondente.
  { nome: 'Quadros e placas decorativas', categoria: 'casa', descricao: 'Quadros e placas personalizados com fotos, nomes e mensagens.', imagem: 'quadro-amor-personalizado.jpg', galeriaTitulo: 'quadros e placas decorativas', modelos: [
    { nome: 'Quadro com composição de fotos', imagem: 'quadro-amor-personalizado.jpg' },
    { nome: 'Placa decorativa para casa', imagem: 'quadro-lar-personalizado.jpg' },
  ], prazo: '', preco: '' },
  // Presentes e acessórios
  { nome: 'Porta-joias personalizado', categoria: 'presentes', descricao: 'Estojo organizador personalizado com nome, disponível em diferentes cores.', imagem: 'porta-joias-personalizado.jpg', galeriaTitulo: 'porta-joias', modelos: [
    { nome: 'Porta-joias personalizado com nome', imagem: 'porta-joias-personalizado.jpg' },
    { nome: 'Opções de cores', imagem: 'porta-joias-cores.jpg' },
  ], prazo: '', preco: '' },
  { nome: 'Nécessaire e kit de cuidados', categoria: 'presentes', descricao: 'Nécessaires personalizadas e kits de cuidados para presentear.', imagem: 'kit-banho-personalizado.jpg', galeriaTitulo: 'nécessaires e kits de cuidados', modelos: [
    { nome: 'Kit de cuidados personalizado', imagem: 'kit-banho-personalizado.jpg' },
    { nome: 'Nécessaires em várias cores', imagem: 'necessaires-cores.jpg' },
  ], prazo: '', preco: '' },
  { nome: 'Bolinhas acrílicas personalizadas', categoria: 'presentes', descricao: 'Enfeites para árvore com foto ou arte. 1 un.: R$ 8,00; 3 un.: R$ 20,00; 5 un.: R$ 32,00; 10 un.: R$ 60,00.', imagem: 'bolinha-acrilico-personalizada.jpg', imagemAjuste: 'contain', prazo: '', preco: '' },
  { nome: 'Polaroids personalizadas para árvore', categoria: 'presentes', descricao: 'Fotos no estilo Polaroid com fita para pendurar na árvore de Natal.', imagem: 'polaroids-natal-anuncio.jpg', prazo: '', preco: '' },
];
