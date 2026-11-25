(function () {
  "use strict";
  var C = window.SITE_CONFIG;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };

  /* ---------- Ícones (traço fino, combinam com a marca) ---------- */
  var ICONES = {
    anel: '<circle cx="24" cy="30" r="12"/><path d="M18 14l6-6 6 6-6 5z"/>',
    maleta: '<rect x="6" y="15" width="36" height="25" rx="3"/><path d="M17 15v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M6 26h36M21 26v4h6v-4"/>',
    taca: '<path d="M15 6h18c0 11-4 18-9 18S15 17 15 6zM24 24v14M16 42h16M16 13h16"/>',
    coracao: '<path d="M24 40S7 30 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22z"/>',
    mala: '<rect x="10" y="14" width="28" height="28" rx="4"/><path d="M19 14V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5M17 14v28M31 14v28M14 45h3M31 45h3"/>',
    necessaire: '<path d="M7 18h34l-3 22H10z"/><path d="M7 18c4-6 30-6 34 0M22 16v-3h4v3"/><circle cx="24" cy="29" r="3"/>',
    caixa: '<rect x="8" y="18" width="32" height="22" rx="2"/><path d="M6 12h36v6H6zM24 12v28M24 12c-4-7-12-6-10-1 1 2 10 1 10 1zm0 0c4-7 12-6 10-1-1 2-10 1-10 1z"/>',
    sacola: '<path d="M10 16h28l-2 26H12z"/><path d="M18 16v-3a6 6 0 0 1 12 0v3"/>'
  };
  var icone = function (n) { return '<svg viewBox="0 0 48 48" aria-hidden="true">' + (ICONES[n] || ICONES.caixa) + "</svg>"; };

  var nomeOcasiao = {}; C.ocasioes.forEach(function (o) { nomeOcasiao[o.id] = o.nome; });
  var nomeTipo = {}; C.tipos.forEach(function (t) { nomeTipo[t.id] = t.nome; });
  var porId = {}; C.produtos.forEach(function (p) { porId[p.id] = p; });

  /* ---------- WhatsApp / Instagram / Pixel ---------- */
  var linkWhats = function (txt) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(txt); };
  $$(".js-whats").forEach(function (a) {
    a.href = linkWhats(C.mensagemPadrao); a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", function () { pixel("Contact"); });
  });
  $$(".js-ig").forEach(function (a) { a.href = "https://www.instagram.com/" + C.instagram + "/"; });
  $("#ano").textContent = new Date().getFullYear();

  function pixel(ev, dados) { if (window.fbq) window.fbq("track", ev, dados || {}); }
  if (C.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", C.metaPixelId); window.fbq("track", "PageView");
  }

  /* ---------- Menu mobile ---------- */
  var btnMenu = $("#btnMenu"), menu = $("#menu");
  btnMenu.addEventListener("click", function () {
    var abre = !menu.classList.contains("aberto");
    menu.classList.toggle("aberto", abre); btnMenu.setAttribute("aria-expanded", abre);
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded", "false"); }); });

  /* ---------- Estado dos filtros ---------- */
  var params = new URLSearchParams(location.search);
  var estado = {
    ocasiao: nomeOcasiao[params.get("ocasiao")] ? params.get("ocasiao") : "",
    tipo: nomeTipo[params.get("tipo")] ? params.get("tipo") : "",
    busca: "",
    ordem: "destaque"
  };

  /* ---------- Ocasiões ---------- */
  $("#listaOcasioes").innerHTML = C.ocasioes.map(function (o) {
    return '<button class="ocasiao" type="button" data-ocasiao="' + esc(o.id) + '">' + icone(o.icone) +
      "<h3>" + esc(o.nome) + "</h3><p>" + esc(o.texto) + '</p><span class="ver">Ver produtos →</span></button>';
  }).join("");
  $$(".ocasiao").forEach(function (b) {
    b.addEventListener("click", function () {
      estado.ocasiao = b.dataset.ocasiao; estado.tipo = ""; estado.busca = ""; $("#busca").value = "";
      render(); $("#catalogo").scrollIntoView();
    });
  });

  /* ---------- Lista de orçamento (salva no navegador) ---------- */
  var CHAVE = "perolise-lista";
  var lista = {};
  try { lista = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { lista = {}; }
  Object.keys(lista).forEach(function (id) { if (!porId[id]) delete lista[id]; });
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) { /* modo privado */ } }
  function totalItens() { return Object.keys(lista).length; }
  function minimo(p) { return p.pedidoMinimo || 1; }

  /* ---------- Catálogo ---------- */
  function filtrar(ignorar) {
    var termo = norm(estado.busca.trim());
    return C.produtos.filter(function (p) {
      if (ignorar !== "ocasiao" && estado.ocasiao && p.ocasioes.indexOf(estado.ocasiao) < 0) return false;
      if (ignorar !== "tipo" && estado.tipo && p.tipo !== estado.tipo) return false;
      if (termo) {
        var alvo = norm([p.nome, p.resumo, nomeTipo[p.tipo], (p.personaliza || []).join(" "), p.ocasioes.map(function (o) { return nomeOcasiao[o]; }).join(" ")].join(" "));
        return termo.split(/\s+/).every(function (t) { return alvo.indexOf(t) >= 0; });
      }
      return true;
    });
  }

  function chips(alvo, itens, chave) {
    var base = filtrar(chave);
    var html = '<button class="chip" type="button" data-v="" aria-pressed="' + (!estado[chave]) + '">Todos</button>';
    html += itens.map(function (i) {
      var n = base.filter(function (p) { return chave === "ocasiao" ? p.ocasioes.indexOf(i.id) >= 0 : p.tipo === i.id; }).length;
      return '<button class="chip" type="button" data-v="' + esc(i.id) + '" aria-pressed="' + (estado[chave] === i.id) + '">' + esc(i.nome) + "<small>" + n + "</small></button>";
    }).join("");
    alvo.innerHTML = html;
    $$(".chip", alvo).forEach(function (b) {
      b.addEventListener("click", function () { estado[chave] = b.dataset.v; render(); });
    });
  }

  function foto(p, cls) {
    return p.foto
      ? '<img src="img/produtos/' + esc(p.foto) + '" alt="' + esc(p.nome) + '" loading="lazy"' + (cls ? ' class="' + cls + '"' : "") + ">"
      : '<div class="ilustra">' + icone(p.icone) + "<span>Sob encomenda</span></div>";
  }

  function textoMinimo(p) {
    return p.pedidoMinimo ? (p.pedidoMinimo === 1 ? "A partir de 1 unidade" : "A partir de " + p.pedidoMinimo + " unidades") : "Quantidade sob consulta";
  }

  function card(p) {
    var na = lista[p.id];
    return '<article class="card" data-id="' + esc(p.id) + '">' +
      '<button class="card-foto" type="button" data-detalhe aria-label="Ver detalhes de ' + esc(p.nome) + '">' + foto(p) +
      (p.selo ? '<span class="selo">' + esc(p.selo) + "</span>" : "") + "</button>" +
      '<div class="card-corpo">' +
      '<span class="card-tags">' + esc(nomeTipo[p.tipo]) + "</span>" +
      '<h3><button type="button" data-detalhe>' + esc(p.nome) + "</button></h3>" +
      "<p>" + esc(p.resumo) + "</p>" +
      '<span class="card-min">' + textoMinimo(p) + "</span>" +
      '<div class="card-acoes">' +
      '<div class="qtd"><button type="button" data-menos aria-label="Diminuir">−</button>' +
      '<input type="number" inputmode="numeric" min="1" value="' + (na || minimo(p)) + '" aria-label="Quantidade de ' + esc(p.nome) + '">' +
      '<button type="button" data-mais aria-label="Aumentar">+</button></div>' +
      '<button class="add' + (na ? " na-lista" : "") + '" type="button" data-add>' + (na ? "Na lista ✓" : "Adicionar") + "</button>" +
      "</div></div></article>";
  }

  function ordenar(itens) {
    var copia = itens.slice();
    if (estado.ordem === "az") copia.sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });
    else if (estado.ordem === "unidade") copia = copia.filter(function (p) { return p.pedidoMinimo === 1; }).concat(copia.filter(function (p) { return p.pedidoMinimo !== 1; }));
    else copia.sort(function (a, b) { return (a.destaque || 99) - (b.destaque || 99); });
    return copia;
  }

  function render() {
    chips($("#chipsOcasiao"), C.ocasioes, "ocasiao");
    chips($("#chipsTipo"), C.tipos, "tipo");
    var itens = ordenar(filtrar());
    $("#grade").innerHTML = itens.map(card).join("");
    $("#vazio").hidden = itens.length > 0;
    var partes = [];
    if (estado.ocasiao) partes.push(nomeOcasiao[estado.ocasiao]);
    if (estado.tipo) partes.push(nomeTipo[estado.tipo]);
    $("#resultado").textContent = itens.length + (itens.length === 1 ? " produto" : " produtos") + (partes.length ? " em " + partes.join(" · ") : "");
    $("#limpar").hidden = !(estado.ocasiao || estado.tipo || estado.busca);
    var q = new URLSearchParams(location.search);
    estado.ocasiao ? q.set("ocasiao", estado.ocasiao) : q.delete("ocasiao");
    estado.tipo ? q.set("tipo", estado.tipo) : q.delete("tipo");
    var qs = q.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  var tBusca;
  $("#busca").addEventListener("input", function (e) {
    clearTimeout(tBusca); tBusca = setTimeout(function () { estado.busca = e.target.value; render(); }, 150);
  });
  $("#ordenar").addEventListener("change", function (e) { estado.ordem = e.target.value; render(); });
  $("#limpar").addEventListener("click", function () {
    estado.ocasiao = ""; estado.tipo = ""; estado.busca = ""; $("#busca").value = ""; render();
  });

  /* Ações dos cards (delegação) */
  function ajustaQtd(input, delta) {
    var v = Math.max(1, (parseInt(input.value, 10) || 1) + delta);
    input.value = v; return v;
  }
  function ligaQtd(raiz, aoMudar) {
    raiz.addEventListener("click", function (e) {
      var b = e.target.closest("[data-menos],[data-mais]"); if (!b) return;
      var input = b.parentNode.querySelector("input");
      var v = ajustaQtd(input, b.hasAttribute("data-mais") ? 1 : -1);
      if (aoMudar) aoMudar(input, v);
    });
    raiz.addEventListener("change", function (e) {
      if (e.target.matches(".qtd input")) { var v = ajustaQtd(e.target, 0); if (aoMudar) aoMudar(e.target, v); }
    });
  }
  ligaQtd($("#grade"));
  $("#grade").addEventListener("click", function (e) {
    var art = e.target.closest(".card"); if (!art) return;
    var p = porId[art.dataset.id];
    if (e.target.closest("[data-add]")) adicionar(p, parseInt($(".qtd input", art).value, 10) || 1);
    else if (e.target.closest("[data-detalhe]")) abrirModal(p);
  });

  function adicionar(p, qtd) {
    var novo = !lista[p.id];
    lista[p.id] = qtd; salvar(); atualizarLista();
    $$('.card[data-id="' + p.id + '"] [data-add]').forEach(function (b) { b.textContent = "Na lista ✓"; b.classList.add("na-lista"); });
    var c = $("#contador"); c.classList.remove("pulo"); void c.offsetWidth; c.classList.add("pulo");
    aviso((novo ? "Adicionado: " : "Quantidade atualizada: ") + p.nome + " (" + qtd + ")", true);
    pixel("AddToCart", { content_ids: [p.id], content_name: p.nome });
  }

  /* ---------- Aviso ---------- */
  var tAviso;
  function aviso(msg, comBotao) {
    var el = $("#aviso");
    el.innerHTML = esc(msg) + (comBotao ? '<button type="button">Ver lista</button>' : "");
    if (comBotao) $("button", el).addEventListener("click", abrirLista);
    el.classList.add("ver"); clearTimeout(tAviso);
    tAviso = setTimeout(function () { el.classList.remove("ver"); }, 3200);
  }

  /* ---------- Modal ---------- */
  var modal = $("#modal");
  function abrirModal(p) {
    var na = lista[p.id];
    $("#modalConteudo").innerHTML =
      '<div class="modal-foto">' + foto(p) + "</div>" +
      '<div class="modal-txt" data-id="' + esc(p.id) + '">' +
      '<span class="card-tags">' + esc(nomeTipo[p.tipo]) + "</span>" +
      '<h2 id="modalTitulo">' + esc(p.nome) + "</h2>" +
      "<p>" + esc(p.resumo) + "</p>" +
      "<h4>Personalize com</h4><div class=\"pills\">" + (p.personaliza || []).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" +
      "<h4>Ideal para</h4><div class=\"pills\">" + p.ocasioes.map(function (o) { return "<span>" + esc(nomeOcasiao[o]) + "</span>"; }).join("") + "</div>" +
      '<p class="card-min">' + textoMinimo(p) + " · valores no orçamento</p>" +
      '<div class="card-acoes"><div class="qtd"><button type="button" data-menos aria-label="Diminuir">−</button>' +
      '<input type="number" inputmode="numeric" min="1" value="' + (na || minimo(p)) + '" aria-label="Quantidade">' +
      '<button type="button" data-mais aria-label="Aumentar">+</button></div>' +
      '<button class="add" type="button" data-add-modal>' + (na ? "Atualizar na lista" : "Adicionar à lista") + "</button></div>" +
      '<a class="btn btn-linha" target="_blank" rel="noopener" href="' + linkWhats("Olá, Perolise! Vi no site o item \"" + p.nome + "\" e quero um orçamento.") + '">Perguntar sobre este item</a>' +
      "</div>";
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    pixel("ViewContent", { content_ids: [p.id], content_name: p.nome });
  }
  ligaQtd($("#modalConteudo"));
  $("#modalConteudo").addEventListener("click", function (e) {
    if (!e.target.closest("[data-add-modal]")) return;
    var box = $(".modal-txt", modal);
    adicionar(porId[box.dataset.id], parseInt($(".qtd input", box).value, 10) || 1);
    modal.close();
  });
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest("[data-fechar]")) modal.close(); });

  /* ---------- Gaveta ---------- */
  var gaveta = $("#gaveta"), veu = $("#veu");
  function abrirLista() {
    gaveta.classList.add("aberta"); gaveta.setAttribute("aria-hidden", "false"); veu.hidden = false;
    document.body.style.overflow = "hidden"; setTimeout(function () { $("#fecharLista").focus(); }, 50);
  }
  function fecharLista() {
    gaveta.classList.remove("aberta"); gaveta.setAttribute("aria-hidden", "true"); veu.hidden = true;
    document.body.style.overflow = ""; $("#abrirLista").focus();
  }
  $("#abrirLista").addEventListener("click", abrirLista);
  $("#fecharLista").addEventListener("click", fecharLista);
  veu.addEventListener("click", fecharLista);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && gaveta.classList.contains("aberta")) fecharLista(); });

  function atualizarLista() {
    var ids = Object.keys(lista);
    $("#contador").textContent = ids.length;
    $("#listaVazia").hidden = ids.length > 0;
    $("#itensLista").innerHTML = ids.map(function (id) {
      var p = porId[id];
      return '<li class="item" data-id="' + esc(id) + '"><div class="item-img">' + foto(p) + "</div>" +
        "<div><strong>" + esc(p.nome) + '</strong><div class="qtd"><button type="button" data-menos aria-label="Diminuir">−</button>' +
        '<input type="number" inputmode="numeric" min="1" value="' + lista[id] + '" aria-label="Quantidade de ' + esc(p.nome) + '">' +
        '<button type="button" data-mais aria-label="Aumentar">+</button></div></div>' +
        '<button class="remover" type="button" data-remover>Remover</button></li>';
    }).join("");
  }
  ligaQtd($("#itensLista"), function (input, v) {
    var id = input.closest(".item").dataset.id; lista[id] = v; salvar();
    $$('.card[data-id="' + id + '"] .qtd input').forEach(function (i) { i.value = v; });
  });
  $("#itensLista").addEventListener("click", function (e) {
    if (!e.target.closest("[data-remover]")) return;
    var id = e.target.closest(".item").dataset.id;
    delete lista[id]; salvar(); atualizarLista();
    $$('.card[data-id="' + id + '"] [data-add]').forEach(function (b) { b.textContent = "Adicionar"; b.classList.remove("na-lista"); });
  });

  $("#formOcasiao").innerHTML += C.ocasioes.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.nome) + "</option>"; }).join("") + '<option value="outra">Outra</option>';

  $("#formOrc").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, nome = f.nome.value.trim();
    if (!nome) { f.nome.setAttribute("aria-invalid", "true"); f.nome.focus(); aviso("Informe seu nome para enviarmos o orçamento."); return; }
    f.nome.removeAttribute("aria-invalid");
    var ids = Object.keys(lista);
    var linhas = ["Olá, Perolise! Meu nome é " + nome + " e quero um orçamento."];
    if (ids.length) {
      linhas.push("", "*Itens:*");
      ids.forEach(function (id) { linhas.push("• " + lista[id] + "x " + porId[id].nome); });
    }
    var oc = f.ocasiao.value;
    var info = [];
    if (oc) info.push("*Ocasião:* " + (oc === "outra" ? "Outra" : nomeOcasiao[oc]));
    if (f.data.value) { var d = f.data.value.split("-"); info.push("*Data:* " + d[2] + "/" + d[1] + "/" + d[0]); }
    if (f.local.value.trim()) info.push("*Entrega:* " + f.local.value.trim());
    if (f.obs.value.trim()) info.push("*Detalhes:* " + f.obs.value.trim());
    if (info.length) linhas.push("", info.join("\n"));
    pixel("Lead", { num_items: ids.length });
    window.open(linkWhats(linhas.join("\n")), "_blank", "noopener");
  });

  /* ---------- Início ---------- */
  atualizarLista();
  render();
  if (estado.ocasiao || estado.tipo) setTimeout(function () { $("#catalogo").scrollIntoView(); }, 60);
})();
