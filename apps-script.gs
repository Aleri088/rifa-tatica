/**
 * Rifa Kit Tático: liga o site à planilha "Controle da Rifa – Kit Tático".
 *
 * - O site LÊ daqui quais números estão reservados e pagos (só número e status,
 *   nunca nome ou telefone).
 * - Quando alguém clica em "Enviar no WhatsApp", o site RESERVA os números aqui,
 *   gravando nome, WhatsApp, status "Reservado" e a data.
 *
 * Instalação: cole este código em Extensões > Apps Script da planilha e implante
 * como "App da Web" (Executar como: Eu | Quem pode acessar: Qualquer pessoa).
 */

const ABA = "Compradores";
const MAX_POR_PEDIDO = 50;
const HORAS_RESERVA = 24;

function lerStatus_() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA);
  const dados = aba.getRange(2, 1, aba.getLastRow() - 1, 4).getValues();
  const pagos = [], reservados = [];
  dados.forEach(function (l) {
    const n = parseInt(l[0], 10);
    if (isNaN(n)) return;
    if (l[3] === "Pago") pagos.push(n);
    else if (l[3] === "Reservado") reservados.push(n);
  });
  return { pagos: pagos, reservados: reservados };
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Evita que um texto digitado vire fórmula na planilha
function limpar_(txt, max) {
  txt = String(txt || "").trim().slice(0, max);
  return /^[=+\-@]/.test(txt) ? "'" + txt : txt;
}

function doGet() {
  return json_(Object.assign({ ok: true }, lerStatus_()));
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return json_({ ok: false, erro: "Sistema ocupado, tente de novo." });
  try {
    const p = JSON.parse(e.postData.contents);
    const nome = limpar_(p.nome, 80);
    const tel = limpar_(p.tel, 20);
    const aba = SpreadsheetApp.getActive().getSheetByName(ABA);
    const total = aba.getLastRow() - 1;
    let nums = (p.nums || []).map(function (x) { return parseInt(x, 10); })
      .filter(function (n) { return n >= 0 && n < total; });
    nums = nums.filter(function (n, i) { return nums.indexOf(n) === i; });

    if (nome.length < 3 || tel.replace(/\D/g, "").length < 10) return json_({ ok: false, erro: "Nome ou WhatsApp inválido." });
    if (!nums.length || nums.length > MAX_POR_PEDIDO) return json_({ ok: false, erro: "Quantidade de números inválida." });

    const status = aba.getRange(2, 4, total, 1).getValues();
    const ocupados = nums.filter(function (n) { return status[n][0] !== "Livre"; });
    if (ocupados.length) return json_(Object.assign({ ok: false, ocupados: ocupados }, lerStatus_()));

    const agora = new Date();
    nums.forEach(function (n) {
      aba.getRange(n + 2, 2, 1, 4).setValues([[nome, tel, "Reservado", agora]]);
    });
    SpreadsheetApp.flush();
    return json_(Object.assign({ ok: true, reservados_agora: nums }, lerStatus_()));
  } catch (err) {
    return json_({ ok: false, erro: "Erro ao reservar." });
  } finally {
    lock.releaseLock();
  }
}

/**
 * OPCIONAL: libera reservas com mais de 24 horas sem pagamento.
 * Para usar, crie um acionador (ícone de relógio) que rode esta função a cada hora.
 */
function liberarReservasVencidas() {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA);
  const total = aba.getLastRow() - 1;
  const dados = aba.getRange(2, 2, total, 4).getValues();
  const limite = Date.now() - HORAS_RESERVA * 3600 * 1000;
  dados.forEach(function (l, i) {
    if (l[2] === "Reservado" && l[3] instanceof Date && l[3].getTime() < limite) {
      aba.getRange(i + 2, 2, 1, 4).setValues([["", "", "Livre", ""]]);
    }
  });
}
