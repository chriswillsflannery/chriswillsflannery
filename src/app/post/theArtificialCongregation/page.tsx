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

export default function TheArtificialCongregation() {
  return (
    <>
      <main>
        <figure className="my-4">
          <Image
            src="/theArtificialCongregation/hillsong-united-crowd.jpg"
            alt="A packed arena seen from the upper seats, the congregation standing under stage lights during a worship concert"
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
              Hillsong United at The Forum, Inglewood, California, 2014. Photo: Justin Higuchi, CC BY 2.0
            </a>
          </figcaption>
        </figure>
        <h1>{"The Artificial Congregation"}</h1>
        <p className="text-neutral-400">
          <em>
            {
              "On artificial intelligence, post-labor economics, and our need to matter to other people."
            }
          </em>
        </p>
        <HL />
        <article>
          <p>
            {`Suddenly, I'm 16 again. There's music in the background of my mind at all times. I'm eager to push buttons, to get in trouble, to figure out how the world works and how it doesn't. And one of my principal ambitions in life is to be good enough to play drums on Sunday morning at the evangelical church that I grew up in.`}
          </p>
          <p>
            {`Both of my parents are very involved in the church, so I'm usually there one or two nights a week in addition to Sunday. And the caliber of musicianship in the worship team is, in retrospect, a particularly fortunate circumstance of my upbringing. If you have an impression of what contemporary Christian music in a pseudo-megachurch sounds like and requires, then you know this is a pretty serious undertaking.`}
          </p>
          <p>
            {`Now imagine, beyond just the musicianship itself, being given the responsibility of then going and creating an atmosphere in which people can seriously contemplate the death and resurrection of Jesus.`}
          </p>
          <Painting
            src="/theArtificialCongregation/canyon-ridge-worship.jpg"
            width={1920}
            height={1280}
            alt="A worship band with singers, guitars, keys and a drummer on a purple-lit stage, the congregation in silhouette in the foreground"
            caption="Sunday service at Canyon Ridge Christian Church, Las Vegas, 2020. Photo: Noah Wulf, CC BY-SA 3.0"
            href="https://commons.wikimedia.org/wiki/File:Canyon_Ridge_Church_Sunday_Service_(2020-02-16)_-_5.jpg"
          />
          <p>
            {`Growing up, I had a number of friends and mentors and teachers who taught me, among other things, how to get my four limbs to operate independently of one another (and sometimes 5 if you include vocals) and what to do with all of that newfound independence when it came to improvisation. I spent an enormous amount of time thinking about how to get better at playing the drums, and honestly, I spent comparatively little time thinking about what the music was doing for the people who came to church on Sunday morning.`}
          </p>
          <p>
            {`Nowadays, I would describe myself as a `}
            <em>
              <Ext href="https://plato.stanford.edu/entries/divine-hiddenness/">
                {"nonresistant nonbeliever"}
              </Ext>
            </em>
            {`, which in some ways makes it tempting to go back and do some revisionist history on the subject of my motivations. I think it's sufficient to say that whatever my theological convictions, or lack thereof, were at the time, I was considerably more interested in what the worship process was doing for me than in what the result was doing for anybody else.`}
          </p>
          <p>
            {`I practiced, at least in part, in order to play well in church. And playing in church was in itself an extraordinarily useful form of practice. There were people considerably better than me at the thing I was most interested in getting good at, and I had occasion to play music with them in front of other people on a fairly regular basis. That did incredible things for my creativity, my social life, and, incidentally, my ego.`}
          </p>
          <p>
            {`I got to thinking about this recently while listening to Skye Jethani interview Walter Kim, who is the president of the National Association of Evangelicals, on `}
            <Ext href="https://www.youtube.com/watch?v=dTjwZA6OEno&t=3124s">
              {"an episode of "}
              <em>{"The Holy Post"}</em>
            </Ext>
            {` dealing in part with the adoption of AI by evangelical Christians. Somewhere along the way in thinking about the prospect of AI-generated worship music, something occurred to me.`}
          </p>
          <Video
            id="dTjwZA6OEno"
            start={3124}
            title="The Holy Post: Skye Jethani with Walter Kim"
            caption="The Holy Post: Skye Jethani in conversation with Walter Kim, president of the National Association of Evangelicals"
          />
          <p>
            {`I think that if I'd been given the chance to run an experiment, the congregation would have been considerably happier with an artificial drummer than I would have been with an artificial congregation.`}
          </p>

          <Section>{"A perfectly serviceable drummer"}</Section>
          <p>
            {`There are, of course, a few technical difficulties with this hypothetical experiment.`}
          </p>
          <p>
            {`For one thing, when I go out to watch a rock band perform live, if they don't have a drummer, it's a little unnerving. Compare this to something like a rapper performing with a DJ. They can have an entire symphony orchestra going on in the background, and it doesn't even occur to me to look around for the oboist. But if you take the drummer off the stage at a rock, country, blues, or gospel show, then, to my eye, the whole affair starts to veer into uncanny valley territory.`}
          </p>
          <p>
            {`Visually, there's a huge amount of energy communicated by somebody physically playing a real acoustic drum kit, and I suspect even people who couldn't tell you much about what the drummer was doing technically would still be sensitive to his absence.`}
          </p>
          <Painting
            src="/theArtificialCongregation/jay-weinberg-drums.jpg"
            width={1920}
            height={1280}
            alt="A long-haired, tattooed drummer mid-swing, stick raised high, sweat-soaked hair across his face"
            caption="Jay Weinberg, formerly of Slipknot, with Suicidal Tendencies at Save the Core, 2024. Photo: Stefan Brending (2eight), CC BY-SA 3.0 DE"
            href="https://commons.wikimedia.org/wiki/File:2024_Save_the_Core_-_Suicidal_Tendencies_-_Jay_Weinberg_-_by_2eight_-_9SC2265.jpg"
          />
          <p>
            {`So let's run the experiment. We spare no expense. We take a frontier AI model tuned to be an amazing drummer. We give it human skin. We make it sweat and have it exchange a little grin or glance with the bass player when the worship leader decides to go around again or someone hits a particularly interesting chromatic lick. Everybody in the congregation knows perfectly well that the drummer is artificial, and had you missed that announcement, you'd just go on thinking that he was somebody's kid.`}
          </p>
          <p>
            {`I imagine if you put it to a vote in the church congregation that I grew up in, the human musicians would win by a landslide. Some people would feel very strongly about the theological implications of having a machine lead worship. Others would have perfectly legitimate concerns about what in God's name the church was doing with their money. And I think a fair number of people who were otherwise indifferent would maybe feel some kind of social obligation to vote for the kid.`}
          </p>
          <p>
            {`But suppose the machine had been there for 15 years already by the time you joined the church. How far into the first song on your third Sunday would you get before you remembered there was something different about the drummer? My guess is you'd be pretty preoccupied with whatever it was that brought you to church that morning. And if you'd genuinely come with the intention of worshipping God, I might wager that, on average, you're probably paying very little attention to the drummer.`}
          </p>
          <p>
            {`There's a much less expensive version of this experiment that we could conduct right now with a pair of headphones.`}
          </p>
          <p>
            {`Imagine that there is a Christian songwriter who is in the process of trying to make sense of the death of his daughter, and he writes a song that gives you some measure of comfort in the aftermath of a similar type of tragedy. Let's say that you listen to this song for several years, and one day you discover that the biographical information you've picked up about the songwriter is total fiction. As it turns out, it's actually some atheist in New Jersey who generated the song with `}
            <Ext href="https://suno.com/">{"Suno"}</Ext>
            {`.`}
          </p>
          <p>
            {`I think a lot of people would be pretty put off by that idea, at least at first. It would certainly be difficult to imagine what to do with the several years of comfort that the song had provided.`}
          </p>
          <p>
            {`Now dispense with the fraud. This guy from New Jersey tells you up front how he made the song. You like it, the lyrics are theologically sound, and you find that singing along gives you the language to articulate something that you have been struggling to communicate in your own personal prayers. Whose religious experience is supposed to have been compromised by the fact that the guy from New Jersey didn't have one?`}
          </p>

          <Section>{"The indignity of being background music"}</Section>
          <p>
            {`A musician who goes by `}
            <Ext href="https://x.com/bashu_thanks">{"@bashu_thanks"}</Ext>
            {` recently described an experience he observed artists having, one discipline at a time, as generative AI became reasonably proficient at their respective crafts. He calls it the “Sex Doll Moment.”`}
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
                  alt={`Screenshot ${n} of 3 of a post by @bashu_thanks explaining the "Sex Doll Moment"`}
                  className="rounded-lg border border-neutral-800"
                  style={{ width: "100%", height: "auto" }}
                />
              ))}
            </div>
            <figcaption className="mt-2 text-center text-sm text-neutral-500">
              <a href="https://x.com/bashu_thanks" target="_blank" rel="noopener noreferrer">
                @bashu_thanks on X, December 19, 2026
              </a>
            </figcaption>
          </figure>
          <p>
            {`You can hear a piece of AI-generated music, and you might be pleasantly surprised by how good it sounds on first listen. You can think of any number of reasons why a person would ultimately find the experience of listening to it inadequate, and you wait for everybody else to arrive at approximately the same conclusion. And then it gradually dawns on you that a great many of these people just wanted something to put on in the background on their way to work.`}
          </p>
          <p>
            {`There's a particular indignity in having devoted the better part of your life to the development of an ability to communicate some nuanced aspect of the human experience, only to find that the average person on the receiving end really doesn't care. They were never thinking about music in that way. And they're probably just trying to make their drive through the Lincoln Tunnel a little more tolerable.`}
          </p>
          <p>{`Let's look at another example.`}</p>
          <p>
            {`I currently work in software engineering at a financial technology startup in New York, and a considerable portion of my professional life is now devoted to figuring out how to get machines to do things on my behalf that I spent years learning how to do myself. And as of the time of writing this piece, I quite like this arrangement. It gives me a wider variety of problems and solutions to think about, and, in general, it has opened up my time to focus on bigger-picture ideas.`}
          </p>
          <p>
            {`There are some software engineers who will tell you with a straight face that a piece of code can be beautiful.`}
          </p>
          <p>
            {`(Now, I totally understand the perspective that they are sharing, even though I do not share this same feeling myself. I don't believe personally that code can be beautiful in the same way that prose can, but I think this is largely a personal taste thing. I have written code that was DRY and performant and clever, even, but I never looked at the code itself and felt that the code, the actual sequence of characters, had beauty. To me, the beautiful thing about it was the end for which it was a means. I have derived great pleasure, for example, from getting a better score on a LeetCode solution. But for me, code more or less exists in binary terms. Does it pass a unit test or does it fail? In comparison, poetry and prose can elicit a breadth of nuanced responses.)`}
          </p>
          <p>
            {`For example, I can appreciate the ingenuity of a code solution. If you can get a Python script to run in 30 seconds when it used to take 20 minutes, I think getting 19.5 minutes of my life back is a beautiful thing.`}
          </p>
          <p>
            {`As far as the actual Python is concerned, once I've established with a reasonable degree of confidence that it does what I need it to do, that I can maintain it, and that it isn't going to do something chaotic or stupid under circumstances I hadn't accounted for, then I'm perfectly content to have a machine write it for me.`}
          </p>
          <p>
            {`To the guy interested in writing artisanal code snippets by hand, I'm that guy in the Lincoln Tunnel.`}
          </p>
          <Painting
            src="/theArtificialCongregation/hamilton-apollo-code.jpg"
            width={1280}
            height={1592}
            alt="Margaret Hamilton standing beside a stack of printed program listings as tall as she is"
            caption="Margaret Hamilton with listings of the Apollo guidance software written by her MIT team, 1969. Public domain"
            href="https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_-_restoration.jpg"
          />
          <p>
            {`My initial inclination in trying to explain why I feel so differently about music was to try and expand my argument about the existence of pass/fail criteria in software and try to apply it to the context of music. How do you write a test for a piece of music?`}
          </p>
          <p>{`Well, what do you want the music to do?`}</p>
          <p>
            {`Let's say you own a gym and you want to determine whether the music you play influences the duration of people's workouts. You could probably have a lot of fun with this. If you run a streaming service, you know with a degree of precision exactly how far into an artist's life's work I got before I decided I'd had enough. And if you're the worship leader at a church, one of the first things you're going to want to know about a prospective drummer is whether he can maintain a reasonably consistent tempo. I've seen people justifiably get turned down for worship teams. The rhythm section needs a certain threshold of professionalism in order to sustain quiet moments of spiritual intimacy and loud moments of joy.`}
          </p>
          <p>
            {`While I'm still attached to my personal distinction between music and code, I do recognize that, fundamentally, music under the hood is just math. I also recognize that I've been able to enjoy music from the perspective of a creator and software from the perspective of someone who economically and financially just needs the thing to work at the end of the day.`}
          </p>

          <Section>{"Life after labor"}</Section>
          <p>
            {`David Shapiro is a YouTube creator and author with whom I share some views on the general trajectory of AI. He makes a useful distinction between `}
            <Ext href="https://daveshap.substack.com/p/most-jobs-are-going-away">
              {"derived and essential demand"}
            </Ext>
            {` for human labor. If you have your heart set on seeing a particular actor in a film, the participation of that actor is part of what you are buying. Shapiro invites you to consider how much you know about the people who built your house.`}
          </p>
          <p>
            {`I think most of us who work in software have a reasonably good idea of which end of this particular spectrum we occupy. In `}
            <Ext href="https://www.youtube.com/watch?v=iS7RVanLacU&t=1283s">{"a recent video"}</Ext>
            {`, Shapiro directs some of his irritation with the defenders of wage labor at what he calls neo-Calvinism. In his telling, a secular society has managed to dispense with a good deal of the religious apparatus of Protestantism while retaining a curiously pious attitude towards the psychological benefits of having to work for a living.`}
          </p>
          <Video
            id="iS7RVanLacU"
            start={1283}
            title="David Shapiro on post-labor economics"
            caption="David Shapiro on neo-Calvinism and the defenders of wage labor"
          />
          <p>
            {`I feel sympathetic to this. If tomorrow morning we discovered a way to produce everything we currently consume with a tenth of the labor, I would be pretty suspicious of anybody whose first order of business was to figure out how to keep everyone occupied for the other 36 hours of the week.`}
          </p>
          <p>
            {`I also think that optimists have a pretty good answer to the objection that people need difficult things to do. For example, have you ever watched somebody learn to skateboard? Even with a perfectly serviceable means of getting from one end of the parking lot to the other, a teenager will voluntarily spend hours upon hours falling and getting hurt just trying to get the thing to flip in a particular way. I have a great deal of confidence in our human ingenuity in this department.`}
          </p>
          <Painting
            src="/theArtificialCongregation/kickflip.jpg"
            width={1280}
            height={1920}
            alt="A skateboarder in the air over a manhole cover, the board flipping beneath his feet"
            caption="A kickflip in Justin Herman Plaza, San Francisco, 2012. Photo: Almonroth, CC BY-SA 3.0"
            href="https://commons.wikimedia.org/wiki/File:Skateboarding_kickflip_2.jpg"
          />
          <p>
            {`Around the same time that I watched Shapiro's video, I also came across `}
            <Ext href="https://x.com/TheChiefNerd/status/2134319361548484791">
              {"this clip of Andrew Garfield"}
            </Ext>
            {` talking to David Marchese of `}
            <em>{"The New York Times"}</em>
            {` about the circumstances under which he finds himself struggling to find meaning in his life. As it turns out, it seems to be when things are going a little too well.`}
          </p>
          <p>
            {`The clip was being circulated as a particularly devastating indictment of universal basic income, and what stuck out to me from `}
            <Ext href="https://podparley.com/Episode/Details/andrew-garfield-feels-it-all-including-in-this-interview-18f2bde919ad1513-9ae02f">
              {"the interview"}
            </Ext>
            {` was his description of the desire to give something of ourselves, including the wounded parts, to the communities in which we live. He follows this up with an observation about the sort of creatures we are.`}
          </p>
          <Quote>{"“We are meaning-making machines.”"}</Quote>
          <p>{`He catches himself almost immediately.`}</p>
          <Quote>{"“We are meaning-making creatures. Sorry, machines was a Freudian slip.”"}</Quote>
          <p>
            {`I think Garfield and Shapiro could probably come to an agreement about how much of the human spirit is liable to atrophy with the automation of jobs. I'm less confident that they would agree on the psychological consequences of automating mathematics, medicine, etc.`}
          </p>
          <p>
            {`Where I run into some difficulty with the more utopian accounts of life after labor is in the fairly predictable inventory of things we are all going to be doing with our newfound leisure. Sure, we're going to be writing books and making music and pursuing our intellectual curiosities. I fully intend to do all 3. But who's going to be reading all these books?`}
          </p>
          <p>
            {`Presumably, some of the same people who now have the time to write them. And maybe this is all going to work out splendidly. Maybe we're actually on the precipice of some renaissance in amateur musicianship and recreational math and community theater and long-winded philosophical disagreements between people who can now afford to stay up all night and don't have to get up at 6:00 the following morning to go to work. I hope so. Sounds awesome. But being relieved of the economic necessity of working only tells us about the availability of our time. It's not necessarily a guarantee of anyone else's willingness to spend their time on you.`}
          </p>

          <Section>{"The artificial congregation"}</Section>
          <p>
            {`At 16, I would have been perfectly content to practice along to an AI-generated backing track in my bedroom, but I think I would have been much less enthusiastic about the prospect had I understood that this was as far as the arrangement was ever going to go.`}
          </p>
          <p>
            {`Give me the elaborate technological accommodations we afforded the congregation earlier. Fill the sanctuary with several hundred artificial people. Give them some variety in their responses to the music. A few of them have their hands in the air. Somebody's crying. One of the older women brought a tambourine. There's a guy in the back looking at his phone. For the sake of realism, maybe even have a couple of them come up to me after the service and tell me the drums are too loud. The first time would be very interesting.`}
          </p>
          <p>
            {`By the second Sunday, I think I'd have some pressing questions about the availability of a real human bass player. He and I could dispense with the entire congregation and just go down to somebody's basement and jam and have a good time. Sure, I can get by without an audience, and I have no particular objection to the use of artificial musicians in certain scenarios either. I've just told you I would happily spend hours playing along to one for practice. But what I would have a difficult time doing without indefinitely is the possibility that something I played might give somebody else an idea.`}
          </p>
          <p>
            {`Suppose we're jamming and I displace the snare by an eighth note. Then the bass player picks up on it and the next time around plays something that causes me to hear the thing I just played a little bit differently. And I want to go around again and see what happens if I leave the snare out altogether. You could interrupt us at this point to ask how the song is coming along, and you might actually discover that neither of us really had any intention of writing one. I feel similarly about writing.`}
          </p>
          <Painting
            src="/theArtificialCongregation/drummer-bass-amp.jpg"
            width={1920}
            height={1280}
            alt="A bearded drummer in glasses playing a small kit outdoors, a bass amp beside him"
            caption="A drummer next to a bass amp, North River District, San Antonio, 2015. Photo: Nan Palmero, CC BY 2.0"
            href="https://commons.wikimedia.org/wiki/File:Bearded_Man_Playing_Drums_-_North_River_District,_San_Antonio,_Texas_(2015-03-22_by_Nan_Palmero).jpg"
          />
          <p>
            {`Recently, I spent about a month working on a new essay, and I was asked to consider 3 possible outcomes for the piece. In the first, 5,000 people read it, hundreds praise it, and a handful tell me I've fundamentally changed their perspective on the subject. In the second, 5,000 people read it, hundreds disagree, and several even go to the trouble of publishing detailed explanations of why I'm wrong. In the third, 14 people read it and I never hear from any of them.`}
          </p>
          <p>
            {`Genuinely, I'm undecided between the first 2. I think I might actually prefer the second. Part of the appeal of committing a strong opinion to paper is that somebody might come along with an objection that's sufficiently good that I get to spend the following Saturday reading about something I didn't know existed on Friday. There's a very particular pleasure in finding out what happens to an idea once you've relinquished some control over it.`}
          </p>
          <p>
            {`Radio silence is a horrible feeling. I've recently started publishing video essays on a YouTube channel where, several years ago, I made videos explaining how software systems work. Some of these videos got tens of thousands of views. When I checked in on `}
            <Ext href="https://youtu.be/gf-TkqUTatI">{"one of my first attempts at the new material"}</Ext>
            {`, it had somewhere in the neighborhood of 200 views and 2 likes. It's very easy from this vantage point to develop some kind of elaborate philosophical position on the value of a thoughtful disagreement, but to be honest, I would have been pretty happy with a couple more likes.`}
          </p>
          <p>
            {`Incidentally, these three hypothetical outcomes weren't actually proposed to me by a human. They were proposed to me by my good buddy Astra 6.3 Medium. Astra raised the objection about my rather liberal application of aesthetic criteria to music and my refusal to extend the same courtesy to code. I gave it a detailed account of my experiences playing drums in church, and it spent a considerable amount of time interrogating me about my motivations with the sort of persistence I think I might find irritating in a friend. The clanker has been an extraordinarily useful interlocutor.`}
          </p>
          <p>
            {`Now, if you are waiting for me to explain some kind of qualitative deficiency in the responses I got, I'm afraid I have bad news. This essay is, in my estimation, far more interesting for my having had that conversation. That being said, I'd still feel pretty disappointed if ChatGPT were the only one to actually read these words. Why?`}
          </p>
          <Painting
            src="/theArtificialCongregation/fragonard-young-girl-reading.jpg"
            width={1280}
            height={1609}
            alt="A young woman in a yellow dress, seated in profile against a cushion, absorbed in a small book"
            caption="Jean-Honoré Fragonard, Young Girl Reading, c. 1769. National Gallery of Art, CC0"
            href="https://commons.wikimedia.org/wiki/File:Jean_Honor%C3%A9_Fragonard,_Young_Girl_Reading,_c._1769,_NGA_46303.jpg"
          />
          <p>
            {`I think part of what I value about human attention is what it costs us. We have a finite number of days. The fact that you could have spent this one doing any number of things that have absolutely nothing to do with me, and yet you elected to spend some portion of it here, tells me something about the relative merits of what I've written that I have yet to figure out how to extract from a language model.`}
          </p>
          <p>
            {`And even that explanation in itself feels incomplete. If I paid you $100 to read this, you would have surrendered precisely the same portion of your life, but I would, at the end of it, be substantially less impressed with myself. Why?`}
          </p>
          <Painting
            src="/theArtificialCongregation/coorte-vanitas.jpg"
            width={1280}
            height={1590}
            alt="A skull and an hourglass on a stone ledge against a dark background"
            caption="Adriaen Coorte, Vanitas Still Life with Skull and Hourglass, 1686. Public domain"
            href="https://commons.wikimedia.org/wiki/File:Adriaen_Coorte_-_Vanitas_Still_Life_with_skull_and_hourglass.jpg"
          />
          <p>
            {`What I really want to know is whether at some point in the last few minutes you thought of somebody you'd like to send this to, or whether you remembered something that happened to you at 16, or whether maybe you're just trying to skim through the rest of this waiting for me to wrap this up because you figured out 6 paragraphs ago where my argument falls apart and maybe you want a word.`}
          </p>
          <p>
            {`There's a peculiar asymmetry in the application of Shapiro's distinction here. Your demand for a human being to supply you with something interesting to read on a given day might very well be derived, whereas my demand for a human being on your end of the arrangement is, I'm afraid, nearly essential.`}
          </p>

          <Section>{"What is a church for?"}</Section>
          <p>
            {`There's an obvious problem with trying to extrapolate from the neuroses of a guy who checks his YouTube analytics to the future psychological welfare of the species. Suppose we live in a world where nobody reads my essays. Presumably, my wife could still find some use for me. (Guys, that was a joke. Please clap.) And I suspect there are a great many people for whom the prospect of spending the rest of their lives tending a garden in relative obscurity sounds perfectly splendid.`}
          </p>
          <p>
            {`I do wonder, though, how many of us have had the occasion to figure out which of our ostensibly solitary pursuits in reality depend for their continued appeal on an elaborate network of social arrangements outside our control.`}
          </p>
          <p>{`Consider one last variant of the church experiment.`}</p>
          <p>
            {`Our artificial drummer has now been playing every Sunday for 15 years. Everybody's happy with him. One day, a 16-year-old boy approaches the worship leader. He's been taking lessons for 3 years. He's reasonably competent. He can keep a beat, and he'd like a shot at playing on Sunday mornings. You're the worship leader. What do you tell him?`}
          </p>
          <p>
            {`I'd give the kid a shot. Obviously, I'd want to hear him play first. If he can't keep time, I'd be happy to tell him to go home and practice some more. And that part is much easier to sell to a teenager if there's some reasonable prospect of a different answer in 6 months.`}
          </p>
          <p>
            {`Now imagine a 22-year-old software engineer approaches me at the company I work for. He'd like an opportunity to contribute to a codebase that, for the purpose of this exercise, a handful of us can already maintain much more efficiently with agents than we could with his assistance.`}
          </p>
          <p>
            {`In 2027, I'd have a difficult time trying to make a case for hiring him. If he displayed an unusual aptitude for both software engineering and capital markets and was also prepared to really grind and knew what that entails, I could probably start to put together a convincing economic argument for taking him on.`}
          </p>
          <p>
            {`I imagine the worship leader would have been really satisfied to learn that I, too, would have been willing to grind and practice and work hard for my spot. And I think that worship leader could have arrived at a decision without having to take a stance on my future potential economic productivity.`}
          </p>
          <p>
            {`I think it would be a mistake to somehow try to shame the software company into behaving like a church. This particular company I work at is a for-profit business that exists to help people in financial markets do their jobs better and make money in the process. I would personally be pretty irritated if the people who cut my paycheck lost sight of either of those objectives. But somehow there's also a part of me that feels like I would be irritated if I found out that the church had decided to turn the kid away after doing a rigorous economic comparative analysis of the two drummers. That just somehow wouldn't sit well. Why?`}
          </p>
          <Painting
            src="/theArtificialCongregation/manet-fifer.jpg"
            width={1280}
            height={2184}
            alt="A boy in a military band uniform with red trousers stands against a plain grey background, playing a fife"
            caption="Édouard Manet, The Fifer, 1866. Musée d'Orsay. Public domain"
            href="https://commons.wikimedia.org/wiki/File:Manet,_Edouard_-_Young_Flautist,_or_The_Fifer,_1866_(2).jpg"
          />
          <p>
            {`By 32, I've acquired enough experience playing the drums to have a pretty good idea of how much preparation is required for everybody involved to have a good time. A fair amount of what I practiced so diligently at 16 is also available to me now by way of muscle memory, and these days I care less about being incredible at the drums, and I care far more about just generally good vibes.`}
          </p>
          <p>
            {`When I was 16, I wanted an excuse to spend an inordinate amount of time getting good at something. Incidentally, the people who gave me that excuse might have had an entirely different reason for showing up on Sunday. Nobody had to solicit volunteers to come sit in an auditorium for an hour every week to encourage little Chris Flannery in the stalwart pursuit of his musical ambitions. I think attendance would have been abysmal.`}
          </p>
          <Painting
            src="/theArtificialCongregation/empty-pews.jpg"
            width={1920}
            height={1388}
            alt="Low view along dark wooden pews in a nearly empty church, a Christmas tree lit near the altar"
            caption="Empty pews, 2025. Photo: BogTar201213, CC BY-SA 4.0"
            href="https://commons.wikimedia.org/wiki/File:There_are_no_believers_in_the_church.jpg"
          />
          <p>
            {`It occurs to me now that in the sort of post-labor economy Shapiro anticipates, institutions like churches might become more valuable. As the economic incentives to accommodate human participation diminish, we might find ourselves increasingly dependent on institutions for which human participation was the point of the exercise to begin with. And I appreciate the irony of arriving at this conclusion as somebody who, in the intervening 16 years, has dispensed with considerably more of Protestantism than just the work ethic.`}
          </p>
          <p>
            {`Historically, we've been the beneficiaries of a convenient coincidence. A great many of the activities that provided people with a sense of responsibility, competence, and belonging also happened to be activities that somebody had an economic incentive to pay them to perform. I don't think it's controversial to suggest that we ought to be delighted at the prospect of no longer having to work for a living, but I'm less certain that we've given adequate consideration to how we're going to replace some of the more desirable incidental consequences of that arrangement.`}
          </p>
          <p>
            {`If every software company in Manhattan comes to roughly the same conclusion about the 22-year-old, I don't particularly want to spend public money preserving his opportunity to write Python. But I would be curious to see where, in the ordinary course of going about his life, he's going to run into a group of adults who are sufficiently invested in his getting good at something that they would give him the key to a building and be genuinely inconvenienced if he doesn't show up on Thursday night.`}
          </p>
          <p>
            {`For that matter, suppose he starts a band. (I hope he does. Touring the country taught me an enormous amount about the world.) Having played in a number of bands outside of church, I can tell you that getting a group of people to show up somewhere at a predetermined time to listen to your music is a much more difficult undertaking than you might imagine. One of the great luxuries afforded to me as a church musician, which I certainly didn't appreciate fully at the time, was that somebody else had already done the work and gone to the trouble of assembling an audience, and they'd been doing it every Sunday for the better part of 2,000 years.`}
          </p>
          <p>
            {`I think about this when I hear people talk about all of the wonderful and amazing creative things we'll be free to do once we've relieved ourselves of the economic necessity of doing them. It's a relatively straightforward exercise to imagine how one might spend the 40 hours a week they just got back. Personally, I could have half a dozen songs in mind, a bass player picked out, and an ambitious rehearsal schedule drawn up for the two of us before it even occurs to me that the bass player might have plans of his own. In fact, he's calling me right now.`}
          </p>
          <p>
            <em>{"ring ring"}</em>
          </p>
          <p>
            {`“Chris, I figured out what I'm going to do with the forty hours a week I'll get back. I'm going to write essays and turn them into YouTube videos.”`}
          </p>
          <p>{`“Oh, dude, right on. That's sick.”`}</p>
          <p>
            {`“Yeah. Actually, do you have a few minutes? I'd love to get your thoughts on something I've been working on.”`}
          </p>
        </article>
      </main>
    </>
  );
}
