// Filtro, busca e olhos do Biruta.
// Links do pedido de conteúdo. Preencha e salve: o botão só aparece quando há link.
var LINK_FORMULARIO = "https://docs.google.com/forms/d/e/1FAIpQLSeSofeChquem0vQqf2tDS3412ojMrT0HfaZaZwzyaX3xc7iJw/viewform"; // Google Formulários da conta MLM
[["link-formulario", LINK_FORMULARIO]].forEach(function (p) {
  var a = document.getElementById(p[0]);
  if (a && p[1]) { a.href = p[1]; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
});

(function () {
  var grade = document.getElementById("grade");
  var abrirNoPainel = null;
  if (grade) {
    // cartões com cadeado: liberam sozinhos na data (?hoje=AAAA-MM-DD simula um dia)
    var q = /[?&]hoje=(\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?)/.exec(location.search);
    // relógio da página: com ?hoje= ele simula o dia e segue correndo a partir dali
    var inicio = Date.now();
    var base = q ? Date.parse(q[1].length === 10 ? q[1] + "T00:00" : q[1]) : inicio;
    var agoraMs = function () { return base + (Date.now() - inicio); };
    var unidade = function (n, s, p) { return n + " " + (n === 1 ? s : p); };
    var texto = function (ms) {
      var min = Math.max(0, Math.ceil(ms / 60000));
      var d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = min % 60;
      var partes = [];
      if (d) partes.push(unidade(d, "dia", "dias"));
      if (h) partes.push(unidade(h, "hora", "horas"));
      if (m || !partes.length) partes.push(unidade(m, "minuto", "minutos"));
      return "Libera em " + (partes.length > 1 ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1] : partes[0]);
    };
    // post-it vermelho: aponta o próximo material a liberar e leva até ele
    var postit = document.getElementById("postit");
    var diaDe = function (ms) { return new Date(ms).toDateString(); };
    var avisar = function () {
      if (!postit) return;
      var futuros = Array.prototype.slice.call(grade.querySelectorAll(".bloqueada[data-libera]")).filter(function (li) {
        return Date.parse(li.getAttribute("data-libera")) > agoraMs();
      });
      if (!futuros.length) { postit.hidden = true; return; }
      futuros.sort(function (a, b) { return Date.parse(a.getAttribute("data-libera")) - Date.parse(b.getAttribute("data-libera")); });
      var prox = futuros[0], alvo = Date.parse(prox.getAttribute("data-libera"));
      var nesseDia = futuros.filter(function (li) { return diaDe(Date.parse(li.getAttribute("data-libera"))) === diaDe(alvo); }).length;
      var tempo = texto(alvo - agoraMs());
      if (nesseDia > 1) tempo += " · mais " + (nesseDia - 1) + (nesseDia - 1 === 1 ? " no mesmo dia" : " no mesmo dia");
      postit._li = prox;
      postit.querySelector(".postit-titulo").textContent = prox.querySelector("h3").textContent;
      postit.querySelector(".postit-tempo").textContent = tempo;
      postit.hidden = false;
    };
    if (postit) postit.addEventListener("click", function (e) {
      e.preventDefault();
      var li = postit._li;
      if (!li) return;
      if (abrirNoPainel) abrirNoPainel();
      setTimeout(function () {
        li.scrollIntoView({ behavior: "smooth", block: "center" });
        li.classList.add("destaque-vermelho");
        setTimeout(function () { li.classList.remove("destaque-vermelho"); }, 4200);
      }, 80);
    });
    // os 3 últimos lançamentos ficam em vidro vermelho; os demais alternam roxo e laranja
    var colorir = function () {
      var agora = agoraMs();
      var cartoes = Array.prototype.slice.call(grade.children);
      var recentes = cartoes.filter(function (li) {
        var d = Date.parse(li.getAttribute("data-lancamento") || "");
        return !li.classList.contains("bloqueada") && d <= agora;
      }).sort(function (a, b) { return Date.parse(b.getAttribute("data-lancamento")) - Date.parse(a.getAttribute("data-lancamento")); }).slice(0, 3);
      var n = 0;
      cartoes.forEach(function (li) {
        var vermelho = recentes.indexOf(li) !== -1;
        li.classList.toggle("t-vermelho", vermelho);
        var tag = li.querySelector(".tag-dia");
        if (vermelho && !tag) { tag = document.createElement("span"); tag.className = "tag-dia"; tag.textContent = "Lançamento do dia"; li.insertBefore(tag, li.firstChild); }
        if (!vermelho && tag) tag.remove();
        if (li.classList.contains("bloqueada")) return;
        li.classList.remove("t-roxo", "t-laranja");
        if (!vermelho) li.classList.add(n++ % 2 === 0 ? "t-roxo" : "t-laranja");
      });
    };
    var atualizar = function () {
      Array.prototype.forEach.call(grade.querySelectorAll("[data-libera]"), function (li) {
        var alvo = Date.parse(li.getAttribute("data-libera"));
        var chegou = alvo <= agoraMs();
        if (chegou && li.querySelector("a[href]")) {
          li.classList.remove("bloqueada", "t-tracejada");
          li.setAttribute("data-cats", li.getAttribute("data-cats").replace("embreve", "guias"));
          var c = li.querySelector(".cadeado"); if (c) c.remove();
          var b = li.querySelector(".conteudo-borrado"); if (b) b.remove();
        } else {
          var r = li.querySelector(".regressiva");
          if (r) r.textContent = chegou ? "Chegando em instantes" : texto(alvo - agoraMs());
        }
      });
      ordenar();
      avisar();
      colorir();
    };
    // ordem da grade: 1) os 3 vermelhos (lançamentos mais novos, manuais ou automáticos); 2) os lançamentos manuais
    // (os que postamos à mão, mais novo primeiro); 3) as estreias automáticas já abertas (mais nova primeiro: quando sai
    // uma nova, a anterior desce para cá); 4) os antigos como já estavam; 5) os que ainda vão abrir, do mais próximo ao mais distante
    var INICIO_AUTOMATICO = Date.parse("2026-10-29T00:00"); // o que tem data antes disso foi lançado à mão
    var ordemOriginal = Array.prototype.slice.call(grade.children);
    var ordenar = function () {
      var ms = function (li) { return Date.parse(li.getAttribute("data-libera") || ""); };
      var lanc = function (li) { return Date.parse(li.getAttribute("data-lancamento") || "") || 0; };
      var abertos = ordemOriginal.filter(function (li) { return !li.classList.contains("bloqueada"); });
      var datados = abertos.filter(lanc).sort(function (a, b) { return lanc(b) - lanc(a); }).slice(0, 3);
      abertos = abertos.filter(function (li) { return datados.indexOf(li) === -1; });
      var manual = function (li) { return !!li.querySelector(".selo") || (li.hasAttribute("data-libera") && ms(li) < INICIO_AUTOMATICO); };
      var manuais = abertos.filter(manual).sort(function (a, b) { return lanc(b) - lanc(a); });
      abertos = abertos.filter(function (li) { return manuais.indexOf(li) === -1; });
      var estreias = abertos.filter(function (li) { return li.hasAttribute("data-libera"); }).sort(function (a, b) { return ms(b) - ms(a); });
      var antigos = abertos.filter(function (li) { return !li.hasAttribute("data-libera"); });
      var fechados = ordemOriginal.filter(function (li) { return li.classList.contains("bloqueada"); }).sort(function (a, b) {
        var pa = a.querySelector("a[href]") ? 0 : 1, pb = b.querySelector("a[href]") ? 0 : 1; // guias prontos antes dos "em preparação"
        return pa - pb || ms(a) - ms(b);
      });
      var nova = datados.concat(manuais, estreias, antigos, fechados);
      var igual = nova.every(function (li, i) { return grade.children[i] === li; });
      if (!igual) nova.forEach(function (li) { grade.appendChild(li); });
    };
    atualizar();
    setInterval(atualizar, 30000);
    var itens = Array.prototype.slice.call(grade.children);
    var busca = document.getElementById("busca");
    var vazio = document.getElementById("vazio");
    var contagem = document.getElementById("contagem");
    var maisBtn = document.getElementById("mais");
    var POR_PAGINA = 24, limite = POR_PAGINA;
    var sem = function (t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var assuntoDe = function (li) { var c = li.querySelector(".cat"); return c ? c.textContent.split("·")[0].trim() : "Outras"; };
    // ponytail: nível adivinhado pelo título e pelo assunto; se errar muito, virar campo "nivel:" no guia
    var nivelDe = function (li) {
      var t = sem(li.querySelector("h3").textContent + " " + assuntoDe(li));
      if (/seu primeir|primeira |primeiro dia|curso|gratis do google|tres ajustes|jeitos de pedir|estudar|ensine|modelo certo|pensar junto|aula/.test(t)) return "Começando";
      if (/claude code|repositorio|programa|skill|plugin|mcp|agente|github|codigo|app |site|api/.test(t)) return "Quero criar";
      return "Já uso";
    };
    var tipoDe = function (li) {
      var c = li.getAttribute("data-cats") || "";
      if (c.indexOf("embreve") !== -1) return "Em breve";
      if (c.indexOf("programas") !== -1) return "Programas";
      if (c.indexOf("skills") !== -1) return "Skills";
      return "Guias";
    };
    itens.forEach(function (li) { li._nivel = nivelDe(li); li._assunto = assuntoDe(li); li._tipo = tipoDe(li); });
    var escolhidos = { nivel: [], assunto: [], tipo: [] };
    var aplicar = function () {
      var q = sem(busca.value.trim());
      var achados = 0;
      Array.prototype.forEach.call(grade.children, function (li) {
        li._tipo = tipoDe(li); // muda quando um guia abre
        var texto = sem((li.getAttribute("data-texto") || "") + " " + li.textContent);
        var ok = ["nivel", "assunto", "tipo"].every(function (k) { return !escolhidos[k].length || escolhidos[k].indexOf(li["_" + k]) !== -1; }) && (!q || texto.indexOf(q) !== -1);
        if (ok) achados++;
        li.hidden = !ok || achados > limite;
      });
      vazio.hidden = achados !== 0;
      maisBtn.hidden = achados <= limite;
      maisBtn.textContent = "Mostrar mais (" + (achados - limite) + ")";
      contagem.textContent = achados === 1 ? "1 material" : achados + " materiais";
    };
    var grupo = function (id, chave, valores) {
      var caixa = document.getElementById(id);
      valores.forEach(function (v) {
        var n = itens.filter(function (li) { return li["_" + chave] === v; }).length;
        if (!n) return;
        var l = document.createElement("label");
        l.className = "f-opcao";
        l.innerHTML = '<input type="checkbox"><span></span><em></em>';
        var c = l.querySelector("input");
        c.value = v;
        c.setAttribute("data-chave", chave);
        l.querySelector("span").textContent = v;
        l.querySelector("em").textContent = n;
        c.addEventListener("change", function () {
          var lista = escolhidos[chave], i = lista.indexOf(v);
          if (c.checked && i === -1) lista.push(v);
          if (!c.checked && i !== -1) lista.splice(i, 1);
          limite = POR_PAGINA; aplicar();
        });
        caixa.appendChild(l);
      });
    };
    var assuntos = [];
    itens.forEach(function (li) { if (assuntos.indexOf(li._assunto) === -1) assuntos.push(li._assunto); });
    assuntos.sort(function (a, b) { return a.localeCompare(b, "pt"); });
    grupo("f-nivel", "nivel", ["Começando", "Já uso", "Quero criar"]);
    grupo("f-assunto", "assunto", assuntos);
    grupo("f-tipo", "tipo", ["Guias", "Programas", "Skills", "Em breve"]);
    // filtro em vidro: recolhe e estica com mola; no celular começa fechado
    var painelFiltros = document.getElementById("filtros");
    var recolher = document.getElementById("recolher");
    var abrirFiltros = function (sim) {
      painelFiltros.classList.toggle("fechado", !sim);
      recolher.setAttribute("aria-expanded", sim ? "true" : "false");
      recolher.setAttribute("aria-label", sim ? "Recolher filtros" : "Abrir filtros");
      painelFiltros.classList.remove("gosma");
      void painelFiltros.offsetWidth; // reinicia a animação
      painelFiltros.classList.add("gosma");
    };
    if (window.matchMedia("(max-width: 900px)").matches) { painelFiltros.classList.add("fechado"); recolher.setAttribute("aria-expanded", "false"); recolher.setAttribute("aria-label", "Abrir filtros"); }
    recolher.addEventListener("click", function () { abrirFiltros(painelFiltros.classList.contains("fechado")); });
    Array.prototype.forEach.call(document.querySelectorAll(".trilho-icones button"), function (b) {
      b.addEventListener("click", function () {
        abrirFiltros(true);
        var alvo = document.getElementById(b.getAttribute("data-alvo"));
        setTimeout(function () { (alvo.querySelector("input") || alvo).focus({ preventScroll: true }); }, 450);
      });
    });
    // pílula de vidro que desliza até a opção sob o mouse
    Array.prototype.forEach.call(document.querySelectorAll(".f-grupo"), function (g) {
      var p = document.createElement("span");
      p.className = "f-pilula";
      p.setAttribute("aria-hidden", "true");
      g.insertBefore(p, g.firstChild);
      g.addEventListener("pointerover", function (e) {
        var op = e.target.closest(".f-opcao");
        if (!op) return;
        p.style.transform = "translateY(" + op.offsetTop + "px)";
        p.style.height = op.offsetHeight + "px";
        p.style.opacity = "1";
      });
      g.addEventListener("pointerleave", function () { p.style.opacity = "0"; });
    });

    var limpar = function () {
      busca.value = "";
      escolhidos = { nivel: [], assunto: [], tipo: [] };
      Array.prototype.forEach.call(document.querySelectorAll(".filtros input[type=checkbox]"), function (c) { c.checked = false; });
      limite = POR_PAGINA; aplicar();
    };
    maisBtn.addEventListener("click", function () { limite += POR_PAGINA; aplicar(); });
    busca.addEventListener("input", function () { limite = POR_PAGINA; aplicar(); });
    document.getElementById("limpar").addEventListener("click", limpar);
    document.getElementById("limpar-filtros").addEventListener("click", limpar);
    abrirNoPainel = function () { limpar(); limite = itens.length; aplicar(); };

    // vitrine: só o lançamento mais novo em destaque (prateleiras tiradas em 28/11 a pedido do Mikas)
    var vitrine = document.getElementById("vitrine");
    var linkDe = function (li) { var a = li.querySelector(".acoes a[href]"); return a ? a.getAttribute("href") : null; };
    var fechado = function (li) { return li.classList.contains("bloqueada"); };
    var montarVitrine = function () {
      vitrine.innerHTML = "";
      var lanc = function (li) { return Date.parse(li.getAttribute("data-lancamento") || "") || 0; };
      var recentes = itens.filter(function (li) { return !fechado(li) && linkDe(li); }).sort(function (a, b) { return lanc(b) - lanc(a); });
      var topo = recentes[0];
      if (topo) {
        var d = document.createElement("a");
        d.className = "destaque";
        d.href = linkDe(topo);
        d.innerHTML = '<span class="destaque-selo">Saiu agora</span><span class="mini-cat"></span><strong></strong><p></p><span class="btn btn-laranja">Ler o guia</span>';
        d.querySelector(".mini-cat").textContent = topo.querySelector(".cat").textContent;
        d.querySelector("strong").textContent = topo.querySelector("h3").textContent;
        var resumo = topo.querySelector("h3 ~ p:not(.nota):not(.sub-card)");
        d.querySelector("p").textContent = resumo ? resumo.textContent : "";
        vitrine.appendChild(d);
      }
    };
    montarVitrine();
    aplicar();
    setInterval(function () { montarVitrine(); aplicar(); }, 60000);

    // quem chega pelo link de um vídeo (?dica=<começo do nome da página>) é levado até o cartão:
    // a tela escurece e desfoca, e o cartão fica por cima com a borda piscando. Visita comum não muda nada.
    var dica = (new URLSearchParams(location.search).get("dica") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
    var alvo = dica && (itens.filter(function (li) { return linkDe(li) === dica + ".html"; })[0] ||
      itens.filter(function (li) { var h = linkDe(li); return h && h.indexOf(dica) === 0; })[0]);
    if (alvo) {
      abrirNoPainel();
      setTimeout(function () {
        // rolagem própria (a suave do navegador para no meio nesta página): 1 s até o cartão ficar no centro
        var r0 = alvo.getBoundingClientRect();
        var de = scrollY, ate = Math.max(0, scrollY + r0.top - Math.max(20, (innerHeight - r0.height) / 2)), t0 = 0, feito = false;
        var fim = function () { if (feito) return; feito = true; window.scrollTo({ top: ate, behavior: "instant" }); setTimeout(mostrar, 150); };
        var passo = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / 1000), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          window.scrollTo({ top: de + (ate - de) * e, behavior: "instant" });
          if (p < 1) requestAnimationFrame(passo); else fim();
        };
        requestAnimationFrame(passo);
        setTimeout(fim, 1600); // garantia se a aba estiver em segundo plano
        function mostrar() {
          var r = alvo.getBoundingClientRect();
          var veu = document.createElement("div");
          veu.className = "foco-veu";
          var copia = alvo.cloneNode(true);
          copia.classList.add("foco-copia");
          copia.style.cssText = "top:" + r.top + "px;left:" + r.left + "px;width:" + r.width + "px;height:" + r.height + "px";
          document.body.appendChild(veu);
          document.body.appendChild(copia);
          var tirar = function () {
            veu.classList.add("sai"); copia.classList.add("sai");
            setTimeout(function () { veu.remove(); copia.remove(); }, 400);
            window.removeEventListener("scroll", tirar);
          };
          veu.addEventListener("click", tirar);
          setTimeout(function () { window.addEventListener("scroll", tirar, { passive: true }); }, 300);
          setTimeout(tirar, 4500);
        }
      }, 400);
    }
  }

  // botão "Copiar pedido"
  Array.prototype.forEach.call(document.querySelectorAll("[data-prompt]"), function (caixa) {
    var botao = caixa.querySelector(".copiar");
    var texto = caixa.querySelector(".prompt-texto");
    botao.addEventListener("click", function () {
      var feito = function () { botao.textContent = "Copiado ✓"; setTimeout(function () { botao.textContent = "Copiar pedido"; }, 2000); };
      var selecionar = function () {
        var r = document.createRange();
        r.selectNodeContents(texto);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
        botao.textContent = "Selecionado: Ctrl + C";
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto.textContent).then(feito, selecionar);
      else selecionar();
    });
  });

  // pupilas do Biruta seguem o cursor
  var biruta = document.getElementById("biruta");
  if (biruta && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var pupilas = biruta.querySelectorAll(".b-pupila");
    window.addEventListener("pointermove", function (e) {
      var r = biruta.getBoundingClientRect();
      var dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 300)) * 7;
      var dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / 300)) * 5;
      pupilas.forEach(function (p) { p.style.transform = "translate(" + dx + "px," + dy + "px)"; });
    });
  }
})();
