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

export default function WhereIsYourGod() {
  return (
    <>
      <main>
        <figure className="my-4">
          <Image
            src="/whereIsYourGod/cole-destruction.jpg"
            alt="A classical city burning as invaders storm its bridges and temples"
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
              Thomas Cole, <em>The Course of Empire: Destruction</em>, 1836
            </a>
          </figcaption>
        </figure>
        <h1>{"Where is your God?"}</h1>
        <p className="text-neutral-400">
          <em>
            {
              "From Suicide Silence to St. Augustine, and the problem of a God who reveals himself selectively."
            }
          </em>
        </p>
        <HL />
        <article>
          <p>
            {`I grew up in the heavy music and metal scene, and one of the bands that I really looked up to was Suicide Silence. They were visually kind of an outlier because in a scene where everybody was just trying to look as hard and gnarly and burly and brutal as possible, their vocalist Mitch Lucker was this super tall, super scrawny guy with these huge gauges, and he had a crazy high-pitched scream and big, flowing movements on stage.. And in 2007, they put out a song called `}
            <em>{"Unanswered"}</em>
            {`, and it quickly became one of their most popular songs.`}
          </p>
          <Painting
            src="/whereIsYourGod/suicide-silence-2012.jpg"
            width={1920}
            height={1391}
            alt="Mitch Lucker standing on a riser at the front of the stage, mic raised, with the band and crowd around him"
            caption="Mitch Lucker with Suicide Silence in concert, 2012. Photo: Ted Van Pelt, CC BY 2.0"
            href="https://commons.wikimedia.org/wiki/File:%22Suicide_Silence%22_%22Mitch_Lucker%22.jpg"
          />
          <p>
            {`There's a part in the song where Lucker repeatedly demands an answer to what has to be one of the oldest questions in the history of religious thought.`}
          </p>
          <Quote>{`"Where is your God?"`}</Quote>
          <p>
            {`There's something I find particularly funny and profound about hearing this question in the context of the general irreverence of a deathcore band's repertoire. You can pick up a copy of St. Augustine's `}
            <em>{"City of God"}</em>
            {` and find him having to answer it, word for word, some 1,600 years earlier. And it would've been just as intelligible to an ancient Hebrew poet as it is to a modern-day heavy music fan.`}
          </p>
          <p>
            {`In the `}
            <Ext href="https://bible.usccb.org/bible/matthew/27">
              {"Gospel of Matthew"}
            </Ext>
            {`, shortly before his death on the cross, Jesus cries out, "My God, my God, why have you forsaken me?"`}
          </p>
          <p>
            {`So at the center of what is arguably Christianity's most consequential event, both historically and theologically, we have an expression of the same anguish that has led countless people to reject Christianity wholesale.`}
          </p>
          <p>
            {`Obviously, Lucker and Jesus Christ are not asking exactly the same question. Lucker's question is accusatory and directed toward the believer, whereas Christ's is an expression of abandonment from within an existing relationship with God. However, both of these guys confront a similar tension between the purported existence of a loving, omnipotent God and the experience of a world where he seems to be, for whatever reason, conspicuously absent.`}
          </p>
          <p>
            {`And one of the questions that comes up all along the spectrum between belief and nonbelief is, what should we reasonably expect the world to look like if such a loving God exists? And to what extent does the world we actually inhabit resemble that world?`}
          </p>
          <Painting
            src="/whereIsYourGod/velazquez-christ-crucified.jpg"
            width={1280}
            height={1909}
            alt="Christ alone on the cross against a plain black background"
            caption="Diego Velázquez, Christ Crucified, c. 1632"
            href="https://commons.wikimedia.org/wiki/File:Cristo_crucificado.jpg"
          />

          <Section>{"1. The God who forsakes himself"}</Section>
          <p>
            {`Christ's words on the cross are a quotation from `}
            <Ext href="https://bible.usccb.org/bible/psalms/22">{"Psalm 22"}</Ext>
            {`, a composition that opens with an expression of divine abandonment and proceeds through various stages of suffering, humiliation and apparently unanswered prayer.`}
          </p>
          <Quote
            cite="Psalm 22:2–3, 8–9 (NABRE)"
            href="https://bible.usccb.org/bible/psalms/22"
          >
            {"My God, my God, why have you abandoned me?"}
            <br />
            {"Why so far from my call for help,"}
            <br />
            {"from my cries of anguish?"}
            <br />
            {"My God, I call by day, but you do not answer;"}
            <br />
            {"by night, but I have no relief."}
            <br />
            {"…"}
            <br />
            {"All who see me mock me;"}
            <br />
            {"they curl their lips and jeer;"}
            <br />
            {"they shake their heads at me:"}
            <br />
            {"“He relied on the LORD—let him deliver him;"}
            <br />
            {"if he loves him, let him rescue him.”"}
          </Quote>
          <p>
            {`A few verses into the psalm, the author describes being mocked for having put his trust in God. And if you look at what happens shortly before Christ invokes this psalm on the cross, in Matthew 27:43, the chief priests, scribes and elders are making almost exactly the same accusation. "He trusts in God, let God deliver him now if he desires him."`}
          </p>
          <p>
            {`This is probably the closest approximation to Lucker's question in the entire passage. If this God does indeed exist, and if he does indeed love the man hanging before us, why does he not intervene?`}
          </p>
          <p>
            {`So within the span of 4 verses we get two entirely distinct articulations of the problem. We hear the external challenge of the skeptic and then, from the very person whose faith is being ridiculed, an expression of what it feels like to be abandoned by God.`}
          </p>
          <p>
            {`Now, according to orthodox Christian theology, the person experiencing divine abandonment here is literally God incarnate. Seems like kind of an oxymoron, right? God himself expressing the absence of himself.`}
          </p>
          <Painting
            src="/whereIsYourGod/grunewald-crucifixion.jpg"
            width={1046}
            height={902}
            alt="A tortured, darkened Christ on the cross, with Mary, John, Mary Magdalene and John the Baptist beside him"
            caption="Matthias Grünewald, The Crucifixion, from the Isenheim Altarpiece, 1512–1516"
            href="https://commons.wikimedia.org/wiki/File:Matthias_Gr%C3%BCnewald_-_The_Crucifixion_-_WGA10723.jpg"
          />
          <p>
            {`In 1972, the German theologian Jürgen Moltmann published `}
            <em>{"The Crucified God"}</em>
            {`. For Moltmann, Christ's experience of abandonment on the cross is central to understanding the Trinity, and in particular the relationship between the Father and the Son. The Son suffers abandonment by the Father, and the Father suffers the loss of the Son.`}
          </p>
          <p>
            {`One implication here, as I understand it, is that even a person experiencing the apparent absence of God isn't necessarily beyond his presence. In Christ, God has made that very experience of forsakenness a point of solidarity between himself and humanity.`}
          </p>
          <Painting
            src="/whereIsYourGod/moltmann-1972.jpg"
            width={1920}
            height={1277}
            alt="Jürgen Moltmann speaking at a lectern in front of a row of microphones"
            caption="Jürgen Moltmann at a World Council of Churches congress in Utrecht, August 1972. Photo: Rob Croes / Anefo, CC0"
            href="https://commons.wikimedia.org/wiki/File:Congres_Wereldraad_van_Kerken_in_Utrecht,_dr_Moltmann,_Bestanddeelnr_925-8071.jpg"
          />
          <p>
            {`Meanwhile, Augustine takes a different tack. In his `}
            <Ext href="https://www.newadvent.org/fathers/1801022.htm">
              {"exposition of Psalm 22"}
            </Ext>
            {` he understands Christ to be giving voice to the suffering of the humanity he assumed. It's what St. Paul refers to as the "old man," crucified with Christ, who speaks here. On this reading, Christ can make our experience of abandonment his own without implying that the Father and the Son have become separated.`}
          </p>
          <p>
            {`Also, it's worth noting that Psalm 22 doesn't end in despair. Towards the end of the psalm, the author specifically says that God `}
            <em>{"hasn't hidden his face"}</em>
            {` from the sufferer and has in fact heard his cries. So in quoting the opening words of a psalm that would've been familiar to his audience, Christ may also have been invoking its eventual movement towards trust and vindication.`}
          </p>
          <p>
            {`Of course, the same is obviously not true of `}
            <em>{"Unanswered"}</em>
            {`. (Really, go listen to it.)`}
          </p>
          <Video
            id="aoWmvv6VpxI"
            title="Suicide Silence – Unanswered (featuring Phil Bozeman)"
            caption="Phil Bozeman of Whitechapel performs “Unanswered” with Suicide Silence at the Mitch Lucker memorial show, Fox Theater, Pomona, December 21, 2012"
          />
          <p>
            {`The philosophical problem that has been beaten to death by just about everyone for thousands of years now is the question of why an omnipotent, perfectly loving God would permit suffering without intervening, particularly when those suffering appeal to him specifically for help. As I understand the song, Lucker treats God's apparent indifference as an indictment of Christianity, and even though Moltmann's theology establishes that God shares in that human suffering, it still doesn't explain why God would permit that suffering in the first place. There is a difference between a God who sympathizes with our suffering and one who can justify his apparent unwillingness to prevent it.`}
          </p>
          <p>
            {`Which brings us back to Augustine, writing in the aftermath of the sack of Rome, attempting to explain why divine love and the absence of divine intervention aren't necessarily contradictory.`}
          </p>

          <Section>{"2. Augustine and the sack of Rome"}</Section>
          <p>
            {`In 410 AD, Rome was sacked by the Visigoths under Alaric. This event was an enormous psychological and political shock to the Roman world, and it brought a particularly uncomfortable accusation against Christianity. For centuries Rome had flourished under its traditional array of pagan religions. Now, following the Christianization of the empire, the city had suffered a catastrophic humiliation. Had the Romans abandoned the (pagan) gods who had traditionally protected them? And why had this new Christian God failed to protect them in turn?`}
          </p>
          <p>
            {`In the years following the sack of Rome, Augustine wrote `}
            <em>{"The City of God"}</em>
            {`, in part to answer these accusations.`}
          </p>
          <p>
            {`In `}
            <Ext href="https://www.newadvent.org/fathers/120101.htm#chapter29">
              {"Book I, Chapter 29"}
            </Ext>
            {`, Augustine explicitly addresses those who mock Christians in their suffering by asking, "Where is your God?"`}
          </p>
          <p>
            {`His first response, which I quite like, is to inquire as to the whereabouts of `}
            <em>{"their"}</em>
            {` gods when the same things happened to them. He then makes a distinction between the presence of God and our perception of that presence.`}
          </p>
          <Quote>{"He can be present unperceived, and be absent without moving."}</Quote>
          <p>
            {`For Augustine, God's presence is metaphysically distinct from our subjective awareness of him. Asking where God went when Rome was sacked is kind of a peculiar question to ask about a being who's everywhere.`}
          </p>
          <p>
            {`A more consequential assumption on the part of his critics was that the validity of a religion could be determined, at least in part, by the earthly fortunes of its adherents. Augustine rejected this, asserting that the Christian doesn't worship God in exchange for political stability, physical safety or material prosperity. Although those things might be desirable, they're hardly the ultimate objects of a religious life.`}
          </p>
          <p>
            {`Throughout `}
            <em>{"The City of God"}</em>
            {`, Augustine makes a similar argument about the extent to which human dignity depends on external circumstances.`}
          </p>
          <p>
            {`In Book I, Chapter 23, for example, he takes issue with the admiration some Romans had for Cato the Younger, who died by suicide following Caesar's victory. Could a man retain his dignity under the dominion of another man? Augustine points out that Cato himself seems to have thought so, at least as far as his own son was concerned. If it was so disgraceful to live under Caesar, why had Cato encouraged his son to trust in Caesar's generosity?`}
          </p>
          <Painting
            src="/whereIsYourGod/lethiere-cato.jpg"
            width={1255}
            height={810}
            alt="Cato reclining on a bed, tearing open the wound in his side"
            caption="Guillaume Guillon-Lethière, The Death of Cato of Utica, 1795"
            href="https://commons.wikimedia.org/wiki/File:Guillaume_Guillon_Lethi%C3%A8re_-_Death_of_Cato_of_Utica_-_WGA12907.jpg"
          />
          <p>
            {`In the same way that captivity does not necessarily deprive a man of his dignity, a man's suffering does not necessarily deprive him of God. In `}
            <Ext href="https://www.newadvent.org/fathers/120101.htm#chapter8">
              {"Book I, Chapter 8"}
            </Ext>
            {`, Augustine explores why God seems to distribute temporal blessings and suffering among the righteous and wicked alike.`}
          </p>
          <p>
            {`Augustine makes the case that if earthly goods were to be distributed exclusively to the faithful, then religion as a whole would become a transactional enterprise. People would worship God not because he's good, but simply because doing so would yield material benefits. On the other hand, if prayers were never answered and divine blessings were never apparent, people might reasonably conclude that God has no say in the distribution of earthly goods at all.`}
          </p>
          <p>
            {`One thing I find interesting about this argument, especially in light of what Augustine has to say about miracles towards the end of the book, is that he's actually given himself a reason to expect that at least some prayers will be answered in a way that's apparent to us.`}
          </p>
          <p>
            {`There's one more theological justification for divine restraint worth considering. Blaise Pascal, in `}
            <em>{"Pensées"}</em>
            {`, suggests that God may have instituted the practice of prayer to afford his creatures what C.S. Lewis, in his essay `}
            <Ext href="https://www.agathonlibrary.com/wp-content/uploads/2022/02/Lewis-C-S-Worlds-Last-Night.pdf#page=23">
              <em>{"The Efficacy of Prayer"}</em>
            </Ext>
            {`, calls "the dignity of causality."`}
          </p>
          <p>
            {`The argument, roughly, is that an omnipotent God has no practical need for human participation in the execution of his will. For that matter, he has about as much need for me to feed a hungry person as he does for me to pray for one. He could feed the person himself. But I think most of us can appreciate the value in allowing our actions to genuinely influence the course of somebody else's life. Lewis suggests that God might afford us a similar degree of agency in allowing us to participate, through prayer, in the unfolding of divine providence.`}
          </p>
          <p>
            {`All well and good, but it's not immediately clear to me why either the preservation of sincere devotion or the preservation of human agency requires that God conceal his own existence.`}
          </p>

          <Section>{"3. The problem of the absent father"}</Section>
          <p>
            {`In 1993, J.L. Schellenberg published `}
            <em>{"Divine Hiddenness and Human Reason"}</em>
            {`, in which he asks why God permits sincere nonbelief. Schellenberg argues that if God is perfectly loving, then in theory he would be open to a meaningful, conscious relationship with every single person capable of participating in such a relationship. But how can you consciously enter into a relationship with someone whose existence you do not believe in?`}
          </p>
          <p>
            {`In his subsequent work, Schellenberg refers to this as `}
            <Ext href="https://plato.stanford.edu/entries/divine-hiddenness/">
              <em>{"nonresistant nonbelief"}</em>
            </Ext>
            {`. A person may be genuinely receptive to the possibility of a relationship with God and nevertheless remain unable to believe that he exists. And although the examples I find most compelling involve people who've gone to considerable lengths to discover God, you don't have to have a degree in theology to qualify.`}
          </p>
          <p>
            {`If you follow Alex O'Connor on YouTube, you'll have heard him talk about nonresistant nonbelief ad nauseam. In his `}
            <Ext href="https://www.youtube.com/watch?v=rnIQFI1pYLM">
              {"2022 debate with Jonathan McLatchie"}
            </Ext>
            {`, he draws on his own experience as someone raised in a religious educational environment who subsequently devoted considerable time to the study of theology and the examination of religious arguments. His core question, as I understand it, is why the effort to discover God doesn't appear to reliably produce the discovery of God.`}
          </p>
          <Video
            id="rnIQFI1pYLM"
            title="DEBATE: Theism vs Atheism | Jonathan McLatchie vs Alex O’Connor"
            caption="Jonathan McLatchie vs Alex O'Connor, Theism vs Atheism, Sattler College, May 16, 2022"
          />
          <p>
            {`How might Augustine have addressed this concern? He might successfully explain why God permitted a Christian to suffer during the sack of Rome, but that Christian already believed that God existed. The relationship there was already established. What Augustine would still need to explain is why someone who desires such a relationship might be unable to establish it in the first place.`}
          </p>
          <p>
            {`Imagine a father who deliberately conceals his existence from his own child because he wants the child's love to be freely given. There's something extremely counterintuitive about this arrangement. Knowing that one's father exists does not compel one to love the father. On the contrary, it's typically a prerequisite to consciously deciding whether to love him at all.`}
          </p>
          <p>
            {`Of course, you can imagine a scenario where the father walked out during the child's infancy for what is later revealed to have been a very good reason. I just have a hard time imagining that reason being a concern on the father's part that his son might feel obligated to like him.`}
          </p>
          <p>
            {`A popular defense of divine hiddenness is that God needs to maintain a certain distance in order to preserve human freedom. But why would certainty about his existence deprive us of our freedom to reject him? Christian theology itself supplies a fairly conspicuous counterexample - Satan is well aware that God exists, yet rejects him all the same.`}
          </p>
          <Painting
            src="/whereIsYourGod/cabanel-fallen-angel.jpg"
            width={1920}
            height={1312}
            alt="A winged Lucifer lying on a rock, glaring with tears in his eyes, his face half hidden behind his arm"
            caption="Alexandre Cabanel, The Fallen Angel, 1847"
            href="https://commons.wikimedia.org/wiki/File:Alexandre_Cabanel_-_Fallen_Angel.jpg"
          />
          <p>
            {`I think there's some merit to the idea that an overwhelming awareness of God's presence might influence our motivations. I imagine the experience of deciding how much money to put in the collection plate would be considerably different if God were visibly standing there holding it. But `}
            <em>{"how much"}</em>
            {` distance is necessary to preserve my freedom in this situation?`}
          </p>
          <p>
            {`Augustine argues that guaranteed earthly rewards would corrupt the motivations of religious believers, and that may very well be correct. But there is an important difference between withholding rewards from those who worship God and withholding awareness of God from those who genuinely wish to know him and might otherwise worship him.`}
          </p>

          <Section>{"4. What should the world look like?"}</Section>
          <p>
            {`Something I find interesting about O'Connor's approach is that he seems to recognize the extent to which the conversation around the logical possibility of reconciling Christianity with the observable world has already been picked to death. Instead, he often pushes his podcast and debate guests in a slightly different direction, towards whether Christianity, or some other faith or worldview, provides a particularly good explanation of that world. How much of what we're able to reconcile with our beliefs after the fact would we have predicted beforehand?`}
          </p>
          <p>{`Let's imagine two different realities.`}</p>
          <p>
            {`In the first, an all-knowing, perfectly loving, all-encompassing intelligence creates a universe and desires a relationship with humanity.`}
          </p>
          <p>
            {`In the second, the universe exists without such a `}
            <em>{"central"}</em>
            {` intelligence directing human affairs. (Whether there is some kind of other intelligence, such as a distributed intelligence, is irrelevant here.)`}
          </p>
          <p>
            {`Under the first hypothesis, what would we expect the religious characteristics of humanity to look like? It might be reasonable to expect that awareness of God (this one, with this particular Correct Truth) would be relatively widespread and consistent. We might expect that in general, sincere efforts to discover him would be met with some degree of success. We might also expect that the distribution of religious belief would depend relatively little on accidents of geography, historical circumstance or cultural inheritance.`}
          </p>
          <p>
            {`But religious belief appears to be strongly influenced by all of these factors. A person born in Saudi Arabia is far more likely to become a Muslim than a Catholic. And people of widely disparate faiths report profoundly convincing religious experiences which appear to support theological systems that contradict one another. If you thought religious beliefs developed over time through the interaction of human psychology, cultural inheritance and our attempts to make sense of existence, I think you'd have anticipated a good deal of this.`}
          </p>
          <p>
            {`Then again, if you're a Christian, you presumably believe that God revealed himself to a particular group of people in a particular part of the world and instructed them to go tell everybody else. I think you'd have pretty good reason to anticipate some geographic disparities yourself.`}
          </p>
          <p>
            {`Also, on what grounds am I counting a Muslim in Saudi Arabia who prays 5 times a day as an example of somebody from whom God has hidden himself? A Catholic might reasonably argue that this person is considerably better acquainted with God than I am, despite what the Catholic would consider some fairly consequential theological errors.`}
          </p>
          <p>
            {`So I'd distinguish here between the uneven distribution of a particular religious doctrine and the apparent inaccessibility of God to someone who's genuinely open to discovering him, whatever his nature turns out to be. It's the latter I find particularly difficult to account for. And explaining why God might permit this condition is a different exercise from explaining why we should `}
            <em>{"expect"}</em>
            {` it in a world governed by a perfectly loving God.`}
          </p>
          <Painting
            src="/whereIsYourGod/gerome-evening-prayer.jpg"
            width={1920}
            height={1147}
            alt="Rows of men praying on the rooftops of Cairo at dusk, minarets on the skyline"
            caption="Jean-Léon Gérôme, Evening Prayer, Cairo, 1865"
            href="https://commons.wikimedia.org/wiki/File:Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_Evening_Prayer,_Cairo_(1865).jpg"
          />
          <p>
            {`There's a similar epistemological difficulty with prayer. If a believer's prayer request is granted, God is merciful. If it's denied, God has a reason (he knows what's best, after all). If a prayer goes `}
            <em>{"Unanswered"}</em>
            {`, God is developing our patience, and if no answer ever arrives, he's testing our faith. For the believer, just about every conceivable outcome can be reconciled with his faith. Convenient.`}
          </p>
          <p>
            {`Of course, metaphysical propositions can be perfectly meaningful even if they can't be disproven through empirical observation. But if unfavorable earthly events can't be treated as evidence against God's goodness, then on what grounds can favorable events be treated as evidence for it?`}
          </p>
          <p>
            {`I don't think a father who thanks God for his daughter's recovery from leukemia is under any obligation to conclude that God would've been evil had she died. But if he's citing her recovery as a reason for `}
            <em>{"me"}</em>
            {` to believe in the efficacy of prayer, I'd be curious to know what happened to the other children on the same floor of the hospital whose parents were presumably praying for them as well.`}
          </p>
          <p>
            {`Later in `}
            <Ext href="https://www.newadvent.org/fathers/120120.htm">
              <em>{"The City of God"}</em>
            </Ext>
            {`, Augustine acknowledges the apparent injustices of earthly existence. Why are the innocent so often condemned while the guilty go free? Why does wickedness so often lead to power and influence? Augustine maintains that much of what we find unintelligible about the distribution of earthly fortunes will become apparent in the light of divine judgment.`}
          </p>
          <p>
            {`Modern proponents of `}
            <Ext href="https://plato.stanford.edu/entries/skeptical-theism/">
              {"skeptical theism"}
            </Ext>
            {` make a related argument. How well equipped are we small-brained humans to determine whether an omniscient God has morally sufficient reasons for permitting a particular instance of suffering? If we wouldn't necessarily expect to be able to identify such a reason, how much can we infer from our inability to think of one? As such, it is unclear to me how much confidence I should have in my ability to discern God's intentions when something goes particularly well for me.`}
          </p>
          <Painting
            src="/whereIsYourGod/blake-ancient-of-days.jpg"
            width={1280}
            height={1734}
            alt="A bearded God crouching inside a blazing sun, reaching down into darkness with a pair of compasses"
            caption="William Blake, The Ancient of Days, frontispiece to Europe a Prophecy, 1794"
            href="https://commons.wikimedia.org/wiki/File:Europe_a_Prophecy_copy_K_plate_01.jpg"
          />

          <Section>{"5. The God who is not entirely hidden"}</Section>
          <p>
            {`Christians, and particularly Catholics, have a fairly compelling objection to all of this. What are we to make of the considerable body of historical testimony concerning instances in which God appears to have been quite deliberate about making his presence known?`}
          </p>
          <p>
            {`A fairly common question is why miracles seemed to be so prevalent in biblical times and so conspicuously absent in our own. Apparently this was already a fairly common question in the 5th century, prompting Augustine to respond directly:`}
          </p>
          <p>
            {`In `}
            <Ext href="https://www.newadvent.org/fathers/120122.htm">
              {"Book XXII, Chapter 8"}
            </Ext>
            {` of `}
            <em>{"The City of God"}</em>
            {`, Augustine recounts numerous instances of healing associated with prayer, the sacraments and the relics of saints within his own lifetime. He reports that in less than 2 years, nearly 70 accounts of miracles associated with the relics of St. Stephen had been formally recorded and made public in Hippo alone.`}
          </p>
          <p>
            {`Augustine also recognizes a difficulty with the transmission of these accounts. An extraordinary event witnessed in one locality doesn't necessarily command the same credibility when recounted to someone else, somewhere else. There's a considerable epistemological difference between witnessing a miracle and having somebody tell you he witnessed one. By the time you hear about it from me, a good portion of what you have to go on is your opinion of me.`}
          </p>
          <p>
            {`The Catholic Church explicitly identifies miracles as "motives of credibility" in `}
            <Ext href="https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_three/article_1.html">
              {"paragraph 156 of the Catechism"}
            </Ext>
            {`. The idea is that a person can have reasonable grounds for making the intellectual commitment that faith entails.`}
          </p>
          <p>
            {`Two of the more compelling Catholic miracle claims in recent history, or at the very least 2 that I think make for particularly good fodder for this discussion, are the following.`}
          </p>
          <Painting
            src="/whereIsYourGod/fatima-crowd.jpg"
            width={1669}
            height={1181}
            alt="Men and women in a rocky field, some kneeling, all looking up at the sky"
            caption="The crowd at Fátima looking at the sun, October 13, 1917. Photo: Judah Bento Ruah"
            href="https://commons.wikimedia.org/wiki/File:People_looking_miracle_sun.jpg"
          />

          <h4>{"Fátima"}</h4>
          <p>
            {`On October 13, 1917, tens of thousands of people gathered near Fátima, Portugal, after three shepherd children predicted that a miraculous sign would occur. According to the `}
            <Ext href="https://www.fatima.pt/en/pages/topdf/narrative-of-the-apparitions-#page=6">
              {"memoirs of Lúcia dos Santos"}
            </Ext>
            {`, one of the three, the children experienced a series of Marian apparitions which included, along with three secrets, the promise of a public miracle in October so that others would believe them.`}
          </p>
          <p>
            {`On the day predicted, numerous witnesses described extraordinary solar phenomena. Among them was Avelino de Almeida, a journalist for `}
            <em>{"O Século"}</em>
            {`, a prominent anticlerical newspaper. He reported what he'd observed 2 days later and wrote about it `}
            <Ext href="https://fatima-1917.com/s/iii-1-228-1">
              {"again later that month"}
            </Ext>
            {`.`}
          </p>
          <p>
            {`What I find particularly compelling about Fátima is the combination of the advance prediction, the size of the gathering and the explicitly religious context in which the event occurred. If you'd simply observed an unusual optical or atmospheric phenomenon on an arbitrary afternoon in Portugal, that would be one thing. The fact that three children had managed to get tens of thousands of people to show up in anticipation of a miracle on that particular afternoon makes it considerably more interesting.`}
          </p>
          <p>
            {`Of course, there's a difference between predicting a miracle and predicting precisely what the sun was going to do. There's no corresponding modern astronomical evidence that the sun departed from its position that day. Witnesses described changes in color, spinning, the appearance of the sun plummeting towards the earth, etc. Some reported nothing unusual at all.`}
          </p>
          <p>
            {`Prolonged observation of the sun can itself produce unusual visual effects. And the very circumstance that makes the testimony so compelling, the fact that all these people had assembled in anticipation of a miracle, also gives us some reason to consider the influence of collective expectation on their interpretation of what they saw. There's no need to assume that anybody fabricated his experience in order to question whether he correctly identified its cause.`}
          </p>
          <p>
            {`Nevertheless, proposing possible naturalistic causes is not the same thing as demonstrating that any of them adequately accounts for all of the relevant evidence.`}
          </p>

          <h4>{"Padre Pio"}</h4>
          <p>
            {`Padre Pio (1887-1968) was an Italian Capuchin friar who, over the course of nearly 50 years, bore wounds corresponding to those of Christ, known as stigmata. The persistence of the wounds for decades and their reported disappearance shortly before his death without permanent scarring have made for a particularly compelling Catholic miracle story.`}
          </p>
          <p>
            {`Throughout his life, Pio was subjected to various investigations and ecclesiastical restrictions. His claims attracted considerable skepticism, including from within the Church. The historian Sergio Luzzatto drew attention to testimony from Maria De Vito concerning `}
            <Ext href="https://open-data.spr.ac.uk/sites/default/files/ebook/article/pio_padre-170.pdf#page=4">
              {"Pio's request for carbolic acid"}
            </Ext>
            {`, which he could conceivably have used to keep the wounds open. Pio's explanation was that he needed it to sterilize syringes.`}
          </p>
          <Painting
            src="/whereIsYourGod/padre-pio-1919.jpg"
            width={625}
            height={925}
            alt="A young bearded friar in a Capuchin habit, arms crossed to show dark wounds on the backs of his hands"
            caption="Padre Pio showing the stigmata on his hands, August 1919"
            href="https://commons.wikimedia.org/wiki/File:Padre_Pio_of_Pietrelcina_with_the_stigmata.jpg"
          />
          <p>
            {`On the other hand, some of the `}
            <Ext href="https://www.imagomundi.biz/wp-content/uploads/2025/04/PBSO37-Le_stigmate_di_Padre_Pio_da_Pietrelcina-Gerardo_di_Flumeri.pdf">
              {"medical testimony"}
            </Ext>
            {` is quite peculiar. Dr. Luigi Romanelli, who examined Pio in 1919, found the physical characteristics and clinical progression of the wounds difficult to account for. At the suggestion of the skeptical physician Amico Bignami, the wounds were bandaged. According to testimony from the friary, on the eighth day, when the bandages were removed, Pio's hands seemed to inexplicably "respond" to the removal, bleeding so profusely during Mass that somebody had to fetch him handkerchiefs.`}
          </p>
          <p>
            {`There's also a considerable body of testimony concerning a sweet, floral fragrance which seemed to emanate from the wounds. One of the more detailed accounts comes from Dr. Giorgio Festa, who, as it turns out, had no sense of smell. Festa had taken a bloodstained cloth with him when he left the friary and recorded that the other passengers in the car remarked on its fragrance despite all the air blowing through the car. And of course there are the wounds themselves, which persisted for nearly 50 years with no infection, and then disappeared with no scarring towards the end of Pio's life. The peculiar blend of these things lends weight to supernatural interpretation.`}
          </p>
          <p>
            {`The evidence is contested. Neither fraud nor supernatural intervention has been demonstrated conclusively. Between the competing hypotheses of supernatural vs fraud, we can't simply dismiss this phenomena in advance because it may be inconvenient for one or the other hypothesis.`}
          </p>

          <Section>{"6. The cumulative case for Christianity"}</Section>
          <p>
            {`I think the strongest Catholic argument here rests on the cumulative significance of these various extraordinary phenomena. A Catholic might argue that even if he can't establish the supernatural origin of any particular miracle beyond a reasonable doubt, taken together these phenomena are more readily explicable in a universe in which the Christian God exists than in one in which he doesn't.`}
          </p>
          <p>
            {`This is similar to the argument O'Connor makes when appealing to divine hiddenness, suffering, and religious diversity. Both sides are attempting to determine which account of reality best explains the available evidence as a whole. If the skeptic can count the absence of apparent divine intervention as evidence against God, the believer is equally entitled to count credible instances of apparent divine intervention as evidence in his favor. But first, a few important qualifications.`}
          </p>
          <p>
            {`First, the cumulative weight of the evidence depends in part on the quality and independence of the individual accounts. If 999 out of 1,000 people got the story from me, you can save yourself a considerable amount of time by interviewing me. Even among firsthand witnesses, a common set of cultural and psychological influences might account for some of the similarities in their testimony.`}
          </p>
          <p>
            {`Second, the fact that a phenomenon remains unexplained hardly establishes that it was supernatural. Even if we can agree that something extraordinary occurred at Fátima, several additional inferences would be necessary before establishing that the event had a supernatural cause, that the cause was an intelligent agent, and that it was specifically the Christian God. The religious context may provide evidence relevant to those inferences, but it's not a substitute for them.`}
          </p>
          <p>
            {`Third, Christianity does not possess a monopoly on reports of extraordinary phenomena. Other religious traditions also contain accounts of miraculous healings, supernatural manifestations, and encounters with transcendent realities. Therefore, the Catholic should be prepared to articulate a consistent evidential standard by which Christian miracles are distinguished from structurally similar claims from other religious traditions.`}
          </p>
          <p>
            {`On the other hand, a skeptic should be prepared to specify what sort of evidence would make supernatural intervention a serious explanatory possibility. If he rules out the possibility of a miracle `}
            <em>{"a priori"}</em>
            {`, it's difficult to imagine what purpose would be served by investigating one.`}
          </p>
          <Painting
            src="/whereIsYourGod/caravaggio-incredulity.jpg"
            width={1920}
            height={1425}
            alt="Thomas pushing his finger into the wound in the risen Christ's side as two apostles lean in to watch"
            caption="Caravaggio, The Incredulity of Saint Thomas, 1601–1602"
            href="https://commons.wikimedia.org/wiki/File:Der_ungl%C3%A4ubige_Thomas_-_Michelangelo_Merisi,_named_Caravaggio.jpg"
          />

          <Section>{"7. The problem of selective revelation"}</Section>
          <p>
            {`Let's say for the sake of argument that the Miracle of the Sun at Fátima really was an instance of divine intervention, and that Padre Pio's stigmata were supernaturally produced, and that various claims of healings attributed to the intercession of saints were all bona fide miracles. What would this establish?`}
          </p>
          <p>
            {`For one thing, we'd have to reckon with the fact that God possesses both the capacity and the willingness to intervene in the observable world in ways that give humans substantive grounds for belief in his existence. And apparently he does so quite selectively.`}
          </p>
          <p>
            {`Here's where Mitch's question comes back in. Why provide such an extraordinary sign in a field in Portugal in 1917, yet remain apparently inaccessible for decades to someone who genuinely attempts to establish a personal relationship with you? Why miraculously heal some terminally ill people while allowing others, equally devout and equally loved, to die horrifically and painfully?`}
          </p>
          <p>
            {`Could the existence of miracles strengthen the case for God's existence while simultaneously intensifying the philosophical problem of his apparent absence?`}
          </p>
          <Painting
            src="/whereIsYourGod/mitch-lucker-2008.jpg"
            width={683}
            height={1024}
            alt="Mitch Lucker crouched on a stage monitor, screaming into the microphone with one tattooed hand over his face"
            caption="Mitch Lucker at Summer Slaughter, Islington Academy, London, 2008. Photo: Abbi London, CC BY 3.0"
            href="https://commons.wikimedia.org/wiki/File:Mitch_Lucker_-_Suicide_Silence.jpg"
          />
          <p>
            {`Let's go back for a moment to the analogy of the absent father. Imagine the child finds out that there is credible testimony that the father visited other members of the family many years ago. His siblings have photographs, home videos and a whole collection of letters. The better the evidence gets, the more difficult it is for the child to understand why his father never came to see him.`}
          </p>
          <p>
            {`But suppose one of the letters the father left with the family was addressed to this child.`}
          </p>
          <p>
            {`I think a Catholic could reasonably ask why I'm assuming that an extraordinary sign witnessed in Portugal in 1917 was intended exclusively for the benefit of the people who happened to be standing there. Here I am over a century later, on an entirely different continent, writing about it. If their testimony convinces me that God exists and desires a relationship with me, I don't see why I'd need a private reenactment of the Miracle of the Sun.`}
          </p>
          <p>
            {`Something I'm interested in is the case of the child who goes to considerable lengths to establish the authenticity of the letter, remains genuinely uncertain as to who wrote it and spends the next 30 years writing back to the return address anyway.`}
          </p>
          <p>
            {`A Catholic might respond that the evidence necessary for belief varies considerably from individual to individual, or that the search itself accomplishes something that immediate revelation wouldn't. They might also argue that a person sincerely pursuing a relationship with God is unknowingly already participating in one.`}
          </p>
          <p>
            {`And I think there's something to that. If God exists, he's presumably been on the receiving end of every one of those letters. The difficulty on the child's end is his inability to recognize anything he's received as a reply.`}
          </p>
          <p>
            {`And maybe the reasons for this are simply beyond our comprehension. Maybe my conception of divine love is too anthropomorphic. Augustine understands God to be the source of being itself, the wellspring of all goodness. How much should I reasonably expect to be able to infer about the nature of his love from an analogy involving a guy who walked out on his kids?`}
          </p>
          <p>
            {`When we describe someone as loving, that description usually gives us some basis for anticipating how they might behave. The difficulty with appealing to the fundamentally mysterious nature of divine love is that, beyond a certain point, we lose that basis altogether. I can grant that the experience of sincerely seeking God for an entire lifetime without success is `}
            <em>{"compatible"}</em>
            {` with being perfectly loved by him. But would we expect it to occur just as frequently in a universe governed by a perfectly loving God as in one governed by an indifferent God? If so, what exactly have we learned about God's disposition towards us by describing him as loving?`}
          </p>

          <Section>{"8. The silence of God"}</Section>
          <p>
            {`In the first book of `}
            <em>{"The City of God"}</em>
            {`, Augustine explains why God doesn't consistently reward or protect his followers. In the final book, he goes to considerable lengths to make sure that people outside of Hippo hear about the numerous occasions on which God apparently did intervene on their behalf.`}
          </p>
          <p>
            {`I don't think there's anything particularly inconsistent about these two positions. Augustine gives us some reason to anticipate precisely this distribution of earthly goods as early as the eighth chapter of the first book. The difficulty, I think, arises when we consider that one of the things a person might ask God for is the opportunity to know him.`}
          </p>
          <p>
            {`The strongest Christian position might be that God has provided sufficient evidence to make faith rational without being compulsory. The skeptic's response could be that making faith rationally permissible is a much lower bar to set than making a loving relationship universally accessible.`}
          </p>
          <p>
            {`Lucker asks the believer where his God is in the presence of suffering. Christ asks why he's been abandoned by the God he knows. O'Connor asks why he can't come to know the God who supposedly desires a relationship with him. Augustine provides a framework for addressing the first two questions. The third, I think, presents a more difficult challenge.`}
          </p>
          <p>
            {`Christianity is sort of unusual in that it puts the experience of divine abandonment at the very center of coming to know and understand God. And I find that philosophically and existentially quite compelling. But it still leaves open the question of what somebody who doesn't already believe in God is supposed to make of it.`}
          </p>
          <p>
            {`After all, in the first two words of his cry, "My God," Christ affirms the very relationship he feels abandoned in. For the nonbeliever who sincerely desires to believe, the difficulty arises before he can get those first two words out.`}
          </p>
          <p>
            {`Why must a person first overcome God's apparent absence before he can consciously decide whether to love him? And if we grant Augustine every one of the miracles he recorded in Hippo, what are we to make of the person who's spent a lifetime asking God for some indication that he's there?`}
          </p>
          <p>
            {`I think what makes the silence of God particularly difficult to account for, if Augustine is to be believed, is that he seems to only answer sometimes.`}
          </p>

          <HL />

          <h2>{"Sources and further reading"}</h2>
          <ul
            className="list-none pl-0 space-y-3"
            style={{ color: "#aaa", fontSize: "0.9rem" }}
          >
            <li>
              <strong>[1]</strong> The Bible. Psalm 22; Matthew 27:39–46; Mark 15:34; Psalm
              139:7–12.
            </li>
            <li>
              <strong>[2]</strong> Augustine of Hippo. <em>The City of God</em>. Translated by
              Marcus Dods. 1887.
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Book I, Chapter 8 — the distribution of temporal blessings and suffering.</li>
                <li>Book I, Chapter 23 — Cato, liberty and human dignity.</li>
                <li>Book I, Chapter 29 — divine presence and apparent abandonment.</li>
                <li>Book XX, Chapter 2 — the apparent unintelligibility of divine justice.</li>
                <li>
                  Book XXII, Chapters 8–10 — contemporary miracles and their evidential
                  significance.
                </li>
              </ul>
            </li>
            <li>
              <strong>[3]</strong> Augustine of Hippo. <em>Expositions on the Psalms</em>.
              Exposition of Psalm 22 (Psalm 21 in the Septuagint numbering).
            </li>
            <li>
              <strong>[4]</strong> Moltmann, Jürgen.{" "}
              <em>
                The Crucified God: The Cross of Christ as the Foundation and Criticism of
                Christian Theology
              </em>
              . Translated by R. A. Wilson and John Bowden. Fortress Press, 1993. Originally
              published in German in 1972. Chapter 6.
            </li>
            <li>
              <strong>[5]</strong> Catholic Church. <em>Catechism of the Catholic Church</em>.
              Paragraphs 153–160, particularly paragraph 156, concerning miracles as motives of
              credibility.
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
              <strong>[8]</strong> Alex O&apos;Connor and Jonathan McLatchie.{" "}
              <Ext href="https://www.youtube.com/watch?v=rnIQFI1pYLM">{"Theism vs Atheism"}</Ext>,
              Sattler College, May 16, 2022. See also{" "}
              <Ext href="https://www.youtube.com/watch?v=Wu2hvtR5-5M">
                {"This Is Why I Don't Believe in God"}
              </Ext>
              , opening statement.
            </li>
            <li>
              <strong>[9]</strong> Hume, David.{" "}
              <em>An Enquiry Concerning Human Understanding</em>. 1748. Section X, &quot;Of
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
              <strong>[13]</strong> Almeida, Avelino de. Contemporary reporting on the Miracle of
              the Sun. <em>O Século</em>, October 15, 1917.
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
              Efficacy of Prayer,&quot; in{" "}
              <em>The World&apos;s Last Night and Other Essays</em>.
            </li>
            <li>
              <strong>[18]</strong> Gerardo Di Flumeri.{" "}
              <em>Le stigmate di Padre Pio da Pietrelcina</em>. See the medical reports and
              testimony reproduced in the collection.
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
