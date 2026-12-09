import Image from "next/image";
import { HL } from "@/components/HorizontalLine";
import { Painting } from "@/components/essayFigures";
import {
  IntelligenceVsAccess,
  IvyPlusEffects,
  MitCost,
} from "@/components/luxuryEducationGraphics";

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

export default function WillHumanEducationBecomeALuxuryGood() {
  return (
    <>
      <main>
        <figure className="my-4">
          <Image
            src="/luxuryEducation/school-of-athens.jpg"
            alt="Raphael, The School of Athens"
            width={1920}
            height={1080}
            priority
            style={{ width: "100%", height: "auto" }}
          />
          <figcaption className="mt-2 text-sm text-neutral-500">
            <a
              href="https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Raphael, <em>The School of Athens</em>, 1509–1511
            </a>
          </figcaption>
        </figure>
        <h1>{"Will Human Education Become a Luxury Good?"}</h1>
        <HL />
        <article>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"1. The quarter-million-dollar question"}
          </h3>
          <p>
            {
              "At the current sticker price, a 4-year education at MIT costs more than a quarter million dollars in tuition alone. After you factor in housing, food, and other miscellaneous expenses (b**r), you're looking at something closer to north of 350, assuming prices don't go up over the course of those 4 years. "
            }
            <Ext href="https://sfs.mit.edu/undergraduate-students/the-cost-of-attendance/coa/">
              {"Source: MIT Student Financial Services"}
            </Ext>
            {"."}
          </p>
          <MitCost />
          <p>
            {
              "Interestingly, I've spent some of my free time recently working through "
            }
            <Ext href="https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/">
              {"MIT's graduate-level introductory finance course"}
            </Ext>
            {
              ", and I haven't paid MIT a dime. (Granted, the course is from 2008.) A considerable amount of the university's educational material is already freely available on the internet via "
            }
            <Ext href="https://ocw.mit.edu/">{"OpenCourseWare"}</Ext>
            {"."}
          </p>
          <p>
            {
              "Now imagine it's 2035 and you can supplement all of that material with an extremely capable AI tutor. It can walk you through the math, identify gaps in your understanding, and explain things to you in 15 different ways. It only costs you a couple hundred dollars a month. Would you still spend the quarter of a million dollars to send your kid to MIT, assuming they got in and you can afford it?"
            }
          </p>
          <p>
            {
              "I think there's actually a perfectly rational economic argument for doing so. And that argument is centered on things almost entirely outside of the curriculum itself."
            }
          </p>
          <p>
            {
              "Of course, there's a good chance you wouldn't actually have to spend that much. MIT has a fairly generous financial aid program, and students from families earning less than $200,000 a year with typical assets can "
            }
            <Ext href="https://mitadmissions.org/afford/cost-aid-basics/access-affordability/">
              {"attend tuition-free"}
            </Ext>
            {
              ". But even in that case, there's something of considerable value being distributed to a relatively small number of people. The university is perfectly happy to give me much of its educational material for free, but it isn't particularly interested in giving me an MIT degree or inviting me to spend the next 4 years living and working amongst its students."
            }
          </p>
          <p>
            {
              "I've been thinking about what I would want the education of my own hypothetical child to look like in 2035, and what sorts of things I would be willing to spend money on. Assuming the public school system available to us was particularly good, I think I would have a tendency to want to send them to public school. And probably get a subscription to whatever the best AI platform is at the time and allocate a substantial portion of my remaining educational budget towards some form of individualized human tutoring. And I would very likely even pay a human tutor specifically to teach my child how to use the AI tutor."
            }
          </p>
          <p>
            {
              "There are a few reasons for this, many of which can be accounted for by examining the role that other humans have played in my own education."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"2. What other people have taught me"}
          </h3>
          <p>
            {
              "I grew up spending a considerable amount of time in an evangelical church. My parents were both very active members, and much of my social life as a kid revolved around the church. I'd spend at least a night or 2 there during the week, in addition to a good chunk of Sundays. A lot of my friends were there, as were a lot of the adults outside of my immediate family who I looked up to, and I also had the good fortune of growing up in a church with some really good musicians."
            }
          </p>
          <p>
            {
              "My long-time friend and mentor Kurt taught me how to play the drums. He helped me develop an appreciation for multi-limb independence, for some of the math underlying music, for what constitutes good improvisation, and for the relationship between what a drummer is doing and what everybody else in the band is doing."
            }
          </p>
          <Painting
            src="/luxuryEducation/vermeer-music-lesson.jpg"
            width={1280}
            height={1473}
            alt="A woman at a virginal, watched by a man"
            caption="Johannes Vermeer, The Music Lesson, c. 1662"
            href="https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_Lady_at_the_Virginal_with_a_Gentleman,_%27The_Music_Lesson%27_-_Google_Art_Project.jpg"
          />
          <p>
            {
              "One of the interesting things about becoming a reasonably proficient musician is that it affords you the opportunity to do all sorts of things which would, in many circumstances, make you a considerably worse musician. You can play some super complicated drum fill which you spent 6 months learning how to play, and if it's the wrong song, if it's the wrong genre, it can sound like garbage even if you played it \"technically\" perfectly. In almost every scenario like that, it probably would have been a much better musical decision to just hit the snare drum on 2 and 4."
            }
          </p>
          <p>
            {
              "I took a lot of pride in becoming a good drummer, in part because I loved how good music could sound when it was performed by good musicians. I wanted the band to sound good, I wanted the production to sound good, and I understood that becoming a more capable and discerning musician would allow me to make a better contribution to something I cared a great deal about."
            }
          </p>
          <p>
            {
              "So try this. Imagine trying to impart that particular set of values to somebody through a series of lessons on music theory. You could certainly explain to a kid why restraint is important in music. You could show them examples of drummers exercising restraint. But there's something particularly instructive about actually sitting on the kit, listening to other people in the room, and realizing that something you were doing was getting in the way of something really good and really beautiful that everybody else was doing. And that's just one of a very long list of things I've learned from other people, which doesn't really fall under the umbrella of \"conventional educational experience\"."
            }
          </p>
          <p>
            {
              "My parents taught me how to appreciate the physical presence of people who wouldn't always be around, how to appreciate nostalgia for its capacity to enrich your life without spending too much of life living in the past, how to organize my physical space and my communities and how to be a good family member. A considerable portion of what I learned about being a good husband now, I think I learned from observing my parents."
            }
          </p>
          <p>
            {
              "My sister taught me a lot about patience and kindness and strength in mutually beneficial communities and creativity. My wife has taught me quite a bit about empathy, about slowing down and really listening to somebody, and about the value of working through the hard times and appreciating both the highs and lows. My friends taught me to allow myself to be weird, to pursue creative things without concerning myself too much with what other people thought about them, and to appreciate the joy and discombobulation of DIY touring and traveling. And a number of people I've worked with have taught me things about recognizing what other people are good at and helping elevate them to realize their own potential."
            }
          </p>
          <p>
            {
              "In many of these cases, I don't think the people involved were particularly conscious of the fact that they were in that moment teaching me something. I was learning how to be a particular kind of person through the experience of simply being in relationships and being in community with other people."
            }
          </p>
          <p>
            {
              "I can imagine an AI system becoming amazingly good at teaching somebody how to play the drums. I can also imagine it giving somebody some fairly sophisticated advice about how to be a better husband. But a considerable amount of my education in both of those areas came from having to accommodate the needs, desires, and personalities of other human beings who existed independently of my desire to learn anything directly from them. And I think in the process of trying to build something together with these people and communities, I've had to develop certain qualities which I might not have independently identified as qualities worth developing."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"3. Learning what is worth appreciating"}
          </h3>
          <p>
            {
              "When I was a teenager, I spent a disgusting amount of time on this website, "
            }
            <Ext href="https://gospelchops.com/">{"Gospel Chops"}</Ext>
            {
              ". It exposed me to an extraordinary caliber of musicianship particularly amongst church musicians, and gave me some conception of what was possible behind the drum kit. But I also had my mentor Kurt and some of my early music teachers in school to help me develop an understanding of what I was watching."
            }
          </p>
          <p>
            {
              "Take any random video from Gospel Chops. There are probably a lot of people who could watch that same video and actually derive very different things from it. Somebody who has never played the drums might be impressed by, for example, how fast the drummer is playing. Somebody who's played the drums for 20 years might be considerably more impressed by some, let's say, super subtle thing that the drummer is doing in relation to what the bass player is doing. Part of what a good music teacher can give you is an understanding of what is actually worth paying attention to."
            }
          </p>
          <Painting
            src="/luxuryEducation/zoffany-tribuna.jpg"
            width={1280}
            height={1016}
            alt="Connoisseurs crowded around paintings and sculptures in the Uffizi"
            caption="Johann Zoffany, Tribuna of the Uffizi, 1772–1777"
            href="https://commons.wikimedia.org/wiki/File:Johan_Zoffany_-_Tribuna_of_the_Uffizi_-_Google_Art_Project.jpg"
          />
          <p>
            {
              "Let's say I had access to an LLM as a teenager and I could submit one of those Gospel Chops videos to it and ask it to explain what made the performance particularly good. I imagine it could give me a fairly comprehensive answer. It would probably identify some things that Kurt wouldn't have identified, and Kurt probably would identify some things that it wouldn't have identified."
            }
          </p>
          <p>
            {
              "But crucially, I actually knew Kurt. I had an understanding of the music that he liked and the music that he introduced me to, and I knew what he was capable of playing, and I knew the experiences that he had had as a musician. When he gave me his interpretation of something, I was being exposed to a particular human being's accumulated way of appreciating music. And that has educational value in itself, particularly when you have the opportunity to encounter a number of people with very different ways of appreciating the same thing, informed by their own years of learning and experience."
            }
          </p>
          <p>
            {"In the movie "}
            <em>{"School of Rock"}</em>
            {
              ", there's an offhand joke where Jack Black says something about taking the kids on a field trip to see an Enya concert. And I think there's actually something very interesting and amusing about considering from a legitimate educational standpoint what that experience might look like. Maybe some of the kids would have had their minds absolutely blown by Enya. Maybe others would think it was the most boring thing they'd ever had to sit through. But imagine that afterwards they had a music teacher who was particularly knowledgeable about that type of music, who could ask them some genuinely interesting questions about what they'd experienced and help them understand why they reacted to it in the ways that they did."
            }
          </p>
          <p>
            {
              "The kid who thought it was boring might either develop an appreciation for something about the performance that they hadn't noticed at the time, or they might come away with a more sophisticated understanding of why they thought it was boring because of their own experiences. Both of these, I could argue, are probably fairly good educational outcomes."
            }
          </p>
          <p>{"Recently something very similar happened to me."}</p>
          <p>
            {
              "A couple of years ago, if you would have suggested to me to spend a good portion of my weekend reading a newspaper cover to cover, I probably would have told you to go kick rocks. Just kidding. I probably would have told you that there were considerably more efficient ways of acquiring that information."
            }
          </p>
          <p>
            {
              "About a year and a half ago, my boss at AgentSmyth encouraged everybody at the company to read the Wall Street Journal in its entirety, cover to cover, every day (to speed-run financial/markets literacy). Now, I don't have enough time to do that, but I do get the Saturday paper, and somewhere between Saturday and Sunday, I almost always read the whole thing. And what's curious is that by the time I get around to reading it, I'm already familiar with a good portion of the news. I've already seen it on X or Instagram, but I've come to really enjoy spending a considerable amount of time reading different people's interpretations of things I previously only had a marginal understanding of."
            }
          </p>
          <p>
            {
              "I've also found it to be a useful exercise in training my attention and my patience, and having a better understanding of the world economy, financial markets, government, and various conflicts going on around the world has given me a much broader lens through which to examine my own ideas, biases, and ambitions. Had I asked an AI a couple years ago to devise the most efficient means of keeping me informed about current events, I suspect it would have given me some fairly good recommendations. But I also suspect I would have been fairly insistent that whatever it recommended shouldn't involve spending hours of my weekend reading a physical newspaper. I just didn't get at the time what I stood to gain from doing that."
            }
          </p>
          <p>
            {
              "And some of my interest in these things can also be attributed to the experience of being around people in my professional life who had much more sophisticated second and third order ideas around current events than I did. It made me realize how much of my own understanding of the world was pretty superficial."
            }
          </p>
          <p>
            {
              "I think one of the things I'd want an educator to do for my child is to introduce them to things they wouldn't independently choose to learn about. Especially when they're young, I'd want them to explore a fairly wide variety of things. I'd want them to at least try learning an instrument. I don't particularly care if they're bad at it or if they decide they don't like it. I'd want them to have spent enough time trying it that their opinion of it was based on some actual experience of doing it. The same goes for literature, ancient history, math, art, various other things which I think are worth having some exposure to."
            }
          </p>
          <Painting
            src="/luxuryEducation/wright-orrery.jpg"
            width={1280}
            height={947}
            alt="Children and adults lit by a lamp at the centre of an orrery"
            caption="Joseph Wright of Derby, A Philosopher Lecturing on the Orrery, c. 1766"
            href="https://commons.wikimedia.org/wiki/File:Joseph_Wright_of_Derby_-_Philosopher_giving_a_lecture_on_the_orrery_-_Google_Art_Project.jpg"
          />
          <p>
            {
              "As they get older and develop their own interests, I think I'd be inclined to organize a greater portion of their education around those interests. If my kid is, say, really into computers and has no interest in reading Dostoevsky, I don't think I'd make them read Dostoevsky, but I might try to find some interesting things for them to read about computers and some creative projects involving computers which would require them to do some fairly extensive reading."
            }
          </p>
          <p>
            {
              "There is a considerable amount of judgment involved in deciding when to accommodate a child's preferences and when to disregard them, and I don't think the decision is entirely separable from your own tastes and values as a parent. You're making decisions on behalf of another person based on your own conception of what an educated person ought to be."
            }
          </p>
          <p>
            {
              "An AI system could be very effective at helping my child learn something, but somebody still has to make decisions about what that something ought to be, particularly at an age when the child hasn't had enough experience of the world to make informed decisions about it themselves."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"4. What prestigious universities are selling"}
          </h3>
          <p>
            {"I've written previously about the idea that "}
            <Ext href="https://chriswillsflannery.vercel.app/post/accessIsExpensive">
              {"when creation gets cheap, access gets expensive"}
            </Ext>
            {
              ". I think something resembling this has been true of prestigious educational institutions for a very long time."
            }
          </p>
          <p>
            {
              "Consider 2 people, both 22 years old. The first has exceptional independent intellectual capabilities. They have a pretty good understanding of math, economics, technology, and the world in general. They're capable of learning complicated things relatively quickly. They're ambitious, and they have a fairly ordinary professional network."
            }
          </p>
          <p>
            {
              "The second is of above-average intelligence and has access to some of the most influential professional networks in society. They can get in the room with people who run major financial institutions, people who own and operate successful businesses, people who have substantial amounts of capital to allocate, and people who are in a position to introduce them to other people of that ilk."
            }
          </p>
          <p>
            {
              "Now here's the interesting question. If you could give your child one of these 2 advantages, knowing that they would have to acquire the other independently, which would you give them?"
            }
          </p>
          <IntelligenceVsAccess />
          <p>
            {
              "I find this to be an extraordinarily difficult question to answer, but I think given the choice, I'd probably have to choose the second (access to access itself)."
            }
          </p>
          <p>
            {
              "Part of my reasoning here is that I think highly exclusive professional networks are a rarer and less independently attainable resource. You can decide tomorrow that you want to develop a comprehensive understanding of corporate finance, and you can spend the next several years doing that, but you can't independently decide that you want to become a member of some of the most influential professional circles in New York. There are other people involved in that decision."
            }
          </p>
          <p>
            {
              "Of course, being exceptionally good at something might also open a lot of those doors for you, and you might find that by virtue of being exceptionally good at something, you don't particularly need to get into those circles in the first place. But there's also something to be said for the intellectual development that can occur as a consequence of having access to those people. Spending 3 years studying finance independently is a very different experience from spending 3 years working alongside people who are responsible for allocating billions of dollars."
            }
          </p>
          <p>
            {
              "There's some interesting empirical research on the economic benefits of attending elite universities. In a "
            }
            <Ext href="https://doi.org/10.1093/qje/qjaf050">
              {"study published in 2026"}
            </Ext>
            {
              ", economists Raj Chetty, David Deming, and John Friedman examined the outcomes of students attending Ivy Plus universities, that is, the Ivy League schools, MIT, Stanford, Duke, and the University of Chicago, relative to students attending flagship public universities. Using variation in admissions decisions amongst waitlisted applicants, they estimated that attending an Ivy Plus institution increased a student's chances of eventually reaching the top 1% of earners by about 50%. It nearly doubled their chances of attending an elite graduate school and nearly tripled their chances of working at a prestigious firm."
            }
          </p>
          <p>
            {
              "Interestingly, attending an Ivy Plus university rather than a flagship public university actually had a considerably smaller effect on average earnings than on the likelihood of becoming a top 1% earner."
            }
          </p>
          <IvyPlusEffects />
          <p>
            {
              "There are a number of things which can account for those differences. It could be the quality of the education, the reputation of the institution, the recruitment opportunities, the people the students meet, or some combination thereof. But it appears that the economic value of attending one of these institutions has a lot to do with access to particular parts of the economy. And that makes me particularly wary about the future of universities which don't provide exceptional access to those parts of the economy."
            }
          </p>
          <p>
            {
              "Imagine that the quality of instruction available through AI eventually surpasses the quality of instruction available at a fairly ordinary university. (I think, in many cases, it might.) I think a lot of parents are going to have a pretty tough time in figuring out whether it's worth spending $200,000 on a degree from that university. Now, if we're talking about MIT, it's a different story. MIT has spent a considerable amount of time establishing relationships with companies and research institutions, cultivating its reputation, and selecting the people who comprise its student body. Some of the things I'd be paying for in sending my kid there would be the other kids MIT had decided to admit."
            }
          </p>
          <p>
            {
              "My contention is that the universities best insulated from technological disruption will be the ones whose economic value was least dependent on the scarcity of educational material to begin with."
            }
          </p>
          <p>
            {
              "Now I do think it's important to distinguish between the economic advantages of being part of a particular community and the developmental advantages."
            }
          </p>
          <p>
            {
              "A kid growing up in a bougie country club might acquire some fairly useful professional connections, while another kid growing up playing in bands and participating in some local music community might acquire virtually no connections of that sort, but might derive a great deal more from those experiences in terms of their creative and personal development."
            }
          </p>
          <p>
            {
              "If I were to spend a quarter of a million dollars on my child's education, I'd want to have a comprehensive understanding of which of those sorts of benefits I was purchasing. And I think the ultimate willingness to spend that money would depend enormously on what is going on in the economy at that time."
            }
          </p>
          <p>
            {
              "Today, I think there's still a lot of room for talented, driven self-starters to do quite well for themselves without particularly prestigious credentials or connections. And absolutely, the internet has given those people some fairly remarkable means of acquiring access to people and opportunities which would previously have been inaccessible to them. And it's possible that AI can give them even more."
            }
          </p>
          <p>
            {
              "But if the number of people capable of producing, say, sophisticated software, conducting financial analysis, or doing other kinds of intellectually demanding work grows much faster than the number of desirable professional opportunities available to them, it seems to me a no-brainer that some of the other markers that employers use to distinguish between those people will become significantly more consequential."
            }
          </p>
          <p>
            {
              "And under those circumstances, I'd probably be disposed to spend considerably more money securing for my child the kinds of advantages that AI hasn't managed to democratize or commoditize."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"5. The $200-an-hour teacher"}
          </h3>
          <p>
            {
              "Imagine you are an exceptionally talented teacher in 2035. There is an AI system available to your students which can explain virtually any academic subject with more accuracy and patience than you can, and at a fraction of the cost. What could you offer a prospective student that would justify charging them $200 an hour?"
            }
          </p>
          <p>
            {"In a "}
            <Ext href="https://www.nature.com/articles/s41598-025-97652-6">
              {"2025 experiment"}
            </Ext>
            {
              " involving 194 undergraduate physics students at Harvard, researchers compared the effectiveness of a purpose-built AI tutor with that of an active-learning classroom. Over the lessons studied, the students using the AI tutor learned more in less time and reported greater engagement with the material."
            }
          </p>
          <p>
            {
              "I think there's an enormous amount of human potential which can be captured and realized with this sort of methodology, and if I was a teacher, I would be spending quite a bit of time trying to work out how best to incorporate it into the education I'm providing. But I would also be trying to develop a set of capabilities that would make me a particularly good person to guide someone through the experience of using it. For example, one of the things I think will be particularly useful in an educator is an understanding of how AI has changed the nature of the discipline they're teaching."
            }
          </p>
          <p>
            {
              "Look at software engineering. In software engineering, there was a time when it was important for a programmer to know how to manage memory manually. With the proliferation of higher-level programming languages, a lot of programmers no longer had to concern themselves with allocating and freeing memory themselves. But having some conceptual understanding of memory management remained useful for reasoning about the performance of the software they were writing. (This is more or less the breakpoint where I came into the enterprise software world. My first true programming language was JavaScript, where garbage collection is managed for you out of the box as a feature of the language.)"
            }
          </p>
          <p>
            {
              "I would argue that a good software engineering educator today needs to make a number of similar decisions about what to teach people. Which things do they still need to know how to do themselves? Which things do they need to understand conceptually? Which things can they safely delegate to the tools they're using? And how will the answers to those questions change over the next 5 years?"
            }
          </p>
          <p>
            {
              "I've also noticed in software engineering today that there's a lot of value in being a good generalist. If I have a reasonably good understanding of several different parts of a software system and access to AI tools which are capable of performing a considerable amount of the specialized work in each of those areas, I can do some incredibly ambitious things. And I think something similar is going to happen in education."
            }
          </p>
          <p>
            {
              "Maybe in 2035, the kind of tutor I would want to hire for my child would be somebody with a fairly broad education themselves, somebody who understands enough about math, literature, science, economics, and technology to recognize interesting connections between those things, and someone who is sufficiently proficient with AI to help my child explore any one of those disciplines in considerable depth."
            }
          </p>
          <p>
            {
              "I'd also want them to have done some interesting things in their own life. I think there would be a lot of value in having somebody who could take the things my child was learning about and help them understand how those things relate to actual human experiences. And I'd want them to be particularly good at identifying opportunities to expose them to people and ideas which they might not otherwise encounter."
            }
          </p>
          <p>
            {
              "Historically, the wealthiest families in society have employed private tutors whose responsibilities extended well beyond teaching a particular academic subject. They were, to varying degrees, responsible for the broader education of a particular child. And today, the availability of AI can make it possible for one person to assume an even more comprehensive role in a child's education than would have otherwise been feasible without necessarily needing to possess an extraordinary amount of specialized knowledge in every subject."
            }
          </p>
          <Painting
            src="/luxuryEducation/aristotle-alexander.jpg"
            width={870}
            height={696}
            alt="Aristotle tutoring the young Alexander"
            caption="Aristotle and his pupil, Alexander. After Charles Laplante, 1866"
            href="https://commons.wikimedia.org/wiki/File:Alexander_and_Aristotle.jpg"
          />
          <p>
            {
              "And there's an interesting economic question here about whether this sort of education becomes more or less expensive."
            }
          </p>
          <p>
            {
              "In the 1960s, economists William Baumol and William Bowen studied the economics of the performing arts. One of the observations associated with what came to be known as "
            }
            <Ext href="https://yalebooks.yale.edu/book/9780300198157/the-cost-disease/">
              {"Baumol's cost disease"}
            </Ext>
            {
              " is that it takes 4 musicians today the same time to perform a particular string quartet as it did 200 years ago. Meanwhile, in those 200 years, our ability to produce all sorts of other things has improved considerably. But if you want people to continue spending a substantial portion of their lives becoming good enough musicians to perform that piece of music, you still have to compensate them sufficiently for their time relative to what they could earn doing something else."
            }
          </p>
          <p>
            {
              "And there are many aspects of human education which have similar economic characteristics. There are only so many children with whom an exceptional human mentor can develop a sustained and meaningful relationship over the course of, say, a year."
            }
          </p>
          <p>
            {
              "On the other hand, if AI allows that mentor to spend considerably less time preparing lessons and grading assignments and explaining routine concepts, then maybe they can provide a much better education to the same number of children, or provide a good education to more children than they previously could."
            }
          </p>
          <p>
            {
              "Baumol himself argued that improvements in productivity elsewhere in the economy could allow us to continue affording labor-intensive services even as those services became relatively more expensive. So I think there is a case to be made that AI could make certain forms of human-intensive education more affordable, but I also think that there will be a substantial market amongst affluent families for the time of people who are exceptionally good at providing it."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"6. The education money cannot buy"}
          </h3>
          <p>
            {
              "So now imagine you're a parent with relatively little disposable income in 2035. You have access to a reasonably good public school and an exceptionally capable AI tutor for your child. What can you do to give them an education that rivals the education of a child whose parents are extraordinarily wealthy? I think it depends entirely on which aspects of their education you're trying to rival."
            }
          </p>
          <p>
            {
              "There are certain advantages that wealthy families since the beginning of time, probably till the end of time, will continue to be able to provide for their children, which I don't think an AI subscription will do anything to compensate for. There are people that they can get their children in front of, institutions that they can give their children access to, and opportunities they can afford to let their children pursue."
            }
          </p>
          <p>
            {
              "And although I think AI will give children from relatively poor backgrounds access to some educational resources which would have been unimaginable even to wealthy children a few decades ago, the people they'll be competing against in the economy are wealthy children who grew up with access to those exact same resources."
            }
          </p>
          <p>
            {
              "As automation reduces the need for human labor in certain parts of the economy, there will be some intense competition for the professional opportunities that remain. And in some of those circumstances, having access to the right people might be considerably more economically consequential than having access to an excellent AI tutor."
            }
          </p>
          <p>
            {
              "But there is one more aspect of a child's education over which I think parents have an enormous amount of agency. And I think it might even be the single most consequential thing in a child's educational development. It is that parents have a great responsibility to become good educators themselves."
            }
          </p>
          <Painting
            src="/luxuryEducation/millet-knitting-lesson.jpg"
            width={1280}
            height={1552}
            alt="A mother guiding her daughter's hands as she learns to knit"
            caption="Jean-François Millet, The Knitting Lesson, 1854"
            href="https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_Knitting_Lesson_-_06.2423_-_Museum_of_Fine_Arts.jpg"
          />
          <p>
            {
              "Think about it this way. If you have a child and you choose to be a present and active part of their life, there is a good chance that you will never have an opportunity to exert that degree of sustained influence over another human being for the rest of your life."
            }
          </p>
          <p>
            {
              "I've spent a considerable amount of time making things for the internet. I've made videos that hundreds of thousands of people have watched. I have written essays. I have spent time thinking about how to communicate ideas in ways that might have some meaningful effect on other people."
            }
          </p>
          <p>
            {
              "But at the end of the day, for a stranger on the internet, I might have a few minutes of their attention. If I'm particularly fortunate, I might have 20 minutes of it. Compare that to being a parent, where I have the opportunity to spend years having conversations with another person about virtually every aspect of the human experience. That person will be around to observe how I conduct myself when things aren't going particularly well, how I treat other people, how I manage money, what I do with my free time, and how I respond to encountering things which I don't understand. And a massive amount of their education will take place in the course of observing those things."
            }
          </p>
          <p>
            {
              "I think there is a great deal of value in deliberately preparing yourself for that responsibility."
            }
          </p>
          <p>
            {
              "If I want my child to develop an appreciation for music, it would probably be useful for me to have some interesting things to show them and some interesting things to say about those things. If I want them to develop a good understanding of money and the economy, I should probably develop a fairly good understanding of those things myself. And if I want them to know how to use AI without depriving themselves of the opportunity to develop their own intellectual capabilities, I should probably spend some time figuring out how to do that myself."
            }
          </p>
          <p>
            {
              "And if I want them to become the sort of person who spends some of their Saturday reading a book or a newspaper simply because they're interested in the world, I think there's a lot to be said for letting them grow up in a house where they kind of just passively absorb that by seeing somebody do it consistently."
            }
          </p>
          <p>
            {
              "None of this requires a particularly expensive education, although it does require time, and I recognize that having the time and energy to pursue these things is itself something of an economic privilege. But one of the things I find particularly exciting about AI is the opportunity it affords adults to address deficiencies in their own education. There are a great many things I didn't learn about when I was younger which I now have the means to learn about relatively inexpensively, and I expect that a considerable portion of the benefit that I derive from learning these things will eventually be passed on to my own children in ways I probably can't even anticipate today."
            }
          </p>
          <p>
            {
              "Shoot, in the future, if I have the opportunity to send my kid to an Ivy relatively inexpensively, yeah I'll probably do that. Who knows by that time whether it will even make economic sense to do so. But there are some decisions I can make about the quality of their education long before I have to make that particular decision. And a lot of them have to do with what I choose to do with my own education over the next several years."
            }
          </p>
        </article>
      </main>
    </>
  );
}
