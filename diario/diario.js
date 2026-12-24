// Lógica do Diário de Aprendizado: busca + paginação.
// As funções puras (filtrarEntradas, totalPaginas, paginar) não dependem
// do DOM e são testáveis em Node — ver /tmp/teste-diario.js (teste feito
// em 2026-12-07 com 120 entradas falsas).
const POR_PAGINA = 50;

function normalizar(texto) {
  return (texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function filtrarEntradas(lista, termo) {
  const busca = normalizar(termo).trim();
  if (!busca) return lista.slice();
  return lista.filter(function (e) {
    return (
      normalizar(e.titulo).indexOf(busca) !== -1 ||
      normalizar(e.texto).indexOf(busca) !== -1 ||
      normalizar(e.tag).indexOf(busca) !== -1
    );
  });
}

function totalPaginas(total, porPagina) {
  return Math.max(1, Math.ceil(total / porPagina));
}

function paginar(lista, pagina, porPagina) {
  const total = totalPaginas(lista.length, porPagina);
  const atual = Math.min(Math.max(1, pagina), total);
  const inicio = (atual - 1) * porPagina;
  return { itens: lista.slice(inicio, inicio + porPagina), pagina: atual, total: total };
}

function ordenarRecentes(lista) {
  return lista.slice().sort(function (a, b) {
    return b.data.localeCompare(a.data);
  });
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- Renderização (só roda no navegador) ---
if (typeof document !== "undefined") {
  var estado = { termo: "", pagina: 1 };
  var todas = ordenarRecentes(ENTRADAS);

  function renderizar() {
    var filtradas = filtrarEntradas(todas, estado.termo);
    var resultado = paginar(filtradas, estado.pagina, POR_PAGINA);
    estado.pagina = resultado.pagina;

    var lista = document.getElementById("lista");
    var contador = document.getElementById("contador");
    var paginacao = document.getElementById("paginacao");

    if (filtradas.length === 0) {
      lista.innerHTML =
        '<p class="diario-vazio">Nenhuma entrada encontrada para "' +
        escaparHtml(estado.termo.trim()) +
        '". Tente outra palavra.</p>';
      contador.textContent = "0 entradas";
      paginacao.innerHTML = "";
      return;
    }

    contador.textContent =
      filtradas.length +
      (filtradas.length === 1 ? " entrada" : " entradas") +
      (estado.termo.trim() ? ' para "' + estado.termo.trim() + '"' : "") +
      " · página " +
      resultado.pagina +
      " de " +
      resultado.total;

    lista.innerHTML = resultado.itens
      .map(function (e) {
        return (
          '<article class="post-card" id="entrada-' + escaparHtml(e.data) + '">' +
          '<span class="post-tag">' + escaparHtml(e.tag) + "</span>" +
          "<h4>" + escaparHtml(e.titulo) + "</h4>" +
          "<p>" + escaparHtml(e.texto) + "</p>" +
          '<a class="post-link" href="' + escaparHtml(e.link) + '" target="_blank" rel="noopener" style="color: inherit; text-decoration: none;">Ver no GitHub <i class="fa-solid fa-arrow-right"></i></a>' +
          "</article>"
        );
      })
      .join("");

    var botoes = "";
    botoes +=
      '<button class="pagina-btn" data-pagina="' +
      (resultado.pagina - 1) +
      '"' +
      (resultado.pagina <= 1 ? " disabled" : "") +
      ">← Anterior</button>";
    for (var p = 1; p <= resultado.total; p++) {
      botoes +=
        '<button class="pagina-btn' +
        (p === resultado.pagina ? " ativo" : "") +
        '" data-pagina="' +
        p +
        '">' +
        p +
        "</button>";
    }
    botoes +=
      '<button class="pagina-btn" data-pagina="' +
      (resultado.pagina + 1) +
      '"' +
      (resultado.pagina >= resultado.total ? " disabled" : "") +
      ">Próximo →</button>";
    paginacao.innerHTML = botoes;

    paginacao.querySelectorAll(".pagina-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        estado.pagina = parseInt(btn.getAttribute("data-pagina"), 10);
        renderizar();
        document.getElementById("lista").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("busca").addEventListener("input", function (ev) {
      estado.termo = ev.target.value;
      estado.pagina = 1;
      renderizar();
    });
    renderizar();
    // "Leia mais" da home chega com #entrada-AAAA-MM-DD: rola até a entrada e destaca.
    if (window.location.hash) {
      var alvo = document.getElementById(window.location.hash.slice(1));
      if (alvo) {
        alvo.scrollIntoView({ block: "start" });
        alvo.style.outline = "2px solid var(--accent)";
        alvo.style.outlineOffset = "4px";
        setTimeout(function () { alvo.style.outline = ""; alvo.style.outlineOffset = ""; }, 3000);
      }
    }
  });
}

if (typeof module !== "undefined") {
  module.exports = { POR_PAGINA: POR_PAGINA, filtrarEntradas: filtrarEntradas, totalPaginas: totalPaginas, paginar: paginar, ordenarRecentes: ordenarRecentes };
}
