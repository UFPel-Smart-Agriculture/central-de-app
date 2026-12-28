/**
 * © 2026 Central de Aplicativos — Marlon Soares Sigales e Ádamo de Sousa Araújo. Código aberto (licença MIT): pode copiar, alterar e distribuir, desde que mantenha a autoria e cite este repositório (ver LICENSE).
 *
 * CATÁLOGO DOS APLICATIVOS — este é o único arquivo que precisa mudar para pôr ou tirar um aplicativo.
 *
 * TIRAR UM APLICATIVO (exclusão facilitada):
 *   - Esconder sem apagar: troque  ativo: true  por  ativo: false  no bloco do app.
 *   - Excluir de vez: apague o bloco inteiro do app, de  {  até  },  (e a figura em img/apps/, se quiser).
 *   Não precisa mexer em mais nada: a página, o fluxo de projetos, as missões, as medalhas e o XP ignoram
 *   sozinhos os apps que não estão ativos. O progresso já guardado no navegador não quebra.
 *
 * PÔR UM APLICATIVO: copie um bloco, troque o id (único, sem espaço) e preencha os campos.
 *   destaque: true = aparece primeiro e maior dentro da sua categoria (hoje nenhum: todos do mesmo tamanho).
 *   As datas de criação do repositório e da última modificação vêm do GitHub (dados/datas.json, atualizado sozinho pela
 *   Action .github/workflows/datas.yml; sem o arquivo, a página pergunta direto ao GitHub). Basta o campo codigo.
 *   url vazia ('') = aparece como "endereço a cadastrar", sem botão de abrir.
 */

'use strict';

/** Categorias dos apps separados (para casos específicos), na ordem em que aparecem. */
const CATEGORIAS = [
    { id: 'produto', nome: 'Projeto de produto', descricao: 'Projetos de P&D do começo ao fim: QFD, projeto conceitual e preliminar, TRL e relatórios.' },
    { id: 'pi', nome: 'Propriedade intelectual', descricao: 'Do invento ao pedido de patente.' },
    { id: 'decisao', nome: 'Apoio à decisão', descricao: 'Escolher entre alternativas com critérios explícitos.' },
    { id: 'eletrica', nome: 'Instalações elétricas e energia', descricao: 'Apps didáticos de Energização Rural e de Projeto de Instalações Elétricas Agroindustriais.' },
    { id: 'eletronica', nome: 'Eletrônica e simulação', descricao: 'Circuitos simulados em tempo real com modelos SPICE, campos elétricos, magnéticos e ondas por elementos finitos e reparo de placas.' },
    { id: 'automacao', nome: 'Automação e supervisão', descricao: 'Acompanhar e comandar plantas pelo navegador.' },
    { id: 'maquinas', nome: 'Máquinas agrícolas e ensaios', descricao: 'Análise de ensaios de bancada de semeadoras e adubadoras.' },
    { id: 'academico', nome: 'Gestão acadêmica', descricao: 'Organização de aulas, professores, salas e laboratórios.' },
    { id: 'utilitarios', nome: 'Utilitários', descricao: 'Ferramentas pequenas do dia a dia.' }
];

/** Aplicativos. */
const APPS = [
    {
        id: 'gestao',
        ativo: true,
        categoria: 'produto',
        nome: 'Gestão de Projetos',
        descricao: 'Tudo num só: projetos de P&D com macroentregas, cronograma, riscos, QFD, projeto conceitual e preliminar, TRL e relatórios.',
        url: 'https://marlonsigales.github.io/Gest-o-de-projetos/index.html',
        codigo: 'https://github.com/MarlonSigales/Gest-o-de-projetos',
        imagem: 'img/apps/gestao.jpg',
        etiquetas: ['tudo num só', 'TRL', 'macroentregas', 'NeDIP']
    },
    {
        id: 'qfd',
        ativo: false, // escondido: já está dentro da Gestão de Projetos
        categoria: 'produto',
        nome: 'Sistema QFD - Quality Function Deployment',
        descricao: 'Casa da Qualidade: requisitos de cliente e de projeto, matriz QFD, avaliação competitiva e especificações.',
        url: 'https://marlonsigales.github.io/QFD/index.html',
        codigo: 'https://github.com/MarlonSigales/QFD',
        imagem: 'img/apps/qfd.jpg',
        etiquetas: ['projeto informacional', 'QFD']
    },
    {
        id: 'conceitual',
        ativo: false, // escondido: já está dentro da Gestão de Projetos
        categoria: 'produto',
        nome: 'Projeto Conceitual',
        descricao: 'Função global, estrutura de funções, princípios de solução, matriz morfológica, concepção e projeto preliminar.',
        url: 'https://marlonsigales.github.io/ProjetoConceitual/#/relatorio',
        codigo: 'https://github.com/MarlonSigales/ProjetoConceitual',
        imagem: 'img/apps/conceitual.jpg',
        etiquetas: ['projeto conceitual', 'projeto preliminar']
    },
    {
        id: 'patentes',
        ativo: true,
        categoria: 'pi',
        nome: 'Apoio à Escrita de Patentes',
        descricao: 'O pedido de patente passo a passo (Guia Básico do INPI): buscas de anterioridade, classificação e os 8 documentos para a universidade e o INPI.',
        url: 'https://marlonsigales.github.io/apoio-escrita-patentes/index.html',
        codigo: 'https://github.com/MarlonSigales/apoio-escrita-patentes',
        imagem: 'img/apps/patentes.jpg',
        etiquetas: ['INPI', 'anterioridade', 'missões']
    },
    {
        id: 'mcdac',
        ativo: true,
        categoria: 'decisao',
        nome: 'MCDA-C · Apoio à Decisão',
        descricao: 'Metodologia multicritério construtivista (Ensslin et al.) em 17 passos, com o complemento ELECTRE de Roy.',
        url: 'https://marlonsigales.github.io/metodologia-multicriterio-de-apoio-a-decisao/index.html',
        codigo: 'https://github.com/MarlonSigales/metodologia-multicriterio-de-apoio-a-decisao',
        imagem: 'img/apps/mcdac.jpg?v=20261223b',
        etiquetas: ['MCDA-C', 'ELECTRE']
    },
    {
        id: 'eletrico',
        ativo: true,
        categoria: 'eletrica',
        nome: 'Projeto Elétrico Agroindustrial',
        descricao: 'Roteiro de projeto: previsão de cargas, condutores e proteção pela NBR 5410, demanda, quadros, SPDA e PDF do projeto.',
        url: 'https://marlonsigales.github.io/app-projetos-de-instalacoes-eletricas-agroindustriais/index.html',
        codigo: 'https://github.com/MarlonSigales/app-projetos-de-instalacoes-eletricas-agroindustriais',
        imagem: 'img/apps/eletrico.jpg',
        etiquetas: ['NBR 5410', 'aula']
    },
    {
        id: 'offgrid',
        ativo: true,
        categoria: 'eletrica',
        nome: 'Sistema Fotovoltaico Off-grid',
        descricao: 'Dimensiona um sistema isolado pelo pior mês: irradiação, cargas, baterias, gerador FV, controlador e inversor.',
        url: 'https://marlonsigales.github.io/projeto-solar-offgrid/',
        codigo: 'https://github.com/MarlonSigales/projeto-solar-offgrid',
        imagem: 'img/apps/offgrid.jpg',
        etiquetas: ['fotovoltaico', 'aula']
    },
    {
        id: 'simulador',
        ativo: true,
        categoria: 'eletronica',
        nome: 'Simulador de Circuitos (Falstad + SPICE)',
        descricao: 'Circuitos em tempo real como no simulador do Prof. Falstad, até 100 MHz, com modelos SPICE (bibliotecas do Bordodynov e optoacopladores), não idealidades, microcontroladores em C com os pinos de Arduino, ESP32, NodeMCU, STM32, AVR e PIC (Serial, Servo, LCD), análises no ngspice, importação do Falstad e montagem em placa perfurada ou stripboard com impressão 1:1 e Gerber.',
        url: 'https://marlonsigales.github.io/simulador-baseado-no-falstad-e-SPICE/index.html',
        codigo: 'https://github.com/MarlonSigales/simulador-baseado-no-falstad-e-SPICE',
        imagem: 'img/apps/simulador.jpg',
        etiquetas: ['tempo real', 'SPICE', 'microcontrolador', 'placa perfurada', 'aula']
    },
    {
        id: 'campos',
        ativo: true,
        categoria: 'eletronica',
        nome: 'Simulador de Campos (elétrico, magnético e ondas)',
        descricao: 'Elementos finitos com desenho 3D: capacitores e sensores interdigitados em solo ou grãos (umidade, pH, NPK), solenoides e motores (força, torque, movimento) e micro-ondas ou som (feixe, eco, harmônicas).',
        url: 'https://marlonsigales.github.io/simulador-de-campo/index.html',
        codigo: 'https://github.com/MarlonSigales/simulador-de-campo',
        imagem: 'img/apps/campos.jpg',
        etiquetas: ['elementos finitos', '3D', 'solo e grãos', 'micro-ondas', 'aula']
    },
    {
        id: 'placas',
        ativo: true,
        categoria: 'eletronica',
        nome: 'Identificação de Problemas em Placas',
        descricao: 'Acha o defeito comparando com uma placa boa: nós, componentes e footprints reconhecidos na foto, banco de medições com prints do osciloscópio, netlist SPICE com simulação do sinal nó a nó e solução proposta por IA.',
        url: 'https://marlonsigales.github.io/identificacaoDeProblemasEmPlacas/',
        codigo: 'https://github.com/MarlonSigales/identificacaoDeProblemasEmPlacas',
        imagem: 'img/apps/placas.jpg',
        etiquetas: ['reparo de placas', 'osciloscópio', 'SPICE', 'IA']
    },
    {
        id: 'mqtt',
        ativo: true,
        categoria: 'automacao',
        nome: 'Sinótico — Supervisório MQTT',
        descricao: 'Plantas com variáveis ao vivo, gráficos, alarmes ISA-18.2, horímetros, controle discreto e sinótico de pós-colheita.',
        url: 'https://marlonsigales.github.io/MQTT-Cliente-supervisorio/#/sinotico',
        codigo: 'https://github.com/MarlonSigales/MQTT-Cliente-supervisorio',
        imagem: 'img/apps/mqtt.jpg',
        etiquetas: ['MQTT', 'pós-colheita']
    },
    {
        id: 'ladder',
        ativo: true,
        categoria: 'automacao',
        nome: 'Editor Ladder',
        descricao: 'Desenhe programas de CLP em ladder, simule na tela e veja a lista de instruções compatível com a família FX3U. Feito para o ensino.',
        url: 'https://ufpel-smart-agriculture.github.io/compilador_para_automacao_agricola/index.html',
        codigo: 'https://github.com/UFPel-Smart-Agriculture/compilador_para_automacao_agricola',
        imagem: 'img/apps/ladder.jpg',
        etiquetas: ['CLP', 'ladder', 'simulador', 'ensino']
    },
    {
        id: 'dosadores',
        ativo: true,
        categoria: 'maquinas',
        nome: 'Comparador de Dosadores',
        descricao: 'Dados brutos de bancada de dosadores de sementes ou adubo: ANOVA fatorial com Tukey e desdobramentos, Random Forest + SHAP, ISO 5690-2 para adubo e relatório completo.',
        url: 'https://marlonsigales.github.io/app-compara-dosadores/index.html',
        codigo: 'https://github.com/MarlonSigales/app-compara-dosadores',
        imagem: 'img/apps/dosadores.jpg',
        etiquetas: ['ANOVA', 'Tukey', 'RF + SHAP', 'ISO 5690-2']
    },
    {
        id: 'horarios',
        ativo: true,
        categoria: 'academico',
        nome: 'Gerador de Horários',
        descricao: 'Grade de professores em salas e laboratórios: restrições, ofertas e reofertas, aleatorizar, editar vendo os conflitos e PDF.',
        url: 'https://ufpel-smart-agriculture.github.io/Gerador-de-horarios/',
        codigo: 'https://github.com/UFPel-Smart-Agriculture/Gerador-de-horarios',
        imagem: 'img/apps/horarios.jpg',
        etiquetas: ['grade horária', 'conflitos', 'PDF']
    },
    {
        id: 'qrcode',
        ativo: true,
        categoria: 'utilitarios',
        nome: 'Gerador de QR Code',
        descricao: 'Cole um link e baixe o QR Code em PNG ou SVG. Funciona sem internet.',
        url: 'https://marlonsigales.github.io/gerador-de-qrcode-por-link/gerador-de-qrcode.html',
        codigo: 'https://github.com/MarlonSigales/gerador-de-qrcode-por-link',
        imagem: 'img/apps/qrcode.jpg?v=20261227a',
        etiquetas: ['QR Code']
    },
    {
        id: 'markdown',
        ativo: true,
        categoria: 'utilitarios',
        nome: 'Conversor para Markdown',
        descricao: 'Transforma PDF, Word, PowerPoint, Excel, HTML e outros arquivos em .md com o MarkItDown da Microsoft, sem enviar nada a servidor.',
        url: 'https://marlonsigales.github.io/conversorMarkItDown/',
        codigo: 'https://github.com/MarlonSigales/conversorMarkItDown',
        imagem: 'img/apps/markdown.jpg',
        etiquetas: ['Markdown', 'PDF', 'Word', 'MarkItDown']
    }
];

/**
 * Fluxo de projetos com os apps separados (NeDIP): cada passo aponta para um app pelo id.
 * Passo cujo app não está ativo some sozinho. A Gestão de Projetos já faz o fluxo inteiro por dentro.
 */
const FLUXO = [
    { app: 'qfd', fase: 'Informacional', texto: 'O que o cliente quer vira especificação.' },
    { app: 'conceitual', fase: 'Conceitual e preliminar', texto: 'Especificações viram funções, princípios e concepção.' },
    { app: 'gestao', fase: 'Gestão, TRL e relatórios', texto: 'O projeto inteiro gerido, com maturidade e aceite.' }
];
