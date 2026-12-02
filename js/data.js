/* =========================================================
   Datos del programa intensivo — Português em 16 semanas
   Edita este archivo para cambiar semanas, videos o recursos.
   ========================================================= */

window.PROGRAMA = {
  fases: [
    {
      id: 1, nombre: "Ouvido e base", semanas: "1–4", nivel: "A1 → A2", color: "verde",
      meta: "Distinguir los sonidos del portugués, sobrevivir en situaciones básicas y mantener 10 minutos de conversación sin pasar al español."
    },
    {
      id: 2, nombre: "Conversa funcional", semanas: "5–8", nivel: "A2 → B1", color: "azul",
      meta: "Contar historias en pasado, resolver trámites (Uber, hotel, farmacia) y opinar con conectores naturales durante 20 minutos."
    },
    {
      id: 3, nombre: "Imersão", semanas: "9–12", nivel: "B1", color: "amarelo",
      meta: "Usar subjuntivo e infinitivo personal, entender series con subtítulos en portugués y conversar 30 minutos con distintos nativos."
    },
    {
      id: 4, nombre: "Brasil real", semanas: "13–16", nivel: "B1+ → B2", color: "acai",
      meta: "Entender acentos regionales, desenvolverte en un viaje o reunión real y sostener 45 minutos de conversación con soltura."
    }
  ],

  semanas: [
    /* ---------------- FASE 1 ---------------- */
    {
      n: 1, fase: 1, titulo: "Los sonidos que el español no tiene",
      objetivo: "Entrenar el oído antes que la boca: vocales abiertas y cerradas, nasales y las consonantes que delatan el portuñol.",
      gramatica: "Pronombres (eu, você, ele/ela, a gente, vocês, eles). Ser y estar en presente.",
      situacion: "Saludar, presentarte, decir de dónde eres y a qué te dedicas.",
      videos: ["m-OLshYF07I", "U6Z2PKb8ksg"],
      escucha: "Tá Falado (UT Austin): primeros episodios de pronunciación, pensados para hispanohablantes.",
      lectura: "De lá pra cá (UnB), capítulo 1.",
      mision: "Grábate 1 minuto presentándote. Escúchate junto al audio nativo y anota 3 sonidos que suenan a español.",
      tareas: [
        "Practicar ão / ãe / õe y la -m final 15 min diarios",
        "Distinguir é/ê y ó/ô (avó / avô, pé / pê)",
        "t/d + i = tchi / dji (tia, dia, noite, cidade)",
        "R inicial y RR suenan como una j suave (rato, carro)",
        "Grabar la presentación de 1 minuto"
      ]
    },
    {
      n: 2, fase: 1, titulo: "Supervivencia en Brasil",
      objetivo: "Resolver lo básico sin traducir: pedir, pagar, preguntar y entender números rápidos.",
      gramatica: "Presente de verbos regulares (-ar, -er, -ir) e irregulares clave: ter, ir, fazer, querer, poder.",
      situacion: "Padaria, restaurante, precios en reais, la hora, pedir direcciones.",
      videos: ["H6UGVnW0nz8"],
      escucha: "Curso básico de Speaking Brazilian: 1 lección diaria con subtítulos.",
      lectura: "De lá pra cá, capítulos 2 y 3.",
      mision: "Primer intercambio de idiomas de 30 minutos (Tandem o HelloTalk): 15 min en español, 15 min en portugués.",
      tareas: [
        "Números 0–1000 y precios en voz alta",
        "Conjugar ter, ir, fazer, querer y poder en presente",
        "Crear un mazo Anki con 50 frases de supervivencia",
        "Primer intercambio de 30 minutos"
      ]
    },
    {
      n: 3, fase: 1, titulo: "El portugués que de verdad se habla",
      objetivo: "Dejar de hablar «portugués de libro»: reducciones, muletillas y el futuro con ir.",
      gramatica: "Ir + infinitivo (vou fazer). Formas habladas: tá, tô, pra, pro, cê, né. «A gente» en lugar de «nós».",
      situacion: "Hacer planes, invitar, aceptar y rechazar.",
      videos: ["-C-btAPV4B8"],
      escucha: "Clica Brasil (UT Austin): videos cortos con transcripción y glosario de reducciones.",
      lectura: "Revisa la sección «Trampas del portuñol» de este sitio y las reglas de conversión ES → PT.",
      mision: "Dos conversaciones esta semana. Usa «a gente», «tô» y «pra» al menos 5 veces cada una.",
      tareas: [
        "Aprender los 15 falsos amigos de este sitio",
        "Practicar el enlace entre palabras (shadowing de 5 min)",
        "Hacer 2 conversaciones con nativos",
        "Escribir 10 planes para el fin de semana con «vou + verbo»"
      ]
    },
    {
      n: 4, fase: 1, titulo: "Contar lo que pasó · Evaluación 1",
      objetivo: "Narrar tu día de ayer y cerrar la fase con una conversación de 10 minutos sin español.",
      gramatica: "Pretérito perfeito: regulares (falei, comi, abri) e irregulares (fui, fiz, tive, estive, pude, quis, disse).",
      situacion: "Contar el fin de semana, un viaje o un problema.",
      videos: ["HuW57Gjop5Q"],
      escucha: "LOL: Se Rir, Já Era! (Prime Video) en fragmentos, con subtítulos en portugués.",
      lectura: "Letras de 3 canciones brasileñas que te gusten (leer mientras escuchas).",
      mision: "Conversación de 10 minutos sin cambiar al español. Pídele a tu compañero que anote tus errores.",
      tareas: [
        "Conjugar los 10 irregulares del pretérito",
        "Grabar 2 minutos contando tu fin de semana",
        "Conversación de evaluación de 10 minutos",
        "Completar el checklist de la evaluación 1"
      ],
      evaluacion: true
    },

    /* ---------------- FASE 2 ---------------- */
    {
      n: 5, fase: 2, titulo: "Describir el pasado",
      objetivo: "Combinar perfeito e imperfeito como un nativo para contar historias con contexto.",
      gramatica: "Pretérito imperfeito (eu falava, era, tinha, ia) frente al perfeito.",
      situacion: "Hablar de tu infancia, tu ciudad y trabajos anteriores.",
      videos: ["rPyijDBTYgI"],
      escucha: "Desjuntados (Prime Video), episodios 1 y 2 con subtítulos en portugués.",
      lectura: "Noticia breve en Agência Brasil cada día (5 minutos).",
      mision: "Cuenta una anécdota de infancia de 3 minutos en una clase o intercambio.",
      tareas: [
        "Diferenciar perfeito e imperfeito con 20 frases propias",
        "Ver 2 episodios de una serie con subtítulos en portugués",
        "Extraer 10 frases útiles de la serie a Anki",
        "Primera clase con tutor de corrección (opcional, de pago)"
      ]
    },
    {
      n: 6, fase: 2, titulo: "Resolver trámites",
      objetivo: "Desenvolverte en situaciones con presión: transporte, alojamiento, salud y compras.",
      gramatica: "Pronombres de objeto en el habla («eu vi ele») frente a lo escrito («eu o vi»). Ficar y sus 5 usos. Contracciones: no, na, do, da, pelo, pela.",
      situacion: "Uber, hotel o Airbnb, farmacia, devolver un producto, pagar con Pix.",
      videos: ["MDTI_ONRPDc"],
      escucha: "Speaking Brazilian Podcast: un episodio por día.",
      lectura: "Clica Brasil: 3 transcripciones de conversaciones cotidianas.",
      mision: "Role-play de 3 situaciones con tu intercambio: hotel, farmacia y Uber.",
      tareas: [
        "Dominar no / na / do / da / pelo / pela",
        "Escribir 5 frases con cada uso de «ficar»",
        "Role-play de 3 trámites",
        "Shadowing diario de 5 minutos"
      ]
    },
    {
      n: 7, fase: 2, titulo: "Opinar sin sonar a traducción",
      objetivo: "Dar opiniones, matizar y usar los conectores que hacen sonar natural.",
      gramatica: "Acho que, na verdade, tipo, então, aí, sabe?, pois é. Comparativos y superlativos.",
      situacion: "Debatir sobre series, trabajo, ciudades y comida.",
      videos: ["5em2rhzvSjQ"],
      escucha: "Manhãs de Setembro (Prime Video) con subtítulos en portugués. Podcast Carioca Connection.",
      lectura: "BBC News Brasil: un artículo corto por día.",
      mision: "Tres conversaciones donde defiendas una opinión durante al menos 5 minutos.",
      tareas: [
        "Usar 8 conectores en cada conversación",
        "Ver 2 episodios de Manhãs de Setembro",
        "Escuchar 3 episodios de Carioca Connection",
        "Grabar una opinión de 2 minutos sobre una serie"
      ]
    },
    {
      n: 8, fase: 2, titulo: "Fluidez con shadowing · Evaluación 2",
      objetivo: "Acelerar la boca con imitación intensiva y cerrar la fase con 20 minutos de conversación.",
      gramatica: "Repaso: pasados, pronombres, ficar, contracciones.",
      situacion: "Narrar una historia larga con inicio, problema y final.",
      videos: ["WZz_1_Me9-E", "v9KK4-5VF0k"],
      escucha: "Shadowing diario de 10 minutos con un audio nativo corto.",
      lectura: "Una crônica breve del Portal da Crônica Brasileira (Rubem Braga, Otto Lara Resende, Stanislaw Ponte Preta).",
      mision: "Conversación de 20 minutos con un nativo que no hable español.",
      tareas: [
        "Shadowing de 10 minutos durante 6 días",
        "Leer una crônica completa en voz alta",
        "Conversación de evaluación de 20 minutos",
        "Completar el checklist de la evaluación 2"
      ],
      evaluacion: true
    },

    /* ---------------- FASE 3 ---------------- */
    {
      n: 9, fase: 3, titulo: "Deseos, dudas y consejos",
      objetivo: "Expresar deseo, duda y recomendación con el subjuntivo presente.",
      gramatica: "Presente do subjuntivo (espero que, talvez, quero que, é importante que). Imperativo hablado.",
      situacion: "Pedir y dar consejos, hacer recomendaciones de viaje.",
      videos: ["buJC2pLStB0"],
      escucha: "Tremembé (Prime Video) con subtítulos en portugués: acento de São Paulo.",
      lectura: "Un artículo de opinión en BBC News Brasil.",
      mision: "Dale consejos de viaje por Chile a un brasileño durante 10 minutos.",
      tareas: [
        "Conjugar 15 verbos en subjuntivo presente",
        "Ver 2 episodios de Tremembé",
        "Hacer 3 conversaciones de 30 minutos",
        "Diario de voz: 2 minutos diarios"
      ]
    },
    {
      n: 10, fase: 3, titulo: "Lo que el español ya no usa",
      objetivo: "Dominar el futuro do subjuntivo y el infinitivo personal, las dos marcas de un portugués avanzado.",
      gramatica: "Futuro do subjuntivo (quando eu tiver, se você quiser, assim que puder). Infinitivo pessoal (para a gente fazer / para nós fazermos).",
      situacion: "Planificar un viaje o un proyecto con condiciones.",
      videos: ["eJbQQHBRUx8"],
      escucha: "Podcast Café Brasil (nativo, de cultura y sociedad).",
      lectura: "«A Cartomante», cuento corto de Machado de Assis publicado por la Academia Brasileira de Letras (con diccionario).",
      mision: "Explica tu plan para viajar a Brasil con 10 frases condicionales.",
      tareas: [
        "Escribir 20 frases con «quando / se / assim que» + futuro do subjuntivo",
        "Escuchar 2 episodios de Café Brasil",
        "Conversación de 30 minutos sobre planes",
        "Repasar todos los errores anotados desde la semana 1"
      ]
    },
    {
      n: 11, fase: 3, titulo: "Gírias y registro",
      objetivo: "Entender la calle: jerga, ironía y las diferencias entre Río y São Paulo.",
      gramatica: "Gírias: legal, beleza, valeu, cara, mano, tá ligado?, que saco, top, show. Registro formal frente a informal.",
      situacion: "Conversaciones informales, grupos de WhatsApp, humor.",
      videos: ["-C-btAPV4B8"],
      escucha: "Dom (Prime Video) con subtítulos en portugués: acento carioca y mucha jerga.",
      lectura: "Comentarios y memes en portugués (cuentas brasileñas que te gusten).",
      mision: "Conversa con 3 nativos de ciudades distintas y anota diferencias de acento.",
      tareas: [
        "Aprender 30 gírias con ejemplos reales",
        "Ver 3 episodios de Dom",
        "3 conversaciones con nativos de distintas regiones",
        "Cambiar redes sociales y celular a portugués"
      ]
    },
    {
      n: 12, fase: 3, titulo: "Discutir temas reales · Evaluación 3",
      objetivo: "Sostener 30 minutos de conversación sobre temas complejos sin recurrir al español.",
      gramatica: "Repaso de subjuntivos e infinitivo personal en conversación libre.",
      situacion: "Debate sobre noticias, trabajo, tecnología o cultura.",
      videos: ["eJbQQHBRUx8"],
      escucha: "Playlist Bate-papo de Speaking Brazilian: conversaciones nativas.",
      lectura: "Dos noticias de Agência Brasil y su discusión oral.",
      mision: "Conversación de 30 minutos sobre una noticia, sin español.",
      tareas: [
        "Preparar 3 temas de debate con vocabulario",
        "Conversación de evaluación de 30 minutos",
        "Grabarte 5 minutos y contar errores por minuto",
        "Completar el checklist de la evaluación 3"
      ],
      evaluacion: true
    },

    /* ---------------- FASE 4 ---------------- */
    {
      n: 13, fase: 4, titulo: "Acentos de todo Brasil",
      objetivo: "Entender a cualquier brasileño, no solo al de los videos para estudiantes.",
      gramatica: "Rasgos regionales: nordestino, carioca, paulista, mineiro, gaúcho (tu con verbo en 3.ª persona, «bah», «uai», «oxe»).",
      situacion: "Escuchar entrevistas callejeras y conversaciones sin guion.",
      videos: ["U6Z2PKb8ksg"],
      escucha: "Cangaço Novo (Prime Video): acento del sertão de Ceará. Easy Portuguese (entrevistas en la calle).",
      lectura: "Una crônica o cuento ambientado en otra región de Brasil.",
      mision: "Describe a tu intercambio 3 diferencias de acento que hayas notado.",
      tareas: [
        "Ver 3 episodios de Cangaço Novo",
        "Ver 3 entrevistas de Easy Portuguese sin subtítulos",
        "Conversar con alguien del nordeste o del sur",
        "Shadowing de un acento distinto al que más escuchas"
      ]
    },
    {
      n: 14, fase: 4, titulo: "Portugués para trabajar",
      objetivo: "Presentarte profesionalmente, explicar tu trabajo y participar en una reunión.",
      gramatica: "Registro formal: o senhor / a senhora, gostaria de, poderia. Números, porcentajes y datos en voz alta.",
      situacion: "Pitch de 2 minutos, reunión con clientes, small talk de oficina.",
      videos: ["MDTI_ONRPDc"],
      escucha: "Un podcast de negocios o marketing brasileño de tu área.",
      lectura: "Un artículo de tu industria en portugués.",
      mision: "Graba un pitch profesional de 2 minutos y pide feedback a un nativo.",
      tareas: [
        "Escribir y ensayar tu pitch de 2 minutos",
        "Practicar leer en voz alta cifras y porcentajes",
        "Simular una reunión de 20 minutos",
        "Aprender 30 términos de tu área en portugués"
      ]
    },
    {
      n: 15, fase: 4, titulo: "Semana de inmersión total",
      objetivo: "Vivir una semana en portugués: todo el input, todo el pensamiento, todo lo posible.",
      gramatica: "Corrección fina de los errores que más se repiten en tus grabaciones.",
      situacion: "Simulación de viaje completo: aeropuerto, check-in, transporte, Pix, emergencias y conversación casual.",
      videos: ["HuW57Gjop5Q"],
      escucha: "Tudo ou Nada: Seleção Brasileira (Prime Video): habla espontánea, sin guion.",
      lectura: "Un libro corto o una antología de crônicas.",
      mision: "Simula un día completo de viaje con tu tutor o intercambio (60 minutos).",
      tareas: [
        "7 días con todo el input en portugués",
        "Pensar en portugués durante tus traslados",
        "Simulación de viaje de 60 minutos",
        "Corregir tus 10 errores más frecuentes"
      ]
    },
    {
      n: 16, fase: 4, titulo: "Prueba final y plan de mantenimiento",
      objetivo: "Comprobar que puedes hablar portugués en Brasil y dejar un hábito para seguir creciendo.",
      gramatica: "Revisión general con tareas orales tipo Celpe-Bras (examen oficial de Brasil).",
      situacion: "Conversación larga con un nativo desconocido y una presentación personal grabada.",
      videos: ["v9KK4-5VF0k"],
      escucha: "Elige tu serie brasileña favorita y mírala sin subtítulos.",
      lectura: "Acervo Celpe-Bras (UFRGS): tareas orales de exámenes anteriores.",
      mision: "Conversación de 45 minutos con un nativo y un video de 3 minutos «minha vida em português».",
      tareas: [
        "Conversación final de 45 minutos",
        "Grabar el video de 3 minutos",
        "Comparar con tu grabación de la semana 1",
        "Definir tu rutina de mantenimiento (30 min/día)"
      ],
      evaluacion: true
    }
  ],

  evaluaciones: {
    4: ["Me presento y hablo de mi trabajo sin leer", "Distingo pão / pau y avó / avô al escuchar", "Cuento mi fin de semana en pasado", "Hablo 10 minutos sin pasar al español"],
    8: ["Narro una anécdota usando perfeito e imperfeito", "Resuelvo un trámite (hotel, farmacia, Uber) sin ayuda", "Doy y defiendo una opinión con conectores", "Hablo 20 minutos con un nativo que no sabe español"],
    12: ["Uso subjuntivo presente y futuro sin pensarlo mucho", "Entiendo una serie con subtítulos en portugués", "Reconozco gírias comunes y respondo con ellas", "Hablo 30 minutos sobre un tema complejo"],
    16: ["Entiendo acentos de al menos 3 regiones", "Hago un pitch profesional de 2 minutos", "Me desenvuelvo en una simulación de viaje completa", "Hablo 45 minutos y disfruto la conversación"]
  },

  rutina: {
    semana: [
      { bloque: "Traslado o desayuno", min: 30, que: "Escucha activa: podcast o lección del día. Pausa y repite frases." },
      { bloque: "Mañana", min: 30, que: "Anki (vocabulario y frases) + 20 minutos de la gramática de la semana." },
      { bloque: "Almuerzo", min: 20, que: "Shadowing: 5 minutos de audio nativo, 4 repeticiones, o una conversación de «Frases para repetir» en modo role-play." },
      { bloque: "Tarde o noche", min: 60, que: "Conversación (intercambio o tutor) o un episodio de serie con subtítulos en portugués + 10 frases a Anki." },
      { bloque: "Antes de dormir", min: 15, que: "Diario de voz: grábate 2 minutos sobre tu día. Lectura breve." }
    ],
    sabado: "4 horas: 2 episodios de serie, 1 hora de conversación y repaso semanal de errores.",
    domingo: "1,5 horas: lectura por gusto, revisar el checklist y planificar la semana siguiente."
  },

  videos: [
    { id: "H6UGVnW0nz8", lista: "PLVPq-uWoe5kntXhtt0UUHVfCPnuGzQryZ", titulo: "Curso básico completo (playlist)", canal: "Speaking Brazilian", nivel: "A1–A2", cat: "Clases", nota: "Lecciones cortas y ordenadas desde cero, con subtítulos. Úsalo como columna vertebral de la fase 1." },
    { id: "m-OLshYF07I", titulo: "Los sonidos nasales del portugués", canal: "Speaking Brazilian", nivel: "A1", cat: "Pronunciación", nota: "El sonido que más delata a un hispanohablante. Mira, repite y grábate." },
    { id: "U6Z2PKb8ksg", titulo: "¿Pão o pau? Prueba de escucha", canal: "Speaking Brazilian", nivel: "A1–A2", cat: "Pronunciación", nota: "Pares de palabras que el oído hispano confunde. Repítelo en la semana 13 para medir tu avance." },
    { id: "-C-btAPV4B8", titulo: "Cómo unir palabras para sonar nativo", canal: "Speaking Brazilian", nivel: "A2–B1", cat: "Pronunciación", nota: "Por qué los brasileños parecen hablar «todo junto» y cómo imitarlo." },
    { id: "HuW57Gjop5Q", titulo: "¿Cuánto toma aprender portugués? (y si hablas español)", canal: "Speaking Brazilian", nivel: "Todos", cat: "Consejos", nota: "Expectativas realistas para hispanohablantes. Ideal para la semana 1." },
    { id: "v9KK4-5VF0k", titulo: "Cómo mejorar tu portugués en 30 días", canal: "Speaking Brazilian", nivel: "Todos", cat: "Consejos", nota: "Plan de hábitos diarios. Complementa la rutina de este programa." },
    { id: "WZz_1_Me9-E", titulo: "Practica conversación conmigo: las fiestas de fin de año", canal: "Speaking Brazilian", nivel: "A2–B1", cat: "Habla", nota: "Responde en voz alta en las pausas del video. Es el ejercicio base del shadowing que usas desde la semana 8." },
    { id: "buJC2pLStB0", titulo: "¿Hay que estudiar gramática?", canal: "Speaking Brazilian", nivel: "Todos", cat: "Consejos", nota: "Cuánta gramática necesitas realmente para hablar." },
    { id: "rPyijDBTYgI", titulo: "Los brasileños no dicen «sim»", canal: "Speaking Brazilian", nivel: "A2–B1", cat: "Habla", nota: "Cómo responden realmente los brasileños. Te hace sonar natural de inmediato." },
    { id: "5em2rhzvSjQ", titulo: "Por qué a los brasileños les cuesta decir «no»", canal: "Speaking Brazilian", nivel: "A2–B1", cat: "Cultura", nota: "Cultura y cortesía: cómo rechazar sin ser brusco." },
    { id: "MDTI_ONRPDc", titulo: "¿«Para» o «a»? El error que cometen hasta los brasileños", canal: "Speaking Brazilian", nivel: "B1", cat: "Gramática", nota: "Preposiciones de movimiento como se usan en el habla real." },
    { id: "eJbQQHBRUx8", lista: "PLVPq-uWoe5km0VdfrQxLFex5Cs98wQYfH", titulo: "Bate-papo: conversaciones nativas (playlist)", canal: "Speaking Brazilian", nivel: "B1–B2", cat: "Escucha", nota: "Conversaciones reales para la fase 3 y 4. Primero con subtítulos, luego sin ellos." }
  ],

  canales: [
    { nombre: "Speaking Brazilian", url: "https://www.youtube.com/speakingbrazilian", nivel: "A1–B2", que: "Clases semanales de pronunciación, gramática y expresiones." },
    { nombre: "Easy Portuguese", url: "https://www.youtube.com/channel/UCGItHJHk5zoYHRQD6ZQ-mrA", nivel: "A2–B2", que: "Entrevistas en las calles de Brasil con subtítulos dobles." },
    { nombre: "Varal de Histórias", url: "https://www.youtube.com/@VaraldeHistorias", nivel: "A1–A2", que: "Cuentos narrados despacio y con claridad." },
    { nombre: "O Show da Luna", url: "https://www.youtube.com/@OShowDaLuna", nivel: "A1–A2", que: "Animación infantil con portugués claro y vocabulario cotidiano." },
    { nombre: "Brasil Escola", url: "https://www.youtube.com/@brasilescola/", nivel: "B1–B2", que: "Clases para estudiantes brasileños: portugués nativo y temas variados." },
    { nombre: "Porta dos Fundos", url: "https://www.youtube.com/@portadosfundos", nivel: "B2", que: "Sketches de humor: jerga, ironía y velocidad real." }
  ],

  audio: [
    { nombre: "Tá Falado", url: "https://coerll.utexas.edu/brazilpod/tafalado/", nivel: "A1–B1", que: "Podcast de la Universidad de Texas sobre pronunciación y gramática del portugués pensado para quienes ya hablan español. 46 episodios con transcripción en PDF (sitio archivado, sigue disponible)." },
    { nombre: "Clica Brasil", url: "https://laits.utexas.edu/clicabrasil/index.html", nivel: "A2–B2", que: "Videos cortos de brasileños reales con transcripción, traducción y glosario de la Universidad de Texas." },
    { nombre: "Speaking Brazilian Podcast", url: "https://open.spotify.com/show/7bqpF6oR6mifWxM8PMHU2Y", nivel: "A2–B1", que: "Lecciones en audio de 10–15 minutos." },
    { nombre: "Carioca Connection", url: "https://podcasts.apple.com/podcast/id1111786097", nivel: "B1–B2", que: "Conversaciones informales entre cariocas con expresiones auténticas." },
    { nombre: "Café Brasil", url: "https://portal.lucianopires.com.br/categoria/podcasts/", nivel: "B2", que: "Podcast nativo de Luciano Pires sobre cultura y sociedad, con episodios nuevos cada semana." }
  ],

  lecturas: {
    "A1": [
      { titulo: "De lá pra cá", autor: "Isabella Oliveira y Raiany Souza (UnB)", url: "https://core.ac.uk/download/489819224.pdf", gratis: true, que: "Libro introductorio de portugués de Brasil nivel A1, con enfoque comunicativo. PDF gratuito." },
      { titulo: "Transcripciones de Tá Falado", autor: "Universidad de Texas", url: "https://coerll.utexas.edu/brazilpod/tafalado/lesson-01.html", gratis: true, que: "Cada lección trae el diálogo en PDF en portugués, español e inglés. Empieza por la lección 1 y avanza con el menú de la página." },
      { titulo: "Cuentos de Varal de Histórias", autor: "YouTube", url: "https://www.youtube.com/@VaraldeHistorias", gratis: true, que: "Activa los subtítulos automáticos en portugués y lee mientras escuchas." }
    ],
    "A2": [
      { titulo: "Letras de canciones brasileñas", autor: "Letras.mus.br", url: "https://www.letras.mus.br/", gratis: true, que: "Elige artistas que te gusten y lee la letra mientras escuchas. Canta en voz alta: es shadowing con música." },
      { titulo: "Transcripciones de Clica Brasil", autor: "Universidad de Texas", url: "https://laits.utexas.edu/clicabrasil/index.html", gratis: true, que: "Lee lo que dicen brasileños reales mientras los escuchas. Empieza por las primeras unidades: el material sube hasta nivel intermedio-avanzado." }
    ],
    "B1": [
      { titulo: "Agência Brasil", autor: "Agencia pública de noticias", url: "https://agenciabrasil.ebc.com.br/", gratis: true, que: "Noticias claras y gratuitas. Lee una al día y resúmela en voz alta." },
      { titulo: "BBC News Brasil", autor: "BBC", url: "https://www.bbc.com/portuguese", gratis: true, que: "Artículos y explicadores de actualidad con lenguaje accesible." },
      { titulo: "Portal da Crônica Brasileira", autor: "Instituto Moreira Salles y Fundação Casa de Rui Barbosa", url: "https://cronicabrasileira.org.br/", gratis: true, que: "Crônicas completas de Rubem Braga, Otto Lara Resende, Stanislaw Ponte Preta y otros: textos cortos y cotidianos, el género más brasileño." }
    ],
    "B2": [
      { titulo: "A Cartomante", autor: "Machado de Assis · Academia Brasileira de Letras", url: "https://academia.org.br/abl/media/A%20CARTOMANTE_MACHADO%20DE%20ASSIS.PDF", gratis: true, que: "Cuento completo y gratuito en el sitio de la Academia Brasileira de Letras. Lenguaje del siglo XIX: úsalo con diccionario." },
      { titulo: "Acervo Celpe-Bras", autor: "UFRGS", url: "https://www.ufrgs.br/acervocelpebras/", gratis: true, que: "Exámenes anteriores y documentos públicos del examen oficial de portugués para extranjeros, reunidos por la Universidade Federal do Rio Grande do Sul. Ideal para la semana 16." },
      { titulo: "Celpe-Bras: información oficial", autor: "INEP (Gobierno de Brasil)", url: "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/celpe-bras", gratis: true, que: "Fechas, inscripción y formato del examen, directo del organismo que lo aplica." },
      { titulo: "Felicidade Clandestina", autor: "Clarice Lispector", url: "https://www.skoob.com.br/livro/927ED58030", gratis: false, que: "Cuentos breves e intensos de una de las grandes autoras brasileñas (editorial Rocco). Ficha del libro en Skoob, la red de lectores de Brasil." }
    ]
  },

  series: [
    { titulo: "LOL: Se Rir, Já Era!", tipo: "Reality de comedia", nivel: "A2–B1", acento: "Variado", semana: 4, que: "Humoristas brasileños intentando no reírse. Frases cortas, mucha improvisación y humor cotidiano." },
    { titulo: "Desjuntados", tipo: "Comedia", nivel: "A2–B1", acento: "Río / São Paulo", semana: 5, que: "Comedia de relaciones con diálogos rápidos y coloquiales: perfecta para el portugués de la vida diaria." },
    { titulo: "Manhãs de Setembro", tipo: "Drama", nivel: "B1", acento: "Paulista", semana: 7, que: "Cassandra (Liniker), motoboy en São Paulo, descubre que tiene un hijo. Diálogos naturales y emotivos." },
    { titulo: "Tremembé", tipo: "Drama de crímenes reales", nivel: "B1", acento: "Paulista", semana: 9, que: "Ambientada en la prisión de Tremembé con presos de casos reales que marcaron a Brasil. Una de las series brasileñas más vistas de 2025." },
    { titulo: "Dom", tipo: "Policial", nivel: "B1–B2", acento: "Carioca", semana: 11, que: "Basada en la historia real de Pedro Dom, joven de Río que entra en el mundo del crimen, y su padre policía. Mucha jerga carioca." },
    { titulo: "Cangaço Novo", tipo: "Acción / western", nivel: "B2", acento: "Nordestino (Ceará)", semana: 13, que: "Ubaldo deja São Paulo para cobrar una herencia en el sertão de Ceará y encuentra a sus hermanas envueltas en asaltos. Dos temporadas." },
    { titulo: "Tudo ou Nada: Seleção Brasileira", tipo: "Documental", nivel: "B1–B2", acento: "Variado", semana: 15, que: "Detrás de escena de la selección de fútbol. Habla espontánea, sin guion: escucha real." },
    { titulo: "Soltos em Floripa", tipo: "Reality", nivel: "B2", acento: "Variado, juvenil", semana: 15, que: "Jóvenes brasileños en Florianópolis. Jerga actual y conversaciones superpuestas: un gran desafío de escucha." }
  ],

  falsosAmigos: [
    { pt: "esquisito", es: "raro, extraño", ojo: "No es «exquisito» (eso es gostoso / delicioso)." },
    { pt: "polvo", es: "pulpo", ojo: "El polvo es «poeira» o «pó»." },
    { pt: "apelido", es: "apodo", ojo: "El apellido es «sobrenome»." },
    { pt: "embaraçada", es: "avergonzada", ojo: "Embarazada es «grávida»." },
    { pt: "oficina", es: "taller mecánico", ojo: "La oficina es «escritório»." },
    { pt: "borracha", es: "goma de borrar / caucho", ojo: "Borracha (ebria) es «bêbada»." },
    { pt: "cena", es: "escena", ojo: "La cena es «jantar»." },
    { pt: "largo", es: "ancho", ojo: "Largo (de longitud) es «comprido»." },
    { pt: "rato", es: "ratón", ojo: "«Un rato» es «um tempinho» o «um pouco»." },
    { pt: "salsa", es: "perejil", ojo: "La salsa es «molho»." },
    { pt: "pegar", es: "agarrar, tomar", ojo: "Pegar (golpear) es «bater»." },
    { pt: "tirar", es: "sacar, quitar", ojo: "«Tirar uma foto» = sacar una foto. Tirar a la basura es «jogar fora»." },
    { pt: "acordar", es: "despertar", ojo: "Acordar (recordar) es «lembrar»." },
    { pt: "contestar", es: "cuestionar, rebatir", ojo: "Responder es «responder»." },
    { pt: "firma", es: "empresa", ojo: "La firma en un papel es «assinatura»." }
  ],

  conversion: [
    { regla: "-ción → -ção", ej: "nación → nação · canción → canção" },
    { regla: "-dad → -dade", ej: "ciudad → cidade · verdad → verdade" },
    { regla: "-ble → -vel", ej: "posible → possível · agradable → agradável" },
    { regla: "ue → o", ej: "puerta → porta · fuego → fogo" },
    { regla: "ie → e", ej: "tiempo → tempo · fiesta → festa" },
    { regla: "h- inicial → f-", ej: "hablar → falar · hacer → fazer · hijo → filho" },
    { regla: "ñ → nh", ej: "España → Espanha · montaña → montanha" }
  ],

  consejos: [
    { t: "Primero el oído, después la boca", d: "Tu ventaja es que entiendes leyendo. Tu trampa es que pronuncias como en español. Dedica la primera semana casi solo a escuchar y repetir sonidos." },
    { t: "Habla desde la semana 2", d: "En un programa de 4 meses no hay tiempo para esperar a «estar listo». Los errores tempranos son los que más rápido se corrigen." },
    { t: "Aprende frases, no palabras sueltas", d: "Guarda en Anki frases completas tal como las dijo un nativo: «tô indo», «a gente se vê», «pode ser». Son bloques listos para usar." },
    { t: "Estudia el portugués hablado", d: "Los libros enseñan «nós vamos» y «eu o vi». En la calle oirás «a gente vai» y «eu vi ele». Necesitas reconocer ambos y usar el segundo para conversar." },
    { t: "Subtítulos en portugués, nunca en español", d: "Con subtítulos en español tu cerebro lee y deja de escuchar. En portugués conectas el sonido con la palabra escrita." },
    { t: "Grábate todos los días", d: "Dos minutos de diario de voz te muestran errores que nadie te va a corregir. Guarda la grabación de la semana 1 para compararla en la 16." },
    { t: "Cambia tu entorno", d: "Celular, YouTube, Spotify y redes en portugués. Cada minuto de input pasivo suma a las 300 horas del programa." },
    { t: "Busca nativos que no hablen español", d: "Desde la fase 2, prioriza brasileños que no entienden español: te obligan a buscar la palabra en portugués en vez de cambiar de idioma." }
  ],

  herramientas: [
    { nombre: "Anki", url: "https://apps.ankiweb.net/", que: "Repetición espaciada para frases y vocabulario. Gratis en web, Android y escritorio." },
    { nombre: "Language Reactor", url: "https://www.languagereactor.com/", que: "Extensión de Chrome con subtítulos dobles y diccionario en YouTube y Netflix." },
    { nombre: "Tandem", url: "https://www.tandem.net/", que: "Intercambio de idiomas con brasileños que aprenden español." },
    { nombre: "HelloTalk", url: "https://www.hellotalk.com/", que: "Chat y llamadas de intercambio con correcciones de nativos." },
    { nombre: "Forvo", url: "https://forvo.com/", que: "Pronunciación de cualquier palabra por hablantes nativos. Busca la palabra y elige un hablante de Brasil." },
    { nombre: "WordReference", url: "https://www.wordreference.com/espt/", que: "Diccionario español–portugués con foros de dudas reales." }
  ]
};
