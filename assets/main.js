/*
 * ChatGPT-IA-edu – textos en cinco idiomas, menú y botón de tema
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (c) 2025-2026 Juan José de Haro
 *
 * La misma pieza que la web de Vibe Coding Educativo (ADR 0002).
 * Cada elemento traducible lleva data-lang="clave" (su contenido) o
 * data-lang-attr="atributo:clave;atributo:clave" (sus atributos).
 * Los enlaces que existen en cada idioma llevan data-href-lang con {lang}.
 */

const translations = {
  "es": {
    "skip": "Ir al contenido",
    "navLabel": "Secciones",
    "navWeek": "Cada semana",
    "navBot": "Bot",
    "langLabel": "Idioma",
    "menuOpen": "Abre el menú",
    "menuClose": "Cierra el menú",
    "themeToDark": "Cambia al tema oscuro",
    "themeToLight": "Cambia al tema claro",
    "heroEyebrow": "Comunidad de docentes en Telegram",
    "joinTelegram": "Únete al grupo",
    "weekTitle": "Cada semana, en el Diario de IA Educativa",
    "weekDesc": "Lo más destacado de la semana del grupo, con un pódcast y un vídeo hechos a partir de las conversaciones. El diario recoge, además, lo que se comparte cada día en las comunidades de IA educativa.",
    "weekButton": "Mira la última semana",
    "diaryButton": "Abre el diario",
    "oldNewsletters": "Boletines anteriores, hasta noviembre de 2026",
    "botEyebrow": "Para quienes forman parte del grupo",
    "botTitle": "Pregunta al Bot de IA Educativa",
    "botDesc": "Un asistente de Telegram que te responde por privado, por escrito o con notas de voz, en castellano, català, galego, euskara o inglés.",
    "botButton": "Abre el bot",
    "joinConversation": "Únete a la conversación",
    "contentLicense": "Contenidos:",
    "privacy": "Privacidad",
    "version": "Versión",
    "aiNote": "Hecha con la ayuda de Claude (Anthropic) en diciembre de 2026.",
    "privTitle": "Privacidad",
    "privP1": "Esta web no recoge ningún dato de quien la visita: no usa cookies, analítica ni contadores de visitas, y no carga tipografías ni programas de otras empresas.",
    "privP2": "Solo guarda en tu navegador el idioma que eliges, para enseñarte la web en ese idioma la próxima vez. El tema claro u oscuro que elijas con el botón y, en la Sala de lectura, el aviso de bienvenida ya visto duran mientras tengas abierta la pestaña. La Sala de lectura recuerda además, en tu navegador, si la ves como estantería o como portadas, la página por la que vas en cada documento y los que marcas como leídos, que se borran desde «Mis lecturas», y tus favoritos, que se quitan con su estrella o con «Vaciar». Para abrir sin conexión, guarda también una copia de las páginas de la Sala que has visto (no los PDF). Nada de eso sale de tu dispositivo.",
    "privP3": "La web está alojada en GitHub Pages, igual que las otras webs de la comunidad de las que toma algunas imágenes. Como cualquier servidor, GitHub recibe datos técnicos de la conexión, como la dirección IP; lo que hace con ellos lo explica en su <a href=\"https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">declaración de privacidad</a>.",
    "privP4": "Los enlaces llevan a otros sitios, como Telegram, el diario o el blog, que tienen sus propias condiciones.",
    "privUpdated": "Actualizado en diciembre de 2026.",
    "backHome": "Volver a la portada",
    "navSpaces": "El grupo",
    "navResources": "Recursos",
    "navCommunity": "Grupos hermanos",
    "heroTitle": "La inteligencia artificial en la educación, en comunidad",
    "heroSubtitle": "Docentes que comparten experiencias, herramientas y dudas sobre el uso de la IA en la enseñanza. Cada día, novedades y conversaciones; cada semana, un resumen con pódcast y vídeo; y un bot que responde con lo que se ha dicho en el grupo.",
    "seeSpaces": "Conoce el grupo",
    "logoAlt": "Logotipo de ChatGPT-IA-edu: un busto robótico de colores sobre un libro abierto",
    "spacesTitle": "Los espacios del grupo",
    "spacesSubtitle": "El grupo se organiza en tres temas de Telegram.",
    "space1Title": "General",
    "space1Desc": "El corazón de la comunidad: las conversaciones, las dudas y los descubrimientos del día a día.",
    "space2Title": "Biblioteca digital",
    "space2Desc": "Informes, guías y estudios sobre IA en educación, cada uno con su ficha. Para añadir uno, se le manda al Bot de IA Educativa.",
    "space2Link": "Entra en la Sala de lectura",
    "space3Title": "Resumen semanal",
    "space3Desc": "Cada lunes, el aviso de la semana del grupo en el Diario de IA Educativa, con su pódcast y su vídeo.",
    "bot1": "Encuentra lo que se ha dicho en el grupo: quién, cuándo y el enlace a cada mensaje.",
    "bot2": "Busca en la Biblioteca digital los documentos que tratan un tema.",
    "bot3": "Añade a la biblioteca los documentos que le mandes: comprueba que traten de IA en educación, hace su ficha y los publica.",
    "bot4": "Te ayuda a preparar una clase o una actividad con lo compartido en los grupos.",
    "resourcesTitle": "Recursos",
    "resourcesSubtitle": "Para usar la IA en clase con criterio.",
    "r0Title": "Sala de lectura",
    "r0Desc": "Los documentos de la Biblioteca digital: busca dentro de todos y léelos sin salir de la web.",
    "r1Title": "Marco para la integración de la IA generativa",
    "r1Desc": "Seis niveles, del trabajo sin IA al que redacta la IA, para decidir y declarar cuánto se ha usado en una tarea.",
    "r3Title": "Inteligencia artificial en educación (INTEF)",
    "r3Desc": "Guía del INTEF y el CEDEC sobre la aplicación de la IA en la docencia.",
    "communityTitle": "Grupos hermanos",
    "communitySubtitle": "Otras comunidades con las que compartimos personas, bot y diario.",
    "card1Title": "Vibe Coding Educativo",
    "card1Desc": "Nació de este grupo: docentes que crean aplicaciones educativas conversando con la IA, sin saber programar.",
    "card1Link": "Visita su web",
    "card2Title": "EduMedia-IAG",
    "card2Desc": "La IA generativa aplicada a la creación de imágenes, audio y vídeo para docentes y formadores.",
    "card2Link": "Únete en Telegram",
    "principlesTitle": "Nuestros principios",
    "principlesDesc": "Nos adherimos al Decálogo del conocimiento abierto, para que el aprendizaje sea colaborativo, transparente y accesible para todo el mundo.",
    "principlesButton": "Lee el decálogo",
    "footerTitle": "ChatGPT-IA-edu. Una comunidad para aprender y compartir.",
    "privPageTitle": "Privacidad · ChatGPT-IA-edu",
    "recPageTitle": "Cómo recuperar tu cuenta de Telegram · ChatGPT-IA-edu",
    "recTitle": "Cómo recuperar tu cuenta de Telegram",
    "recIntro": "Si desde tu cuenta se han enviado mensajes que no has escrito, como «¡Nuestro chat se muda!», es probable que otra persona haya entrado en ella. Conviene seguir estos pasos cuanto antes.",
    "recGroups": "Estas instrucciones son para los miembros de los grupos de Telegram ChatGPT-IA-edu, Vibe Coding Educativo, EduMedia-IAG y eXeLearning.",
    "recLinks": "Enlaces para volver a entrar en cada grupo:",
    "recInH": "Si todavía puedes entrar en Telegram",
    "recIn1": "Abre <strong>Ajustes &gt; Dispositivos</strong>.",
    "recIn2": "Pulsa <strong>Cerrar todas las demás sesiones</strong>. Así se expulsa a cualquier otra persona que esté usando tu cuenta. Tú seguirás dentro en el aparato que tienes en la mano.",
    "recIn3": "Si Telegram no te deja porque acabas de iniciar sesión, vuelve a intentarlo más tarde. Puede tardar 24 horas en permitirlo.",
    "recOutH": "Si Telegram te ha cerrado la sesión",
    "recOut1": "Entra de nuevo con tu número de teléfono.",
    "recOut2": "Escribe el código que te envía Telegram. Si dice que lo ha mandado a la aplicación y no puedes verlo, busca la opción de recibirlo por SMS.",
    "recOut3": "Cuando estés dentro, cierra las demás sesiones como se explica en el apartado anterior.",
    "recPassH": "Si te pide una contraseña que no conoces",
    "recPass1": "Puede que la haya puesto la persona que entró en tu cuenta. Pulsa <strong>¿Olvidaste la contraseña?</strong> y sigue las indicaciones.",
    "recPass2": "La opción <strong>Restablecer la cuenta</strong> es el último recurso: tarda una semana y se pierden todos los chats, mensajes y archivos.",
    "recSafeH": "Para que no vuelva a pasar",
    "recSafe1": "Activa la <strong>verificación en dos pasos</strong>, en <strong>Ajustes &gt; Privacidad y seguridad</strong>. Es muy recomendable: además del código, para entrar hará falta una contraseña que solo sabes tú. Añade un correo de recuperación por si la olvidas.",
    "recSafe2": "Si ya la tenías activada, cambia la contraseña y comprueba que el correo de recuperación es el tuyo.",
    "recSafe3": "No des a nadie el código de Telegram ni tu contraseña, ni los escribas en una página o en un bot al que hayas llegado desde un mensaje, aunque diga que es para comprobar que no eres un robot.",
    "recBackH": "Avisar a tus contactos y volver al grupo",
    "recBack1": "Avisa a tus contactos de que no pulsen los mensajes que se enviaron desde tu cuenta.",
    "recBack2": "Si no puedes escribir en nuestros grupos o se te ha expulsado de alguno, fue para detener esos mensajes. Cuando hayas cerrado las demás sesiones, escribe por Telegram a <a href=\"https://t.me/jjdeharo\" target=\"_blank\" rel=\"noopener noreferrer\">@jjdeharo</a> y podrás volver a participar."
  },
  "ca": {
    "skip": "Vés al contingut",
    "navLabel": "Seccions",
    "navWeek": "Cada setmana",
    "navBot": "Bot",
    "langLabel": "Idioma",
    "menuOpen": "Obre el menú",
    "menuClose": "Tanca el menú",
    "themeToDark": "Canvia al tema fosc",
    "themeToLight": "Canvia al tema clar",
    "heroEyebrow": "Comunitat de docents a Telegram",
    "joinTelegram": "Uneix-te al grup",
    "weekTitle": "Cada setmana, al Diario de IA Educativa",
    "weekDesc": "El més destacat de la setmana del grup, amb un pòdcast i un vídeo fets a partir de les converses. El diari recull, a més, el que es comparteix cada dia a les comunitats d'IA educativa.",
    "weekButton": "Mira l'última setmana",
    "diaryButton": "Obre el diari",
    "oldNewsletters": "Butlletins anteriors, fins al novembre de 2026",
    "botEyebrow": "Per a qui forma part del grup",
    "botTitle": "Pregunta al Bot de IA Educativa",
    "botDesc": "Un assistent de Telegram que et respon en privat, per escrit o amb notes de veu, en castellà, català, gallec, basc o anglès.",
    "botButton": "Obre el bot",
    "joinConversation": "Uneix-te a la conversa",
    "contentLicense": "Continguts:",
    "privacy": "Privacitat",
    "version": "Versió",
    "aiNote": "Feta amb l'ajuda de Claude (Anthropic) el desembre de 2026.",
    "privTitle": "Privacitat",
    "privP1": "Aquest web no recull cap dada de qui el visita: no fa servir galetes, analítica ni comptadors de visites, i no carrega tipografies ni programes d'altres empreses.",
    "privP2": "Només desa al teu navegador l'idioma que tries, per mostrar-te el web en aquest idioma la propera vegada. El tema clar o fosc que triïs amb el botó i, a la Sala de lectura, l'avís de benvinguda ja vist duren mentre tinguis la pestanya oberta. La Sala de lectura també recorda, al teu navegador, si la veus com a prestatgeria o com a portades, la pàgina per on vas de cada document i els que marques com a llegits, que s'esborren des de «Les meves lectures», i els teus preferits, que es treuen amb la seva estrella o amb «Buidar». Per obrir-la sense connexió, també desa una còpia de les pàgines de la Sala que has vist (no els PDF). Res d'això surt del teu dispositiu.",
    "privP3": "El web està allotjat a GitHub Pages, igual que els altres webs de la comunitat dels quals agafa algunes imatges. Com qualsevol servidor, GitHub rep dades tècniques de la connexió, com l'adreça IP; què en fa ho explica a la seva <a href=\"https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">declaració de privacitat</a> (en castellà).",
    "privP4": "Els enllaços porten a altres llocs, com Telegram, el diari o el blog, que tenen les seves pròpies condicions.",
    "privUpdated": "Actualitzat el desembre de 2026.",
    "backHome": "Torna a la portada",
    "navSpaces": "El grup",
    "navResources": "Recursos",
    "navCommunity": "Grups germans",
    "heroTitle": "La intel·ligència artificial a l’educació, en comunitat",
    "heroSubtitle": "Docents que comparteixen experiències, eines i dubtes sobre l’ús de la IA a l’ensenyament. Cada dia, novetats i converses; cada setmana, un resum amb pòdcast i vídeo; i un bot que respon amb el que s’ha dit al grup.",
    "seeSpaces": "Coneix el grup",
    "logoAlt": "Logotip de ChatGPT-IA-edu: un bust robòtic de colors damunt d’un llibre obert",
    "spacesTitle": "Els espais del grup",
    "spacesSubtitle": "El grup s’organitza en tres temes de Telegram.",
    "space1Title": "General",
    "space1Desc": "El cor de la comunitat: les converses, els dubtes i els descobriments del dia a dia.",
    "space2Title": "Biblioteca digital",
    "space2Desc": "Informes, guies i estudis sobre IA en educació, cadascun amb la seva fitxa. Per afegir-ne un, se li envia al Bot de IA Educativa.",
    "space2Link": "Entra a la Sala de lectura",
    "space3Title": "Resum setmanal",
    "space3Desc": "Cada dilluns, l’avís de la setmana del grup al Diario de IA Educativa, amb el seu pòdcast i el seu vídeo.",
    "bot1": "Troba el que s’ha dit al grup: qui, quan i l’enllaç a cada missatge.",
    "bot2": "Cerca a la Biblioteca digital els documents que tracten un tema.",
    "bot3": "Afegeix a la biblioteca els documents que li enviïs: comprova que tractin d’IA en educació, en fa la fitxa i els publica.",
    "bot4": "T’ajuda a preparar una classe o una activitat amb el que s’ha compartit als grups.",
    "resourcesTitle": "Recursos",
    "resourcesSubtitle": "Per fer servir la IA a classe amb criteri.",
    "r0Title": "Sala de lectura",
    "r0Desc": "Els documents de la Biblioteca digital: cerca dins de tots i llegeix-los sense sortir del web.",
    "r1Title": "Marc per a la integració de la IA generativa",
    "r1Desc": "Sis nivells, del treball sense IA al que redacta la IA, per decidir i declarar quant s’ha fet servir en una tasca.",
    "r3Title": "Inteligencia artificial en educación (INTEF)",
    "r3Desc": "Guia de l’INTEF i el CEDEC, en castellà, sobre l’aplicació de la IA a la docència.",
    "communityTitle": "Grups germans",
    "communitySubtitle": "Altres comunitats amb què compartim persones, bot i diari.",
    "card1Title": "Vibe Coding Educativo",
    "card1Desc": "Va néixer d’aquest grup: docents que creen aplicacions educatives conversant amb la IA, sense saber programar.",
    "card1Link": "Visita el seu web",
    "card2Title": "EduMedia-IAG",
    "card2Desc": "La IA generativa aplicada a la creació d’imatges, àudio i vídeo per a docents i formadors.",
    "card2Link": "Uneix-te a Telegram",
    "principlesTitle": "Els nostres principis",
    "principlesDesc": "Ens adherim al Decàleg del coneixement obert, perquè l’aprenentatge sigui col·laboratiu, transparent i accessible per a tothom.",
    "principlesButton": "Llegeix el decàleg",
    "footerTitle": "ChatGPT-IA-edu. Una comunitat per aprendre i compartir.",
    "privPageTitle": "Privadesa · ChatGPT-IA-edu",
    "recPageTitle": "Com recuperar el teu compte de Telegram · ChatGPT-IA-edu",
    "recTitle": "Com recuperar el teu compte de Telegram",
    "recIntro": "Si des del teu compte s'han enviat missatges que no has escrit, com ara «¡Nuestro chat se muda!», és probable que hi hagi entrat una altra persona. Convé seguir aquests passos com més aviat millor.",
    "recGroups": "Aquestes instruccions són per als membres dels grups de Telegram ChatGPT-IA-edu, Vibe Coding Educativo, EduMedia-IAG i eXeLearning.",
    "recLinks": "Enllaços per tornar a entrar a cada grup:",
    "recInH": "Si encara pots entrar a Telegram",
    "recIn1": "Obre <strong>Configuració &gt; Dispositius</strong>.",
    "recIn2": "Prem <strong>Tanca les altres sessions</strong>. Així s'expulsa qualsevol altra persona que estigui fent servir el teu compte. Tu continuaràs dins a l'aparell que tens a la mà.",
    "recIn3": "Si Telegram no t'ho permet perquè acabes d'iniciar la sessió, torna-ho a provar més tard. Pot trigar 24 hores a permetre-ho.",
    "recOutH": "Si Telegram t'ha tancat la sessió",
    "recOut1": "Entra de nou amb el teu número de telèfon.",
    "recOut2": "Escriu el codi que t'envia Telegram. Si diu que l'ha enviat a l'aplicació i no el pots veure, busca l'opció de rebre'l per SMS.",
    "recOut3": "Quan siguis dins, tanca les altres sessions tal com s'explica a l'apartat anterior.",
    "recPassH": "Si et demana una contrasenya que no coneixes",
    "recPass1": "Pot ser que l'hagi posada la persona que va entrar al teu compte. Prem <strong>Heu oblidat la contrasenya?</strong> i segueix les indicacions.",
    "recPass2": "L'opció <strong>Restableix el compte</strong> és l'últim recurs: triga una setmana i es perden tots els xats, missatges i fitxers.",
    "recSafeH": "Perquè no torni a passar",
    "recSafe1": "Activa la <strong>verificació en dos passos</strong>, a <strong>Configuració &gt; Privadesa i seguretat</strong>. És molt recomanable: a més del codi, per entrar caldrà una contrasenya que només saps tu. Afegeix un correu de recuperació per si l'oblides.",
    "recSafe2": "Si ja la tenies activada, canvia la contrasenya i comprova que el correu de recuperació és el teu.",
    "recSafe3": "No donis a ningú el codi de Telegram ni la teva contrasenya, ni els escriguis en una pàgina o en un bot on hagis arribat des d'un missatge, encara que digui que és per comprovar que no ets un robot.",
    "recBackH": "Avisar els teus contactes i tornar al grup",
    "recBack1": "Avisa els teus contactes que no premin els missatges que es van enviar des del teu compte.",
    "recBack2": "Si no pots escriure en els nostres grups o se t'ha expulsat d'algun, va ser per aturar aquests missatges. Quan hagis tancat les altres sessions, escriu per Telegram a <a href=\"https://t.me/jjdeharo\" target=\"_blank\" rel=\"noopener noreferrer\">@jjdeharo</a> i podràs tornar a participar-hi."
  },
  "gl": {
    "skip": "Ir ao contido",
    "navLabel": "Seccións",
    "navWeek": "Cada semana",
    "navBot": "Bot",
    "langLabel": "Idioma",
    "menuOpen": "Abre o menú",
    "menuClose": "Pecha o menú",
    "themeToDark": "Cambia ao tema escuro",
    "themeToLight": "Cambia ao tema claro",
    "heroEyebrow": "Comunidade de docentes en Telegram",
    "joinTelegram": "Únete ao grupo",
    "weekTitle": "Cada semana, no Diario de IA Educativa",
    "weekDesc": "O máis destacado da semana do grupo, cun pódcast e un vídeo feitos a partir das conversas. O diario recolle, ademais, o que se comparte cada día nas comunidades de IA educativa.",
    "weekButton": "Mira a última semana",
    "diaryButton": "Abre o diario",
    "oldNewsletters": "Boletíns anteriores, ata novembro de 2026",
    "botEyebrow": "Para quen forma parte do grupo",
    "botTitle": "Pregúntalle ao Bot de IA Educativa",
    "botDesc": "Un asistente de Telegram que che responde en privado, por escrito ou con notas de voz, en castelán, catalán, galego, éuscaro ou inglés.",
    "botButton": "Abre o bot",
    "joinConversation": "Únete á conversa",
    "contentLicense": "Contidos:",
    "privacy": "Privacidade",
    "version": "Versión",
    "aiNote": "Feita coa axuda de Claude (Anthropic) en decembro de 2026.",
    "privTitle": "Privacidade",
    "privP1": "Esta web non recolle ningún dato de quen a visita: non usa cookies, analítica nin contadores de visitas, e non carga tipografías nin programas doutras empresas.",
    "privP2": "Só garda no teu navegador o idioma que escolles, para amosarche a web nese idioma a próxima vez. O tema claro ou escuro que escollas co botón e, na Sala de lectura, o aviso de benvida xa visto duran mentres teñas aberta a lapela. A Sala de lectura lembra ademais, no teu navegador, se a ves como estantería ou como cubertas, a páxina pola que vas en cada documento e os que marcas como lidos, que se borran desde «As miñas lecturas», e os teus favoritos, que se quitan coa súa estrela ou con «Baleirar». Para abrir sen conexión, garda tamén unha copia das páxinas da Sala que viches (non os PDF). Nada diso sae do teu dispositivo.",
    "privP3": "A web está aloxada en GitHub Pages, igual que as outras webs da comunidade das que colle algunhas imaxes. Como calquera servidor, GitHub recibe datos técnicos da conexión, como o enderezo IP; o que fai con eles explícao na súa <a href=\"https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">declaración de privacidade</a> (en castelán).",
    "privP4": "As ligazóns levan a outros sitios, como Telegram, o diario ou o blog, que teñen as súas propias condicións.",
    "privUpdated": "Actualizado en decembro de 2026.",
    "backHome": "Volver á portada",
    "navSpaces": "O grupo",
    "navResources": "Recursos",
    "navCommunity": "Grupos irmáns",
    "heroTitle": "A intelixencia artificial na educación, en comunidade",
    "heroSubtitle": "Docentes que comparten experiencias, ferramentas e dúbidas sobre o uso da IA no ensino. Cada día, novidades e conversas; cada semana, un resumo con pódcast e vídeo; e un bot que responde co que se dixo no grupo.",
    "seeSpaces": "Coñece o grupo",
    "logoAlt": "Logotipo de ChatGPT-IA-edu: un busto robótico de cores sobre un libro aberto",
    "spacesTitle": "Os espazos do grupo",
    "spacesSubtitle": "O grupo organízase en tres temas de Telegram.",
    "space1Title": "Xeral",
    "space1Desc": "O corazón da comunidade: as conversas, as dúbidas e os descubrimentos do día a día.",
    "space2Title": "Biblioteca dixital",
    "space2Desc": "Informes, guías e estudos sobre IA na educación, cada un coa súa ficha. Para engadir un, mándaselle ao Bot de IA Educativa.",
    "space2Link": "Entra na Sala de lectura",
    "space3Title": "Resumo semanal",
    "space3Desc": "Cada luns, o aviso da semana do grupo no Diario de IA Educativa, co seu pódcast e o seu vídeo.",
    "bot1": "Atopa o que se dixo no grupo: quen, cando e a ligazón a cada mensaxe.",
    "bot2": "Busca na Biblioteca dixital os documentos que tratan un tema.",
    "bot3": "Engade á biblioteca os documentos que lle mandes: comproba que traten de IA na educación, fai a súa ficha e publícaos.",
    "bot4": "Axúdache a preparar unha clase ou unha actividade co compartido nos grupos.",
    "resourcesTitle": "Recursos",
    "resourcesSubtitle": "Para usar a IA na aula con criterio.",
    "r0Title": "Sala de lectura",
    "r0Desc": "Os documentos da Biblioteca dixital: busca dentro de todos e leos sen saír da web.",
    "r1Title": "Marco para a integración da IA xerativa",
    "r1Desc": "Seis niveis, do traballo sen IA ao que redacta a IA, para decidir e declarar canto se usou nunha tarefa.",
    "r3Title": "Inteligencia artificial en educación (INTEF)",
    "r3Desc": "Guía do INTEF e o CEDEC, en castelán, sobre a aplicación da IA na docencia.",
    "communityTitle": "Grupos irmáns",
    "communitySubtitle": "Outras comunidades coas que compartimos persoas, bot e diario.",
    "card1Title": "Vibe Coding Educativo",
    "card1Desc": "Naceu deste grupo: docentes que crean aplicacións educativas conversando coa IA, sen saber programar.",
    "card1Link": "Visita a súa web",
    "card2Title": "EduMedia-IAG",
    "card2Desc": "A IA xerativa aplicada á creación de imaxes, audio e vídeo para docentes e formadores.",
    "card2Link": "Únete en Telegram",
    "principlesTitle": "Os nosos principios",
    "principlesDesc": "Adherímonos ao Decálogo do coñecemento aberto, para que a aprendizaxe sexa colaborativa, transparente e accesible para todo o mundo.",
    "principlesButton": "Le o decálogo",
    "footerTitle": "ChatGPT-IA-edu. Unha comunidade para aprender e compartir.",
    "privPageTitle": "Privacidade · ChatGPT-IA-edu",
    "recPageTitle": "Como recuperar a túa conta de Telegram · ChatGPT-IA-edu",
    "recTitle": "Como recuperar a túa conta de Telegram",
    "recIntro": "Se desde a túa conta se enviaron mensaxes que non escribiches, como «¡Nuestro chat se muda!», é probable que entrase nela outra persoa. Convén seguir estes pasos canto antes.",
    "recGroups": "Estas instrucións son para os membros dos grupos de Telegram ChatGPT-IA-edu, Vibe Coding Educativo, EduMedia-IAG e eXeLearning.",
    "recLinks": "Ligazóns para volver entrar en cada grupo:",
    "recInH": "Se aínda podes entrar en Telegram",
    "recIn1": "Abre <strong>Axustes &gt; Dispositivos</strong>.",
    "recIn2": "Preme <strong>Pechar todas as demais sesións</strong>. Así expúlsase calquera outra persoa que estea a usar a túa conta. Ti seguirás dentro no aparello que tes na man.",
    "recIn3": "Se Telegram non cho permite porque acabas de iniciar sesión, volve tentalo máis tarde. Pode tardar 24 horas en permitilo.",
    "recOutH": "Se Telegram che pechou a sesión",
    "recOut1": "Entra de novo co teu número de teléfono.",
    "recOut2": "Escribe o código que che envía Telegram. Se di que o mandou á aplicación e non podes velo, busca a opción de recibilo por SMS.",
    "recOut3": "Cando esteas dentro, pecha as demais sesións como se explica no apartado anterior.",
    "recPassH": "Se che pide un contrasinal que non coñeces",
    "recPass1": "Pode que o puxese a persoa que entrou na túa conta. Preme <strong>Esqueciches o contrasinal?</strong> e segue as indicacións.",
    "recPass2": "A opción <strong>Restablecer a conta</strong> é o último recurso: tarda unha semana e pérdense todos os chats, mensaxes e ficheiros.",
    "recSafeH": "Para que non volva pasar",
    "recSafe1": "Activa a <strong>verificación en dous pasos</strong>, en <strong>Axustes &gt; Privacidade e seguridade</strong>. É moi recomendable: ademais do código, para entrar fará falta un contrasinal que só sabes ti. Engade un correo de recuperación por se o esqueces.",
    "recSafe2": "Se xa a tiñas activada, cambia o contrasinal e comproba que o correo de recuperación é o teu.",
    "recSafe3": "Non lle deas a ninguén o código de Telegram nin o teu contrasinal, nin os escribas nunha páxina ou nun bot ao que chegases desde unha mensaxe, aínda que diga que é para comprobar que non es un robot.",
    "recBackH": "Avisar os teus contactos e volver ao grupo",
    "recBack1": "Avisa os teus contactos de que non preman as mensaxes que se enviaron desde a túa conta.",
    "recBack2": "Se non podes escribir nos nosos grupos ou se te expulsou dalgún, foi para deter esas mensaxes. Cando pecharas as demais sesións, escribe por Telegram a <a href=\"https://t.me/jjdeharo\" target=\"_blank\" rel=\"noopener noreferrer\">@jjdeharo</a> e poderás volver participar."
  },
  "eu": {
    "skip": "Joan edukira",
    "navLabel": "Atalak",
    "navWeek": "Astero",
    "navBot": "Bota",
    "langLabel": "Hizkuntza",
    "menuOpen": "Ireki menua",
    "menuClose": "Itxi menua",
    "themeToDark": "Aldatu gai ilunera",
    "themeToLight": "Aldatu gai argira",
    "heroEyebrow": "Irakasleen komunitatea Telegramen",
    "joinTelegram": "Batu taldera",
    "weekTitle": "Astero, Diario de IA Educativa-n",
    "weekDesc": "Taldearen asteko nabarmenena, elkarrizketetatik abiatuta egindako podcast eta bideo batekin. Egunkariak, gainera, hezkuntza-IAko komunitateetan egunero partekatzen dena jasotzen du.",
    "weekButton": "Ikusi azken astea",
    "diaryButton": "Ireki egunkaria",
    "oldNewsletters": "Aurreko buletinak, 2026ko azaroa arte",
    "botEyebrow": "Taldeko kideentzat",
    "botTitle": "Galdetu Bot de IA Educativa-ri",
    "botDesc": "Telegrameko laguntzaile bat, pribatuan erantzuten dizuna, idatziz edo ahots-oharrekin, gaztelaniaz, katalanez, galizieraz, euskaraz edo ingelesez.",
    "botButton": "Ireki bota",
    "joinConversation": "Sartu elkarrizketan",
    "contentLicense": "Edukiak:",
    "privacy": "Pribatutasuna",
    "version": "Bertsioa",
    "aiNote": "Claude-ren (Anthropic) laguntzarekin egina, 2026ko abenduan.",
    "privTitle": "Pribatutasuna",
    "privP1": "Webgune honek ez du bisitatzen duenaren daturik jasotzen: ez du cookierik, analitikarik edo bisita-kontagailurik erabiltzen, eta ez du beste enpresen letra-tipo edo programarik kargatzen.",
    "privP2": "Aukeratzen duzun hizkuntza baino ez du gordetzen zure nabigatzailean, hurrengoan webgunea hizkuntza horretan erakusteko. Botoiarekin aukeratzen duzun gai argia edo iluna eta, Irakurketa-gelan, ikusitako ongietorri-oharra fitxa irekita duzun bitartean baino ez dira gordetzen. Irakurketa-gelak, gainera, zure nabigatzailean gogoratzen du apalategi gisa edo azal gisa ikusten duzun, dokumentu bakoitzean zein orrialdetaraino iritsi zaren, irakurritzat markatzen dituzunak, «Nire irakurketak» atalean ezaba daitezkeenak, eta zure gogokoak, izarrarekin edo «Hustu» botoiarekin kentzen direnak. Konexiorik gabe irekitzeko, ikusi dituzun Gelako orrien kopia bat ere gordetzen du (ez PDFak). Horietako ezer ez da zure gailutik ateratzen.",
    "privP3": "Webgunea GitHub Pages-en dago ostatatuta, irudi batzuk hartzen dituen komunitateko beste webguneak bezala. Edozein zerbitzarik bezala, GitHubek konexioaren datu teknikoak jasotzen ditu, hala nola IP helbidea; haiekin zer egiten duen bere <a href=\"https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">pribatutasun-adierazpenean</a> azaltzen du (gaztelaniaz).",
    "privP4": "Estekek beste gune batzuetara eramaten dute, hala nola Telegramera, egunkarira edo blogera, eta horiek beren baldintzak dituzte.",
    "privUpdated": "2026ko abenduan eguneratua.",
    "backHome": "Itzuli hasierara",
    "navSpaces": "Taldea",
    "navResources": "Baliabideak",
    "navCommunity": "Talde senideak",
    "heroTitle": "Adimen artifiziala hezkuntzan, komunitatean",
    "heroSubtitle": "Irakaskuntzan IA erabiltzeari buruzko esperientziak, tresnak eta zalantzak partekatzen dituzten irakasleak. Egunero, berritasunak eta elkarrizketak; astero, podcast eta bideodun laburpen bat; eta taldean esandakoarekin erantzuten duen bot bat.",
    "seeSpaces": "Ezagutu taldea",
    "logoAlt": "ChatGPT-IA-edu-ren logotipoa: koloretako bust robotiko bat liburu ireki baten gainean",
    "spacesTitle": "Taldearen guneak",
    "spacesSubtitle": "Taldea Telegrameko hiru gaitan antolatzen da.",
    "space1Title": "Orokorra",
    "space1Desc": "Komunitatearen bihotza: eguneroko elkarrizketak, zalantzak eta aurkikuntzak.",
    "space2Title": "Liburutegi digitala",
    "space2Desc": "Hezkuntzako IAri buruzko txostenak, gidak eta ikerketak, bakoitza bere fitxarekin. Bat gehitzeko, Bot de IA Educativa-ri bidaltzen zaio.",
    "space2Link": "Sartu Irakurketa-gelan",
    "space3Title": "Asteko laburpena",
    "space3Desc": "Astelehenero, taldearen astearen abisua Diario de IA Educativa-n, bere podcast eta bideoarekin.",
    "bot1": "Taldean esandakoa aurkitzen du: nork, noiz eta mezu bakoitzaren esteka.",
    "bot2": "Gai bat lantzen duten dokumentuak bilatzen ditu Liburutegi digitalean.",
    "bot3": "Bidaltzen dizkiozun dokumentuak liburutegira gehitzen ditu: hezkuntzako IAri buruzkoak direla egiaztatzen du, haien fitxa egiten du eta argitaratzen ditu.",
    "bot4": "Klase edo jarduera bat prestatzen laguntzen dizu taldeetan partekatutakoarekin.",
    "resourcesTitle": "Baliabideak",
    "resourcesSubtitle": "IA ikasgelan irizpidez erabiltzeko.",
    "r0Title": "Irakurketa-gela",
    "r0Desc": "Liburutegi digitaleko dokumentuak: bilatu guztien barruan eta irakurri webgunetik irten gabe.",
    "r1Title": "IA sortzailea integratzeko markoa",
    "r1Desc": "Sei maila, IArik gabeko lanetik IAk idatzitakora, zeregin batean zenbat erabili den erabakitzeko eta adierazteko.",
    "r3Title": "Inteligencia artificial en educación (INTEF)",
    "r3Desc": "INTEF eta CEDECen gida, gaztelaniaz, IA irakaskuntzan aplikatzeari buruz.",
    "communityTitle": "Talde senideak",
    "communitySubtitle": "Pertsonak, bota eta egunkaria partekatzen ditugun beste komunitate batzuk.",
    "card1Title": "Vibe Coding Educativo",
    "card1Desc": "Talde honetatik jaio zen: IArekin hitz eginez hezkuntza-aplikazioak sortzen dituzten irakasleak, programatzen jakin gabe.",
    "card1Link": "Bisitatu bere webgunea",
    "card2Title": "EduMedia-IAG",
    "card2Desc": "IA sortzailea irudiak, audioa eta bideoa sortzeko, irakasle eta prestatzaileentzat.",
    "card2Link": "Batu Telegramen",
    "principlesTitle": "Gure printzipioak",
    "principlesDesc": "Ezagutza irekiaren dekalogoarekin bat egiten dugu, ikaskuntza lankidetzakoa, gardena eta guztiontzat irisgarria izan dadin.",
    "principlesButton": "Irakurri dekalogoa",
    "footerTitle": "ChatGPT-IA-edu. Ikasteko eta partekatzeko komunitate bat.",
    "privPageTitle": "Pribatutasuna · ChatGPT-IA-edu",
    "recPageTitle": "Nola berreskuratu zure Telegram kontua · ChatGPT-IA-edu",
    "recTitle": "Nola berreskuratu zure Telegram kontua",
    "recIntro": "Zure kontutik zuk idatzi ez dituzun mezuak bidali badira, «¡Nuestro chat se muda!» bezalakoak, litekeena da beste norbait bertan sartu izana. Komeni da urrats hauei lehenbailehen jarraitzea.",
    "recGroups": "Argibide hauek Telegrameko ChatGPT-IA-edu, Vibe Coding Educativo, EduMedia-IAG eta eXeLearning taldeetako kideentzat dira.",
    "recLinks": "Talde bakoitzera berriro sartzeko estekak:",
    "recInH": "Oraindik Telegramen sar bazaitezke",
    "recIn1": "Ireki <strong>Ezarpenak &gt; Gailuak</strong>.",
    "recIn2": "Sakatu <strong>Amaitu beste saio guztiak</strong>. Horrela, zure kontua erabiltzen ari den beste edonor kanporatzen da. Zu barruan jarraituko duzu, eskuan duzun gailuan.",
    "recIn3": "Telegramek uzten ez badizu saioa hasi berri duzulako, saiatu berriro geroago. 24 ordu behar izan ditzake baimentzeko.",
    "recOutH": "Telegramek saioa itxi badizu",
    "recOut1": "Sartu berriro zure telefono-zenbakiarekin.",
    "recOut2": "Idatzi Telegramek bidaltzen dizun kodea. Aplikaziora bidali duela badio eta ezin baduzu ikusi, bilatu SMS bidez jasotzeko aukera.",
    "recOut3": "Barruan zaudenean, itxi beste saioak, aurreko atalean azaltzen den bezala.",
    "recPassH": "Ezagutzen ez duzun pasahitz bat eskatzen badizu",
    "recPass1": "Baliteke zure kontuan sartu den pertsonak jarri izana. Sakatu <strong>Pasahitza ahaztua?</strong> eta jarraitu argibideei.",
    "recPass2": "<strong>Berrezarri kontua</strong> aukera azken baliabidea da: astebete behar du, eta txat, mezu eta fitxategi guztiak galtzen dira.",
    "recSafeH": "Berriro gerta ez dadin",
    "recSafe1": "Aktibatu <strong>bi urratseko egiaztapena</strong>, <strong>Ezarpenak &gt; Pribatutasuna eta segurtasuna</strong> atalean. Oso gomendagarria da: kodeaz gain, zuk bakarrik dakizun pasahitz bat beharko da sartzeko. Gehitu berreskuratzeko helbide elektroniko bat, pasahitza ahazten baduzu ere.",
    "recSafe2": "Lehendik aktibatuta bazenuen, aldatu pasahitza eta egiaztatu berreskuratzeko helbide elektronikoa zurea dela.",
    "recSafe3": "Ez eman inori Telegramen kodea, ezta zure pasahitza ere, eta ez idatzi mezu batetik iritsi zaren orri edo bot batean, robota ez zarela egiaztatzeko dela esaten badu ere.",
    "recBackH": "Kontaktuei abisatzea eta taldera itzultzea",
    "recBack1": "Esan zure kontaktuei ez sakatzeko zure kontutik bidali ziren mezuak.",
    "recBack2": "Gure taldeetan ezin baduzu idatzi edo haietako batetik kanporatu bazaituzte, mezu horiek geldiarazteko izan da. Beste saioak itxi dituzunean, idatzi Telegram bidez <a href=\"https://t.me/jjdeharo\" target=\"_blank\" rel=\"noopener noreferrer\">@jjdeharo</a> erabiltzaileari, eta berriro parte hartu ahal izango duzu."
  },
  "en": {
    "skip": "Skip to content",
    "navLabel": "Sections",
    "navWeek": "Every week",
    "navBot": "Bot",
    "langLabel": "Language",
    "menuOpen": "Open the menu",
    "menuClose": "Close the menu",
    "themeToDark": "Switch to dark theme",
    "themeToLight": "Switch to light theme",
    "heroEyebrow": "A community of teachers on Telegram",
    "joinTelegram": "Join the group",
    "weekTitle": "Every week, in the Diario de IA Educativa",
    "weekDesc": "The highlights of the group's week, with a podcast and a video made from the conversations. The diary also gathers what is shared every day in the educational AI communities.",
    "weekButton": "See the latest week",
    "diaryButton": "Open the diary",
    "oldNewsletters": "Previous newsletters, up to November 2026",
    "botEyebrow": "For group members",
    "botTitle": "Ask the Bot de IA Educativa",
    "botDesc": "A Telegram assistant that answers you privately, in writing or with voice notes, in Spanish, Catalan, Galician, Basque or English.",
    "botButton": "Open the bot",
    "joinConversation": "Join the conversation",
    "contentLicense": "Content:",
    "privacy": "Privacy",
    "version": "Version",
    "aiNote": "Made with the help of Claude (Anthropic) in December 2026.",
    "privTitle": "Privacy",
    "privP1": "This website collects no data about its visitors: it uses no cookies, analytics or visit counters, and it loads no fonts or programs from other companies.",
    "privP2": "It only stores the language you choose in your browser, to show you the site in that language next time. The light or dark theme you choose with the button and, in the Reading room, the welcome tip you have already seen last while the tab stays open. The reading room also remembers, in your browser, whether you view it as shelves or as covers, the page you have reached in each document and the ones you mark as read, which you can delete from “My reading”, and your favourites, which you remove with their star or with “Clear”. To open without a connection, it also keeps a copy of the Reading room pages you have seen (not the PDFs). None of this leaves your device.",
    "privP3": "The website is hosted on GitHub Pages, like the other community websites it takes some images from. Like any server, GitHub receives technical connection data, such as the IP address; what it does with it is explained in its <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">privacy statement</a>.",
    "privP4": "Links take you to other sites, such as Telegram, the diary or the blog, which have their own terms.",
    "privUpdated": "Updated in December 2026.",
    "backHome": "Back to the home page",
    "navSpaces": "The group",
    "navResources": "Resources",
    "navCommunity": "Sister groups",
    "heroTitle": "Artificial intelligence in education, as a community",
    "heroSubtitle": "Teachers sharing experiences, tools and questions about using AI in teaching. Every day, news and conversations; every week, a summary with a podcast and a video; and a bot that answers with what has been said in the group.",
    "seeSpaces": "Meet the group",
    "logoAlt": "ChatGPT-IA-edu logo: a colourful robotic bust over an open book",
    "spacesTitle": "The group’s spaces",
    "spacesSubtitle": "The group is organised into three Telegram topics.",
    "space1Title": "General",
    "space1Desc": "The heart of the community: everyday conversations, questions and discoveries.",
    "space2Title": "Digital library",
    "space2Desc": "Reports, guides and studies on AI in education, each with its own record card. To add one, send it to the Bot de IA Educativa.",
    "space2Link": "Enter the Reading room",
    "space3Title": "Weekly summary",
    "space3Desc": "Every Monday, the notice of the group’s week in the Diario de IA Educativa, with its podcast and video.",
    "bot1": "Finds what has been said in the group: who, when and the link to each message.",
    "bot2": "Searches the Digital library for documents on a topic.",
    "bot3": "Adds the documents you send it to the library: it checks they are about AI in education, writes their record card and publishes them.",
    "bot4": "Helps you prepare a lesson or an activity with what has been shared in the groups.",
    "resourcesTitle": "Resources",
    "resourcesSubtitle": "For using AI in the classroom with good judgement.",
    "r0Title": "Reading room",
    "r0Desc": "The documents of the Digital library: search inside all of them and read them without leaving the site.",
    "r1Title": "Framework for integrating generative AI",
    "r1Desc": "Six levels, from work without AI to work written by AI, to decide and declare how much it was used in a task.",
    "r3Title": "Inteligencia artificial en educación (INTEF)",
    "r3Desc": "Guide by INTEF and CEDEC, in Spanish, on applying AI in teaching.",
    "communityTitle": "Sister groups",
    "communitySubtitle": "Other communities we share people, the bot and the diary with.",
    "card1Title": "Vibe Coding Educativo",
    "card1Desc": "It was born from this group: teachers who create educational apps by talking to AI, without knowing how to code.",
    "card1Link": "Visit its website",
    "card2Title": "EduMedia-IAG",
    "card2Desc": "Generative AI applied to creating images, audio and video for teachers and trainers.",
    "card2Link": "Join on Telegram",
    "principlesTitle": "Our principles",
    "principlesDesc": "We adhere to the Open Knowledge Decalogue, so that learning is collaborative, transparent and accessible to everyone.",
    "principlesButton": "Read the decalogue",
    "footerTitle": "ChatGPT-IA-edu. A community to learn and share.",
    "privPageTitle": "Privacy · ChatGPT-IA-edu",
    "recPageTitle": "How to recover your Telegram account · ChatGPT-IA-edu",
    "recTitle": "How to recover your Telegram account",
    "recIntro": "If messages you did not write have been sent from your account, such as “¡Nuestro chat se muda!” (“Our chat is moving!”), someone else has probably got into it. Follow these steps as soon as you can.",
    "recGroups": "These instructions are for members of the Telegram groups ChatGPT-IA-edu, Vibe Coding Educativo, EduMedia-IAG and eXeLearning.",
    "recLinks": "Links to rejoin each group:",
    "recInH": "If you can still open Telegram",
    "recIn1": "Open <strong>Settings &gt; Devices</strong>.",
    "recIn2": "Tap <strong>Terminate All Other Sessions</strong>. This removes anyone else who is using your account. You will stay logged in on the device you are holding.",
    "recIn3": "If Telegram does not let you because you have just logged in, try again later. It can take 24 hours before it is allowed.",
    "recOutH": "If Telegram has logged you out",
    "recOut1": "Log in again with your phone number.",
    "recOut2": "Enter the code Telegram sends you. If it says the code was sent to the app and you cannot see it, look for the option to get it by SMS.",
    "recOut3": "Once you are in, terminate the other sessions as explained in the previous section.",
    "recPassH": "If it asks for a password you do not know",
    "recPass1": "The person who got into your account may have set it. Tap <strong>Forgot password?</strong> and follow the instructions.",
    "recPass2": "The <strong>Reset account</strong> option is the last resort: it takes a week, and all your chats, messages and files are lost.",
    "recSafeH": "To stop it happening again",
    "recSafe1": "Turn on <strong>Two-Step Verification</strong>, in <strong>Settings &gt; Privacy and Security</strong>. It is highly recommended: besides the code, logging in will require a password that only you know. Add a recovery email in case you forget it.",
    "recSafe2": "If you already had it turned on, change the password and check that the recovery email is yours.",
    "recSafe3": "Do not give the Telegram code or your password to anyone, and do not type them into a page or a bot you reached from a message, even if it says it is to check that you are not a robot.",
    "recBackH": "Warning your contacts and returning to the group",
    "recBack1": "Tell your contacts not to tap the messages that were sent from your account.",
    "recBack2": "If you cannot write in our groups or were removed from one of them, it was to stop those messages. Once you have terminated the other sessions, write to <a href=\"https://t.me/jjdeharo\" target=\"_blank\" rel=\"noopener noreferrer\">@jjdeharo</a> on Telegram and you will be able to take part again."
  }
};

let idiomaActual = 'es';

function texto(clave) {
  return (translations[idiomaActual] || translations.es)[clave];
}

// Rótulo del botón de tema: dice lo que hace pulsarlo
function rotularBotonTema() {
  const boton = document.getElementById('btn-tema');
  if (!boton || !window.cieTema) return;
  const oscuro = window.cieTema.actual() === 'dark';
  const rotulo = texto(oscuro ? 'themeToLight' : 'themeToDark');
  boton.setAttribute('aria-label', rotulo);
  boton.title = rotulo;
  boton.querySelector('use').setAttribute('href', oscuro ? '#i-sun' : '#i-moon');
}

function rotularBotonMenu() {
  const boton = document.getElementById('btn-menu');
  if (!boton) return;
  const abierto = boton.getAttribute('aria-expanded') === 'true';
  const rotulo = texto(abierto ? 'menuClose' : 'menuOpen');
  boton.setAttribute('aria-label', rotulo);
  boton.title = rotulo;
  boton.querySelector('use').setAttribute('href', abierto ? '#i-x' : '#i-menu');
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  idiomaActual = lang;
  document.documentElement.lang = lang;
  const cadenas = translations[lang];
  document.querySelectorAll('[data-lang]').forEach((el) => {
    const valor = cadenas[el.dataset.lang];
    if (valor !== undefined) el.innerHTML = valor;
  });
  document.querySelectorAll('[data-lang-attr]').forEach((el) => {
    el.dataset.langAttr.split(';').forEach((par) => {
      const [atributo, clave] = par.split(':');
      if (cadenas[clave] !== undefined) el.setAttribute(atributo, cadenas[clave]);
    });
  });
  // Solo se cambian si son otros: volver a poner la misma imagen corta su carga
  document.querySelectorAll('[data-href-lang]').forEach((el) => {
    const url = el.dataset.hrefLang.replace('{lang}', lang);
    if (el.getAttribute('href') !== url) el.setAttribute('href', url);
  });
  document.querySelectorAll('[data-src-lang]').forEach((el) => {
    const url = el.dataset.srcLang.replace('{lang}', lang);
    if (el.getAttribute('src') !== url) el.setAttribute('src', url);
  });
  // El selector enseña el idioma elegido: el nombre entero y, en el móvil, su código
  const selector = document.getElementById('idioma');
  if (selector) {
    selector.value = lang;
    const nombre = document.querySelector('.idioma-nombre');
    const codigo = document.querySelector('.idioma-codigo');
    if (nombre) nombre.textContent = selector.options[selector.selectedIndex].text;
    if (codigo) codigo.textContent = lang;
  }
  rotularBotonTema();
  rotularBotonMenu();
  try {
    localStorage.setItem('language', lang);
  } catch (e) { /* sin almacenamiento: el idioma vale para esta visita */ }
}

function getInitialLanguage() {
  let guardado = null;
  try {
    guardado = localStorage.getItem('language');
  } catch (e) { /* sin almacenamiento */ }
  if (guardado && translations[guardado]) return guardado;
  const delNavegador = (navigator.language || 'es').split('-')[0];
  return translations[delNavegador] ? delNavegador : 'es';
}

document.addEventListener('DOMContentLoaded', () => {
  const selector = document.getElementById('idioma');
  const botonTema = document.getElementById('btn-tema');
  const botonMenu = document.getElementById('btn-menu');
  const menu = document.getElementById('menu');

  const inicial = getInitialLanguage();
  if (selector) {
    selector.value = inicial;
    selector.addEventListener('change', (e) => setLanguage(e.target.value));
  }
  setLanguage(inicial);

  if (botonTema && window.cieTema) {
    botonTema.addEventListener('click', () => window.cieTema.alternar());
  }
  document.addEventListener('cie:tema', rotularBotonTema);

  // Menú del móvil: se abre bajo la cabecera y se cierra al elegir una sección
  if (botonMenu && menu) {
    const cerrar = () => {
      botonMenu.setAttribute('aria-expanded', 'false');
      menu.classList.remove('abierto');
      rotularBotonMenu();
    };
    botonMenu.addEventListener('click', () => {
      const abrir = botonMenu.getAttribute('aria-expanded') !== 'true';
      botonMenu.setAttribute('aria-expanded', String(abrir));
      menu.classList.toggle('abierto', abrir);
      rotularBotonMenu();
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrar));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') cerrar();
    });
  }
});
