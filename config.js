// =====================================================================
//  CONFIGURAÇÃO DA RIFA — edite só este arquivo
// =====================================================================
window.RIFA = {
  titulo: "Rifa Kit Tático Completo",
  subtitulo: "Colete + cinto com coldre + gandoleta + camisa de combate",

  valorCota: 10.00,          // preço de cada número (R$)
  totalNumeros: 200,         // 200 = 000 a 199
  minimoCotas: 1,            // mínimo de números por compra

  // Data do sorteio (Loteria Federal de quarta ou sábado, 19h)
  dataSorteio: "2027-01-30T19:00:00-03:00",

  // Pagamento e contato  >>> TROQUE PELOS SEUS DADOS <<<
  chavePix: "31992030372",   // chave PIX: celular
  nomeRecebedor: "",         // nome que aparece no PIX (vazio = não mostra)
  whatsapp: "5531992030372",  // DDI + DDD + número, só dígitos
  // Link do Apps Script da planilha: reserva automática + status ao vivo ("" = desligado)
  apiUrl: "https://script.google.com/macros/s/AKfycbysiL78-YT18Ddi4DFawPFtHVzGTVZUnWX7rikxwY8n6MYBi_P7aGXiEPXwnfz3r9at/exec",
  grupoWhatsapp: "https://chat.whatsapp.com/DmRvtOb0oUrJde9U3r1nXa", // grupo dos participantes ("" = sem grupo)

  // Números já PAGOS (confirmados). Ex.: [3, 17, 42]
  pagos: [],
  // Números RESERVADOS (aguardando pagamento). Ex.: [8, 25]
  reservados: [],

  fotos: [
    { src: "img/foto3.jpg", legenda: "Colete tático (plate carrier) com porta-carregadores, bornal, painel e luva" },
    { src: "img/foto4.jpg", legenda: "Cinto tático com coldre, porta-torniquete e bolsa de descarte" },
    { src: "img/foto7.jpg", legenda: "Kit completo em uso" },
    { src: "img/foto2.jpg", legenda: "Camisa de combate (combat shirt)" }
  ],

  // O que vem no kit
  itens: [
    { nome: "Colete tático plate carrier", detalhe: "Verde oliva, sistema MOLLE, com porta-carregadores e bornal frontal" },
    { nome: "Cinto tático com coldre", detalhe: "Coldre de polímero com trava, perneira e fivela de engate rápido" },
    { nome: "Gandoleta tática", detalhe: "Bandoleira ajustável com engate rápido" },
    { nome: "Porta-torniquete", detalhe: "Preso ao cinto, com patch APH" },
    { nome: "Bolsa de descarte (dump pouch)", detalhe: "Dobrável, presa ao cinto" },
    { nome: "Painel de acoplamento", detalhe: "Painel rígido para coldre / acessórios no colete" },
    { nome: "Luva tática meio-dedo", detalhe: "Com proteção nos nós dos dedos" },
    { nome: "Lanterna de colete", detalhe: "Recarregável, com clip" },
    { nome: "Camisa de combate", detalhe: "Tronco em malha respirável, mangas camufladas (entregue sem patches/insígnias)" }
  ]
};
