// datos.js · Contenido de la app: temas, fichas, qué es real y qué es digital, y quiz.
// Si querés sumar un tema nuevo, copiá un bloque, cambiale el id y poné su .glb en modelos/
// (y acordate de agregar el .glb a la lista ARCHIVOS de sw.js y subir la VERSION).
// art/uno/corto sirven para armar frases bien escritas ("la represa", "un biodigestor").
// orbita es desde dónde mira la cámara al principio: "giro inclinación distancia".

const TEMAS = [
  {
    id: "solar",
    art: "el", uno: "Un", corto: "panel solar",
    orbita: "-20deg 60deg auto",
    nombre: "Panel solar",
    emoji: "☀️",
    fuente: "el Sol",
    transforma: "luz → electricidad",
    modelo: "modelos/panel-solar.glb",
    resumen: "Convierte la luz del Sol directamente en electricidad, sin hacer ruido y sin partes que se muevan.",
    ficha: [
      "Un panel solar <strong>fotovoltaico</strong> está hecho de muchas <em>celdas</em> de silicio (los cuadraditos azules). Cuando la luz del Sol les pega, mueve electrones dentro del material y se genera <strong>corriente eléctrica continua</strong>.",
      "<strong>Partes de la maqueta:</strong> (mirá las bolitas amarillas: es la energía viajando por el cable) el <em>Sol</em>, las <em>celdas fotovoltaicas</em>, el <em>soporte</em> inclinado, el <em>inversor</em> (la cajita blanca), que convierte la corriente continua en alterna, la misma que usan los enchufes, la <em>batería</em>, que guarda energía para la noche, y la <em>casa</em> que usa esa electricidad.",
      "<strong>¿Por qué está inclinado?</strong> Para recibir el Sol lo más de frente posible. En Argentina, que está en el hemisferio sur, los paneles se orientan hacia el norte.",
      "<strong>A favor:</strong> el Sol no se agota y el panel no larga humo ni hace ruido. <strong>En contra:</strong> de noche no genera y en días nublados genera menos, por eso muchas veces se usa con baterías.",
      "<strong>Ojo con la confusión:</strong> el panel fotovoltaico da electricidad. El <em>colector solar</em> (o termotanque solar) es otra cosa: usa el Sol para calentar agua."
    ],
    dondeReal: "en techos de casas y escuelas, en escuelas rurales sin red eléctrica y en grandes parques solares como los de Jujuy, San Juan o Catamarca.",
    quiz: [
      { p: "¿Qué transforma un panel solar fotovoltaico?", o: ["El calor en movimiento", "La luz del Sol en electricidad", "El viento en electricidad"], c: 1,
        e: "Las celdas fotovoltaicas convierten la luz en electricidad." },
      { p: "¿Para qué sirve el inversor?", o: ["Para pasar de corriente continua a alterna", "Para limpiar el panel", "Para girar el panel hacia el Sol"], c: 0,
        e: "El panel da corriente continua y el inversor la convierte en alterna, como la de los enchufes." },
      { p: "¿Cuál es una desventaja de la energía solar?", o: ["Contamina el aire", "Se acaba el Sol", "De noche no genera electricidad"], c: 2,
        e: "Sin luz no hay generación: por eso se usan baterías o se combina con la red." }
    ]
  },
  {
    id: "eolica",
    art: "el", uno: "Un", corto: "aerogenerador",
    orbita: "-25deg 80deg auto",
    nombre: "Aerogenerador (energía eólica)",
    emoji: "🌬️",
    fuente: "el viento",
    transforma: "movimiento → electricidad",
    modelo: "modelos/aerogenerador.glb",
    resumen: "Aprovecha la fuerza del viento para hacer girar unas palas conectadas a un generador.",
    ficha: [
      "El viento empuja las <em>palas</em> y las hace girar. Ese giro es <strong>energía cinética</strong> (de movimiento). Adentro de la <em>góndola</em> (la caja de arriba) hay un <strong>generador</strong> que transforma ese movimiento en electricidad.",
      "<strong>Partes de la maqueta:</strong> la <em>base</em> de hormigón, la <em>torre</em>, la <em>góndola</em>, el <em>buje</em> (el centro donde se juntan las palas) y las tres <em>palas</em>, que en la maqueta giran como en uno de verdad.",
      "<strong>¿Por qué son tan altos?</strong> Porque arriba el viento sopla más fuerte y más parejo. Los aerogeneradores reales pueden medir más de 100 metros, ¡como un edificio de 30 pisos!",
      "<strong>A favor:</strong> el viento es gratis y no se agota, y no larga gases. <strong>En contra:</strong> si no hay viento no genera, hacen algo de ruido y cambian el paisaje.",
      "<strong>Dato:</strong> la Patagonia argentina tiene uno de los mejores vientos del mundo para generar electricidad."
    ],
    dondeReal: "en parques eólicos de la Patagonia (Chubut, Santa Cruz), de la provincia de Buenos Aires y de otras zonas con mucho viento.",
    quiz: [
      { p: "¿Qué parte transforma el giro en electricidad?", o: ["La torre", "El generador dentro de la góndola", "La base de hormigón"], c: 1,
        e: "El generador está en la góndola y convierte el movimiento en electricidad." },
      { p: "¿Por qué los aerogeneradores son tan altos?", o: ["Porque arriba el viento es más fuerte y parejo", "Para que los vean los aviones", "Para que no los toquen los animales"], c: 0,
        e: "A más altura, el viento sopla con más fuerza y menos obstáculos." },
      { p: "¿Qué región argentina es famosa por su viento?", o: ["El Litoral", "La Puna", "La Patagonia"], c: 2,
        e: "La Patagonia tiene vientos fuertes y constantes, ideales para la energía eólica." }
    ]
  },
  {
    id: "hidro",
    art: "la", uno: "Una", corto: "represa",
    orbita: "-35deg 55deg auto",
    nombre: "Represa hidroeléctrica",
    emoji: "💧",
    fuente: "el agua de los ríos",
    transforma: "caída de agua → electricidad",
    modelo: "modelos/represa.glb",
    resumen: "Junta agua de un río detrás de un muro y la deja caer por unas turbinas para generar electricidad.",
    ficha: [
      "La <em>represa</em> es un muro que corta el río y forma un lago artificial llamado <em>embalse</em>. El agua acumulada en altura tiene <strong>energía potencial</strong>.",
      "Cuando se abren las compuertas, el agua baja con fuerza por unos caños hasta la <em>casa de máquinas</em>, donde hace girar <strong>turbinas</strong>. Cada turbina mueve un <strong>generador</strong> que produce electricidad, y las <em>torres de alta tensión</em> la llevan a las ciudades.",
      "<strong>Partes de la maqueta:</strong> el <em>embalse</em> (agua de atrás), el <em>muro</em>, la <em>casa de máquinas</em> (techo rojo), el <em>río</em> aguas abajo y las <em>torres</em> con el cable. En la maqueta vas a ver el agua cayendo y corriendo, y la electricidad viajando por los cables.",
      "<strong>A favor:</strong> genera mucha electricidad todo el año y el agua se puede guardar para cuando más se necesita. <strong>En contra:</strong> inunda tierras, cambia la vida de los peces y de las personas que vivían en la zona, y depende de que llueva.",
      "<strong>Dato:</strong> Yacyretá (entre Argentina y Paraguay) y Salto Grande (entre Argentina y Uruguay) son dos de las represas más grandes de la región."
    ],
    dondeReal: "en Yacyretá (Corrientes), Salto Grande (Entre Ríos), El Chocón (Neuquén) y muchas otras sobre ríos de montaña.",
    quiz: [
      { p: "¿Qué tipo de energía tiene el agua acumulada en el embalse?", o: ["Energía potencial", "Energía química", "Energía solar"], c: 0,
        e: "Por estar en altura, el agua tiene energía potencial que se convierte en movimiento al bajar." },
      { p: "¿Qué hace girar el agua en la casa de máquinas?", o: ["Paneles", "Palas de un molino de viento", "Turbinas"], c: 2,
        e: "El agua mueve las turbinas, y las turbinas mueven los generadores." },
      { p: "¿Cuál es un impacto ambiental de las represas?", o: ["Largan mucho humo", "Inundan tierras y afectan a los peces", "Hacen que no llueva"], c: 1,
        e: "El embalse inunda zonas enteras y el muro corta el camino de los peces del río." }
    ]
  },
  {
    id: "biogas",
    art: "el", uno: "Un", corto: "biodigestor",
    orbita: "-30deg 60deg auto",
    nombre: "Biodigestor (biogás)",
    emoji: "♻️",
    fuente: "restos orgánicos",
    transforma: "biomasa → gas para cocinar",
    modelo: "modelos/biodigestor.glb",
    resumen: "Convierte estiércol y restos de comida en gas para cocinar y en abono para la tierra.",
    ficha: [
      "Un biodigestor es un <em>tanque cerrado</em>, sin aire, donde se ponen <strong>residuos orgánicos</strong> (estiércol de animales, cáscaras, restos de verdura) mezclados con agua.",
      "Adentro, unas <strong>bacterias</strong> descomponen esos restos y largan <strong>biogás</strong>, que es sobre todo metano. El gas sale por un caño y se usa para cocinar, calentar agua o hasta generar electricidad.",
      "<strong>Partes de la maqueta:</strong> la <em>cámara de carga</em> (por donde entran el estiércol de la vaca y los restos), el <em>tanque con bacterias</em> y su domo donde se junta el gas, el caño naranja de <em>biogás</em> que llega a la <em>cocina</em>, y la salida de <em>biol</em> que abona la <em>huerta</em>. Mirá las burbujas de gas viajando hasta la llama.",
      "<strong>Doble beneficio:</strong> lo que sale del biodigestor (el <em>biol</em>) es un abono buenísimo para la huerta. Así, la basura orgánica se transforma en energía y en fertilizante.",
      "<strong>A favor:</strong> aprovecha residuos que si no contaminarían y evita que el metano vaya al aire. <strong>En contra:</strong> necesita cargarse todos los días y funciona peor con frío."
    ],
    dondeReal: "en tambos, granjas y escuelas agrotécnicas, donde se aprovecha el estiércol de las vacas o los cerdos.",
    quiz: [
      { p: "¿Qué se pone adentro de un biodigestor?", o: ["Plásticos y latas", "Residuos orgánicos y agua", "Agua de río solamente"], c: 1,
        e: "Se cargan restos orgánicos, como estiércol y cáscaras, con agua." },
      { p: "¿Quiénes producen el biogás dentro del tanque?", o: ["Las bacterias", "El Sol", "Un motor eléctrico"], c: 0,
        e: "Las bacterias descomponen los residuos sin aire y largan biogás." },
      { p: "Además del gas, ¿qué se obtiene de un biodigestor?", o: ["Agua potable", "Electricidad directa del tanque", "Abono para la tierra (biol)"], c: 2,
        e: "El biol que sale es un fertilizante natural para la huerta." }
    ]
  }
];

// Qué partes de la experiencia son reales y cuáles digitales (criterio de evaluación de la guía)
const REAL_DIGITAL = {
  real: [
    "Lo que filma la cámara: tu piso, tu mesa, las paredes y la luz de tu habitación.",
    "Tus manos y el celular que estás moviendo.",
    "Las personas y las cosas que tengas alrededor (¡ojo con no filmar a nadie sin permiso!)."
  ],
  digital: [
    "La maqueta 3D: no existe ahí, la dibuja el celular encima de la imagen.",
    "La sombra que aparece debajo de la maqueta: también la calcula el celular.",
    "Los textos de la ficha, los botones y el quiz."
  ]
};
