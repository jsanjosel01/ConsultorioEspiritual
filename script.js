// VARIABLES DE ESTADO
const TOTAL_AMULETOS = 3; // OBJETOS
const ENERGIA_ASTRAL = 3; // VIDA
const CODIGO_SECRETO = "172"; // NUMERO

// Guardo el estado del juego
const estado = {
  nombre: "",
  elementoRegente: "",
  codigoDescubierto: [],
  energia: ENERGIA_ASTRAL
};

// Array de objetos
const amuletos = [
  { id: "obj-cuarzo", nombre: "Cuarzo rosa", esMagico: true, icono: "💎" },
  { id: "obj-arana", nombre: "Araña negra", esMagico: false, icono: "🕷️" },
  { id: "obj-cartas", nombre: "Cartas del tarot", esMagico: true, icono: "🃏" },
  { id: "obj-hoja", nombre: "Hoja otoñal", esMagico: false, icono: "🍁" },
  { id: "obj-pendulo", nombre: "Péndulo oscuro", esMagico: true, icono: "🔮" },
  { id: "obj-ticket", nombre: "Ticket de compra", esMagico: false, icono: "🧾" }
];

let amuletosEncontrados = 0;
let codigoIntroducido = "";

// CAPTURAR LOS ELEMENTOS DEL DOM
const btnEmpezar = document.getElementById("btn-empezar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnIrVelas = document.getElementById("btn-ir-velas");
const btnSoplar = document.getElementById("btn-soplar");
const btnConjurar = document.getElementById("btn-conjurar");
const btnGanar = document.getElementById("btn-final");

const formularioInicio = document.getElementById("formulario-inicio");
const campoNombre = document.getElementById("campo-nombre");
const errorNombre = document.getElementById("error-nombre");
const campoSigno = document.getElementById("campo-signo");

const barraEnergia = document.getElementById("barra-energia");
const contenedorEnergia = document.getElementById("contenedor-energia");

const estanteria = document.getElementById("estanteria-objetos");
const tapete = document.getElementById("tapete-magico");
const mensajeAltar = document.getElementById("mensaje-altar");

const mazoCartas = document.getElementById("mazo-cartas");
const mensajeTarot = document.getElementById("mensaje-tarot");

const bolaCristal = document.getElementById("bola-cristal");
const velas = document.querySelectorAll(".vela-tecla");
const altarVelas = document.getElementById("altar-velas");
const mensajeRitual = document.getElementById("mensaje-ritual");

// Muestra un mensaje temporal de error en el altar o en el ritual
function mostrarAvisoError(contenedor, texto) {
  clearTimeout(contenedor._timer);
  contenedor.textContent = texto;
  contenedor.classList.add("visible");

  contenedor._timer = setTimeout(function() {
    contenedor.classList.remove("visible");
  }, 2500);
}

// NAVEGACIÓN ENTRE LAS PANTALLAS
// FUNCIÓN MOSTRAR LA PANTALLA, CAMBIA LAS ESCENAS
function mostrarPantalla(idPantalla) {
  document.querySelectorAll(".pantalla").forEach(function (pantalla) { 
    pantalla.classList.remove("activa"); // quita la clase activa para ocultarlas, las apaga
  });

  document.getElementById(idPantalla).classList.add("activa"); // añade la clase activa para mostrarla, enciende
}

// FUNCIÓN PINTAR ENERGIA ASTRAL
function pintarEnergia() {
  contenedorEnergia.innerHTML = "";

  // Creo un bucle for, que se va a repetir tantas veces como el máximo de energía que permite el juego(3 vidas).
  for (let i = 0; i < ENERGIA_ASTRAL; i++) { //estado.energia

    // Creo el icono de la bola de cristal
    const icono = document.createElement("span");
    icono.textContent = "🔮"; 
    icono.className = "icono-energia"; // clase css
    
    // Perder vidas, si la i(bola) que estamos pintando es mayor o igual a la energía actual que le queda al jugador, le ponemos la clase apagada.
    if (i >= estado.energia) {
      icono.classList.add("apagada"); // Con el css se vera transparente
    }
    contenedorEnergia.appendChild(icono); //coloca las bolas
  }
}

// FUNCIÓN PERDER ENERGIA ASTRAL
function perderEnergia() {
  estado.energia--; // le resto 1
  pintarEnergia(); // llama a la función
  
  // Comprobamos si nos hemos quedado a cero vidas, hemos perdido y mostrara la pantalla game over.
  if (estado.energia <= 0) {
    mostrarPantalla("pantalla-gameover");
    barraEnergia.style.display = "none"; // ocultamos la caja con las bolas de cristal enteras porque ya hemos perdido
  }
}

// amuletos.pop(); Borra el ultimo amuleto

// INICIALIZACIÓN GENERAR LOS OBJETOS EN EL DOM, LA ESTANTERIA
amuletos.forEach(function(amuleto) {
  const div = document.createElement("div");
  div.className = "objeto-magico";
  div.id = amuleto.id;
  div.draggable = true; 
  div.innerHTML = amuleto.icono + " " + amuleto.nombre;

  div.addEventListener("dragstart", function(event) {
    event.dataTransfer.setData("text/plain", amuleto.id);
    div.classList.add("arrastrando");
  });

  div.addEventListener("dragend", function() {
    div.classList.remove("arrastrando");
  });

  // Soporte táctil para móvil
  let inicioX = 0;
  let inicioY = 0;

  div.addEventListener("touchstart", function(event) {
    const toque = event.touches[0];
    inicioX = toque.clientX;
    inicioY = toque.clientY;
    div.classList.add("arrastrando");
    div.style.transition = "none";
    div.style.position = "relative";
    div.style.zIndex = "10";
  }, { passive: true });

  div.addEventListener("touchmove", function(event) {
    event.preventDefault(); // evita que la pantalla haga scroll mientras arrastras
    const toque = event.touches[0];
    const dx = toque.clientX - inicioX;
    const dy = toque.clientY - inicioY;

    div.style.transform = `translate(${dx}px, ${dy}px)`;
    tapete.classList.toggle("sobre-tapete", estaSobreTapete(toque.clientX, toque.clientY));
  }, { passive: false });

  function finalizarToque(event) {
    div.classList.remove("arrastrando");
    div.style.transition = "";
    div.style.transform = "";
    div.style.position = "";
    div.style.zIndex = "";
    tapete.classList.remove("sobre-tapete");

    const toque = event.changedTouches[0];
    if (event.type === "touchend" && toque && estaSobreTapete(toque.clientX, toque.clientY)) {
      procesarAmuleto(amuleto.id);
    }
  }

  div.addEventListener("touchend", finalizarToque);
  div.addEventListener("touchcancel", finalizarToque);

  estanteria.appendChild(div);
});


// EVENTOS (Listeners)

// Boton de empezar 
btnEmpezar.addEventListener("click", function() {
  mostrarPantalla("pantalla-registro"); // nos lleva al formulario
  barraEnergia.style.display = "flex"; // hace visible la barra de energía astral
  pintarEnergia(); // pinta las bolas de cristal
});

// Boton de reiniciar
btnReiniciar.addEventListener("click", function() {
  location.reload();
});

// Boton final del juego
btnGanar.addEventListener("click", function() {
  location.reload(); 
});


// FORMULARIO DE INICIO
formularioInicio.addEventListener("submit", function(event) {
  event.preventDefault(); 
  
  if (validarNombre() === false) {
    return; 
  }
  
  estado.nombre = campoNombre.value.trim(); 
  estado.elementoRegente = campoSigno.value;

  mostrarPantalla("pantalla-altar");
  
});


// Función validar nombre
function validarNombre() {
  const texto = campoNombre.value.trim();
  const valido = /^[\p{L}\s]{1,20}$/u.test(texto);

  campoNombre.classList.toggle("valido", valido);
  campoNombre.classList.toggle("invalido", !valido);

  if (valido) {
    errorNombre.textContent = "";
    errorNombre.classList.remove("visible");
  } else {
    errorNombre.textContent = texto.length > 20
      ? "Máximo 20 caracteres, mi amor."
      : "Amor, usa solo letras, máximo 20 caracteres.";
    errorNombre.classList.add("visible");
  }

  return valido;
}

campoNombre.addEventListener("input", validarNombre); //Validar con colores, si pongo blur solo si pincha fuera


// EL ALTAR DE MADAME ROUS (drag and drop)

// Cuando entramos en el tapiz arrastrando un objeto
tapete.addEventListener("dragenter", function(event) {
  event.preventDefault();
  tapete.classList.add("sobre-tapete"); // añade la clase para cambia de color
});

// Cuando movemos el objeto por encima del tapiz
tapete.addEventListener("dragover", function(event) {
  event.preventDefault(); // Necesario para poder soltar el obj
});

// Cuando sacamos el objeto fuera del tapiz sin haberlo soltado
tapete.addEventListener("dragleave", function() {
  tapete.classList.remove("sobre-tapete"); // quitale el brillo, porq ya no hay objeto
});


// Comprueba si el dedo está encima del tapete
function estaSobreTapete(x, y) {
  const rect = tapete.getBoundingClientRect();
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

// Lógica común para soltar un amuleto (sirve para ratón y para móvil)
function procesarAmuleto(idArrastrado) {
  if (amuletosEncontrados >= TOTAL_AMULETOS) return;

  const elementoArrastrado = document.getElementById(idArrastrado);

  // si por lo que sea soltamos algo que no es un amuleto, cancelamos y no hacemos nada
  if (!elementoArrastrado) return; 

  // Búsqueda en el array, buscamos en nuestra lista que objetos es y si es mágico o no
  const amuletoDatos = amuletos.find(function(item) {
    return item.id === idArrastrado;
  });
  if (!amuletoDatos) return;

  // Si es mágico
  if (amuletoDatos.esMagico === true) {
    elementoArrastrado.style.display = "none"; // se hace invisible
    amuletosEncontrados++; // sumo 1 al contador de amuletos
    // Mensajes del tapiz 
    tapete.textContent = "Arrastra los amuletos aquí ("+ amuletosEncontrados + "/" + TOTAL_AMULETOS +")";
    mensajeAltar.classList.remove("visible"); // Esto oculta el msn del error

    // Sí encontramos todos los obj mágicos
    if (amuletosEncontrados === TOTAL_AMULETOS) {
      tapete.textContent = "Aura alineada"; // msn de buena energía
      tapete.classList.add("alineada");

      // Guardamos la pista en el estado del juego para la pantalla final
      estado.codigoDescubierto.push("MAGIA");

      setTimeout(function() {
        mostrarPantalla("pantalla-tarot");
      }, 1500);
    }

  // No es mágico
  } else {
    //Msn de enfado, de error.
    mostrarAvisoError(mensajeAltar, amuletoDatos.nombre + " ¿Qué haces metiendo eso en mi altar?");
    perderEnergia(); // Le quito vida
  }
}

// EVENTO DROP. Cuando finalmente soltamos el objeto en el altar
tapete.addEventListener("drop", function(event) {
  event.preventDefault();
  tapete.classList.remove("sobre-tapete");

  // Recuperamos el obj, leemos la memoria del ratón para saber el id de lo que acabamos de soltar
  const idArrastrado = event.dataTransfer.getData("text/plain");
  procesarAmuleto(idArrastrado);
});


// LA TIRADA DE CARTAS DEL TAROT
mazoCartas.addEventListener("click", function() {
  mazoCartas.classList.add("girando"); // añado la clase girando
  mazoCartas.style.pointerEvents = "none"; // none, se desactiva para que no se pulse más veces.

  setTimeout(function() {
    mazoCartas.innerHTML = '<span>1</span> <span>7</span> <span>2</span>';
    mazoCartas.classList.remove("girando");

    mensajeTarot.innerHTML = "¡Uy, uy, mi amor! Las cartas han hablado recuerda estos números, son la clave de tus arcanos. Corre al altar antes de que se apaguen las velas.";

    btnIrVelas.style.display = "block"; // aparece el btn
    
  }, 300); // 300 milisegundos
  
});

// Boton de ir a las velas.
btnIrVelas.addEventListener("click", function() {
  mostrarPantalla("pantalla-ritual"); // va a la sala 5
});


// EL RITUAL DE VELAS
altarVelas.addEventListener("click", function(event) {
  // busco si lo he marcado, clik es un btn de vela. Delegación de eventos
  const vela = event.target.closest(".vela-tecla");

  // si hemos hecho clic en el contenedor pero NO en una vela, ignoramos el clic
  if (!vela) return;
    
  // si ya ha metido 3 num, no dejamos que escriba más
  if (codigoIntroducido.length >= 3) return;

  // leemos el num de la vela que acaba de pulsar
  const numeroPulsado = vela.getAttribute("data-digit");
    
  // sumamos el num al código y lo mostramos
  clearTimeout(bolaCristal._timer);
  bolaCristal.style.color = "";
  mensajeRitual.classList.remove("visible");
  codigoIntroducido += numeroPulsado;
  bolaCristal.textContent = codigoIntroducido;
});


//Boton soplar, borrar las velas
btnSoplar.addEventListener("click", function() {
  clearTimeout(bolaCristal._timer);
  bolaCristal.style.color = "";
  mensajeRitual.classList.remove("visible");
  codigoIntroducido = ""; 
  bolaCristal.textContent = "---"; 
});

// Boton conjurar, comprobar si el num es correcto
btnConjurar.addEventListener("click", function() {
  
  if (codigoIntroducido === CODIGO_SECRETO) {
    // si acierta
    btnConjurar.disabled = true;
    clearTimeout(bolaCristal._timer);
    mensajeRitual.classList.remove("visible");
    bolaCristal.style.color = "#4ade80";
    setTimeout(function() {
      prepararDespedida();
      mostrarPantalla("pantalla-final"); 
    }, 500);

    // si no, pierde vida
  } else {
    const aviso = codigoIntroducido.length < 3
      ? "Necesito los 3 números sagrados, cariño."
      : "¡Ese número no es! Mira bien las cartas.";

    perderEnergia();
    codigoIntroducido = "";
    bolaCristal.textContent = "---";

    if (estado.energia > 0) {
      clearTimeout(bolaCristal._timer);
      bolaCristal.style.color = "#ff6b81";
      
      bolaCristal._timer = setTimeout(function() {
        bolaCristal.style.color = "";
      }, 650);
      mostrarAvisoError(mensajeRitual, aviso);
    }
  }
});


// Función de cierre final, las cartas han hablado.
function prepararDespedida() {
  const mensajeFinal = document.getElementById("mensaje-final");

  // Rescato los datos del jugador desde el estado
  const nombre = estado.nombre;
  const elemento = estado.elementoRegente;
  let textoPersonalizado = "";

  if (elemento === "fuego") {
    textoPersonalizado = `¡Las llamas han hablado, ${nombre}! Como criatura de Fuego, tu energía es arrolladora. El 172 marca un nuevo comienzo donde quemarás los obstáculos y brillarás con fuerza. ¡Arrasa, mi amor!`;
  } else if (elemento === "agua") {
    textoPersonalizado = `¡Las mareas te protegen, ${nombre}! Tu intuición de Agua te ha guiado hasta la verdad. El 172 te augura un ciclo de paz donde todo fluye a tu favor. ¡Déjate llevar, cariño!`;
  } else if (elemento === "tierra") {
    textoPersonalizado = `¡Los astros te enraízan, ${nombre}! Como buen signo de Tierra, tu voluntad es inquebrantable. El 172 es el número de la cosecha, tu esfuerzo dará frutos dorados. ¡Pisa fuerte!`;
  } else if (elemento === "aire") {
    textoPersonalizado = `¡Los vientos soplan a tu favor, ${nombre}! Tu mente ágil de Aire ha descifrado el misterio. El 172 te trae un huracán de creatividad y cambios. ¡Vuela alto, mi amor!`;
  }

  mensajeFinal.textContent = textoPersonalizado;
}

// Partículas mágicas de fondo
function crearParticulas() {
  const contenedor = document.getElementById("fondo-particulas");
  if (!contenedor) return;

  const totalParticulas = 22;

  for (let i = 0; i < totalParticulas; i++) {
    const particula = document.createElement("span");
    particula.className = i % 3 === 0 ? "particula-magica lila" : "particula-magica";

    const tamano = (Math.random() * 3 + 2).toFixed(1);
    const izquierda = (Math.random() * 100).toFixed(2);
    const duracion = (Math.random() * 10 + 10).toFixed(1);
    const retraso = (Math.random() * -20).toFixed(1);
    const deriva = ((Math.random() - 0.5) * 50).toFixed(0) + "px";
    const opacidad = (Math.random() * 0.35 + 0.25).toFixed(2);

    particula.style.width = tamano + "px";
    particula.style.height = tamano + "px";
    particula.style.left = izquierda + "%";
    particula.style.animationDuration = duracion + "s";
    particula.style.animationDelay = retraso + "s";
    particula.style.setProperty("--deriva", deriva);
    particula.style.setProperty("--opacidad-max", opacidad);

    contenedor.appendChild(particula);
  }
}

crearParticulas();

