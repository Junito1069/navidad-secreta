export const chapterTitles = [
  'La noche en que todo comenzó',
  'Cuando empezó a importarle demasiado',
  'Después de aquella noche.',
  'Conversaciones que se hicieron costumbre.',
  'Tres meses y un sentimiento.',
  'No todo tenía que suceder de inmediato.',
  'Un sentimiento sin nombre.',
  'Cuando las cosas dejaron de ser fáciles.',
  'Las oportunidades que no se deben desperdiciar.',
  'Aprender a ser alguien mejor.',
  'Una cámara para guardar momentos.',
  'Cartas que llevaban su nombre.',
  'Nuestra primera cita.',
  'Una pantalla, dos corazones y una película.',
  'Todo lo que no se compra con regalos.',
  'Esta vez quería hacer las cosas bien.',
  'El chico que tenía algo que preguntarte.',
  'Y entonces llegó el día.',
]

const pendingPages = (chapterNumber) => [
  { kind: 'text', text: 'Pendiente de edición.', note: `Página 1 del capítulo ${chapterNumber}` },
  { kind: 'text', text: 'Pendiente de edición.', note: 'Continuará la narración real de esta etapa.' },
  { kind: 'quote', text: 'Este capítulo guarda momentos que todavía esperan ser escritos con detalle.' },
  { kind: 'text', text: 'Pendiente de edición.', note: 'Cierre de capítulo' },
]

export const chapters = chapterTitles.map((title, index) => {
  const id = index + 1
  if (id === 1) {
    return {
      id,
      title,
      subtitle: '31 de diciembre',
      date: '2026-12-01',
      introduction: 'Una noche sencilla que, sin anunciarlo, guardaba el primer pequeño secreto de su historia.',
      pages: [
        { kind: 'cover' },
        {
          kind: 'text',
          paragraphs: [
            'Hay historias que comienzan con una mirada, otras con una conversación inesperada y algunas con una simple casualidad. Pero también existen historias que comienzan sin que sus protagonistas tengan la menor idea de lo que están a punto de vivir.',
            'La de ellos comenzó un 31 de diciembre.',
            'Era una de esas noches en las que nadie imagina que algo pequeño pueda cambiar el rumbo de tantas cosas. Dos personas que ya habían coincidido en el mismo mundo tuvieron, por fin, el placer de conocerse de una manera diferente. Ninguno llegó a aquel encuentro pensando que estaba frente al comienzo de una historia de amor. Si acaso, podían imaginar una amistad, una nueva confianza o simplemente un recuerdo más para guardar.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Pero la vida tenía otros planes.',
            'Desde aquel día empezó a nacer una conexión que ninguno de los dos había buscado. Poco a poco, las conversaciones, las pequeñas ocurrencias y esos momentos que parecían no tener demasiada importancia comenzaron a convertirse en algo especial. No sucedió de golpe. No hubo una declaración ni una promesa. Simplemente, fueron encontrando motivos para acercarse un poquito más.',
            'Y entonces ocurrió algo que, aunque pudiera parecer insignificante, terminó convirtiéndose en uno de esos recuerdos que siempre merecen ser contados.',
          ],
        },
        {
          kind: 'bracelet',
          paragraphs: [
            'Ella se llevó una pulsera de él. Una pulsera que tenía una letra: la J.',
            'Quizás para cualquiera habría sido solo una pulsera, un objeto sin demasiada importancia. Pero para él se convirtió en la oportunidad perfecta para encontrar una excusa y seguir acercándose. Aquella letra le permitió jugar con una idea: decir que la J era por su nombre, Javiero.',
            'Y así, entre una ocurrencia y otra, apareció una nueva razón para hablar, bromear y conocerse un poco más.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Tal vez ninguno de los dos entendía lo que estaba pasando. O quizás simplemente preferían no ponerle nombre. Lo cierto es que la amistad empezó a tomar una forma diferente. Cada uno hacía sus cosas, tenía sus propias maneras de demostrar interés y, sin darse cuenta, ambos iban construyendo algo que todavía no sabían cómo llamar.',
            'No existía un plan, tampoco una promesa de que algún día serían algo más. Solo estaban ellos, descubriéndose poco a poco, dejando que los días hicieran su trabajo.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Lo curioso es que, si alguien les hubiera dicho aquella noche que ese encuentro terminaría convirtiéndose en una historia tan importante, probablemente ninguno lo habría creído.',
            'Porque aquel 31 de diciembre no comenzó una relación. Ni siquiera comenzó una historia que ellos supieran que sería romántica.',
            'Comenzó algo mucho más sencillo: dos personas que tuvieron el placer de conocerse y que, sin buscarlo, encontraron en la otra una razón para quedarse un ratito más.',
            'Y aunque todavía faltaba muchísimo por vivir, aquella pulsera con una J ya guardaba el primer pequeño secreto de una historia que apenas estaba empezando.',
          ],
        },
        {
          kind: 'closing',
          text: 'A veces, el amor no llega anunciándose. A veces comienza con una amistad, una pulsera y una excusa que termina significando mucho más de lo que alguien imaginó.',
          finalLine: 'Y esta… apenas era la primera página.',
        },
      ],
      closingMessage: 'La historia continúa en el capítulo 2.',
    }
  }
  if (id === 2) {
    return {
      id,
      title,
      subtitle: 'Cuando una presencia comenzó a sentirse importante.',
      date: '2026-12-02',
      introduction: 'Después de aquella noche del 31 de diciembre, las cosas no se quedaron en una simple pulsera ni en una excusa para hablar.',
      pages: [
        { kind: 'cover' },
        {
          kind: 'text',
          paragraphs: [
            'Después de aquella noche del 31 de diciembre, las cosas no se quedaron en una simple pulsera ni en una excusa para hablar. Si algo había quedado claro era que él había encontrado una manera de acercarse a ella, y no parecía tener muchas intenciones de desaprovecharla.',
            'De vez en cuando volvía a preguntarle por aquella pulsera. Quizás la pregunta no era tan importante como parecía, pero tenía un propósito que él conocía muy bien: encontrar cualquier motivo para iniciar una conversación, llamar su atención y seguir formando parte de sus días.',
            'Mientras tanto, había algo más que los mantenía conectados: un grupo de WhatsApp.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Allí compartían conversaciones, bromas y llamadas. A ella le encantaba hacer llamadas con aquellas personas. Disfrutaba de esos momentos en grupo, de escuchar las voces y participar en las conversaciones. Para ella quizás era una manera más de compartir y pasar el tiempo.',
            'Pero él tenía una pequeña diferencia.',
            'Entre todas aquellas personas, había alguien a quien realmente quería escuchar: a ella.',
            'No era que no pudiera participar en las conversaciones de los demás. Era que, cuando ella estaba presente, su atención encontraba fácilmente un lugar al cual dirigirse.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Poco a poco, empezó a darse cuenta de que ya no le bastaba con coincidir con ella en un grupo. Quería conocerla más, tener sus propias conversaciones y encontrar momentos en los que no hiciera falta que hubiera nadie más alrededor.',
            'Sin embargo, no todo iba a ser tan sencillo.',
            'En medio de aquella cercanía apareció otro muchacho que también comenzó a acercarse a ella. Parecía tener un interés que iba más allá de una simple amistad.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Y aunque todavía no existía entre ellos una relación que le permitiera reclamar algo, él no pudo evitar sentir que alguien estaba intentando ocupar un espacio que, en su corazón, ya comenzaba a considerar especial.',
            'Quizás aquel muchacho quiso acercarse demasiado. Quizás intentó convertirse en alguien importante para ella. Él sintió que podía perder una oportunidad que ni siquiera sabía si realmente tenía.',
            'Pero, con el paso del tiempo, las conversaciones entre ellos continuaron.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Ella y aquel grupo fueron dejando de compartir tantos momentos, y las circunstancias permitieron que él pudiera acercarse más y conocerla mejor.',
            'Entonces comenzaron a aparecer más encuentros.',
            'Ya no se trataba solamente de una pulsera, de una llamada grupal o de encontrar una excusa para escribirle. Poco a poco fueron acumulando momentos propios, experiencias y conversaciones que hacían que aquella conexión tuviera cada vez más importancia.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Pero hubo una situación que él no pudo ignorar tan fácilmente.',
            'En una ocasión se organizó una comida. Aquel muchacho también quería ir, pero parecía preferir que ella fuera solamente con él. Ella aceptó la invitación y, aunque también invitó a nuestro protagonista, aquello no terminó de hacerle sentir tranquilo.',
            'Él no entendía por qué había aceptado una invitación de alguien que, desde su perspectiva, había demostrado tener otras intenciones.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'No se trataba simplemente de ir a comer. Lo que le incomodaba era la posibilidad de que se estuviera permitiendo un acercamiento que él consideraba que debía tener ciertos límites.',
            'Sin embargo, había un detalle importante: él nunca le expresó realmente lo que estaba pensando.',
            'Se quedó con sus dudas, con su incomodidad y con una conversación que nunca llegó a tener. Por fuera quizás todo parecía estar bien, pero por dentro comenzó a preguntarse si valía la pena continuar acercándose.',
          ],
        },
        {
          kind: 'text',
          paragraphs: [
            'Incluso pensó en detenerse.',
            'No quería estar en una historia donde sintiera que debía competir por la atención de alguien. Tampoco quería acercarse a una persona que, según lo que él entendía, podía estar dando oportunidades a alguien más sin sentir lo mismo por esa persona.',
            'Pero ¿cómo podía pedir claridad si ni siquiera había encontrado la manera de expresar lo que sentía?',
            'Todavía no eran novios. No habían establecido promesas ni acuerdos.',
          ],
        },
        {
          kind: 'closing',
          text: 'A veces, el amor no llega anunciándose. A veces comienza con una amistad, una conversación y una simple excusa que termina significando mucho más.',
          finalLine: 'Y él estaba empezando a descubrirlo, aunque todavía no supiera qué hacer con todo aquello.',
        },
      ],
      closingMessage: 'La historia continúa en el capítulo 3.',
    }
  }
  if (id === 18) {
    return {
      id,
      title,
      subtitle: 'El momento en que el valor deja de ser una intención.',
      date: '2026-12-18',
      introduction: 'Habían pasado diecisiete capítulos...',
      pages: [
        { kind: 'text', text: 'Durante diecisiete capítulos había contado una historia. Había recordado momentos, reconocido errores y hablado de todo aquello que había hecho que aquella chica se volviera tan importante para él.' },
        { kind: 'quote', text: 'Pero había una pregunta que no quería dejar escrita en un libro.' },
        { kind: 'text', text: 'Porque algunas palabras merecen ser pronunciadas mirando a los ojos. Aquel chico respiró profundamente. Había llegado el momento de dejar de imaginarlo y atreverse a dar el siguiente paso.' },
        { kind: 'text', text: 'Su última sorpresa no estaba dentro de aquellas páginas.\n\nEstaba esperándolo fuera de ellas.' },
      ],
      closingMessage: 'Algunos sentimientos no buscan ser perfectos. Solo buscan ser honestos.',
    }
  }
  return {
    id,
    title,
    subtitle: `El capítulo ${id} de una historia que continúa.`,
    date: `2026-12-${String(id).padStart(2, '0')}`,
    introduction: 'Una parte de la historia que merece ser recordada con paciencia.',
    pages: pendingPages(id),
    closingMessage: 'La historia continúa mañana.',
  }
})
