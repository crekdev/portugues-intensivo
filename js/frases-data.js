/* =========================================================
   Frases para repetir — contenido
   Portugués de Brasil tal como se habla: tô, tá, pra, a gente.
   Escenas: [rol, portugués, español]. Rol "a" = tú.
   Edita este archivo para agregar escenas, bloques o frases.
   ========================================================= */
window.FRASES = {

  /* ---------- Respuestas automáticas ---------- */
  rapidas: [
    { q: "Oi, tudo bem?", qes: "Hola, ¿todo bien?", a: "Tudo, e você?", aes: "Todo bien, ¿y tú?" },
    { q: "E aí, beleza?", qes: "¿Qué tal? ¿Todo bien?", a: "Beleza! E aí?", aes: "¡Bien! ¿Y tú?" },
    { q: "Como você tá?", qes: "¿Cómo estás?", a: "Tô bem, graças a Deus. E você?", aes: "Bien, gracias a Dios. ¿Y tú?" },
    { q: "Prazer!", qes: "¡Mucho gusto!", a: "O prazer é meu.", aes: "El gusto es mío." },
    { q: "Você é de onde?", qes: "¿De dónde eres?", a: "Sou do Chile.", aes: "Soy de Chile. (Cambia por tu país)" },
    { q: "Você fala português?", qes: "¿Hablas portugués?", a: "Falo um pouquinho. Tô aprendendo.", aes: "Hablo un poquito. Estoy aprendiendo." },
    { q: "Tá gostando do Brasil?", qes: "¿Te está gustando Brasil?", a: "Tô amando! O pessoal é muito simpático.", aes: "¡Me encanta! La gente es muy simpática." },
    { q: "Faz quanto tempo que você chegou?", qes: "¿Hace cuánto llegaste?", a: "Cheguei faz três dias.", aes: "Llegué hace tres días." },
    { q: "Posso ajudar?", qes: "¿Le puedo ayudar?", a: "Só tô dando uma olhada, obrigado.", aes: "Solo estoy mirando, gracias." },
    { q: "Mais alguma coisa?", qes: "¿Algo más?", a: "Não, só isso.", aes: "No, nada más." },
    { q: "Vai pagar como?", qes: "¿Cómo va a pagar?", a: "No cartão, crédito.", aes: "Con tarjeta, crédito." },
    { q: "CPF na nota?", qes: "¿Quiere su CPF en la boleta?", a: "Não, obrigado.", aes: "No, gracias. (Es el RUT brasileño: como turista no tienes)" },
    { q: "Quer sacola?", qes: "¿Quiere bolsa?", a: "Não precisa, obrigado.", aes: "No hace falta, gracias." },
    { q: "Tá tudo certo por aqui?", qes: "¿Todo bien por acá? (el mesero)", a: "Tá ótimo, obrigado!", aes: "¡Todo perfecto, gracias!" },
    { q: "Obrigado!", qes: "¡Gracias!", a: "Imagina!", aes: "¡No es nada! (más común que «de nada»)" },
    { q: "Desculpa!", qes: "¡Perdón!", a: "Tranquilo, sem problema.", aes: "Tranquilo, no hay problema." },
    { q: "Com licença, posso passar?", qes: "Permiso, ¿puedo pasar?", a: "Claro, fica à vontade.", aes: "Claro, adelante." },
    { q: "Bom fim de semana!", qes: "¡Buen fin de semana!", a: "Pra você também!", aes: "¡Para ti también!" },
    { q: "Tchau, até mais!", qes: "Chao, ¡nos vemos!", a: "Até! Se cuida!", aes: "¡Chao! ¡Cuídate!" }
  ],

  /* ---------- Escenas: conversaciones reales ---------- */
  escenas: [
    {
      id: "imigracao", cat: "Viaje", nivel: "Básico",
      titulo: "En el aeropuerto: migración",
      situacion: "Llegas a Brasil y el agente de migración te hace las preguntas de siempre.",
      roles: { a: "Tú", b: "Agente" },
      lineas: [
        ["b", "Boa tarde. Passaporte, por favor.", "Buenas tardes. Pasaporte, por favor."],
        ["a", "Boa tarde. Aqui está.", "Buenas tardes. Aquí está."],
        ["b", "Qual é o motivo da viagem?", "¿Cuál es el motivo del viaje?"],
        ["a", "Turismo. Vim passar duas semanas de férias.", "Turismo. Vine a pasar dos semanas de vacaciones."],
        ["b", "Onde você vai ficar hospedado?", "¿Dónde se va a hospedar?"],
        ["a", "Num hotel em Copacabana. Tenho a reserva aqui no celular.", "En un hotel en Copacabana. Tengo la reserva aquí en el celular."],
        ["b", "Tudo certo. Boa viagem!", "Todo en orden. ¡Buen viaje!"],
        ["a", "Obrigado!", "¡Gracias!"]
      ],
      dica: "Si eres hombre dices «obrigado»; si eres mujer, «obrigada». «Tudo certo» sirve para decir que todo está en orden, en cualquier situación."
    },
    {
      id: "uber", cat: "Viaje", nivel: "Básico",
      titulo: "En el Uber",
      situacion: "Te subes al auto que pediste y conversas con el conductor.",
      roles: { a: "Tú", b: "Motorista" },
      lineas: [
        ["b", "Oi, boa noite! Foi você que chamou o Uber?", "Hola, ¡buenas noches! ¿Tú pediste el Uber?"],
        ["a", "Isso, sou eu. Pode abrir o porta-malas?", "Sí, soy yo. ¿Puede abrir el maletero?"],
        ["b", "Claro, pode colocar aí. Vamos pro hotel na Paulista, né?", "Claro, ponlo ahí. Vamos al hotel en la Paulista, ¿cierto?"],
        ["a", "Isso mesmo. Demora muito pra chegar?", "Exacto. ¿Se demora mucho en llegar?"],
        ["b", "Com esse trânsito, uns vinte minutos.", "Con este tráfico, unos veinte minutos."],
        ["a", "Tranquilo. Pode ligar o ar, por favor?", "Tranquilo. ¿Puede prender el aire, por favor?"],
        ["b", "Claro. Tá bom assim?", "Claro. ¿Así está bien?"],
        ["a", "Tá ótimo, valeu! Pode me deixar aqui mesmo.", "Está perfecto, ¡gracias! Me puede dejar aquí mismo."]
      ],
      dica: "«Isso» significa «sí, exacto» y es la forma más común de confirmar algo. «Valeu» es el «gracias» informal. «Ligar» es encender (y también llamar por teléfono)."
    },
    {
      id: "hotel", cat: "Viaje", nivel: "Básico",
      titulo: "Check-in en el hotel",
      situacion: "Llegas a la recepción con una reserva hecha.",
      roles: { a: "Tú", b: "Recepcionista" },
      lineas: [
        ["b", "Boa tarde, tudo bem? Posso ajudar?", "Buenas tardes, ¿cómo está? ¿Le puedo ayudar?"],
        ["a", "Tudo bem, e você? Tenho uma reserva no nome de Pérez.", "Bien, ¿y usted? Tengo una reserva a nombre de Pérez."],
        ["b", "Só um minutinho. Achei! Três diárias, certo?", "Un minutito. ¡La encontré! Tres noches, ¿cierto?"],
        ["a", "Certo. O café da manhã tá incluso?", "Correcto. ¿El desayuno está incluido?"],
        ["b", "Tá sim, das seis e meia às dez.", "Sí, de seis y media a diez."],
        ["a", "Ótimo. E qual é a senha do wi-fi?", "Perfecto. ¿Y cuál es la clave del wifi?"],
        ["b", "Tá aqui no cartãozinho, junto com a chave.", "Está aquí en la tarjetita, junto con la llave."],
        ["a", "Perfeito. Que horas é o check-out?", "Perfecto. ¿A qué hora es el check-out?"],
        ["b", "Até o meio-dia. Qualquer coisa, é só chamar a recepção.", "Hasta el mediodía. Cualquier cosa, solo llame a recepción."]
      ],
      dica: "«Diária» es una noche de hotel. «Café da manhã» es el desayuno; «senha» es la clave o contraseña. Los diminutivos (minutinho, cartãozinho) suenan amables y se usan muchísimo."
    },
    {
      id: "restaurante", cat: "Viaje", nivel: "Básico",
      titulo: "Pedir en un restaurante",
      situacion: "Llegas con alguien a cenar y pides recomendación.",
      roles: { a: "Tú", b: "Garçom" },
      lineas: [
        ["b", "Boa noite! Mesa pra quantos?", "¡Buenas noches! ¿Mesa para cuántos?"],
        ["a", "Pra dois, por favor.", "Para dos, por favor."],
        ["b", "Fiquem à vontade. Já sabem o que vão pedir?", "Pónganse cómodos. ¿Ya saben qué van a pedir?"],
        ["a", "Ainda não. O que você recomenda?", "Todavía no. ¿Qué nos recomienda?"],
        ["b", "A moqueca tá muito boa hoje. Serve bem duas pessoas.", "La moqueca está muy buena hoy. Alcanza bien para dos personas."],
        ["a", "Então vamos de moqueca. E pra beber, dois sucos de maracujá.", "Entonces vamos con la moqueca. Y para tomar, dos jugos de maracuyá."],
        ["b", "Com açúcar ou sem?", "¿Con azúcar o sin?"],
        ["a", "Sem açúcar, por favor.", "Sin azúcar, por favor."]
      ],
      dica: "«Vamos de…» es la forma natural de decir qué eliges. «Serve duas pessoas» indica que el plato es para compartir: en Brasil muchos platos vienen para dos."
    },
    {
      id: "conta", cat: "Viaje", nivel: "Básico",
      titulo: "Pagar la cuenta",
      situacion: "Terminaste de comer y quieres pagar con tarjeta.",
      roles: { a: "Tú", b: "Garçom" },
      lineas: [
        ["a", "Moço, a conta, por favor!", "¡Joven, la cuenta, por favor!"],
        ["b", "É pra já. Aqui está. Os dez por cento são opcionais.", "Enseguida. Aquí está. El diez por ciento es opcional."],
        ["a", "Tranquilo, pode incluir. Aceita cartão?", "Tranquilo, puede incluirlo. ¿Acepta tarjeta?"],
        ["b", "Aceita sim. Débito ou crédito?", "Sí. ¿Débito o crédito?"],
        ["a", "Crédito, à vista.", "Crédito, en un solo pago."],
        ["b", "Vou trazer a maquininha. Pode aproximar.", "Voy a traer la máquina. Puede acercar la tarjeta."],
        ["b", "CPF na nota?", "¿Su CPF en la boleta?"],
        ["a", "Não, obrigado. Sou estrangeiro.", "No, gracias. Soy extranjero."],
        ["b", "Beleza. Obrigado e volte sempre!", "Listo. ¡Gracias y vuelva pronto!"]
      ],
      dica: "«Moço» o «moça» se usa para llamar a quien atiende. «À vista» es en un solo pago; «parcelado», en cuotas. Te preguntarán «CPF na nota?» en casi todas las compras: basta con «não, obrigado»."
    },
    {
      id: "padaria", cat: "Viaje", nivel: "Básico",
      titulo: "Desayuno en la padaria",
      situacion: "Pides en el mesón de una panadería, como hacen los brasileños cada mañana.",
      roles: { a: "Tú", b: "Atendente" },
      lineas: [
        ["b", "Bom dia! O que vai ser?", "¡Buenos días! ¿Qué va a ser?"],
        ["a", "Bom dia! Me vê um pão de queijo e um café com leite.", "¡Buenos días! Deme un pan de queso y un café con leche."],
        ["b", "Mais alguma coisa?", "¿Algo más?"],
        ["a", "Um pão na chapa também.", "Un pan a la plancha también."],
        ["b", "Pra comer aqui ou pra viagem?", "¿Para servir o para llevar?"],
        ["a", "Pra comer aqui. Quanto deu?", "Para servir. ¿Cuánto salió?"],
        ["b", "Deu dezoito e cinquenta. Pode pagar no caixa.", "Son dieciocho cincuenta. Puede pagar en la caja."],
        ["a", "Pode ser no cartão?", "¿Puede ser con tarjeta?"],
        ["b", "Pode, sim.", "Sí, puede."]
      ],
      dica: "«Me vê…» y «Me dá…» son la forma natural de pedir en la calle. «Pra viagem» es para llevar. «Quanto deu?» o «Quanto fica?» es ¿cuánto es?"
    },
    {
      id: "direcao", cat: "Viaje", nivel: "Básico",
      titulo: "Preguntar cómo llegar",
      situacion: "Buscas el metro y le preguntas a alguien en la calle.",
      roles: { a: "Tú", b: "Pessoa na rua" },
      lineas: [
        ["a", "Com licença, você pode me ajudar?", "Disculpe, ¿me puede ayudar?"],
        ["b", "Posso, sim.", "Sí, claro."],
        ["a", "Como eu chego no metrô mais próximo?", "¿Cómo llego al metro más cercano?"],
        ["b", "Segue reto nessa rua e vira na segunda à esquerda.", "Sigue derecho por esta calle y dobla en la segunda a la izquierda."],
        ["a", "É longe daqui? Dá pra ir a pé?", "¿Es lejos de aquí? ¿Se puede ir a pie?"],
        ["b", "Dá sim, uns dez minutos andando.", "Sí se puede, unos diez minutos caminando."],
        ["a", "Desculpa, pode falar mais devagar?", "Disculpa, ¿puedes hablar más lento?"],
        ["b", "Claro! Reto, segunda rua, esquerda. Não tem erro.", "¡Claro! Derecho, segunda calle, izquierda. No tiene pérdida."],
        ["a", "Entendi. Muito obrigado!", "Entendí. ¡Muchas gracias!"]
      ],
      dica: "«Com licença» es para interrumpir o pedir paso; «desculpa», para disculparte. «Dá pra…?» (¿se puede…?) es una de las frases más útiles del portugués."
    },
    {
      id: "praia", cat: "Viaje", nivel: "Básico",
      titulo: "En la playa",
      situacion: "Arriendas sillas en un puesto de playa y pides algo para tomar.",
      roles: { a: "Tú", b: "Barraqueiro" },
      lineas: [
        ["a", "Opa! Quanto é a cadeira e o guarda-sol?", "¡Hola! ¿Cuánto es la silla y el quitasol?"],
        ["b", "Se consumir aqui na barraca, a cadeira sai de graça.", "Si consumes aquí en el puesto, la silla es gratis."],
        ["a", "Ah, beleza. Então me vê duas cadeiras e um guarda-sol.", "Ah, perfecto. Entonces deme dos sillas y un quitasol."],
        ["b", "Fechado. Vão querer beber alguma coisa?", "Trato hecho. ¿Van a querer tomar algo?"],
        ["a", "Uma água de coco e uma cerveja bem gelada.", "Un agua de coco y una cerveza bien helada."],
        ["b", "É pra já. Vocês são de onde?", "Enseguida. ¿De dónde son?"],
        ["a", "Do Chile. É nossa primeira vez no Rio.", "De Chile. Es nuestra primera vez en Río."],
        ["b", "Sejam bem-vindos! Qualquer coisa, é só me chamar.", "¡Bienvenidos! Cualquier cosa, solo llámenme."]
      ],
      dica: "«Opa!» es un saludo informal muy común. «Fechado» o «fechou» significa trato hecho. Los precios y condiciones cambian de un puesto a otro: pregunta siempre antes."
    },
    {
      id: "farmacia", cat: "Supervivencia", nivel: "Básico",
      titulo: "En la farmacia",
      situacion: "No te sientes bien y pides algo en una farmacia.",
      roles: { a: "Tú", b: "Farmacêutico" },
      lineas: [
        ["a", "Oi, boa tarde. Tô com dor de cabeça e um pouco de febre.", "Hola, buenas tardes. Tengo dolor de cabeza y un poco de fiebre."],
        ["b", "Desde quando?", "¿Desde cuándo?"],
        ["a", "Desde ontem à noite.", "Desde anoche."],
        ["b", "Você tem alergia a algum remédio?", "¿Tienes alergia a algún remedio?"],
        ["a", "Não, nenhuma.", "No, a ninguno."],
        ["b", "Então pode tomar esse aqui, um comprimido de seis em seis horas.", "Entonces puedes tomar este, una pastilla cada seis horas."],
        ["a", "Precisa de receita?", "¿Necesita receta?"],
        ["b", "Não precisa. Se não melhorar em dois dias, procura um médico.", "No hace falta. Si no mejoras en dos días, busca un médico."]
      ],
      dica: "«Tô com…» sirve para todo lo que «tienes»: tô com fome (hambre), sede (sed), frio, calor, dor de barriga. «De seis em seis horas» es cada seis horas."
    },
    {
      id: "nao-entendi", cat: "Supervivencia", nivel: "Básico",
      titulo: "Cuando no entiendes",
      situacion: "Alguien te habla rápido y con jerga. Pides que repita y preguntas qué significa.",
      roles: { a: "Tú", b: "Amigo" },
      lineas: [
        ["b", "Pô, cê viu o jogo ontem? Foi uma zoeira!", "Oye, ¿viste el partido ayer? ¡Fue una locura!"],
        ["a", "Desculpa, não entendi. Pode repetir?", "Disculpa, no entendí. ¿Puedes repetir?"],
        ["b", "O jogo de ontem, do Flamengo. Você viu?", "El partido de ayer, del Flamengo. ¿Lo viste?"],
        ["a", "Ah, vi sim! Mas o que quer dizer «zoeira»?", "¡Ah, sí lo vi! ¿Pero qué significa «zoeira»?"],
        ["b", "É tipo bagunça, uma coisa engraçada, sem noção.", "Es como desorden, algo chistoso, sin sentido."],
        ["a", "Ah, saquei! E como se diz «hincha» em português?", "¡Ah, ya entendí! ¿Y cómo se dice «hincha» en portugués?"],
        ["b", "Torcedor. Eu sou torcedor do Flamengo, por exemplo.", "Torcedor. Yo soy hincha del Flamengo, por ejemplo."],
        ["a", "Entendi. Valeu pela aula!", "Entendí. ¡Gracias por la clase!"]
      ],
      dica: "«Cê» es «você» dicho rápido, y «pô» es como un «oye» o «pucha». Memoriza estas tres frases: «Pode repetir?», «O que quer dizer…?» y «Como se diz… em português?»."
    },
    {
      id: "problema", cat: "Supervivencia", nivel: "Intermedio",
      titulo: "Resolver un problema",
      situacion: "El aire acondicionado de tu habitación no funciona y bajas a recepción.",
      roles: { a: "Tú", b: "Recepcionista" },
      lineas: [
        ["a", "Oi, desculpa incomodar. O ar-condicionado do meu quarto não tá funcionando.", "Hola, disculpa la molestia. El aire acondicionado de mi habitación no está funcionando."],
        ["b", "Poxa, sinto muito. Qual é o número do quarto?", "Ay, lo siento mucho. ¿Cuál es el número de la habitación?"],
        ["a", "Trezentos e doze. Já tentei pelo controle, mas não liga de jeito nenhum.", "Trescientos doce. Ya intenté con el control, pero no prende de ninguna manera."],
        ["b", "Vou mandar alguém da manutenção agora.", "Voy a mandar a alguien de mantención ahora."],
        ["a", "Demora muito? É que tá muito calor.", "¿Se demora mucho? Es que hace mucho calor."],
        ["b", "Uns quinze minutos. Se não resolver, a gente troca você de quarto.", "Unos quince minutos. Si no se arregla, te cambiamos de habitación."],
        ["a", "Combinado. Obrigado pela atenção.", "De acuerdo. Gracias por la atención."],
        ["b", "Imagina, estamos aqui pra isso.", "No hay de qué, para eso estamos."]
      ],
      dica: "«É que…» suaviza cualquier reclamo o excusa. «Poxa» muestra empatía. «Combinado» es «de acuerdo» y cierra un trato."
    },
    {
      id: "conhecendo", cat: "Conversación", nivel: "Básico",
      titulo: "Conocer a alguien",
      situacion: "Alguien nota tu acento y empieza a conversar contigo.",
      roles: { a: "Tú", b: "Ana" },
      lineas: [
        ["b", "Oi! Você não é daqui, né? Teu sotaque é diferente.", "¡Hola! No eres de aquí, ¿cierto? Tu acento es distinto."],
        ["a", "Não, sou do Chile. Tô aqui de férias.", "No, soy de Chile. Estoy aquí de vacaciones."],
        ["b", "Que legal! Mas você fala muito bem português.", "¡Qué genial! Pero hablas muy bien portugués."],
        ["a", "Imagina! Tô aprendendo ainda. Às vezes me enrolo.", "¡Para nada! Todavía estoy aprendiendo. A veces me enredo."],
        ["b", "Que nada, dá pra entender tudo. Como você se chama?", "Nada que ver, se entiende todo. ¿Cómo te llamas?"],
        ["a", "Tomás, mas pode me chamar de Tom. E você?", "Tomás, pero me puedes decir Tom. ¿Y tú?"],
        ["b", "Ana. Prazer!", "Ana. ¡Mucho gusto!"],
        ["a", "O prazer é meu!", "¡El gusto es mío!"]
      ],
      dica: "«Imagina!» es la respuesta modesta a un elogio. Cambia «Chile» y «Tomás» por tus datos y repite la escena hasta que te salga sin pensar: es la conversación que más vas a tener."
    },
    {
      id: "trabalho", cat: "Conversación", nivel: "Intermedio",
      titulo: "Trabajo y rutina",
      situacion: "La conversación sigue y hablan de a qué se dedica cada uno.",
      roles: { a: "Tú", b: "Ana" },
      lineas: [
        ["b", "E você trabalha com o quê?", "¿Y en qué trabajas?"],
        ["a", "Trabalho com marketing numa empresa de tecnologia.", "Trabajo en marketing en una empresa de tecnología."],
        ["b", "Que massa! Você curte?", "¡Qué buena! ¿Te gusta?"],
        ["a", "Curto bastante. É corrido, mas aprendo muito. E você?", "Me gusta bastante. Es intenso, pero aprendo mucho. ¿Y tú?"],
        ["b", "Sou professora de inglês. Dou aula à noite, então de dia fico mais livre.", "Soy profesora de inglés. Hago clases en la noche, así que de día estoy más libre."],
        ["a", "Faz quanto tempo que você dá aula?", "¿Hace cuánto que haces clases?"],
        ["b", "Uns cinco anos já. Passa rápido, né?", "Ya unos cinco años. Pasa rápido, ¿no?"],
        ["a", "Demais! Parece que foi ontem que eu comecei no meu trabalho.", "¡Demasiado! Parece que fue ayer que empecé en mi trabajo."]
      ],
      dica: "«Trabalhar com…» es la forma natural de decir tu área. «Curtir» es disfrutar o gustar. «Corrido» es ajetreado. Prepara tu propia respuesta a «trabalha com o quê?»."
    },
    {
      id: "planos", cat: "Conversación", nivel: "Básico",
      titulo: "Hacer planes",
      situacion: "Te invitan a salir y coordinan hora, lugar y contacto.",
      roles: { a: "Tú", b: "Ana" },
      lineas: [
        ["b", "Bora sair amanhã? Vai ter um samba lá na Lapa.", "¿Salimos mañana? Va a haber samba en Lapa."],
        ["a", "Bora! Que horas?", "¡Vamos! ¿A qué hora?"],
        ["b", "Lá pelas nove. A gente se encontra na saída do metrô?", "Como a las nueve. ¿Nos juntamos en la salida del metro?"],
        ["a", "Fechou. Me passa teu número?", "Trato. ¿Me das tu número?"],
        ["b", "Claro. Me chama no zap que eu te mando a localização.", "Claro. Escríbeme por WhatsApp y te mando la ubicación."],
        ["a", "Beleza. Se eu me atrasar, te aviso.", "Perfecto. Si me atraso, te aviso."],
        ["b", "Tranquilo. Até amanhã, então!", "Tranquilo. ¡Hasta mañana, entonces!"],
        ["a", "Até! Valeu pelo convite.", "¡Chao! Gracias por la invitación."]
      ],
      dica: "«Bora» es «vamos». «A gente» (nosotros) se usa mucho más que «nós», con el verbo en tercera persona: a gente se encontra. «Zap» es WhatsApp."
    },
    {
      id: "comida", cat: "Conversación", nivel: "Intermedio",
      titulo: "Hablar de comida y gustos",
      situacion: "Te preguntan qué te ha parecido la comida brasileña.",
      roles: { a: "Tú", b: "Ana" },
      lineas: [
        ["b", "E aí, já provou a comida daqui?", "¿Y? ¿Ya probaste la comida de acá?"],
        ["a", "Já! Ontem comi feijoada pela primeira vez.", "¡Sí! Ayer comí feijoada por primera vez."],
        ["b", "E aí, curtiu?", "¿Y? ¿Te gustó?"],
        ["a", "Achei uma delícia, mas é bem pesada, né? Depois só deu vontade de dormir.", "Me pareció deliciosa, pero es bien pesada, ¿no? Después solo me dieron ganas de dormir."],
        ["b", "É verdade! Por isso que a gente come no sábado.", "¡Es verdad! Por eso la comemos el sábado."],
        ["a", "Faz sentido. E o que mais eu não posso deixar de provar?", "Tiene sentido. ¿Y qué más no puedo dejar de probar?"],
        ["b", "Açaí, coxinha e brigadeiro, com certeza.", "Açaí, coxinha y brigadeiro, de todas maneras."],
        ["a", "Anotado! Mas no açaí eu já tô viciado.", "¡Anotado! Pero con el açaí ya estoy enviciado."]
      ],
      dica: "«Achar» es opinar: «achei ótimo» (me pareció genial), «acho que sim» (creo que sí). «Já!» responde «sí» a una pregunta con «já»: en portugués se contesta repitiendo el verbo o el adverbio, no con «sim»."
    },
    {
      id: "passeio", cat: "Conversación", nivel: "Intermedio",
      titulo: "Contar cómo te fue",
      situacion: "Le cuentas a alguien cómo estuvo tu paseo y qué vas a hacer mañana.",
      roles: { a: "Tú", b: "Ana" },
      lineas: [
        ["b", "E aí, como foi o passeio no Pão de Açúcar?", "¿Y? ¿Cómo estuvo el paseo al Pan de Azúcar?"],
        ["a", "Foi incrível! A vista lá de cima é surreal.", "¡Fue increíble! La vista desde arriba es surreal."],
        ["b", "Você foi de bondinho?", "¿Fuiste en teleférico?"],
        ["a", "Fui. Mas a fila tava enorme, esperei quase uma hora.", "Sí. Pero la fila estaba enorme, esperé casi una hora."],
        ["b", "Nossa, que chato! Era fim de semana, né?", "Uf, ¡qué fastidio! Era fin de semana, ¿no?"],
        ["a", "Era. Da próxima vez vou de manhã cedo.", "Sí. La próxima vez voy temprano en la mañana."],
        ["b", "Boa ideia. E amanhã, o que você vai fazer?", "Buena idea. ¿Y mañana qué vas a hacer?"],
        ["a", "Tô pensando em ir pra Ilha Grande, mas ainda não decidi.", "Estoy pensando en ir a Ilha Grande, pero todavía no decido."]
      ],
      dica: "Fíjate cómo se responde «sí»: «Você foi?» → «Fui». «Era fim de semana?» → «Era». «Tava» es «estava» dicho rápido."
    }
  ],

  /* ---------- Bloques que sirven para todo ---------- */
  bloques: [
    { base: "Dá pra…?", es: "¿Se puede…? / ¿Es posible…?", ej: [
      ["Dá pra pagar no cartão?", "¿Se puede pagar con tarjeta?"],
      ["Dá pra ir a pé?", "¿Se puede ir a pie?"],
      ["Dá pra me ajudar rapidinho?", "¿Me puedes ayudar un segundo?"] ] },
    { base: "Tem como…?", es: "¿Hay forma de…?", ej: [
      ["Tem como trocar de quarto?", "¿Hay forma de cambiar de habitación?"],
      ["Tem como fazer sem cebola?", "¿Se puede hacer sin cebolla?"],
      ["Tem como me mandar por e-mail?", "¿Me lo puedes mandar por correo?"] ] },
    { base: "Será que…?", es: "Pregunta suavizada: ¿será que…?, ¿crees que…?", ej: [
      ["Será que ainda tá aberto?", "¿Crees que todavía esté abierto?"],
      ["Será que vai chover hoje?", "¿Irá a llover hoy?"],
      ["Será que você pode me ajudar?", "¿Será que me puedes ayudar?"] ] },
    { base: "Tô a fim de…", es: "Tengo ganas de…", ej: [
      ["Tô a fim de comer uma pizza.", "Tengo ganas de comer una pizza."],
      ["Tô a fim de sair hoje.", "Tengo ganas de salir hoy."],
      ["Não tô a fim de pegar fila.", "No tengo ganas de hacer fila."] ] },
    { base: "Acabei de…", es: "Acabo de…", ej: [
      ["Acabei de chegar.", "Acabo de llegar."],
      ["Acabei de acordar.", "Acabo de despertar."],
      ["Acabei de pedir.", "Acabo de pedir."] ] },
    { base: "Faz… que…", es: "Hace… que…", ej: [
      ["Faz dois dias que eu cheguei.", "Hace dos días que llegué."],
      ["Faz tempo que eu não te vejo!", "¡Hace tiempo que no te veo!"],
      ["Faz um ano que eu estudo português.", "Hace un año que estudio portugués."] ] },
    { base: "Tô + -ndo", es: "Estoy + gerundio (lo que haces ahora)", ej: [
      ["Tô procurando a estação.", "Estoy buscando la estación."],
      ["Tô chegando!", "¡Estoy llegando!"],
      ["Tô brincando!", "¡Estoy bromeando!"] ] },
    { base: "Vou dar uma…", es: "Voy a hacer algo rápido", ej: [
      ["Vou dar uma olhada.", "Voy a echar un vistazo."],
      ["Vou dar uma volta.", "Voy a dar una vuelta."],
      ["Vou dar uma passada no mercado.", "Voy a pasar rápido al supermercado."] ] },
    { base: "Tenho que… / Tem que…", es: "Tengo que… / Hay que…", ej: [
      ["Tenho que ir.", "Me tengo que ir."],
      ["Tem que reservar antes?", "¿Hay que reservar antes?"],
      ["Você tem que provar isso!", "¡Tienes que probar esto!"] ] },
    { base: "É que…", es: "Es que… (excusa o explicación suave)", ej: [
      ["É que eu não sou daqui.", "Es que no soy de aquí."],
      ["É que tô atrasado.", "Es que voy atrasado."],
      ["É que não entendi direito.", "Es que no entendí bien."] ] },
    { base: "Me vê… / Me traz…", es: "Deme… / Tráigame… (pedir)", ej: [
      ["Me vê uma água sem gás.", "Deme un agua sin gas."],
      ["Me traz o cardápio, por favor?", "¿Me trae la carta, por favor?"],
      ["Me vê dois pães de queijo.", "Deme dos panes de queso."] ] },
    { base: "Acho que… / Achei…", es: "Creo que… / Me pareció…", ej: [
      ["Acho que sim.", "Creo que sí."],
      ["Achei meio caro.", "Me pareció medio caro."],
      ["Acho que vou ficar mais um dia.", "Creo que me voy a quedar un día más."] ] },
    { base: "Você sabe se…?", es: "¿Sabes si…?", ej: [
      ["Você sabe se tem farmácia por aqui?", "¿Sabes si hay farmacia por aquí?"],
      ["Você sabe se esse ônibus passa no centro?", "¿Sabes si esta micro pasa por el centro?"],
      ["Você sabe que horas fecha?", "¿Sabes a qué hora cierra?"] ] },
    { base: "Que…!", es: "¡Qué…! (reacción)", ej: [
      ["Que legal!", "¡Qué genial!"],
      ["Que pena!", "¡Qué pena!"],
      ["Que saudade!", "¡Cómo te extrañé! / ¡Qué nostalgia!"] ] }
  ],

  /* ---------- Muletillas y reacciones ---------- */
  muletillas: [
    { pt: "Né?", es: "¿Cierto? ¿No?", ej: "Tá calor hoje, né?" },
    { pt: "Então…", es: "Entonces / Bueno…", ej: "Então, a gente se vê amanhã." },
    { pt: "Tipo…", es: "Como / O sea…", ej: "Foi tipo uma festa enorme." },
    { pt: "Pois é.", es: "Así es / Sí, verdad.", ej: "Tá tudo caro, né? Pois é." },
    { pt: "Nossa!", es: "¡Guau! / ¡Uf!", ej: "Nossa, que lindo!" },
    { pt: "Sério?", es: "¿En serio?", ej: "Sério? Não acredito!" },
    { pt: "Beleza.", es: "Ok / Perfecto / Bien.", ej: "Beleza, te espero aqui." },
    { pt: "Valeu!", es: "¡Gracias! (informal)", ej: "Valeu pela ajuda!" },
    { pt: "Fechou!", es: "¡Trato hecho! / ¡Listo!", ej: "Às oito? Fechou!" },
    { pt: "De boa.", es: "Tranquilo / Sin problema.", ej: "Tô de boa, pode ir." },
    { pt: "Imagina!", es: "¡No es nada! / ¡Para nada!", ej: "Obrigado! Imagina!" },
    { pt: "Com certeza.", es: "Por supuesto.", ej: "Com certeza vou voltar." },
    { pt: "Eita!", es: "¡Uy! / ¡Chuta!", ej: "Eita, esqueci a carteira!" },
    { pt: "Ué?", es: "¿Y esto? / ¡Qué raro!", ej: "Ué, cadê todo mundo?" },
    { pt: "Cadê…?", es: "¿Dónde está…?", ej: "Cadê meu celular?" },
    { pt: "Bora!", es: "¡Vamos!", ej: "Bora comer alguma coisa?" },
    { pt: "Que massa!", es: "¡Qué buena! / ¡Qué genial!", ej: "Que massa esse lugar!" },
    { pt: "Saquei.", es: "Ya entendí.", ej: "Ah, saquei! Agora faz sentido." },
    { pt: "Poxa…", es: "¡Pucha! / ¡Qué pena!", ej: "Poxa, que pena que você vai embora." },
    { pt: "Saudade", es: "Extrañar, nostalgia", ej: "Vou sentir saudade do Brasil." }
  ],

  /* ---------- Pronunciación para repetir bien ---------- */
  sonidos: [
    { t: "«de» y «te» al final suenan «dyi» y «chi»", ej: "cidade → «sidadyi», noite → «noichi»" },
    { t: "La «e» final suena «i» y la «o» final suena «u»", ej: "leite → «leichi», obrigado → «obrigadu»" },
    { t: "La «r» inicial y la «rr» suenan como «j» suave", ej: "Rio → «Jíu», carro → «cáju»" },
    { t: "«lh» es como «ll» y «nh» es como «ñ»", ej: "trabalho → «trabállu», amanhã → «amañã»" },
    { t: "La «l» al final de sílaba suena «u»", ej: "Brasil → «Brasíu», legal → «legáu»" }
  ]
};
