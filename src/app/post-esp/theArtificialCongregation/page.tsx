import Image from "next/image";
import { HL } from "@/components/HorizontalLine";
import { Painting, Quote, Video } from "@/components/essayFigures";

const Ext = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline"
  >
    {children}
  </a>
);

const Section = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-yellow-500 text-lg mt-8 mb-4">{children}</h3>
);

export default function TheArtificialCongregationEsp() {
  return (
    <>
      <main>
        <figure className="my-4">
          <Image
            src="/theArtificialCongregation/hillsong-united-crowd.jpg"
            alt="Una arena repleta vista desde las gradas altas, la congregación de pie bajo las luces del escenario durante un concierto de alabanza"
            width={1920}
            height={1280}
            priority
            style={{ width: "100%", height: "auto" }}
          />
          <figcaption className="mt-2 text-sm text-neutral-500">
            <a
              href="https://commons.wikimedia.org/wiki/File:Hillsong_United_10_23_2014_-1_(15590236496).jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hillsong United en The Forum, Inglewood, California, 2014. Foto: Justin Higuchi, CC BY 2.0
            </a>
          </figcaption>
        </figure>
        <h1>{"La Congregación Artificial"}</h1>
        <p className="text-neutral-400">
          <em>
            {
              "Sobre la inteligencia artificial, la economía post-laboral y nuestra necesidad de importarle a otras personas."
            }
          </em>
        </p>
        <HL />
        <article>
          <p>
            {`De pronto, tengo 16 años otra vez. Hay música sonando en el fondo de mi mente todo el tiempo. Tengo ganas de apretar botones, de meterme en problemas, de entender cómo funciona el mundo y cómo no. Y una de mis principales ambiciones en la vida es llegar a ser lo suficientemente bueno para tocar la batería los domingos por la mañana en la iglesia evangélica en la que crecí.`}
          </p>
          <p>
            {`Mis dos papás están muy metidos en la iglesia, así que normalmente estoy ahí una o dos noches por semana además del domingo. Y el nivel de los músicos del equipo de alabanza es, en retrospectiva, una circunstancia particularmente afortunada de mi crianza. Si tienes una idea de cómo suena y qué exige la música cristiana contemporánea en una semi-megaiglesia, entonces sabes que esto es algo bastante serio.`}
          </p>
          <p>
            {`Ahora imagina que, más allá de la musicalidad en sí, te dan la responsabilidad de crear un ambiente en el que la gente pueda contemplar en serio la muerte y la resurrección de Jesús.`}
          </p>
          <Painting
            src="/theArtificialCongregation/canyon-ridge-worship.jpg"
            width={1920}
            height={1280}
            alt="Una banda de alabanza con cantantes, guitarras, teclados y un baterista en un escenario iluminado de morado, la congregación en silueta en primer plano"
            caption="Culto dominical en Canyon Ridge Christian Church, Las Vegas, 2020. Foto: Noah Wulf, CC BY-SA 3.0"
            href="https://commons.wikimedia.org/wiki/File:Canyon_Ridge_Church_Sunday_Service_(2020-02-16)_-_5.jpg"
          />
          <p>
            {`De chico tuve varios amigos, mentores y profesores que me enseñaron, entre otras cosas, a hacer que mis cuatro extremidades funcionaran de manera independiente unas de otras (y a veces cinco, si cuentas la voz) y qué hacer con toda esa independencia recién adquirida a la hora de improvisar. Pasé una cantidad enorme de tiempo pensando en cómo tocar mejor la batería y, para ser honesto, pasé comparativamente poco tiempo pensando en lo que la música hacía por la gente que venía a la iglesia el domingo por la mañana.`}
          </p>
          <p>
            {`Hoy en día me describiría como un `}
            <em>
              <Ext href="https://plato.stanford.edu/entries/divine-hiddenness/">
                {"no creyente no resistente"}
              </Ext>
            </em>
            {`, lo cual en cierto modo hace tentador volver atrás y hacer algo de historia revisionista sobre mis motivaciones. Creo que basta con decir que, fueran cuales fueran mis convicciones teológicas (o la falta de ellas) en ese entonces, me interesaba bastante más lo que el proceso de la alabanza hacía por mí que lo que el resultado hacía por cualquier otra persona.`}
          </p>
          <p>
            {`Practicaba, al menos en parte, para tocar bien en la iglesia. Y tocar en la iglesia era en sí mismo una forma de práctica extraordinariamente útil. Había gente bastante mejor que yo en aquello en lo que más me interesaba mejorar, y tenía la oportunidad de tocar música con ellos frente a otras personas con bastante regularidad. Eso hizo cosas increíbles por mi creatividad, mi vida social y, de paso, mi ego.`}
          </p>
          <p>
            {`Me puse a pensar en esto hace poco mientras escuchaba a Skye Jethani entrevistar a Walter Kim, presidente de la National Association of Evangelicals, en `}
            <Ext href="https://www.youtube.com/watch?v=dTjwZA6OEno&t=3124s">
              {"un episodio de "}
              <em>{"The Holy Post"}</em>
            </Ext>
            {` que trataba en parte sobre la adopción de la IA por parte de los cristianos evangélicos. En algún momento, pensando en la posibilidad de música de alabanza generada por IA, se me ocurrió algo.`}
          </p>
          <Video
            id="dTjwZA6OEno"
            start={3124}
            title="The Holy Post: Skye Jethani con Walter Kim"
            caption="The Holy Post: Skye Jethani conversa con Walter Kim, presidente de la National Association of Evangelicals"
          />
          <p>
            {`Creo que si me hubieran dado la oportunidad de hacer un experimento, la congregación habría estado bastante más contenta con un baterista artificial de lo que yo habría estado con una congregación artificial.`}
          </p>

          <Section>{"Un baterista perfectamente aceptable"}</Section>
          <p>
            {`Hay, por supuesto, algunas dificultades técnicas con este experimento hipotético.`}
          </p>
          <p>
            {`Para empezar, cuando salgo a ver a una banda de rock en vivo, si no tienen baterista, es un poco inquietante. Compáralo con algo como un rapero que se presenta con un DJ. Pueden tener una orquesta sinfónica entera sonando de fondo y ni se me ocurre buscar al oboísta. Pero si sacas al baterista del escenario en un show de rock, country, blues o gospel, entonces, a mi parecer, todo el asunto empieza a desviarse hacia el valle inquietante.`}
          </p>
          <p>
            {`Visualmente, alguien tocando físicamente una batería acústica de verdad transmite una cantidad enorme de energía, y sospecho que incluso la gente que no podría decirte mucho sobre lo que el baterista está haciendo técnicamente igual notaría su ausencia.`}
          </p>
          <Painting
            src="/theArtificialCongregation/jay-weinberg-drums.jpg"
            width={1920}
            height={1280}
            alt="Un baterista de pelo largo y tatuado en pleno golpe, la baqueta en alto, el pelo empapado de sudor sobre la cara"
            caption="Jay Weinberg, exintegrante de Slipknot, con Suicidal Tendencies en Save the Core, 2024. Foto: Stefan Brending (2eight), CC BY-SA 3.0 DE"
            href="https://commons.wikimedia.org/wiki/File:2024_Save_the_Core_-_Suicidal_Tendencies_-_Jay_Weinberg_-_by_2eight_-_9SC2265.jpg"
          />
          <p>
            {`Así que hagamos el experimento. No escatimamos en gastos. Tomamos un modelo de IA de frontera ajustado para ser un baterista increíble. Le damos piel humana. Hacemos que sude y que intercambie una sonrisita o una mirada con el bajista cuando el líder de alabanza decide dar otra vuelta o alguien toca un lick cromático particularmente interesante. Todos en la congregación saben perfectamente que el baterista es artificial, y si te perdiste ese anuncio, simplemente seguirías pensando que es el hijo de alguien.`}
          </p>
          <p>
            {`Me imagino que si lo sometieras a votación en la congregación de la iglesia en la que crecí, los músicos humanos ganarían por goleada. Algunas personas tendrían opiniones muy fuertes sobre las implicaciones teológicas de que una máquina dirija la alabanza. Otras tendrían preocupaciones perfectamente legítimas sobre qué rayos estaba haciendo la iglesia con su plata. Y creo que una buena cantidad de gente que de otro modo sería indiferente quizás sentiría algún tipo de obligación social de votar por el chico.`}
          </p>
          <p>
            {`Pero supongamos que la máquina ya llevaba 15 años ahí cuando te uniste a la iglesia. ¿Qué tan avanzada estaría la primera canción de tu tercer domingo antes de que recordaras que había algo distinto en el baterista? Mi apuesta es que estarías bastante concentrado en lo que sea que te llevó a la iglesia esa mañana. Y si de verdad hubieras venido con la intención de adorar a Dios, me atrevería a apostar que, en promedio, probablemente le estás prestando muy poca atención al baterista.`}
          </p>
          <p>
            {`Hay una versión mucho más barata de este experimento que podríamos hacer ahora mismo con un par de audífonos.`}
          </p>
          <p>
            {`Imagina que hay un compositor cristiano que está tratando de darle sentido a la muerte de su hija, y escribe una canción que te da cierto consuelo tras una tragedia parecida. Digamos que escuchas esta canción durante varios años y un día descubres que la información biográfica que tenías sobre el compositor es pura ficción. Resulta que en realidad es un ateo en Nueva Jersey que generó la canción con `}
            <Ext href="https://suno.com/">{"Suno"}</Ext>
            {`.`}
          </p>
          <p>
            {`Creo que a mucha gente esa idea le caería bastante mal, al menos al principio. Sin duda sería difícil saber qué hacer con los varios años de consuelo que la canción te había dado.`}
          </p>
          <p>
            {`Ahora quitemos el fraude. Este tipo de Nueva Jersey te dice desde el principio cómo hizo la canción. Te gusta, la letra es teológicamente sólida, y descubres que cantarla te da el lenguaje para articular algo que te ha costado expresar en tus propias oraciones. ¿La experiencia religiosa de quién se supone que quedó comprometida por el hecho de que el tipo de Nueva Jersey no tuvo una?`}
          </p>

          <Section>{"La indignidad de ser música de fondo"}</Section>
          <p>
            {`Un músico que se hace llamar `}
            <Ext href="https://x.com/bashu_thanks">{"@bashu_thanks"}</Ext>
            {` describió hace poco una experiencia que vio vivir a los artistas, una disciplina a la vez, a medida que la IA generativa se volvía razonablemente competente en sus respectivos oficios. Él lo llama el “Momento Muñeca Inflable” (“Sex Doll Moment”).`}
          </p>
          <figure className="my-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { n: 1, h: 1377 },
                { n: 2, h: 1338 },
                { n: 3, h: 1411 },
              ].map(({ n, h }) => (
                <Image
                  key={n}
                  src={`/theArtificialCongregation/bashu-tweet-${n}.jpg`}
                  width={900}
                  height={h}
                  alt={`Captura ${n} de 3 de una publicación de @bashu_thanks que explica el "Sex Doll Moment"`}
                  className="rounded-lg border border-neutral-800"
                  style={{ width: "100%", height: "auto" }}
                />
              ))}
            </div>
            <figcaption className="mt-2 text-center text-sm text-neutral-500">
              <a href="https://x.com/bashu_thanks" target="_blank" rel="noopener noreferrer">
                @bashu_thanks en X, 19 de diciembre de 2026
              </a>
            </figcaption>
          </figure>
          <p>
            {`Puedes escuchar una pieza de música generada por IA y quizás te sorprenda gratamente lo bien que suena a la primera. Se te ocurren muchísimas razones por las que una persona terminaría encontrando insuficiente la experiencia de escucharla, y esperas a que todos los demás lleguen más o menos a la misma conclusión. Y entonces poco a poco te cae la ficha de que muchísimas de esas personas solo querían algo que poner de fondo camino al trabajo.`}
          </p>
          <p>
            {`Hay una indignidad particular en haber dedicado buena parte de tu vida a desarrollar la capacidad de comunicar algún aspecto matizado de la experiencia humana, solo para descubrir que a la persona promedio que la recibe realmente no le importa. Nunca pensaron en la música de esa manera. Y probablemente solo están tratando de hacer un poco más tolerable su paso en carro por el Lincoln Tunnel.`}
          </p>
          <p>{`Veamos otro ejemplo.`}</p>
          <p>
            {`Actualmente trabajo en ingeniería de software en una startup de tecnología financiera en Nueva York, y una parte considerable de mi vida profesional está dedicada ahora a descubrir cómo hacer que las máquinas hagan por mí cosas que me tomó años aprender a hacer yo mismo. Y al momento de escribir este texto, este arreglo me gusta bastante. Me da una mayor variedad de problemas y soluciones en los que pensar y, en general, me ha liberado tiempo para enfocarme en ideas más grandes.`}
          </p>
          <p>
            {`Hay ingenieros de software que te dirán con toda seriedad que un pedazo de código puede ser hermoso.`}
          </p>
          <p>
            {`(Ahora, entiendo totalmente la perspectiva que comparten, aunque yo no comparta ese mismo sentimiento. Personalmente no creo que el código pueda ser hermoso de la misma manera que la prosa, pero creo que esto es en gran parte una cuestión de gusto personal. He escrito código DRY, eficiente e incluso ingenioso, pero nunca miré el código en sí y sentí que el código, la secuencia real de caracteres, tuviera belleza. Para mí, lo hermoso era el fin para el cual era un medio. He sentido un gran placer, por ejemplo, al sacar un mejor puntaje en una solución de LeetCode. Pero para mí, el código existe más o menos en términos binarios. ¿Pasa una prueba unitaria o falla? En comparación, la poesía y la prosa pueden provocar una amplia gama de respuestas matizadas.)`}
          </p>
          <p>
            {`Por ejemplo, puedo apreciar el ingenio de una solución de código. Si logras que un script de Python corra en 30 segundos cuando antes tardaba 20 minutos, creo que recuperar 19.5 minutos de mi vida es algo hermoso.`}
          </p>
          <p>
            {`En cuanto al Python en sí, una vez que he establecido con un grado razonable de confianza que hace lo que necesito que haga, que puedo mantenerlo y que no va a hacer algo caótico o estúpido en circunstancias que no había previsto, estoy perfectamente contento de que una máquina lo escriba por mí.`}
          </p>
          <p>
            {`Para el tipo al que le interesa escribir fragmentos de código artesanales a mano, yo soy ese tipo en el Lincoln Tunnel.`}
          </p>
          <Painting
            src="/theArtificialCongregation/hamilton-apollo-code.jpg"
            width={1280}
            height={1592}
            alt="Margaret Hamilton de pie junto a una pila de listados de programas impresos tan alta como ella"
            caption="Margaret Hamilton con los listados del software de guiado del Apolo escrito por su equipo del MIT, 1969. Dominio público"
            href="https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_-_restoration.jpg"
          />
          <p>
            {`Mi primera inclinación al tratar de explicar por qué siento algo tan distinto con la música fue ampliar mi argumento sobre la existencia de criterios de aprobado/reprobado en el software y aplicarlo al contexto de la música. ¿Cómo escribes una prueba para una pieza musical?`}
          </p>
          <p>{`Bueno, ¿qué quieres que haga la música?`}</p>
          <p>
            {`Digamos que eres dueño de un gimnasio y quieres saber si la música que pones influye en la duración de los entrenamientos de la gente. Probablemente podrías divertirte mucho con esto. Si manejas un servicio de streaming, sabes con bastante precisión exactamente hasta dónde llegué en la obra de toda una vida de un artista antes de decidir que ya había tenido suficiente. Y si eres el líder de alabanza de una iglesia, una de las primeras cosas que vas a querer saber de un posible baterista es si puede mantener un tempo razonablemente constante. He visto a gente a la que, con justa razón, no aceptaron en equipos de alabanza. La sección rítmica necesita cierto umbral de profesionalismo para sostener momentos tranquilos de intimidad espiritual y momentos fuertes de alegría.`}
          </p>
          <p>
            {`Aunque sigo apegado a mi distinción personal entre música y código, reconozco que, en el fondo, la música por dentro es solo matemática. También reconozco que he podido disfrutar la música desde la perspectiva de un creador y el software desde la perspectiva de alguien que, económica y financieramente, al final del día solo necesita que la cosa funcione.`}
          </p>

          <Section>{"La vida después del trabajo"}</Section>
          <p>
            {`David Shapiro es un creador de YouTube y autor con quien comparto algunas opiniones sobre la trayectoria general de la IA. Él hace una distinción útil entre la `}
            <Ext href="https://daveshap.substack.com/p/most-jobs-are-going-away">
              {"demanda derivada y la demanda esencial"}
            </Ext>
            {` de trabajo humano. Si estás empeñado en ver a cierto actor en una película, la participación de ese actor es parte de lo que estás comprando. Shapiro te invita a considerar cuánto sabes sobre las personas que construyeron tu casa.`}
          </p>
          <p>
            {`Creo que la mayoría de los que trabajamos en software tenemos una idea bastante clara de en qué extremo de este espectro nos encontramos. En `}
            <Ext href="https://www.youtube.com/watch?v=iS7RVanLacU&t=1283s">{"un video reciente"}</Ext>
            {`, Shapiro dirige parte de su irritación con los defensores del trabajo asalariado hacia lo que él llama neocalvinismo. Según él, una sociedad secular ha logrado deshacerse de buena parte del aparato religioso del protestantismo, pero conservando una actitud curiosamente piadosa hacia los beneficios psicológicos de tener que trabajar para ganarse la vida.`}
          </p>
          <Video
            id="iS7RVanLacU"
            start={1283}
            title="David Shapiro sobre la economía post-laboral"
            caption="David Shapiro sobre el neocalvinismo y los defensores del trabajo asalariado"
          />
          <p>
            {`Simpatizo con esto. Si mañana por la mañana descubriéramos una forma de producir todo lo que consumimos actualmente con una décima parte del trabajo, desconfiaría bastante de cualquiera cuya primera prioridad fuera averiguar cómo mantener a todos ocupados durante las otras 36 horas de la semana.`}
          </p>
          <p>
            {`También creo que los optimistas tienen una respuesta bastante buena a la objeción de que la gente necesita cosas difíciles que hacer. Por ejemplo, ¿alguna vez has visto a alguien aprender a andar en skate? Aun teniendo un medio perfectamente aceptable para ir de un extremo al otro del estacionamiento, un adolescente pasará voluntariamente horas y horas cayéndose y lastimándose solo para lograr que la tabla gire de cierta manera. Tengo muchísima confianza en nuestro ingenio humano en este aspecto.`}
          </p>
          <Painting
            src="/theArtificialCongregation/kickflip.jpg"
            width={1280}
            height={1920}
            alt="Un skater en el aire sobre una tapa de alcantarilla, la tabla girando bajo sus pies"
            caption="Un kickflip en Justin Herman Plaza, San Francisco, 2012. Foto: Almonroth, CC BY-SA 3.0"
            href="https://commons.wikimedia.org/wiki/File:Skateboarding_kickflip_2.jpg"
          />
          <p>
            {`Más o menos al mismo tiempo que vi el video de Shapiro, también me encontré con `}
            <Ext href="https://x.com/TheChiefNerd/status/2134319361548484791">
              {"este clip de Andrew Garfield"}
            </Ext>
            {` hablando con David Marchese de `}
            <em>{"The New York Times"}</em>
            {` sobre las circunstancias en las que le cuesta encontrarle sentido a su vida. Resulta que parece ser cuando las cosas le van un poquito demasiado bien.`}
          </p>
          <p>
            {`El clip circulaba como una acusación particularmente demoledora contra la renta básica universal, y lo que me llamó la atención de `}
            <Ext href="https://podparley.com/Episode/Details/andrew-garfield-feels-it-all-including-in-this-interview-18f2bde919ad1513-9ae02f">
              {"la entrevista"}
            </Ext>
            {` fue su descripción del deseo de dar algo de nosotros mismos, incluidas las partes heridas, a las comunidades en las que vivimos. Luego sigue con una observación sobre el tipo de criaturas que somos.`}
          </p>
          <Quote>{"“Somos máquinas de crear sentido.”"}</Quote>
          <p>{`Se corrige casi de inmediato.`}</p>
          <Quote>{"“Somos criaturas que crean sentido. Perdón, lo de máquinas fue un lapsus freudiano.”"}</Quote>
          <p>
            {`Creo que Garfield y Shapiro probablemente podrían ponerse de acuerdo sobre cuánto del espíritu humano corre el riesgo de atrofiarse con la automatización de los empleos. Estoy menos seguro de que coincidirían sobre las consecuencias psicológicas de automatizar las matemáticas, la medicina, etc.`}
          </p>
          <p>
            {`Donde tengo cierta dificultad con los relatos más utópicos de la vida después del trabajo es en el inventario bastante predecible de cosas que todos vamos a hacer con nuestro nuevo tiempo libre. Claro, vamos a escribir libros y hacer música y perseguir nuestras curiosidades intelectuales. Tengo toda la intención de hacer las 3. Pero ¿quién va a leer todos esos libros?`}
          </p>
          <p>
            {`Presumiblemente, algunas de las mismas personas que ahora tienen tiempo para escribirlos. Y quizás todo esto va a salir de maravilla. Quizás de verdad estamos al borde de algún renacimiento de la música amateur, las matemáticas recreativas, el teatro comunitario y los desacuerdos filosóficos interminables entre personas que ahora pueden darse el lujo de quedarse despiertas toda la noche y no tienen que levantarse a las 6:00 de la mañana siguiente para ir a trabajar. Ojalá. Suena increíble. Pero verse liberado de la necesidad económica de trabajar solo nos dice algo sobre la disponibilidad de nuestro tiempo. No es necesariamente una garantía de que alguien más esté dispuesto a dedicarte el suyo.`}
          </p>

          <Section>{"La congregación artificial"}</Section>
          <p>
            {`A los 16, habría estado perfectamente contento practicando sobre una pista de acompañamiento generada por IA en mi cuarto, pero creo que me habría entusiasmado mucho menos la idea si hubiera entendido que el arreglo nunca iba a llegar más allá de eso.`}
          </p>
          <p>
            {`Dame las elaboradas comodidades tecnológicas que le concedimos antes a la congregación. Llena el santuario con varios cientos de personas artificiales. Dales cierta variedad en sus reacciones a la música. Algunos tienen las manos en alto. Alguien está llorando. Una de las señoras mayores trajo una pandereta. Hay un tipo atrás mirando su celular. Por el bien del realismo, que incluso un par de ellos se me acerquen después del culto a decirme que la batería está demasiado fuerte. La primera vez sería muy interesante.`}
          </p>
          <p>
            {`Para el segundo domingo, creo que ya tendría algunas preguntas urgentes sobre la disponibilidad de un bajista humano de verdad. Él y yo podríamos prescindir de toda la congregación e irnos al sótano de alguien a improvisar y pasarla bien. Claro, puedo arreglármelas sin público, y tampoco tengo ninguna objeción en particular al uso de músicos artificiales en ciertos escenarios. Acabo de decirte que felizmente pasaría horas tocando junto a uno para practicar. Pero de lo que me costaría prescindir indefinidamente es de la posibilidad de que algo que toqué le dé una idea a otra persona.`}
          </p>
          <p>
            {`Supongamos que estamos improvisando y desplazo el tambor por una corchea. Entonces el bajista lo capta y en la siguiente vuelta toca algo que me hace escuchar lo que acabo de tocar de una forma un poco distinta. Y quiero dar otra vuelta y ver qué pasa si saco el tambor por completo. Podrías interrumpirnos en este punto para preguntar cómo va la canción, y quizás descubrirías que ninguno de los dos tenía realmente la intención de escribir una. Siento algo parecido con la escritura.`}
          </p>
          <Painting
            src="/theArtificialCongregation/drummer-bass-amp.jpg"
            width={1920}
            height={1280}
            alt="Un baterista barbudo con lentes tocando una batería pequeña al aire libre, con un amplificador de bajo a su lado"
            caption="Un baterista junto a un amplificador de bajo, North River District, San Antonio, 2015. Foto: Nan Palmero, CC BY 2.0"
            href="https://commons.wikimedia.org/wiki/File:Bearded_Man_Playing_Drums_-_North_River_District,_San_Antonio,_Texas_(2015-03-22_by_Nan_Palmero).jpg"
          />
          <p>
            {`Hace poco pasé como un mes trabajando en un ensayo nuevo, y me pidieron que considerara 3 posibles resultados para el texto. En el primero, 5,000 personas lo leen, cientos lo elogian y un puñado me dice que he cambiado fundamentalmente su perspectiva sobre el tema. En el segundo, 5,000 personas lo leen, cientos no están de acuerdo y varios incluso se toman la molestia de publicar explicaciones detalladas de por qué estoy equivocado. En el tercero, 14 personas lo leen y nunca vuelvo a saber de ninguna.`}
          </p>
          <p>
            {`Sinceramente, estoy indeciso entre los 2 primeros. Creo que en realidad podría preferir el segundo. Parte del atractivo de plasmar una opinión fuerte en papel es que alguien podría llegar con una objeción lo suficientemente buena como para que pase el sábado siguiente leyendo sobre algo que el viernes no sabía que existía. Hay un placer muy particular en descubrir qué le pasa a una idea una vez que has cedido algo de control sobre ella.`}
          </p>
          <p>
            {`El silencio total es una sensación horrible. Hace poco empecé a publicar video ensayos en un canal de YouTube donde, hace varios años, hacía videos explicando cómo funcionan los sistemas de software. Algunos de esos videos tuvieron decenas de miles de vistas. Cuando revisé `}
            <Ext href="https://youtu.be/gf-TkqUTatI">{"uno de mis primeros intentos con el material nuevo"}</Ext>
            {`, tenía alrededor de 200 vistas y 2 likes. Desde esta posición es muy fácil desarrollar algún tipo de postura filosófica elaborada sobre el valor de un desacuerdo bien pensado, pero, para ser honesto, me habría puesto bastante feliz con un par de likes más.`}
          </p>
          <p>
            {`Por cierto, estos tres resultados hipotéticos en realidad no me los propuso un humano. Me los propuso mi buen pata Astra 6.3 Medium. Astra planteó la objeción sobre mi aplicación bastante liberal de criterios estéticos a la música y mi negativa a extender la misma cortesía al código. Le di un relato detallado de mis experiencias tocando batería en la iglesia, y pasó un buen rato interrogándome sobre mis motivaciones con el tipo de insistencia que creo que me resultaría irritante en un amigo. El cacharro ha sido un interlocutor extraordinariamente útil.`}
          </p>
          <p>
            {`Ahora, si estás esperando que explique algún tipo de deficiencia cualitativa en las respuestas que recibí, me temo que tengo malas noticias. Este ensayo es, a mi juicio, mucho más interesante gracias a esa conversación. Dicho esto, igual me sentiría bastante decepcionado si ChatGPT fuera el único que realmente leyera estas palabras. ¿Por qué?`}
          </p>
          <Painting
            src="/theArtificialCongregation/fragonard-young-girl-reading.jpg"
            width={1280}
            height={1609}
            alt="Una joven con vestido amarillo, sentada de perfil contra un cojín, absorta en un librito"
            caption="Jean-Honoré Fragonard, Joven leyendo, c. 1769. National Gallery of Art, CC0"
            href="https://commons.wikimedia.org/wiki/File:Jean_Honor%C3%A9_Fragonard,_Young_Girl_Reading,_c._1769,_NGA_46303.jpg"
          />
          <p>
            {`Creo que parte de lo que valoro de la atención humana es lo que nos cuesta. Tenemos un número finito de días. El hecho de que pudieras haber pasado este haciendo cualquier cantidad de cosas que no tienen absolutamente nada que ver conmigo, y aun así elegiste pasar una parte de él aquí, me dice algo sobre los méritos relativos de lo que he escrito que todavía no he descubierto cómo extraer de un modelo de lenguaje.`}
          </p>
          <p>
            {`E incluso esa explicación en sí se siente incompleta. Si te pagara $100 por leer esto, habrías entregado exactamente la misma porción de tu vida, pero yo, al final, estaría bastante menos impresionado conmigo mismo. ¿Por qué?`}
          </p>
          <Painting
            src="/theArtificialCongregation/coorte-vanitas.jpg"
            width={1280}
            height={1590}
            alt="Una calavera y un reloj de arena sobre una repisa de piedra contra un fondo oscuro"
            caption="Adriaen Coorte, Naturaleza muerta vanitas con calavera y reloj de arena, 1686. Dominio público"
            href="https://commons.wikimedia.org/wiki/File:Adriaen_Coorte_-_Vanitas_Still_Life_with_skull_and_hourglass.jpg"
          />
          <p>
            {`Lo que de verdad quiero saber es si en algún momento de los últimos minutos pensaste en alguien a quien te gustaría mandarle esto, o si recordaste algo que te pasó a los 16, o si quizás solo estás tratando de leer por encima el resto esperando a que termine porque hace 6 párrafos descubriste dónde se cae mi argumento y quizás quieres decirme un par de cosas.`}
          </p>
          <p>
            {`Hay una asimetría peculiar en la aplicación de la distinción de Shapiro aquí. Tu demanda de que un ser humano te dé algo interesante para leer en un día cualquiera bien podría ser derivada, mientras que mi demanda de un ser humano de tu lado del arreglo es, me temo, casi esencial.`}
          </p>

          <Section>{"¿Para qué sirve una iglesia?"}</Section>
          <p>
            {`Hay un problema obvio en tratar de extrapolar de las neurosis de un tipo que revisa sus estadísticas de YouTube al futuro bienestar psicológico de la especie. Supongamos que vivimos en un mundo donde nadie lee mis ensayos. Presumiblemente, mi esposa igual podría encontrarme alguna utilidad. (Chicos, eso fue un chiste. Aplaudan, por favor.) Y sospecho que hay muchísimas personas para quienes la perspectiva de pasar el resto de su vida cuidando un jardín en relativa oscuridad suena perfectamente espléndida.`}
          </p>
          <p>
            {`Sí me pregunto, eso sí, cuántos de nosotros hemos tenido la ocasión de averiguar cuáles de nuestras actividades supuestamente solitarias en realidad dependen, para seguir siendo atractivas, de una red elaborada de arreglos sociales fuera de nuestro control.`}
          </p>
          <p>{`Consideremos una última variante del experimento de la iglesia.`}</p>
          <p>
            {`Nuestro baterista artificial ya lleva 15 años tocando todos los domingos. Todos están contentos con él. Un día, un chico de 16 años se acerca al líder de alabanza. Lleva 3 años tomando clases. Es razonablemente competente. Puede mantener el ritmo y le gustaría tener una oportunidad de tocar los domingos por la mañana. Tú eres el líder de alabanza. ¿Qué le dices?`}
          </p>
          <p>
            {`Yo le daría una oportunidad al chico. Obviamente, primero querría escucharlo tocar. Si no puede mantener el tiempo, no tendría problema en decirle que se vaya a su casa y practique un poco más. Y esa parte es mucho más fácil de venderle a un adolescente si hay alguna posibilidad razonable de una respuesta distinta en 6 meses.`}
          </p>
          <p>
            {`Ahora imagina que un ingeniero de software de 22 años se me acerca en la empresa donde trabajo. Le gustaría tener la oportunidad de contribuir a un codebase que, para efectos de este ejercicio, un puñado de nosotros ya puede mantener mucho más eficientemente con agentes que con su ayuda.`}
          </p>
          <p>
            {`En 2027, me costaría mucho argumentar a favor de contratarlo. Si mostrara una aptitud inusual tanto para la ingeniería de software como para los mercados de capitales, y además estuviera dispuesto a chambear duro de verdad y supiera lo que eso implica, probablemente podría empezar a armar un argumento económico convincente para contratarlo.`}
          </p>
          <p>
            {`Me imagino que el líder de alabanza habría quedado muy satisfecho al saber que yo también habría estado dispuesto a chambear y practicar y esforzarme por mi lugar. Y creo que ese líder de alabanza podría haber llegado a una decisión sin tener que tomar postura sobre mi potencial productividad económica futura.`}
          </p>
          <p>
            {`Creo que sería un error tratar de avergonzar a la empresa de software para que se comporte como una iglesia. Esta empresa en particular donde trabajo es un negocio con fines de lucro que existe para ayudar a la gente en los mercados financieros a hacer mejor su trabajo y ganar plata en el proceso. Personalmente me irritaría bastante si las personas que me pagan el sueldo perdieran de vista cualquiera de esos dos objetivos. Pero de alguna manera también hay una parte de mí que siente que me irritaría descubrir que la iglesia decidió rechazar al chico después de hacer un riguroso análisis económico comparativo de los dos bateristas. Eso simplemente no me caería bien. ¿Por qué?`}
          </p>
          <Painting
            src="/theArtificialCongregation/manet-fifer.jpg"
            width={1280}
            height={2184}
            alt="Un niño con uniforme de banda militar y pantalones rojos, de pie contra un fondo gris liso, tocando un pífano"
            caption="Édouard Manet, El pífano, 1866. Musée d'Orsay. Dominio público"
            href="https://commons.wikimedia.org/wiki/File:Manet,_Edouard_-_Young_Flautist,_or_The_Fifer,_1866_(2).jpg"
          />
          <p>
            {`A los 32, he acumulado suficiente experiencia tocando batería como para tener una idea bastante clara de cuánta preparación se necesita para que todos los involucrados la pasen bien. Una buena parte de lo que practiqué con tanta diligencia a los 16 también la tengo disponible ahora gracias a la memoria muscular, y hoy en día me importa menos ser increíble en la batería y me importa muchísimo más que simplemente haya buena vibra.`}
          </p>
          <p>
            {`Cuando tenía 16, quería una excusa para pasar una cantidad desmedida de tiempo mejorando en algo. Por cierto, las personas que me dieron esa excusa quizás tenían una razón completamente distinta para aparecer el domingo. Nadie tuvo que reclutar voluntarios para venir a sentarse en un auditorio una hora cada semana a animar al pequeño Chris Flannery en la firme búsqueda de sus ambiciones musicales. Creo que la asistencia habría sido pésima.`}
          </p>
          <Painting
            src="/theArtificialCongregation/empty-pews.jpg"
            width={1920}
            height={1388}
            alt="Vista baja a lo largo de bancas de madera oscura en una iglesia casi vacía, un árbol de Navidad encendido cerca del altar"
            caption="Bancas vacías, 2025. Foto: BogTar201213, CC BY-SA 4.0"
            href="https://commons.wikimedia.org/wiki/File:There_are_no_believers_in_the_church.jpg"
          />
          <p>
            {`Ahora se me ocurre que en el tipo de economía post-laboral que Shapiro anticipa, instituciones como las iglesias podrían volverse más valiosas. A medida que disminuyan los incentivos económicos para dar cabida a la participación humana, podríamos encontrarnos cada vez más dependientes de instituciones para las cuales la participación humana era, desde el principio, el objetivo del ejercicio. Y aprecio la ironía de llegar a esta conclusión como alguien que, en los 16 años transcurridos, ha prescindido de bastante más del protestantismo que solo la ética del trabajo.`}
          </p>
          <p>
            {`Históricamente, hemos sido los beneficiarios de una coincidencia conveniente. Muchísimas de las actividades que le daban a la gente un sentido de responsabilidad, competencia y pertenencia también resultaban ser actividades por las que alguien tenía un incentivo económico para pagarles. No creo que sea controversial sugerir que deberíamos estar encantados con la perspectiva de ya no tener que trabajar para ganarnos la vida, pero estoy menos seguro de que hayamos considerado adecuadamente cómo vamos a reemplazar algunas de las consecuencias incidentales más deseables de ese arreglo.`}
          </p>
          <p>
            {`Si todas las empresas de software en Manhattan llegan más o menos a la misma conclusión sobre el chico de 22 años, no tengo particular interés en gastar dinero público para preservar su oportunidad de escribir Python. Pero sí tendría curiosidad por ver dónde, en el curso normal de su vida, se va a topar con un grupo de adultos lo suficientemente interesados en que mejore en algo como para darle la llave de un edificio y verse genuinamente afectados si no aparece el jueves por la noche.`}
          </p>
          <p>
            {`Ya que estamos, supongamos que arma una banda. (Ojalá lo haga. Salir de gira por el país me enseñó muchísimo sobre el mundo.) Habiendo tocado en varias bandas fuera de la iglesia, te puedo decir que lograr que un grupo de personas aparezca en algún lugar a una hora acordada para escuchar tu música es una tarea mucho más difícil de lo que te imaginas. Uno de los grandes lujos que tuve como músico de iglesia, y que ciertamente no aprecié del todo en su momento, fue que alguien más ya había hecho el trabajo y se había tomado la molestia de reunir un público, y lo venían haciendo todos los domingos durante buena parte de 2,000 años.`}
          </p>
          <p>
            {`Pienso en esto cuando escucho a la gente hablar de todas las cosas creativas maravillosas e increíbles que seremos libres de hacer una vez que nos hayamos liberado de la necesidad económica de hacerlas. Es un ejercicio relativamente sencillo imaginar cómo uno podría pasar las 40 horas semanales que acaba de recuperar. Personalmente, podría tener media docena de canciones en mente, un bajista elegido y un ambicioso calendario de ensayos armado para los dos antes de que siquiera se me ocurra que el bajista podría tener sus propios planes. De hecho, me está llamando ahora mismo.`}
          </p>
          <p>
            <em>{"ring ring"}</em>
          </p>
          <p>
            {`“Chris, ya sé qué voy a hacer con las cuarenta horas a la semana que voy a recuperar. Voy a escribir ensayos y convertirlos en videos de YouTube.”`}
          </p>
          <p>{`“Oh, causa, de una. Bacán.”`}</p>
          <p>
            {`“Sí. Oye, ¿tienes unos minutos? Me encantaría saber qué piensas de algo en lo que he estado trabajando.”`}
          </p>
        </article>
      </main>
    </>
  );
}
