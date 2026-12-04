// TV do canal: zapeia pelos últimos vídeos (com chiado de TV velha) e leva ao canal do YouTube. Para ao passar o mouse.
// Para atualizar: acrescente o vídeo novo no começo da lista e copie a capa para img/tv/.
(function () {
  var tv = document.getElementById("tv"), canal = document.getElementById("tv-canal");
  if (!tv || !canal) return;
  var VIDEOS = [
    { img: "img/tv/codigo.jpg", t: "Vídeo escrito em código" },
    { img: "img/tv/cursos.jpg", t: "29 cursos grátis do Claude" },
    { img: "img/tv/apps.jpg", t: "8 apps pagos agora grátis" },
    { img: "img/tv/agentes.jpg", t: "Equipe de agentes que trabalha enquanto você dorme" }
  ];
  var i = 0, parado = false, mexe = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var mostrar = function (n) {
    var v = VIDEOS[n];
    canal.innerHTML = '<img src="' + v.img + '" alt=""><span class="tv-texto"><em>Novo no canal</em><strong></strong></span>';
    canal.querySelector("strong").textContent = v.t;
  };
  mostrar(0);
  if (!mexe) return;
  var passar = function () {
    if (parado || document.hidden) return;
    tv.classList.add("chiando");
    setTimeout(function () { i = (i + 1) % VIDEOS.length; mostrar(i); }, 260);
    setTimeout(function () { tv.classList.remove("chiando"); }, 560);
  };
  setInterval(passar, 4200);
  ["mouseenter", "focus"].forEach(function (e) { tv.addEventListener(e, function () { parado = true; }); });
  ["mouseleave", "blur"].forEach(function (e) { tv.addEventListener(e, function () { parado = false; }); });
})();
