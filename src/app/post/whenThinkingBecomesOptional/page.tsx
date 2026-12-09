import Image from "next/image";
import { HL } from "@/components/HorizontalLine";
import { Painting } from "@/components/essayFigures";
import {
  EntryLevelGap,
  LearningVsPerformance,
  PracticeVersusExam,
} from "@/components/thinkingOptionalGraphics";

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

export default function WhenThinkingBecomesOptional() {
  return (
    <>
      <main>
        <figure className="my-4">
          <Image
            src="/thinkingOptional/wright-air-pump.jpg"
            alt="A family watching a scientist demonstrate an air pump by candlelight"
            width={1920}
            height={1080}
            priority
            style={{ width: "100%", height: "auto" }}
          />
          <figcaption className="mt-2 text-sm text-neutral-500">
            <a
              href="https://commons.wikimedia.org/wiki/File:An_Experiment_on_a_Bird_in_an_Air_Pump_by_Joseph_Wright_of_Derby,_1768.jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Joseph Wright of Derby,{" "}
              <em>An Experiment on a Bird in the Air Pump</em>, 1768
            </a>
          </figcaption>
        </figure>
        <h1>{"When Thinking Becomes Optional"}</h1>
        <HL />
        <article>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"1. Learning to program"}
          </h3>
          <p>
            {
              "I got into enterprise software engineering in 2019, and my reasons for doing so were partly economic, although it's difficult for me now to disentangle those reasons from the others. I had spent a good portion of my younger years writing little scripts for MySpace and After Effects, designing show flyers and motion graphics, and making weird little websites for bands. I was fascinated by the internet and wanted to understand how it worked under the hood. I also knew that there was a relatively well-established path into a profession which paid extraordinarily well, and I felt at the time that I wasn't being challenged enough intellectually just doing web design and graphics and things of that ilk. I discovered Codecademy. I worked my way through some YouTube tutorials. I solved my first 2-sum algorithm problem, and I was absolutely hooked from there."
            }
          </p>
          <p>
            {
              "Software introduced me to an entire world of people who were working on what seemed like important, difficult problems and really enjoying themselves in the process. A lot of these people were also into the things I was into: Lovecraft, science fiction, synthesizers. For perhaps the first time in my adult life, I felt like I was surrounded by people considerably smarter than me in the areas I actually cared about, people who could push me to grow. For the next several years, on weekend nights when my friends were playing video games, I was often doing LeetCode problems or reading system design blogs or making technical explainer videos."
            }
          </p>
          <p>
            {
              "In 2020, being a programmer was an entire identity. People ascribed this style to themselves. They used it to shape their friend groups, their Friday nights, their t-shirts, their bumper stickers. You could spend hours on Reddit arguing with a complete stranger about the benefits of TypeScript over JavaScript, and there was a reasonably good chance that both of you were having fun doing it. There was a lot of intellectual pride in being a good coder, and I think we afforded particularly good programmers some intellectual credibility outside of computer science as well. If somebody had spent 6 months working through difficult algorithm problems, I'd have made a reasonably good bet that they could find their way around some other difficult subject as well."
            }
          </p>
          <Painting
            src="/thinkingOptional/eniac.jpg"
            width={1600}
            height={1098}
            alt="Two women programming the ENIAC computer by setting switches and cables"
            caption="Two of the ENIAC programmers preparing the computer for its public demonstration, 1946. U.S. Army photo"
            href="https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC_(full_resolution).jpg"
          />
          <p>
            {
              "Knowing how to program also gave you, in some sense, the keys to the kingdom. Almost anybody who wanted to do anything sufficiently interesting on the internet needed somebody with your knowledge."
            }
          </p>
          <p>
            {
              "It's now 2026, and I work at a financial technology startup where a product manager or financial services professional who would have been considered largely non-technical by software engineering standards in 2020 can now use an LLM to build much of the same software that I can. In some circumstances, they might even produce a better product by virtue of having spent considerably more time working in finance than I have. As a business owner, you'd have good reason to be excited about this. There is a whole class of people who have spent decades acquiring intimate knowledge of particular industries and who can now build things they previously had to explain, often quite laboriously, to a software engineer."
            }
          </p>
          <p>
            {
              "I wonder what I would have done with myself in 2019 had this been the state of things then. I probably wouldn't have spent nearly as much time learning to program, and given how much of my adult intellectual life can be traced in some way or another back to that decision, I imagine today I'd probably be quite a different person."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"2. The things we acquire along the way"}
          </h3>
          <p>
            {
              "Let's imagine that you are 16 years old and you decide you want to learn how to skateboard. Over the next few years, you spend hundreds of hours at skateparks. You develop friendships with people from families very different from your own. You fall a lot. You break a bone. Maybe you become considerably less afraid of falling. Maybe one of your trips to the hospital gives you some exposure to the world of medicine which you find unexpectedly interesting. You experience the extraordinary feeling of finally landing a trick you've been trying to land for 3 months."
            }
          </p>
          <Painting
            src="/thinkingOptional/bruegel-childrens-games.jpg"
            width={1600}
            height={1162}
            alt="A town square crowded with children playing dozens of different games"
            caption="Pieter Bruegel the Elder, Children’s Games, 1560"
            href="https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Children%E2%80%99s_Games_-_Google_Art_Project.jpg"
          />
          <p>
            {
              "Maybe you get a girlfriend, and perhaps one of the consequences of having a girlfriend at 16 is that you learn something about empathy and sacrifice, about how another family operates, about the sorts of things that make people feel loved a few years earlier than some of your peers do."
            }
          </p>
          <p>
            {
              "Now imagine that on the day you decided you wanted to learn how to skateboard, somebody had offered you the opportunity to instantaneously become an extraordinarily good skateboarder. Would you have taken it?"
            }
          </p>
          <p>
            {
              "At 16, I probably would have. I also would have missed out on a substantial number of the experiences I described above, most of which had very little to do with actually becoming a good skateboarder."
            }
          </p>
          <p>
            {
              "Of course, I could just as easily have used that time saved to pursue some other equally rewarding activity. There's no particular virtue in spending 3 months learning to land a kickflip when you could do it in 3 minutes. But in order to make a good decision here, it would be useful to have some understanding of what I was giving up, and at 16, I don't think I would have been equipped to do that."
            }
          </p>
          <p>
            {
              "I feel something very similar about the years I spent learning to program. There was a uniquely immersive intellectual experience associated with writing code manually. You could spend several hours working on a relatively simple program, or days trying to debug something which, in retrospect, was a fairly trivial problem. If you asked me what specific technical knowledge I acquired on any one of those occasions, I probably couldn't tell you. But having done that sort of thing for years, I've developed a capacity to sit with difficult and often frustrating problems for extended periods of time. I find that capacity useful in areas of my life which have absolutely nothing to do with computers."
            }
          </p>
          <p>
            {
              "I imagine a person who has spent 30 years cutting hair sees people's faces differently than I do. Someone who has spent 20 years working on cars probably hears things in the sound of an engine that I don't. And I'd be curious to know how much of what we ordinarily attribute to somebody's personality, their particular tastes, their habits of thought, and the sorts of things they notice about the world can be accounted for by the practical demands of whatever they have spent thousands of hours doing."
            }
          </p>
          <Painting
            src="/thinkingOptional/wright-blacksmiths-shop.jpg"
            width={1600}
            height={2040}
            alt="Blacksmiths working a glowing bar of iron at night while others look on"
            caption="Joseph Wright of Derby, The Blacksmith’s Shop, 1771"
            href="https://commons.wikimedia.org/wiki/File:Joseph_Wright_of_Derby_-_The_Blacksmith%27s_Shop_-_Google_Art_Project.jpg"
          />
          <p>
            {
              "I've previously written about how the acquisition of knowledge expands the number of associations your mind is capable of making. Every book you read, every piece of music hardware you disassemble and reassemble, every camera technique you learn gives you something with which to interpret an experience you haven't had yet. And you can't necessarily anticipate which of those things will be useful, or in what context they'll be useful at the time you're learning them."
            }
          </p>
          <p>
            {
              "It's perfectly conceivable that somebody who has never manually written a line of code will develop many of the same intellectual habits I developed through some entirely different pursuit. I'm interested, though, in the conditions under which that person would choose to undertake such a pursuit."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"3. The craftsman and the builder"}
          </h3>
          <p>
            {
              "I want to establish something here because I think it's quite easy to misinterpret this argument as a sort of nostalgic defense of an obsolete way of working. I think spending several hours manually debugging a JavaScript application in 2026 when an LLM can diagnose and resolve the issue in minutes is a massive waste of time. I have absolutely no desire to return to writing software the way I wrote it 6 years ago. There are an enormous number of interesting problems I'd rather spend my time working on today. And some of those problems are only within my reach today because I no longer need to concern myself with the minutiae of their implementation."
            }
          </p>
          <p>
            {
              "Consider 2 people designing and building software. One spent years learning about memory management, networking, databases, and the implementation details of various programming languages. The other, relatively unburdened by those considerations, spent those same years thinking about how to build businesses, how to identify problems in particular industries, how to coordinate people, and how to bring relatively ambitious ideas into existence. Both people have acquired useful knowledge. I suspect, though, that they also have quite different intuitions about time and scale."
            }
          </p>
          <p>
            {
              "The former might have a much better understanding of the constituent parts of a particular system, an appreciation for the various things that can go wrong within it, and an ability to independently diagnose those problems. The latter might have a considerably grander sense of what it's possible to accomplish in the course of a month, precisely because they haven't spent years coming to grips with how difficult all of those little constituent things are."
            }
          </p>
          <p>
            {
              "And that grander sense of scale has its own set of interesting second-order consequences. It will probably influence the sort of projects they undertake, the people they meet through those projects, what they consider to be a sufficiently ambitious idea, and perhaps even the way they think about their own lives. In that sense, I think the AI-native generation of software builders will have actually quite a bit to teach the rest of us."
            }
          </p>
          <p>
            {
              "There is, after all, a long history of humans developing increasingly sophisticated tools for doing things which previously required quite specialized knowledge. I can write a relatively complicated piece of software without having a particularly good understanding of, let's say, the electrical circuitry of the computer I'm writing it on. That fact didn't prevent me from developing the intellectual habits I've described."
            }
          </p>
          <Painting
            src="/thinkingOptional/jacquard-woven-portrait.jpg"
            width={1600}
            height={2416}
            alt="A portrait of Joseph Marie Jacquard woven in silk"
            caption="Portrait of Joseph Marie Jacquard, woven in silk on a Jacquard loom from punched cards, 1839"
            href="https://commons.wikimedia.org/wiki/File:Jacquard_Joseph_Marie_woven_silk.jpg"
          />
          <p>
            {
              "Somebody who learned to program several decades before me might look at the ease with which I acquired certain technical capabilities and feel similarly ambivalent about it."
            }
          </p>
          <p>{"So what makes AI different?"}</p>
          <p>
            {
              "Consider what happens when you're reading a difficult piece of philosophy and you encounter a passage you don't understand. You might reread the preceding page. You might look up the definition of a particular word. You might find a secondary text or take a walk and think about what the author was trying to communicate. You can now also take a picture of the page, send it to an LLM, and have an explanation tailored to your particular level of understanding in a matter of seconds."
            }
          </p>
          <p>
            {
              "You can do much the same thing when you encounter a difficult problem in mathematics, when you're trying to formulate an argument, when you're developing a business strategy, when you're trying to understand why somebody in your personal life behaves the way they do. The generality of this technology is extraordinary. A calculator was immensely useful to me when the impediment to my progress was the calculation of something. An LLM is useful to me when the impediment to my progress is the fact that I don't know what to think."
            }
          </p>
          <p>
            {
              "Even if you choose to pursue a subject which is fundamentally difficult and deep, the opportunity to circumvent many of its difficulties is available to you almost constantly."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {
              "4. Recognizing the wall (and choosing to stare into the abyss and chew glass)"
            }
          </h3>
          <p>
            {
              "One of the most important things the instructors at my coding bootcamp instilled in my cohort in 2019 was an appreciation for the experience of hitting a wall or a block. There would be some problem you were trying to solve, you'd try various approaches to solving it, none of them would work, and you'd find yourself at a point where you really didn't know what else you could possibly do. That was a particularly important moment in the learning process. The instructors wanted us to recognize it for what it was and to keep going."
            }
          </p>
          <Painting
            src="/thinkingOptional/durer-melencolia.jpg"
            width={1600}
            height={2026}
            alt="A winged figure sits brooding among unused tools of geometry and craft"
            caption="Albrecht Dürer, Melencolia I, 1514"
            href="https://commons.wikimedia.org/wiki/File:Melencolia_I_MET_DP815744.jpg"
          />
          <p>
            {
              "Educational psychologists have long distinguished between learning something and performing well at a task while you're learning it. In a "
            }
            <Ext href="https://doi.org/10.1177/1745691615569000">
              {"2015 review of the research"}
            </Ext>
            {
              ", Nicholas Soderstrom and Robert Bjork describe how certain changes to the way we practice can make us perform worse in the moment and retain more of what we've learned in the long run. Think about trying to recall something from memory versus rereading it in a textbook. The former might be considerably more frustrating, but it can be better for your memory of the material."
            }
          </p>
          <LearningVsPerformance />
          <p>
            {
              "I think there is a distinction between having the tenacity to push through a difficult intellectual problem and understanding why it's worth doing so. The latter is especially important because it allows you to make decisions about your own learning."
            }
          </p>
          <p>
            {
              "There are all sorts of things I've learned since then for which I haven't had an instructor telling me what to do. I'll encounter some idea in a book, for example, which conflicts with some other idea I've held for a long time, and I'll have to spend a considerable amount of time working out whether I've misunderstood the author, whether I've misunderstood my own position, or whether I actually need to change my mind about something. And it's often tempting to just put the book down."
            }
          </p>
          <p>
            {
              "And I think one of the reasons I'm willing to engage in that process at all is that I've had thousands of experiences in a seemingly unrelated discipline which have taught me something about what happens when you persevere through that kind of frustration."
            }
          </p>
          <p>
            {
              "The availability of AI provides a very attractive alternative at precisely those moments. There's a good chance I can describe my confusion to an LLM, and in a few seconds receive a very compelling explanation which incorporates whatever other relevant information I've provided it. And there are some circumstances in which I absolutely should do that. It might point out something I've missed which would otherwise have taken me several hours to discover. I might then spend those several hours exploring a much more interesting implication of that discovery."
            }
          </p>
          <p>
            {"There's a particularly good illustration of this in a "}
            <Ext href="https://doi.org/10.1073/pnas.2422633122">
              {"2025 experiment"}
            </Ext>
            {
              " involving nearly 1,000 high school math students. Those given access to a conventional GPT-4 chatbot scored 48% higher on practice problems than the students working without AI. When they subsequently sat for an exam without AI, they scored 17% lower than the students who'd never had it. A third group used a version of GPT-4 designed to give students hints instead of revealing solutions, and those students did about as well on the exam as the group working without AI. The researchers also found that students didn't generally recognize how copying the answers had affected their learning."
            }
          </p>
          <PracticeVersusExam />
          <p>
            {
              "But there are also circumstances in which I want to experience the process of having arrived at that explanation myself. I'm interested in developing my own capacity to make those sorts of connections, independently of my ability to obtain them from a machine. In writing this essay, for example, I've spent a considerable amount of time with a physical notebook, responding to questions about this subject. One of the things I've noticed is that some of my most interesting observations have come at the end of a page of fairly uninteresting ones. I didn't know what my position on something was when I started writing about it, and in some cases I didn't know what the most interesting question was until I'd spent some time trying to answer a different one."
            }
          </p>
          <p>
            {
              "An LLM has been extremely useful to me throughout this process. I've used it to challenge my ideas, identify contradictions in my reasoning, and suggest areas of further investigation. But in order for me to get much of that benefit, I first need to spend some time developing ideas of my own for it to challenge. And something I keep coming back to is that much of the reason I recognize the importance of that distinction is that I spent a good portion of my formative years in an intellectual environment where the opportunity to offload quite so much of my reasoning simply didn't exist."
            }
          </p>
          <p>
            {
              "So how do you instill that same appreciation in somebody for whom the option has always been available?"
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"5. Who pays for intellectual development?"}
          </h3>
          <p>
            {
              "For all the personal satisfaction I derived from becoming a software engineer, there was also a very clear economic incentive for me to spend time doing it. This matters because there are only so many hours in a week, and for most people, a considerable portion of those hours need to be allocated towards activities which allow them to earn a living. I was very fortunate in that the things I needed to do to become a more economically valuable person were largely the same things I wanted to do to become a more intellectually capable person, and for a good portion of my adult life, somebody was paying me to do them."
            }
          </p>
          <p>
            {
              "Imagine a company hiring a relatively inexperienced software engineer in 2020. Over the course of a few years, that person would write software, make some pretty serious mistakes, spend time being mentored by more experienced engineers, and develop a much more comprehensive understanding of how software systems work. The company got software out of the arrangement, and the employee got a salary and a substantial amount of technical expertise much of which they were then free to take to another company if they so wished."
            }
          </p>
          <p>
            {
              "Now imagine that a company can produce the same software to the same standard without the employee having to undergo nearly as much of that intellectual development. In a competitive corporate environment, I would be extremely wary of deliberately refusing to use state-of-the-art technology on the grounds that the old way of doing things was more beneficial to my personal development. It's rather difficult to justify that to somebody who has hired me to produce software and has a financial interest in the amount of time it takes me to produce it. Of course, the definition of efficiency here depends enormously on your time horizon."
            }
          </p>
          <p>
            {
              "If I'm able to delegate virtually all of the architectural thinking for a particular project to an LLM, get the software built in a fraction of the time, but am unable to adequately explain the system to my own team or to a client, there's a pretty good argument that I haven't done my job particularly well."
            }
          </p>
          <p>
            {
              "Similarly, I can imagine circumstances where taking a prospective customer out to dinner and spending 3 hours getting to know them is a much better use of time than using that same 3 hours to generate, let's say, 100 highly personalized sales emails. I might learn something about that client's industry which fundamentally changes my understanding of the product that we are building, and I might not have known what question to ask in order to obtain that information beforehand."
            }
          </p>
          <p>
            {
              "I think businesses will continue to have good reasons to hire people who have developed considerable intellectual capabilities."
            }
          </p>
          <p>
            {
              "But the specific activities through which these people acquired their capabilities may no longer make as much commercial sense to undertake. And if an employee needs to spend a substantial amount of time engaged in activities whose primary benefit is the development of their own mind, who bears the cost of that?"
            }
          </p>
          <p>
            {
              "Individual companies have an incentive to employ highly capable people. They don't necessarily have an equivalent incentive to produce them, especially if they can hire those people away from somebody else. This has always been true to some extent, but for many professions, the process of doing commercially valuable work has also been a reasonably effective means of acquiring the knowledge necessary to do more commercially valuable work. And I am curious to see what happens to the economics of professional development as that relationship weakens."
            }
          </p>
          <p>
            {"Economists Luis Garicano and Luis Rayo have actually "}
            <Ext href="https://cepr.org/publications/dp20634">
              {"developed a model of this problem"}
            </Ext>
            {
              ". In many professions, part of the economic justification for training somebody is that they can perform useful, relatively routine work while they learn. If AI can do that work, the viability of training a new generation of professionals may depend on how much more productive AI makes the experienced ones."
            }
          </p>
          <p>
            {
              "There are some early indications of changes in the labor market worth paying attention to here. In an "
            }
            <Ext href="https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/">
              {"August 2026 working paper"}
            </Ext>
            {
              ", Stanford researchers found that employment among US workers aged 22 to 25 in highly AI-exposed occupations was 19% below where it would have been had it grown at the same rate as employment among their peers in less-exposed occupations. They didn't find a comparable gap among experienced workers, and they were careful not to attribute the entire difference to AI. I wonder what the implications would be if this pattern persisted for another 5 or 10 years, given that many of the experienced people companies will need then are the inexperienced people they're hiring, or choosing not to hire, today."
            }
          </p>
          <EntryLevelGap />
          <p>
            {
              "Of course, AI may also make it much easier to train the people companies do hire. A "
            }
            <Ext href="https://doi.org/10.1093/qje/qjae044">
              {"2025 study of more than 5,000 customer support workers"}
            </Ext>
            {
              " found that AI assistance was particularly useful for inexperienced employees, and the researchers found evidence that some of the productivity gains persisted even when the AI system temporarily went offline."
            }
          </p>
          <p>
            {
              "And I'm also not particularly convinced by the idea that automation will eventually create a world of such extraordinary economic abundance that everybody will be free to pursue whatever intellectually demanding activities they find personally fulfilling. Perhaps that will happen, but I think there is a great deal of value in considering what these developments mean for human beings in a world that still looks, economically speaking, a lot like ours today."
            }
          </p>
          <p>
            {
              "People need to earn a living. Companies compete. Parents want their kids to have access to opportunities they themselves didn't have. Under those conditions, I expect we will have some rather difficult decisions to make about how much time and money we are willing to invest in the intellectual development of other human beings."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"6. The inheritance of intellectual ambition"}
          </h3>
          <p>
            {
              "One of the most compelling arguments for AI in education is that almost anybody with access to the internet can have something resembling a private tutor. Imagine growing up in a household where nobody particularly understands mathematics, developing an interest in the subject, and having access to a tool which can explain things to you at whatever level of understanding you happen to be at. You can ask the same question 15 different ways without feeling embarrassed about it. You can explore some obscure area of mathematics without necessarily having access to a teacher who specializes in it."
            }
          </p>
          <p>
            {"In fact, in a "}
            <Ext href="https://doi.org/10.1038/s41598-025-97652-6">
              {
                "2025 experiment involving 194 undergraduate physics students at Harvard"
              }
            </Ext>
            {
              ", students learned more in less time with a specially designed AI tutor than they did in an active-learning classroom, at least for the particular lessons the researchers tested."
            }
          </p>
          <p>
            {
              "I think there is a huge amount of human potential which can be realized through this technology. I also think two people who have access to precisely the same AI tutor could, over the course of several years, develop into extraordinarily different types of people. One might use it to help identify gaps in their understanding of a subject, obtain hints when they are struggling with something, and challenge arguments they've formulated independently. The other might use it to complete virtually every task for which some demonstration of their understanding was previously required."
            }
          </p>
          <p>
            {
              "The latter person may, for quite some time, have very little practical incentive to change their behavior. They might do well on their assignments, get good grades, and even perform adequately in a professional environment in which the quality of their outputs can be maintained through the use of AI."
            }
          </p>
          <p>
            {
              "To some extent, an educational institution could address this problem through the way it designs its curriculum and the tools it permits students to use. You could build an AI tutor which is extraordinarily good at giving students just enough information to allow them to make progress on their own, which gradually reduces the amount of assistance it provides them, and which requires them to periodically demonstrate their understanding independently."
            }
          </p>
          <p>
            {
              "But the student will also live in a world outside of that educational environment where other, considerably less demanding tools are available. I think there is a certain cultural disposition that will be particularly valuable in that world. It has something to do with understanding the importance of becoming an independently capable person, even when you're not being explicitly rewarded for it. And I expect that a substantial amount of that disposition will be imparted to people by their parents, teachers, friends, and mentors."
            }
          </p>
          <p>
            {
              "Think about the difference between growing up in a house where your parents read books, argue about ideas at the dinner table, take an active interest in what you're learning, and encourage you to understand things for yourself, versus growing up in a household where none of those things are particularly important."
            }
          </p>
          <Painting
            src="/thinkingOptional/chardin-young-schoolmistress.jpg"
            width={1280}
            height={1190}
            alt="A young woman teaching a small child to read"
            caption="Jean-Siméon Chardin, The Young Schoolmistress, c. 1737"
            href="https://commons.wikimedia.org/wiki/File:Chardin_-_The_Young_Schoolmistress,_about_1737.jpg"
          />
          <p>
            {
              "The French sociologist Pierre Bourdieu wrote in 1986 about something he called "
            }
            <Ext href="https://www.marxists.org/reference/subject/philosophy/works/fr/bourdieu-forms-capital.htm">
              {"embodied cultural capital"}
            </Ext>
            {
              ". You can give somebody a library full of books, but you can't give them the intellectual development associated with having spent 20 years reading those books. That requires an investment of their own time. Bourdieu was particularly interested in the advantages of children who grow up in households where that sort of investment is encouraged from an early age."
            }
          </p>
          <p>
            {
              "Historically, someone from the latter household could still discover a lucrative, intellectually demanding profession, enter a community organized around that profession, and develop many of those values through the process of pursuing a career."
            }
          </p>
          <p>
            {
              "I expect technological progress will continue, to some extent, to create new professions and industries which are intellectually demanding and economically valuable. Some people will find their way into those environments and undergo much of the same sort of development that I did, but I also expect that there will be a large number of people who may struggle to earn a living, may have confusion in knowing how best to pursue their interests, and may have varying success in actually accomplishing many of the practical things that they want to accomplish, because they haven't been able to develop quite so much independent intellectual capability."
            }
          </p>
          <p>
            {
              "Now, whether those people choose to develop this independent intellectual capability anyway may have a lot to do with the people who raised them, the institutions to which they have access, and the kinds of people with whom they surround themselves."
            }
          </p>
          <p>
            {
              "There is a possibility here that we will democratize access to the accumulated intellectual knowledge of humanity, while making the cultural advantages associated with growing up around intellectually ambitious people even more consequential than they already are. And if the parts of the economy which require exceptionally capable human minds do, as I suspect, become fewer and farther between, the families who have deliberately cultivated those kinds of minds across generations may have a considerable advantage in accessing them."
            }
          </p>
          <h3 className="text-yellow-500 text-lg mt-8 mb-4">
            {"7. Raising a child in 2035"}
          </h3>
          <p>
            {
              "I've been thinking quite a bit about what I would want the education of my own hypothetical child to look like in 2035. For one thing, I think I'd want them to develop a serious interest in some intellectually demanding pursuit which has real economic value."
            }
          </p>
          <p>
            {
              "It might be engineering, it might be mathematics, it might be science, medicine, perhaps some area of business. The precise subject is of secondary importance to me. I'd be interested in finding something that rewards rigorous thinking, requires substantial amounts of sustained effort, has a community of people who take the discipline seriously, and provides my child with some realistic opportunity to participate in the economy."
            }
          </p>
          <p>
            {
              "We live in a hypercompetitive world, and choosing not to participate in that competition comes with some fairly serious practical consequences. I want my child to have the freedom to pursue things which have absolutely no economic value, and one of the best ways I can think of to afford them that freedom is to ensure that they have some capabilities which do."
            }
          </p>
          <p>
            {
              "But I wouldn't be in a particular rush to have them understand complicated things at an earlier age than their peers. There are all sorts of important things going on during childhood that are difficult to account for in a conventional evaluation of intellectual development: playing with other children, making mistakes in social situations, being part of a team, figuring out how to occupy yourself when you're bored. I don't necessarily want to trade those experiences for an 8-year-old who has let's say, a remarkably sophisticated understanding of macroeconomics. (\"Here's my quant, do you notice anything different about him?\" \"Yeah, he's a literal child\")."
            }
          </p>
          <p>
            {
              "I would also want them to spend a considerable amount of time around people who are intellectually different than them, people who know things that they don't know, whose opinions sometimes frustrate them, who have pursued completely different things in their own lives, and who have some genuine personal interest in their development. And here I wonder what the future of human mentorship will look like."
            }
          </p>
          <p>
            {
              "For centuries, affluent families have paid considerable sums of money to have other human beings devote their time and attention to the education of their children. Private tutoring and mentorship will still have their own advantages in a world where much of the actual delivery of educational material can be performed by machines."
            }
          </p>
          <p>
            {
              "I could imagine a school which incorporates AI quite extensively in some parts of its curriculum, and deliberately excludes it from others. Perhaps there's an entire course devoted to learning how to use AI to evaluate your own reasoning, but the student is also required to spend substantial amounts of time formulating arguments independently. Perhaps some of the curriculum is imparted through highly personalized AI instruction, some of it in a classroom amongst peers, and some of it through one-to-one relationships with human mentors."
            }
          </p>
          <p>
            {
              "What I would care about is whether, over the course of their education, my child developed an appreciation for the experience of encountering something difficult, not knowing how to proceed, and subsequently working out how to proceed."
            }
          </p>
          <p>
            {
              "I would like them to have enough experiences of that kind that, as an adult, they can make an informed decision about which things in their lives are actually worth doing the long way. And I would fully expect many of those things to be different from the things I personally found worth doing the long way."
            }
          </p>
          <Painting
            src="/thinkingOptional/friedrich-wanderer.jpg"
            width={1600}
            height={2050}
            alt="A man standing on a rocky summit, looking out over a sea of fog"
            caption="Caspar David Friedrich, Wanderer above the Sea of Fog, c. 1817"
            href="https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg"
          />
          <p>
            {
              "It's possible that my own interest in intellectual development would have taken some entirely different form had I grown up with access to generative AI. I might have built some fairly ambitious piece of software as a teenager, or explored some area of science I couldn't otherwise have understood, or found my way into a profession that I didn't even know existed. But I'm also aware of how extraordinarily tempting it would have been, at various points in particularly my teenage years to use those technologies to avoid thinking about things I found difficult. I know this because I had a tendency to do it with the comparatively primitive technologies that were available to me. There are books like, I remember in particular The Odyssey, which I was assigned in school, which I read the SparkNotes for. I got the grade and promptly forgot everything I supposedly learned."
            }
          </p>
          <p>
            {
              "I don't know that I would have recognized at that age what I was depriving myself of."
            }
          </p>
          <p>
            {
              "And so I think one of the more important responsibilities of parents and educators over the coming decades will be to impart an appreciation for intellectual development to people who may encounter considerably fewer circumstances in which it is required of them."
            }
          </p>
          <p>
            {
              "I think back to myself in 2019 sitting at a computer solving algorithms on LeetCode and trying to work out how to graduate from small-time agency web design to real, like, big boy corporate world enterprise software engineering. I knew I wanted to make more money. I knew I wanted to build interesting things and be around people I admired. I didn't have a particularly well-formulated conception of the kind of person I wanted to become. Much of that came about in the process of pursuing those other things, and I'm grateful that the circumstances of my life made those ambitions so complementary."
            }
          </p>
          <p>
            {
              "I wonder how deliberately my children will have to pursue the things I had the good fortune of acquiring along the way."
            }
          </p>
        </article>
      </main>
    </>
  );
}
