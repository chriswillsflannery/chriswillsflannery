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

export default function WhereIsYourGodEsp() {
  return (
    <>
      <main>
        <figure className="my-4">
          <Image
            src="/whereIsYourGod/cole-destruction.jpg"
            alt="Una ciudad clásica en llamas mientras los invasores asaltan sus puentes y templos"
            width={1920}
            height={1191}
            priority
            style={{ width: "100%", height: "auto" }}
          />
          <figcaption className="mt-2 text-sm text-neutral-500">
            <a
              href="https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Course_of_Empire_Destruction_1836.jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Thomas Cole, <em>El curso del imperio: Destrucción</em>, 1836
            </a>
          </figcaption>
        </figure>
        <h1>{"¿Dónde está tu Dios?"}</h1>
        <p className="text-neutral-400">
          <em>
            {
              "De Suicide Silence a San Agustín, y el problema de un Dios que se revela de manera selectiva."
            }
          </em>
        </p>
        <HL />
        <article>
          <p>
            {`Crecí en la escena de la música pesada y el metal, y una de las bandas que más admiraba era Suicide Silence. Visualmente eran medio la excepción, porque en una escena donde todo el mundo trataba de verse lo más duro, salvaje, fornido y brutal posible, su vocalista Mitch Lucker era un tipo altísimo y flaquísimo con unas expansiones enormes en las orejas, un grito agudísimo y demencial y unos movimientos amplios y fluidos en el escenario.. Y en 2007 sacaron una canción llamada `}
            <em>{"Unanswered"}</em>
            {`, que rápidamente se convirtió en una de sus canciones más populares.`}
          </p>
          <Painting
            src="/whereIsYourGod/suicide-silence-2012.jpg"
            width={1920}
            height={1391}
            alt="Mitch Lucker de pie sobre una tarima al frente del escenario, el micrófono en alto, con la banda y el público a su alrededor"
            caption="Mitch Lucker con Suicide Silence en concierto, 2012. Foto: Ted Van Pelt, CC BY 2.0"
            href="https://commons.wikimedia.org/wiki/File:%22Suicide_Silence%22_%22Mitch_Lucker%22.jpg"
          />
          <p>
            {`Hay una parte de la canción en la que Lucker exige una y otra vez una respuesta a la que tiene que ser una de las preguntas más antiguas en la historia del pensamiento religioso.`}
          </p>
          <Quote>{`"¿Dónde está tu Dios?"`}</Quote>
          <p>
            {`Hay algo que me parece particularmente gracioso y profundo en escuchar esta pregunta en el contexto de la irreverencia general del repertorio de una banda de deathcore. Puedes agarrar un ejemplar de `}
            <em>{"La ciudad de Dios"}</em>
            {` de San Agustín y encontrarlo teniendo que responderla, palabra por palabra, unos 1,600 años antes. Y habría sido igual de inteligible para un antiguo poeta hebreo que para un fan de la música pesada de hoy.`}
          </p>
          <p>
            {`En el `}
            <Ext href="https://bible.usccb.org/bible/matthew/27">
              {"Evangelio de Mateo"}
            </Ext>
            {`, poco antes de su muerte en la cruz, Jesús clama: "Dios mío, Dios mío, ¿por qué me has abandonado?"`}
          </p>
          <p>
            {`Así que en el centro de lo que es posiblemente el acontecimiento más trascendental del cristianismo, tanto histórica como teológicamente, tenemos una expresión de la misma angustia que ha llevado a incontables personas a rechazar el cristianismo por completo.`}
          </p>
          <p>
            {`Obviamente, Lucker y Jesucristo no están haciendo exactamente la misma pregunta. La pregunta de Lucker es acusatoria y va dirigida al creyente, mientras que la de Cristo es una expresión de abandono desde dentro de una relación ya existente con Dios. Sin embargo, ambos enfrentan una tensión similar entre la supuesta existencia de un Dios amoroso y omnipotente y la experiencia de un mundo donde él parece estar, por la razón que sea, notoriamente ausente.`}
          </p>
          <p>
            {`Y una de las preguntas que surge a lo largo de todo el espectro entre la creencia y la no creencia es: ¿cómo deberíamos razonablemente esperar que fuera el mundo si existiera un Dios así de amoroso? ¿Y hasta qué punto se parece a ese mundo el mundo que de hecho habitamos?`}
          </p>
          <Painting
            src="/whereIsYourGod/velazquez-christ-crucified.jpg"
            width={1280}
            height={1909}
            alt="Cristo solo en la cruz contra un fondo negro liso"
            caption="Diego Velázquez, Cristo crucificado, c. 1632"
            href="https://commons.wikimedia.org/wiki/File:Cristo_crucificado.jpg"
          />

          <Section>{"1. El Dios que se abandona a sí mismo"}</Section>
          <p>
            {`Las palabras de Cristo en la cruz son una cita del `}
            <Ext href="https://bible.usccb.org/bible/psalms/22">{"Salmo 22"}</Ext>
            {`, una composición que empieza con una expresión de abandono divino y avanza por varias etapas de sufrimiento, humillación y oración aparentemente sin respuesta.`}
          </p>
          <Quote
            cite="Salmo 22:2–3, 8–9 (traducido de la NABRE)"
            href="https://bible.usccb.org/bible/psalms/22"
          >
            {"Dios mío, Dios mío, ¿por qué me has abandonado?"}
            <br />
            {"¿Por qué tan lejos de mi clamor por ayuda,"}
            <br />
            {"de mis gritos de angustia?"}
            <br />
            {"Dios mío, clamo de día, pero no respondes;"}
            <br />
            {"de noche, pero no tengo alivio."}
            <br />
            {"…"}
            <br />
            {"Todos los que me ven se burlan de mí;"}
            <br />
            {"tuercen los labios y se mofan;"}
            <br />
            {"menean la cabeza ante mí:"}
            <br />
            {"“Confió en el SEÑOR, que él lo libre;"}
            <br />
            {"si tanto lo quiere, que lo rescate.”"}
          </Quote>
          <p>
            {`Unos versículos más adelante en el salmo, el autor describe cómo se burlan de él por haber puesto su confianza en Dios. Y si te fijas en lo que pasa poco antes de que Cristo invoque este salmo en la cruz, en Mateo 27:43, los sumos sacerdotes, los escribas y los ancianos hacen casi exactamente la misma acusación. "Confió en Dios; que Dios lo libre ahora, si lo quiere."`}
          </p>
          <p>
            {`Esto es probablemente lo más cercano a la pregunta de Lucker en todo el pasaje. Si este Dios de verdad existe, y si de verdad ama al hombre que cuelga frente a nosotros, ¿por qué no interviene?`}
          </p>
          <p>
            {`Así que en el espacio de 4 versículos tenemos dos formulaciones completamente distintas del problema. Escuchamos el desafío externo del escéptico y luego, de boca de la misma persona cuya fe está siendo ridiculizada, una expresión de lo que se siente ser abandonado por Dios.`}
          </p>
          <p>
            {`Ahora bien, según la teología cristiana ortodoxa, la persona que experimenta el abandono divino aquí es literalmente Dios encarnado. Parece medio un oxímoron, ¿no? Dios mismo expresando su propia ausencia.`}
          </p>
          <Painting
            src="/whereIsYourGod/grunewald-crucifixion.jpg"
            width={1046}
            height={902}
            alt="Un Cristo torturado y ennegrecido en la cruz, con María, Juan, María Magdalena y Juan el Bautista a su lado"
            caption="Matthias Grünewald, La Crucifixión, del Retablo de Isenheim, 1512–1516"
            href="https://commons.wikimedia.org/wiki/File:Matthias_Gr%C3%BCnewald_-_The_Crucifixion_-_WGA10723.jpg"
          />
          <p>
            {`En 1972, el teólogo alemán Jürgen Moltmann publicó `}
            <em>{"El Dios crucificado"}</em>
            {`. Para Moltmann, la experiencia de abandono de Cristo en la cruz es central para entender la Trinidad, y en particular la relación entre el Padre y el Hijo. El Hijo sufre el abandono del Padre, y el Padre sufre la pérdida del Hijo.`}
          </p>
          <p>
            {`Una implicación aquí, según lo entiendo, es que incluso una persona que experimenta la aparente ausencia de Dios no está necesariamente fuera de su presencia. En Cristo, Dios ha hecho de esa misma experiencia de desamparo un punto de solidaridad entre él y la humanidad.`}
          </p>
          <Painting
            src="/whereIsYourGod/moltmann-1972.jpg"
            width={1920}
            height={1277}
            alt="Jürgen Moltmann hablando en un atril frente a una fila de micrófonos"
            caption="Jürgen Moltmann en un congreso del Consejo Mundial de Iglesias en Utrecht, agosto de 1972. Foto: Rob Croes / Anefo, CC0"
            href="https://commons.wikimedia.org/wiki/File:Congres_Wereldraad_van_Kerken_in_Utrecht,_dr_Moltmann,_Bestanddeelnr_925-8071.jpg"
          />
          <p>
            {`Agustín, en cambio, toma otro rumbo. En su `}
            <Ext href="https://www.newadvent.org/fathers/1801022.htm">
              {"comentario al Salmo 22"}
            </Ext>
            {` entiende que Cristo le está dando voz al sufrimiento de la humanidad que asumió. Es lo que San Pablo llama el "hombre viejo", crucificado con Cristo, el que habla aquí. Según esta lectura, Cristo puede hacer suya nuestra experiencia de abandono sin implicar que el Padre y el Hijo se hayan separado.`}
          </p>
          <p>
            {`Además, vale la pena notar que el Salmo 22 no termina en desesperación. Hacia el final del salmo, el autor dice específicamente que Dios `}
            <em>{"no ha escondido su rostro"}</em>
            {` del que sufre y que de hecho ha escuchado sus gritos. Así que al citar las primeras palabras de un salmo que su audiencia habría conocido bien, Cristo quizás también estaba invocando su movimiento final hacia la confianza y la reivindicación.`}
          </p>
          <p>
            {`Por supuesto, obviamente no se puede decir lo mismo de `}
            <em>{"Unanswered"}</em>
            {`. (En serio, anda escúchala.)`}
          </p>
          <Video
            id="aoWmvv6VpxI"
            title="Suicide Silence – Unanswered (con Phil Bozeman)"
            caption="Phil Bozeman de Whitechapel interpreta “Unanswered” con Suicide Silence en el concierto en memoria de Mitch Lucker, Fox Theater, Pomona, 21 de diciembre de 2012"
          />
          <p>
            {`El problema filosófico que casi todo el mundo ha manoseado hasta el cansancio durante miles de años es la pregunta de por qué un Dios omnipotente y perfectamente amoroso permitiría el sufrimiento sin intervenir, sobre todo cuando quienes sufren le piden ayuda a él específicamente. Según entiendo la canción, Lucker trata la aparente indiferencia de Dios como una acusación contra el cristianismo, y aunque la teología de Moltmann establece que Dios comparte ese sufrimiento humano, todavía no explica por qué Dios permitiría ese sufrimiento en primer lugar. Hay una diferencia entre un Dios que se compadece de nuestro sufrimiento y uno que puede justificar su aparente falta de voluntad para impedirlo.`}
          </p>
          <p>
            {`Lo cual nos lleva de vuelta a Agustín, escribiendo tras el saqueo de Roma, tratando de explicar por qué el amor divino y la ausencia de intervención divina no son necesariamente contradictorios.`}
          </p>

          <Section>{"2. Agustín y el saqueo de Roma"}</Section>
          <p>
            {`En el año 410 d.C., Roma fue saqueada por los visigodos bajo Alarico. Este acontecimiento fue un golpe psicológico y político enorme para el mundo romano, y trajo consigo una acusación particularmente incómoda contra el cristianismo. Durante siglos Roma había florecido bajo su conjunto tradicional de religiones paganas. Ahora, tras la cristianización del imperio, la ciudad había sufrido una humillación catastrófica. ¿Habían abandonado los romanos a los dioses (paganos) que tradicionalmente los habían protegido? ¿Y por qué este nuevo Dios cristiano no los había protegido a su vez?`}
          </p>
          <p>
            {`En los años que siguieron al saqueo de Roma, Agustín escribió `}
            <em>{"La ciudad de Dios"}</em>
            {`, en parte para responder a estas acusaciones.`}
          </p>
          <p>
            {`En el `}
            <Ext href="https://www.newadvent.org/fathers/120101.htm#chapter29">
              {"Libro I, Capítulo 29"}
            </Ext>
            {`, Agustín se dirige explícitamente a quienes se burlan de los cristianos en su sufrimiento preguntando: "¿Dónde está tu Dios?"`}
          </p>
          <p>
            {`Su primera respuesta, que me gusta bastante, es preguntar dónde estaban `}
            <em>{"sus"}</em>
            {` dioses cuando les pasaron las mismas cosas a ellos. Luego hace una distinción entre la presencia de Dios y nuestra percepción de esa presencia.`}
          </p>
          <Quote>{"Él puede estar presente sin ser percibido, y ausente sin moverse."}</Quote>
          <p>
            {`Para Agustín, la presencia de Dios es metafísicamente distinta de nuestra conciencia subjetiva de él. Preguntar adónde se fue Dios cuando saquearon Roma es una pregunta medio rara para hacer sobre un ser que está en todas partes.`}
          </p>
          <p>
            {`Un supuesto de más peso por parte de sus críticos era que la validez de una religión podía determinarse, al menos en parte, por la suerte terrenal de sus fieles. Agustín rechazó esto, afirmando que el cristiano no adora a Dios a cambio de estabilidad política, seguridad física o prosperidad material. Aunque esas cosas puedan ser deseables, difícilmente son los fines últimos de una vida religiosa.`}
          </p>
          <p>
            {`A lo largo de `}
            <em>{"La ciudad de Dios"}</em>
            {`, Agustín hace un argumento similar sobre hasta qué punto la dignidad humana depende de las circunstancias externas.`}
          </p>
          <p>
            {`En el Libro I, Capítulo 23, por ejemplo, cuestiona la admiración que algunos romanos tenían por Catón el Joven, quien se suicidó tras la victoria de César. ¿Podía un hombre conservar su dignidad bajo el dominio de otro hombre? Agustín señala que el propio Catón parece haber pensado que sí, al menos en lo que respecta a su propio hijo. Si era tan vergonzoso vivir bajo César, ¿por qué Catón había animado a su hijo a confiar en la generosidad de César?`}
          </p>
          <Painting
            src="/whereIsYourGod/lethiere-cato.jpg"
            width={1255}
            height={810}
            alt="Catón recostado en una cama, abriéndose la herida del costado"
            caption="Guillaume Guillon-Lethière, La muerte de Catón de Útica, 1795"
            href="https://commons.wikimedia.org/wiki/File:Guillaume_Guillon_Lethi%C3%A8re_-_Death_of_Cato_of_Utica_-_WGA12907.jpg"
          />
          <p>
            {`Así como el cautiverio no priva necesariamente a un hombre de su dignidad, el sufrimiento de un hombre no lo priva necesariamente de Dios. En el `}
            <Ext href="https://www.newadvent.org/fathers/120101.htm#chapter8">
              {"Libro I, Capítulo 8"}
            </Ext>
            {`, Agustín explora por qué Dios parece repartir las bendiciones temporales y el sufrimiento entre justos e injustos por igual.`}
          </p>
          <p>
            {`Agustín argumenta que si los bienes terrenales se repartieran exclusivamente entre los fieles, la religión en su conjunto se volvería una empresa transaccional. La gente adoraría a Dios no porque sea bueno, sino simplemente porque hacerlo le traería beneficios materiales. Por otro lado, si las oraciones nunca fueran respondidas y las bendiciones divinas nunca fueran evidentes, la gente podría razonablemente concluir que Dios no tiene nada que ver con el reparto de los bienes terrenales.`}
          </p>
          <p>
            {`Algo que me parece interesante de este argumento, sobre todo a la luz de lo que Agustín dice sobre los milagros hacia el final del libro, es que en realidad se ha dado a sí mismo una razón para esperar que al menos algunas oraciones sean respondidas de una manera que nos resulte evidente.`}
          </p>
          <p>
            {`Hay una justificación teológica más de la contención divina que vale la pena considerar. Blaise Pascal, en sus `}
            <em>{"Pensamientos"}</em>
            {`, sugiere que Dios quizás instituyó la práctica de la oración para conceder a sus criaturas lo que C.S. Lewis, en su ensayo `}
            <Ext href="https://www.agathonlibrary.com/wp-content/uploads/2022/02/Lewis-C-S-Worlds-Last-Night.pdf#page=23">
              <em>{"The Efficacy of Prayer"}</em>
            </Ext>
            {`, llama "la dignidad de la causalidad."`}
          </p>
          <p>
            {`El argumento, a grandes rasgos, es que un Dios omnipotente no tiene ninguna necesidad práctica de la participación humana en la ejecución de su voluntad. Para el caso, me necesita tanto para darle de comer a una persona hambrienta como para rezar por ella. Podría alimentarla él mismo. Pero creo que la mayoría de nosotros puede apreciar el valor de permitir que nuestras acciones influyan de verdad en el curso de la vida de otra persona. Lewis sugiere que Dios quizás nos concede un grado similar de agencia al permitirnos participar, a través de la oración, en el desarrollo de la providencia divina.`}
          </p>
          <p>
            {`Todo muy bien, pero no me queda claro de inmediato por qué ni la preservación de una devoción sincera ni la preservación de la agencia humana requieren que Dios oculte su propia existencia.`}
          </p>

          <Section>{"3. El problema del padre ausente"}</Section>
          <p>
            {`En 1993, J.L. Schellenberg publicó `}
            <em>{"Divine Hiddenness and Human Reason"}</em>
            {`, donde pregunta por qué Dios permite la no creencia sincera. Schellenberg argumenta que si Dios es perfectamente amoroso, entonces en teoría estaría abierto a una relación consciente y significativa con cada persona capaz de participar en una relación así. Pero ¿cómo puedes entrar conscientemente en una relación con alguien en cuya existencia no crees?`}
          </p>
          <p>
            {`En su obra posterior, Schellenberg llama a esto `}
            <Ext href="https://plato.stanford.edu/entries/divine-hiddenness/">
              <em>{"no creencia no resistente"}</em>
            </Ext>
            {`. Una persona puede estar genuinamente abierta a la posibilidad de una relación con Dios y aun así ser incapaz de creer que él existe. Y aunque los ejemplos que me parecen más convincentes son de personas que se han esforzado muchísimo por descubrir a Dios, no hace falta tener un título en teología para calificar.`}
          </p>
          <p>
            {`Si sigues a Alex O'Connor en YouTube, lo habrás escuchado hablar de la no creencia no resistente hasta el cansancio. En su `}
            <Ext href="https://www.youtube.com/watch?v=rnIQFI1pYLM">
              {"debate de 2022 con Jonathan McLatchie"}
            </Ext>
            {`, recurre a su propia experiencia como alguien criado en un entorno educativo religioso que luego dedicó muchísimo tiempo al estudio de la teología y al examen de los argumentos religiosos. Su pregunta central, según la entiendo, es por qué el esfuerzo por descubrir a Dios no parece producir de manera confiable el descubrimiento de Dios.`}
          </p>
          <Video
            id="rnIQFI1pYLM"
            title="DEBATE: Theism vs Atheism | Jonathan McLatchie vs Alex O’Connor"
            caption="Jonathan McLatchie vs Alex O'Connor, Teísmo vs. Ateísmo, Sattler College, 16 de mayo de 2022"
          />
          <p>
            {`¿Cómo podría Agustín haber abordado esta inquietud? Quizás logre explicar por qué Dios permitió que un cristiano sufriera durante el saqueo de Roma, pero ese cristiano ya creía que Dios existía. La relación ya estaba establecida. Lo que Agustín todavía tendría que explicar es por qué alguien que desea una relación así podría ser incapaz de establecerla en primer lugar.`}
          </p>
          <p>
            {`Imagina un padre que oculta deliberadamente su existencia a su propio hijo porque quiere que el amor del hijo sea dado libremente. Hay algo sumamente contraintuitivo en este arreglo. Saber que tu padre existe no te obliga a amarlo. Al contrario, normalmente es un requisito previo para decidir conscientemente si amarlo o no.`}
          </p>
          <p>
            {`Claro, puedes imaginar un escenario en el que el padre se fue cuando el hijo era un bebé por lo que después resulta haber sido una muy buena razón. Solo me cuesta imaginar que esa razón fuera la preocupación del padre de que su hijo se sintiera obligado a quererlo.`}
          </p>
          <p>
            {`Una defensa popular del ocultamiento divino es que Dios necesita mantener cierta distancia para preservar la libertad humana. Pero ¿por qué la certeza sobre su existencia nos privaría de nuestra libertad de rechazarlo? La propia teología cristiana ofrece un contraejemplo bastante notorio: Satanás sabe perfectamente que Dios existe y aun así lo rechaza.`}
          </p>
          <Painting
            src="/whereIsYourGod/cabanel-fallen-angel.jpg"
            width={1920}
            height={1312}
            alt="Un Lucifer alado tendido sobre una roca, mirando con furia y lágrimas en los ojos, el rostro medio oculto tras el brazo"
            caption="Alexandre Cabanel, El ángel caído, 1847"
            href="https://commons.wikimedia.org/wiki/File:Alexandre_Cabanel_-_Fallen_Angel.jpg"
          />
          <p>
            {`Creo que hay algo de mérito en la idea de que una conciencia abrumadora de la presencia de Dios podría influir en nuestras motivaciones. Me imagino que la experiencia de decidir cuánta plata poner en la ofrenda sería bastante distinta si Dios estuviera visiblemente ahí parado sosteniendo el platito. Pero ¿`}
            <em>{"cuánta"}</em>
            {` distancia hace falta para preservar mi libertad en esta situación?`}
          </p>
          <p>
            {`Agustín argumenta que las recompensas terrenales garantizadas corromperían las motivaciones de los creyentes, y puede que tenga toda la razón. Pero hay una diferencia importante entre negarles recompensas a quienes adoran a Dios y negarles el conocimiento de Dios a quienes genuinamente desean conocerlo y de otro modo podrían adorarlo.`}
          </p>

          <Section>{"4. ¿Cómo debería ser el mundo?"}</Section>
          <p>
            {`Algo que me parece interesante del enfoque de O'Connor es que parece reconocer hasta qué punto la conversación sobre la posibilidad lógica de reconciliar el cristianismo con el mundo observable ya ha sido desmenuzada hasta el agotamiento. En cambio, suele empujar a los invitados de su podcast y de sus debates en una dirección ligeramente distinta: si el cristianismo, o alguna otra fe o cosmovisión, ofrece una explicación particularmente buena de ese mundo. ¿Cuánto de lo que logramos reconciliar con nuestras creencias después de los hechos habríamos predicho de antemano?`}
          </p>
          <p>{`Imaginemos dos realidades distintas.`}</p>
          <p>
            {`En la primera, una inteligencia omnisciente, perfectamente amorosa y que todo lo abarca crea un universo y desea una relación con la humanidad.`}
          </p>
          <p>
            {`En la segunda, el universo existe sin una inteligencia `}
            <em>{"central"}</em>
            {` así que dirija los asuntos humanos. (Si existe algún otro tipo de inteligencia, como una inteligencia distribuida, es irrelevante aquí.)`}
          </p>
          <p>
            {`Bajo la primera hipótesis, ¿cómo esperaríamos que fueran las características religiosas de la humanidad? Podría ser razonable esperar que el conocimiento de Dios (este, con esta Verdad Correcta en particular) fuera relativamente extendido y consistente. Podríamos esperar que, en general, los esfuerzos sinceros por descubrirlo tuvieran algún grado de éxito. También podríamos esperar que la distribución de la creencia religiosa dependiera relativamente poco de accidentes de geografía, circunstancia histórica o herencia cultural.`}
          </p>
          <p>
            {`Pero la creencia religiosa parece estar fuertemente influida por todos estos factores. Una persona nacida en Arabia Saudita tiene muchísimas más probabilidades de volverse musulmana que católica. Y personas de credos muy dispares reportan experiencias religiosas profundamente convincentes que parecen respaldar sistemas teológicos que se contradicen entre sí. Si pensaras que las creencias religiosas se desarrollaron con el tiempo a través de la interacción entre la psicología humana, la herencia cultural y nuestros intentos de darle sentido a la existencia, creo que habrías anticipado buena parte de esto.`}
          </p>
          <p>
            {`Por otro lado, si eres cristiano, presumiblemente crees que Dios se reveló a un grupo particular de personas en una parte particular del mundo y les mandó ir a contárselo a todos los demás. Creo que tú también tendrías muy buenas razones para anticipar algunas disparidades geográficas.`}
          </p>
          <p>
            {`Además, ¿con qué fundamento cuento a un musulmán en Arabia Saudita que reza 5 veces al día como ejemplo de alguien de quien Dios se ha escondido? Un católico podría argumentar razonablemente que esta persona conoce a Dios bastante mejor que yo, a pesar de lo que el católico consideraría algunos errores teológicos de bastante peso.`}
          </p>
          <p>
            {`Así que aquí distinguiría entre la distribución desigual de una doctrina religiosa en particular y la aparente inaccesibilidad de Dios para alguien que está genuinamente abierto a descubrirlo, sea cual sea su naturaleza. Es esto último lo que me parece particularmente difícil de explicar. Y explicar por qué Dios podría permitir esta condición es un ejercicio distinto de explicar por qué deberíamos `}
            <em>{"esperarla"}</em>
            {` en un mundo gobernado por un Dios perfectamente amoroso.`}
          </p>
          <Painting
            src="/whereIsYourGod/gerome-evening-prayer.jpg"
            width={1920}
            height={1147}
            alt="Filas de hombres rezando en las azoteas de El Cairo al atardecer, con minaretes en el horizonte"
            caption="Jean-Léon Gérôme, Oración vespertina, El Cairo, 1865"
            href="https://commons.wikimedia.org/wiki/File:Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_Evening_Prayer,_Cairo_(1865).jpg"
          />
          <p>
            {`Hay una dificultad epistemológica similar con la oración. Si a un creyente se le concede lo que pide, Dios es misericordioso. Si se le niega, Dios tiene una razón (él sabe lo que es mejor, después de todo). Si una oración queda `}
            <em>{"Unanswered"}</em>
            {` (sin respuesta), Dios está desarrollando nuestra paciencia, y si nunca llega ninguna respuesta, está probando nuestra fe. Para el creyente, casi cualquier resultado concebible puede reconciliarse con su fe. Qué conveniente.`}
          </p>
          <p>
            {`Por supuesto, las proposiciones metafísicas pueden tener perfecto sentido aunque no puedan refutarse mediante la observación empírica. Pero si los acontecimientos terrenales desfavorables no pueden tratarse como evidencia en contra de la bondad de Dios, ¿con qué fundamento pueden tratarse los favorables como evidencia a favor?`}
          </p>
          <p>
            {`No creo que un padre que le agradece a Dios por la recuperación de su hija de la leucemia esté obligado a concluir que Dios habría sido malvado si ella hubiera muerto. Pero si cita su recuperación como una razón para que `}
            <em>{"yo"}</em>
            {` crea en la eficacia de la oración, me daría curiosidad saber qué pasó con los otros niños del mismo piso del hospital cuyos papás presumiblemente también estaban rezando por ellos.`}
          </p>
          <p>
            {`Más adelante en `}
            <Ext href="https://www.newadvent.org/fathers/120120.htm">
              <em>{"La ciudad de Dios"}</em>
            </Ext>
            {`, Agustín reconoce las aparentes injusticias de la existencia terrenal. ¿Por qué tantas veces se condena a los inocentes mientras los culpables quedan libres? ¿Por qué la maldad lleva tan seguido al poder y la influencia? Agustín sostiene que mucho de lo que nos parece ininteligible en el reparto de las suertes terrenales se volverá evidente a la luz del juicio divino.`}
          </p>
          <p>
            {`Los defensores modernos del `}
            <Ext href="https://plato.stanford.edu/entries/skeptical-theism/">
              {"teísmo escéptico"}
            </Ext>
            {` hacen un argumento relacionado. ¿Qué tan preparados estamos los humanos, con nuestros cerebritos, para determinar si un Dios omnisciente tiene razones moralmente suficientes para permitir un caso particular de sufrimiento? Si no necesariamente esperaríamos poder identificar una razón así, ¿cuánto podemos inferir de nuestra incapacidad de pensar en una? Por lo mismo, no me queda claro cuánta confianza debería tener en mi capacidad de discernir las intenciones de Dios cuando algo me sale particularmente bien.`}
          </p>
          <Painting
            src="/whereIsYourGod/blake-ancient-of-days.jpg"
            width={1280}
            height={1734}
            alt="Un Dios barbudo agazapado dentro de un sol ardiente, extendiendo un compás hacia la oscuridad"
            caption="William Blake, El Anciano de los Días, frontispicio de Europe a Prophecy, 1794"
            href="https://commons.wikimedia.org/wiki/File:Europe_a_Prophecy_copy_K_plate_01.jpg"
          />

          <Section>{"5. El Dios que no está del todo escondido"}</Section>
          <p>
            {`Los cristianos, y en particular los católicos, tienen una objeción bastante convincente a todo esto. ¿Qué hacemos con el considerable cuerpo de testimonio histórico sobre casos en los que Dios parece haber sido bastante deliberado en dar a conocer su presencia?`}
          </p>
          <p>
            {`Una pregunta bastante común es por qué los milagros parecían ser tan frecuentes en tiempos bíblicos y brillan tanto por su ausencia en los nuestros. Al parecer esta ya era una pregunta bastante común en el siglo V, lo que llevó a Agustín a responder directamente:`}
          </p>
          <p>
            {`En el `}
            <Ext href="https://www.newadvent.org/fathers/120122.htm">
              {"Libro XXII, Capítulo 8"}
            </Ext>
            {` de `}
            <em>{"La ciudad de Dios"}</em>
            {`, Agustín relata numerosos casos de sanación asociados con la oración, los sacramentos y las reliquias de los santos en su propia época. Reporta que en menos de 2 años, casi 70 relatos de milagros asociados con las reliquias de San Esteban habían sido registrados formalmente y hechos públicos solo en Hipona.`}
          </p>
          <p>
            {`Agustín también reconoce una dificultad con la transmisión de estos relatos. Un acontecimiento extraordinario presenciado en un lugar no necesariamente goza de la misma credibilidad cuando se le cuenta a otra persona, en otro lugar. Hay una diferencia epistemológica considerable entre presenciar un milagro y que alguien te cuente que presenció uno. Para cuando te enteras por mí, buena parte de lo que tienes para juzgarlo es tu opinión sobre mí.`}
          </p>
          <p>
            {`La Iglesia católica identifica explícitamente los milagros como "motivos de credibilidad" en el `}
            <Ext href="https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_three/article_1.html">
              {"párrafo 156 del Catecismo"}
            </Ext>
            {`. La idea es que una persona puede tener fundamentos razonables para asumir el compromiso intelectual que implica la fe.`}
          </p>
          <p>
            {`Dos de los reclamos de milagros católicos más convincentes de la historia reciente, o al menos 2 que creo que dan particularmente buen material para esta discusión, son los siguientes.`}
          </p>
          <Painting
            src="/whereIsYourGod/fatima-crowd.jpg"
            width={1669}
            height={1181}
            alt="Hombres y mujeres en un campo pedregoso, algunos de rodillas, todos mirando al cielo"
            caption="La multitud en Fátima mirando el sol, 13 de octubre de 1917. Foto: Judah Bento Ruah"
            href="https://commons.wikimedia.org/wiki/File:People_looking_miracle_sun.jpg"
          />

          <h4>{"Fátima"}</h4>
          <p>
            {`El 13 de octubre de 1917, decenas de miles de personas se reunieron cerca de Fátima, Portugal, después de que tres pastorcitos predijeran que ocurriría una señal milagrosa. Según las `}
            <Ext href="https://www.fatima.pt/en/pages/topdf/narrative-of-the-apparitions-#page=6">
              {"memorias de Lúcia dos Santos"}
            </Ext>
            {`, una de los tres, los niños vivieron una serie de apariciones marianas que incluyeron, junto con tres secretos, la promesa de un milagro público en octubre para que otros les creyeran.`}
          </p>
          <p>
            {`El día predicho, numerosos testigos describieron fenómenos solares extraordinarios. Entre ellos estaba Avelino de Almeida, periodista de `}
            <em>{"O Século"}</em>
            {`, un prominente periódico anticlerical. Reportó lo que había observado 2 días después y volvió a escribir sobre ello `}
            <Ext href="https://fatima-1917.com/s/iii-1-228-1">
              {"más adelante ese mismo mes"}
            </Ext>
            {`.`}
          </p>
          <p>
            {`Lo que me parece particularmente convincente de Fátima es la combinación de la predicción anticipada, el tamaño de la multitud y el contexto explícitamente religioso en el que ocurrió el acontecimiento. Si simplemente hubieras observado un fenómeno óptico o atmosférico inusual una tarde cualquiera en Portugal, sería una cosa. El hecho de que tres niños hubieran logrado que decenas de miles de personas se presentaran esperando un milagro justo esa tarde lo hace bastante más interesante.`}
          </p>
          <p>
            {`Claro, hay una diferencia entre predecir un milagro y predecir exactamente lo que iba a hacer el sol. No hay evidencia astronómica moderna correspondiente de que el sol se haya movido de su posición ese día. Los testigos describieron cambios de color, giros, la apariencia del sol desplomándose hacia la tierra, etc. Algunos no reportaron nada inusual.`}
          </p>
          <p>
            {`Mirar el sol de forma prolongada puede de por sí producir efectos visuales inusuales. Y la misma circunstancia que hace tan convincente el testimonio, el hecho de que toda esta gente se hubiera reunido esperando un milagro, también nos da cierta razón para considerar la influencia de la expectativa colectiva en su interpretación de lo que vieron. No hace falta suponer que alguien inventó su experiencia para cuestionar si identificó correctamente su causa.`}
          </p>
          <p>
            {`Aun así, proponer posibles causas naturalistas no es lo mismo que demostrar que alguna de ellas explica adecuadamente toda la evidencia relevante.`}
          </p>

          <h4>{"Padre Pío"}</h4>
          <p>
            {`El Padre Pío (1887-1968) fue un fraile capuchino italiano que, durante casi 50 años, llevó heridas correspondientes a las de Cristo, conocidas como estigmas. La persistencia de las heridas durante décadas y su reportada desaparición poco antes de su muerte, sin cicatrices permanentes, han hecho de esta una historia de milagro católico particularmente convincente.`}
          </p>
          <p>
            {`A lo largo de su vida, Pío fue sometido a diversas investigaciones y restricciones eclesiásticas. Sus afirmaciones despertaron un escepticismo considerable, incluso dentro de la Iglesia. El historiador Sergio Luzzatto llamó la atención sobre el testimonio de Maria De Vito acerca de `}
            <Ext href="https://open-data.spr.ac.uk/sites/default/files/ebook/article/pio_padre-170.pdf#page=4">
              {"la solicitud de ácido carbólico por parte de Pío"}
            </Ext>
            {`, que en teoría podría haber usado para mantener las heridas abiertas. La explicación de Pío fue que lo necesitaba para esterilizar jeringas.`}
          </p>
          <Painting
            src="/whereIsYourGod/padre-pio-1919.jpg"
            width={625}
            height={925}
            alt="Un joven fraile barbudo con hábito capuchino, los brazos cruzados mostrando heridas oscuras en el dorso de las manos"
            caption="El Padre Pío mostrando los estigmas en sus manos, agosto de 1919"
            href="https://commons.wikimedia.org/wiki/File:Padre_Pio_of_Pietrelcina_with_the_stigmata.jpg"
          />
          <p>
            {`Por otro lado, parte del `}
            <Ext href="https://www.imagomundi.biz/wp-content/uploads/2025/04/PBSO37-Le_stigmate_di_Padre_Pio_da_Pietrelcina-Gerardo_di_Flumeri.pdf">
              {"testimonio médico"}
            </Ext>
            {` es bastante peculiar. El Dr. Luigi Romanelli, que examinó a Pío en 1919, encontró difíciles de explicar las características físicas y la evolución clínica de las heridas. A sugerencia del médico escéptico Amico Bignami, las heridas fueron vendadas. Según el testimonio del convento, al octavo día, cuando se quitaron las vendas, las manos de Pío parecieron "responder" inexplicablemente a la retirada, sangrando tan profusamente durante la misa que alguien tuvo que ir a buscarle pañuelos.`}
          </p>
          <p>
            {`También hay un considerable cuerpo de testimonios sobre una fragancia dulce y floral que parecía emanar de las heridas. Uno de los relatos más detallados viene del Dr. Giorgio Festa, quien, resulta, no tenía sentido del olfato. Festa se había llevado un paño manchado de sangre al salir del convento y dejó registrado que los otros pasajeros del auto comentaron su fragancia a pesar de todo el aire que entraba al auto. Y por supuesto están las heridas mismas, que persistieron durante casi 50 años sin infección y luego desaparecieron sin cicatrices hacia el final de la vida de Pío. La peculiar mezcla de estas cosas le da peso a una interpretación sobrenatural.`}
          </p>
          <p>
            {`La evidencia es discutida. Ni el fraude ni la intervención sobrenatural se han demostrado de manera concluyente. Entre las hipótesis en competencia de lo sobrenatural vs. el fraude, no podemos simplemente descartar este fenómeno de antemano porque pueda resultar inconveniente para una u otra hipótesis.`}
          </p>

          <Section>{"6. El argumento acumulativo a favor del cristianismo"}</Section>
          <p>
            {`Creo que el argumento católico más fuerte aquí descansa en la importancia acumulada de estos diversos fenómenos extraordinarios. Un católico podría argumentar que aunque no pueda establecer más allá de toda duda razonable el origen sobrenatural de ningún milagro en particular, en conjunto estos fenómenos se explican más fácilmente en un universo en el que existe el Dios cristiano que en uno en el que no.`}
          </p>
          <p>
            {`Esto se parece al argumento que hace O'Connor cuando apela al ocultamiento divino, al sufrimiento y a la diversidad religiosa. Ambos lados intentan determinar qué explicación de la realidad da mejor cuenta de la evidencia disponible en su conjunto. Si el escéptico puede contar la ausencia de intervención divina aparente como evidencia en contra de Dios, el creyente tiene el mismo derecho a contar los casos creíbles de intervención divina aparente como evidencia a su favor. Pero primero, algunas precisiones importantes.`}
          </p>
          <p>
            {`Primero, el peso acumulado de la evidencia depende en parte de la calidad y la independencia de los relatos individuales. Si 999 de cada 1,000 personas sacaron la historia de mí, puedes ahorrarte bastante tiempo entrevistándome a mí. Incluso entre testigos de primera mano, un conjunto común de influencias culturales y psicológicas podría explicar algunas de las similitudes en sus testimonios.`}
          </p>
          <p>
            {`Segundo, el hecho de que un fenómeno siga sin explicación difícilmente establece que fue sobrenatural. Aunque podamos estar de acuerdo en que algo extraordinario ocurrió en Fátima, harían falta varias inferencias adicionales antes de establecer que el acontecimiento tuvo una causa sobrenatural, que la causa fue un agente inteligente, y que fue específicamente el Dios cristiano. El contexto religioso puede aportar evidencia relevante para esas inferencias, pero no las reemplaza.`}
          </p>
          <p>
            {`Tercero, el cristianismo no tiene el monopolio de los reportes de fenómenos extraordinarios. Otras tradiciones religiosas también contienen relatos de sanaciones milagrosas, manifestaciones sobrenaturales y encuentros con realidades trascendentes. Por lo tanto, el católico debería estar preparado para articular un estándar probatorio consistente con el cual distinguir los milagros cristianos de afirmaciones estructuralmente similares de otras tradiciones religiosas.`}
          </p>
          <p>
            {`Por otro lado, un escéptico debería estar preparado para especificar qué tipo de evidencia haría de la intervención sobrenatural una posibilidad explicativa seria. Si descarta la posibilidad de un milagro `}
            <em>{"a priori"}</em>
            {`, es difícil imaginar para qué serviría investigar uno.`}
          </p>
          <Painting
            src="/whereIsYourGod/caravaggio-incredulity.jpg"
            width={1920}
            height={1425}
            alt="Tomás metiendo el dedo en la herida del costado de Cristo resucitado mientras dos apóstoles se inclinan para mirar"
            caption="Caravaggio, La incredulidad de Santo Tomás, 1601–1602"
            href="https://commons.wikimedia.org/wiki/File:Der_ungl%C3%A4ubige_Thomas_-_Michelangelo_Merisi,_named_Caravaggio.jpg"
          />

          <Section>{"7. El problema de la revelación selectiva"}</Section>
          <p>
            {`Digamos, por el bien del argumento, que el Milagro del Sol en Fátima realmente fue un caso de intervención divina, que los estigmas del Padre Pío fueron producidos sobrenaturalmente, y que varios reclamos de sanaciones atribuidas a la intercesión de los santos fueron todos milagros genuinos. ¿Qué establecería esto?`}
          </p>
          <p>
            {`Para empezar, tendríamos que lidiar con el hecho de que Dios posee tanto la capacidad como la disposición de intervenir en el mundo observable de maneras que les dan a los humanos fundamentos sustanciales para creer en su existencia. Y aparentemente lo hace de manera bastante selectiva.`}
          </p>
          <p>
            {`Aquí es donde vuelve la pregunta de Mitch. ¿Por qué dar una señal tan extraordinaria en un campo de Portugal en 1917, y aun así permanecer aparentemente inaccesible durante décadas para alguien que intenta genuinamente establecer una relación personal contigo? ¿Por qué sanar milagrosamente a algunos enfermos terminales mientras permites que otros, igual de devotos e igual de amados, mueran de forma horrible y dolorosa?`}
          </p>
          <p>
            {`¿Podría la existencia de los milagros fortalecer el argumento a favor de la existencia de Dios y al mismo tiempo intensificar el problema filosófico de su aparente ausencia?`}
          </p>
          <Painting
            src="/whereIsYourGod/mitch-lucker-2008.jpg"
            width={683}
            height={1024}
            alt="Mitch Lucker agachado sobre un monitor de escenario, gritando al micrófono con una mano tatuada sobre la cara"
            caption="Mitch Lucker en Summer Slaughter, Islington Academy, Londres, 2008. Foto: Abbi London, CC BY 3.0"
            href="https://commons.wikimedia.org/wiki/File:Mitch_Lucker_-_Suicide_Silence.jpg"
          />
          <p>
            {`Volvamos un momento a la analogía del padre ausente. Imagina que el hijo se entera de que hay testimonios creíbles de que el padre visitó a otros miembros de la familia hace muchos años. Sus hermanos tienen fotos, videos caseros y toda una colección de cartas. Mientras mejor es la evidencia, más difícil le resulta al hijo entender por qué su padre nunca vino a verlo.`}
          </p>
          <p>
            {`Pero supongamos que una de las cartas que el padre le dejó a la familia estaba dirigida a este hijo.`}
          </p>
          <p>
            {`Creo que un católico podría preguntar razonablemente por qué asumo que una señal extraordinaria presenciada en Portugal en 1917 estaba destinada exclusivamente al beneficio de las personas que justo estaban ahí paradas. Aquí estoy yo, más de un siglo después, en un continente completamente distinto, escribiendo sobre ella. Si su testimonio me convence de que Dios existe y desea una relación conmigo, no veo por qué necesitaría una recreación privada del Milagro del Sol.`}
          </p>
          <p>
            {`Algo que me interesa es el caso del hijo que se esfuerza muchísimo por establecer la autenticidad de la carta, sigue genuinamente sin saber quién la escribió y pasa los siguientes 30 años escribiendo de vuelta a la dirección del remitente de todos modos.`}
          </p>
          <p>
            {`Un católico podría responder que la evidencia necesaria para creer varía considerablemente de persona a persona, o que la búsqueda en sí logra algo que la revelación inmediata no lograría. También podría argumentar que una persona que busca sinceramente una relación con Dios, sin saberlo, ya está participando en una.`}
          </p>
          <p>
            {`Y creo que hay algo de cierto en eso. Si Dios existe, presumiblemente ha recibido cada una de esas cartas. La dificultad del lado del hijo es su incapacidad de reconocer como respuesta cualquier cosa que haya recibido.`}
          </p>
          <p>
            {`Y quizás las razones de esto simplemente están más allá de nuestra comprensión. Quizás mi concepción del amor divino es demasiado antropomórfica. Agustín entiende a Dios como la fuente del ser mismo, el manantial de toda bondad. ¿Cuánto debería razonablemente esperar poder inferir sobre la naturaleza de su amor a partir de una analogía sobre un tipo que abandonó a sus hijos?`}
          </p>
          <p>
            {`Cuando describimos a alguien como amoroso, esa descripción normalmente nos da alguna base para anticipar cómo podría comportarse. La dificultad de apelar a la naturaleza fundamentalmente misteriosa del amor divino es que, pasado cierto punto, perdemos esa base por completo. Puedo conceder que la experiencia de buscar sinceramente a Dios durante toda una vida sin éxito es `}
            <em>{"compatible"}</em>
            {` con ser perfectamente amado por él. Pero ¿esperaríamos que ocurriera con la misma frecuencia en un universo gobernado por un Dios perfectamente amoroso que en uno gobernado por un Dios indiferente? Si es así, ¿qué hemos aprendido exactamente sobre la disposición de Dios hacia nosotros al describirlo como amoroso?`}
          </p>

          <Section>{"8. El silencio de Dios"}</Section>
          <p>
            {`En el primer libro de `}
            <em>{"La ciudad de Dios"}</em>
            {`, Agustín explica por qué Dios no recompensa ni protege consistentemente a sus seguidores. En el último libro, se esfuerza muchísimo por asegurarse de que la gente fuera de Hipona se entere de las numerosas ocasiones en las que Dios aparentemente sí intervino a su favor.`}
          </p>
          <p>
            {`No creo que haya nada particularmente inconsistente entre estas dos posturas. Agustín nos da cierta razón para anticipar precisamente este reparto de los bienes terrenales ya desde el octavo capítulo del primer libro. La dificultad, creo, surge cuando consideramos que una de las cosas que una persona podría pedirle a Dios es la oportunidad de conocerlo.`}
          </p>
          <p>
            {`La postura cristiana más fuerte podría ser que Dios ha dado suficiente evidencia para que la fe sea racional sin ser obligatoria. La respuesta del escéptico podría ser que hacer que la fe sea racionalmente admisible es una vara mucho más baja que hacer que una relación de amor sea universalmente accesible.`}
          </p>
          <p>
            {`Lucker le pregunta al creyente dónde está su Dios frente al sufrimiento. Cristo pregunta por qué lo ha abandonado el Dios al que conoce. O'Connor pregunta por qué no puede llegar a conocer al Dios que supuestamente desea una relación con él. Agustín ofrece un marco para abordar las dos primeras preguntas. La tercera, creo, presenta un desafío más difícil.`}
          </p>
          <p>
            {`El cristianismo es medio inusual en el sentido de que pone la experiencia del abandono divino en el centro mismo de llegar a conocer y entender a Dios. Y eso me parece filosófica y existencialmente bastante convincente. Pero todavía deja abierta la pregunta de qué se supone que debe hacer con eso alguien que no cree ya en Dios.`}
          </p>
          <p>
            {`Después de todo, en las dos primeras palabras de su grito, "Dios mío", Cristo afirma la misma relación en la que se siente abandonado. Para el no creyente que desea sinceramente creer, la dificultad surge antes de que pueda pronunciar esas dos primeras palabras.`}
          </p>
          <p>
            {`¿Por qué una persona tiene que superar primero la aparente ausencia de Dios antes de poder decidir conscientemente si amarlo? Y si le concedemos a Agustín cada uno de los milagros que registró en Hipona, ¿qué hacemos con la persona que se ha pasado la vida entera pidiéndole a Dios alguna señal de que está ahí?`}
          </p>
          <p>
            {`Creo que lo que hace que el silencio de Dios sea particularmente difícil de explicar, si hemos de creerle a Agustín, es que parece responder solo a veces.`}
          </p>

          <HL />

          <h2>{"Fuentes y lecturas adicionales"}</h2>
          <ul
            className="list-none pl-0 space-y-3"
            style={{ color: "#aaa", fontSize: "0.9rem" }}
          >
            <li>
              <strong>[1]</strong> La Biblia. Salmo 22; Mateo 27:39–46; Marcos 15:34; Salmo
              139:7–12.
            </li>
            <li>
              <strong>[2]</strong> Agustín de Hipona. <em>The City of God</em>. Traducción de
              Marcus Dods. 1887.
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Libro I, Capítulo 8 — el reparto de las bendiciones temporales y el sufrimiento.</li>
                <li>Libro I, Capítulo 23 — Catón, la libertad y la dignidad humana.</li>
                <li>Libro I, Capítulo 29 — la presencia divina y el abandono aparente.</li>
                <li>Libro XX, Capítulo 2 — la aparente ininteligibilidad de la justicia divina.</li>
                <li>
                  Libro XXII, Capítulos 8–10 — los milagros contemporáneos y su valor
                  probatorio.
                </li>
              </ul>
            </li>
            <li>
              <strong>[3]</strong> Agustín de Hipona. <em>Enarrationes in Psalmos</em>.
              Comentario al Salmo 22 (Salmo 21 en la numeración de la Septuaginta).
            </li>
            <li>
              <strong>[4]</strong> Moltmann, Jürgen.{" "}
              <em>
                The Crucified God: The Cross of Christ as the Foundation and Criticism of
                Christian Theology
              </em>
              . Traducción de R. A. Wilson y John Bowden. Fortress Press, 1993. Publicado
              originalmente en alemán en 1972. Capítulo 6.
            </li>
            <li>
              <strong>[5]</strong> Iglesia católica. <em>Catecismo de la Iglesia Católica</em>.
              Párrafos 153–160, en particular el párrafo 156, sobre los milagros como motivos de
              credibilidad.
            </li>
            <li>
              <strong>[6]</strong> Schellenberg, J. L.{" "}
              <em>Divine Hiddenness and Human Reason</em>. Cornell University Press, 1993.
            </li>
            <li>
              <strong>[7]</strong> Schellenberg, J. L.{" "}
              <em>The Hiddenness Argument: Philosophy&apos;s New Challenge to Belief in God</em>.
              Oxford University Press, 2015.
            </li>
            <li>
              <strong>[8]</strong> Alex O&apos;Connor y Jonathan McLatchie.{" "}
              <Ext href="https://www.youtube.com/watch?v=rnIQFI1pYLM">{"Theism vs Atheism"}</Ext>,
              Sattler College, 16 de mayo de 2022. Ver también{" "}
              <Ext href="https://www.youtube.com/watch?v=Wu2hvtR5-5M">
                {"This Is Why I Don't Believe in God"}
              </Ext>
              , declaración de apertura.
            </li>
            <li>
              <strong>[9]</strong> Hume, David.{" "}
              <em>An Enquiry Concerning Human Understanding</em>. 1748. Sección X, &quot;Of
              Miracles.&quot;
            </li>
            <li>
              <strong>[10]</strong> Swinburne, Richard. <em>The Concept of Miracle</em>.
              Macmillan, 1970.
            </li>
            <li>
              <strong>[11]</strong> Stanford Encyclopedia of Philosophy. &quot;
              <Ext href="https://plato.stanford.edu/entries/divine-hiddenness/?utm_source=chatgpt.com">
                {"Hiddenness of God"}
              </Ext>
              .&quot;
            </li>
            <li>
              <strong>[12]</strong> Stanford Encyclopedia of Philosophy. &quot;
              <Ext href="https://plato.stanford.edu/entries/skeptical-theism/?utm_source=chatgpt.com">
                {"Skeptical Theism"}
              </Ext>
              .&quot;
            </li>
            <li>
              <strong>[13]</strong> Almeida, Avelino de. Crónicas de la época sobre el Milagro del
              Sol. <em>O Século</em>, 15 de octubre de 1917.
            </li>
            <li>
              <strong>[14]</strong> Castelli, Francesco.{" "}
              <em>Padre Pio Under Investigation: The Secret Vatican Files</em>. Ignatius Press,
              2011.
            </li>
            <li>
              <strong>[15]</strong> Luzzatto, Sergio.{" "}
              <em>Padre Pio: Miracles and Politics in a Secular Age</em>. Metropolitan Books,
              2010.
            </li>
            <li>
              <strong>[16]</strong> Suicide Silence. &quot;Unanswered.&quot;{" "}
              <em>The Cleansing</em>. Century Media Records, 2007.
            </li>
            <li>
              <strong>[17]</strong> Blaise Pascal. <em>Pensées</em>. C.S. Lewis. &quot;The
              Efficacy of Prayer,&quot; en{" "}
              <em>The World&apos;s Last Night and Other Essays</em>.
            </li>
            <li>
              <strong>[18]</strong> Gerardo Di Flumeri.{" "}
              <em>Le stigmate di Padre Pio da Pietrelcina</em>. Ver los informes médicos y
              testimonios reproducidos en la colección.
            </li>
            <li>
              <strong>[19]</strong>{" "}
              <Ext href="https://www.youtube.com/watch?v=tp1ivUSSz2s">{"Pints with Aquinas"}</Ext>.
            </li>
          </ul>
        </article>
      </main>
    </>
  );
}
