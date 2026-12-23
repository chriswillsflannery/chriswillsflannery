import { Twitter } from "lucide-react";
import { Linkedin } from "lucide-react";
import Link from "next/link";
import { PostTabs } from "@/components/PostTabs";

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white font-mono p-4">
      <header className="mb-8">
        <nav className="flex justify-end space-x-2 mb-6">
          <Link href="/esp">Ponte mosca pe 🇵🇪</Link>
        </nav>
        <div className="h-2 bg-gray-800 rounded-full" />
      </header>
      <main className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">{`Hello There.`}</h1>

        <PostTabs
          tabs={[
            {
              key: "technical",
              label: "Technical",
              content: (
                <ul className="list-disc pl-5 space-y-2">
                  <ListItem
                    href="https://lab.agentsmyth.com/notes/engineering-2-where-the-model-stops"
                    subItems={[
                      {
                        href: "https://lab.agentsmyth.com/methodology/generative-ui-v1",
                        children: (
                          <>
                            <span className="text-gray-500">Part 2:</span> What the
                            model may decide
                          </>
                        ),
                      },
                      {
                        href: "https://lab.agentsmyth.com/methodology/generative-ui-v1-worked-examples",
                        children: (
                          <>
                            <span className="text-gray-500">Part 3:</span> What the
                            screen shows, and who wrote it
                          </>
                        ),
                      },
                    ]}
                  >
                    <span className="text-gray-500">Nov 23, 2026:</span>{" "}
                    Where the <span className="text-yellow-200">Model</span> Stops{" "}
                    <span className="text-gray-500">(3 parts)</span>
                  </ListItem>
                  <ListItem href="./post/instinctIntent">
                    <span className="text-gray-500">Oct 20, 2026:</span>{" "}
                    Why <span className="text-yellow-200">Instinct</span> Is Worth as Much as Snap
                  </ListItem>
                  <ListItem href="./post/accessIsExpensive">
                    <span className="text-gray-500">Oct 15, 2026:</span>{" "}
                    When Creation Gets Cheap, <span className="text-yellow-200">Access</span> Gets
                    Expensive
                  </ListItem>
                  <ListItem href="./post/forwardDeployed">
                    <span className="text-gray-500">Oct 1, 2026:</span>{" "}
                    Why Everyone Is Hiring <span className="text-yellow-200">Forward-Deployed</span>{" "}
                    Engineers
                  </ListItem>
                  <ListItem href="./post/generativeUI">
                    <span className="text-gray-500">Apr 11, 2026:</span>{" "}
                    Why <span className="text-yellow-200">Generative UI</span> Isn&apos;t Ubiquitous
                  </ListItem>
                  <ListItem href="./post/thereIsNoMoat">
                    <span className="text-gray-500">Mar 22, 2025:</span>{" "}
                    There Is No <span className="text-yellow-200">Moat!</span>
                  </ListItem>
                  <ListItem href="./post/problemRLHF">
                    <span className="text-gray-500">Feb 17, 2025:</span>{" "}
                    One BIG problem with RLHF/Human Labeling
                  </ListItem>
                  <ListItem href="./post/subtitler">
                    <span className="text-gray-500">Feb 11, 2025:</span>{" "}
                    Auto-subtitler and Universal Speech{" "}
                    <span className="text-yellow-200">Model</span>
                  </ListItem>
                  <ListItem href="https://youtu.be/7i37SSc14Dg?si=FMSfpUUihhNpIB5D">
                    <span className="text-gray-500">Feb 17, 2025:</span>{" "}
                    [YT]: Everything is an AI Agent... or is it?
                  </ListItem>
                  <ListItem href="./post/whyIsJavascriptSingleThreaded">
                    <span className="text-gray-500">Feb 12, 2025:</span>{" "}
                    Why is JavaScript single threaded? (Go is multi-threaded)
                  </ListItem>
                  <ListItem href="https://www.youtube.com/watch?v=5dmiGyppRGw">
                    <span className="text-gray-500">Feb 17, 2025:</span>{" "}
                    [YT]: Game-Based Eval of ChatGPT o1-preview | Strawberry | Q*
                  </ListItem>
                </ul>
              ),
            },
            {
              key: "non-technical",
              label: "Non-technical",
              content: (
                <ul className="list-disc pl-5 space-y-2">
                  <ListItem href="./post/theArtificialCongregation">
                    <span className="text-gray-500">Dec 25, 2026:</span>{" "}
                    The Artificial <span className="text-yellow-200">Congregation</span>
                  </ListItem>
                  <ListItem href="./post/whereIsYourGod">
                    <span className="text-gray-500">Dec 20, 2026:</span>{" "}
                    Where is your <span className="text-yellow-200">God</span>?
                  </ListItem>
                  <ListItem href="./post/willHumanEducationBecomeALuxuryGood">
                    <span className="text-gray-500">Dec 9, 2026:</span>{" "}
                    Will Human Education Become a <span className="text-yellow-200">Luxury</span> Good?
                  </ListItem>
                  <ListItem href="./post/whenThinkingBecomesOptional">
                    <span className="text-gray-500">Dec 6, 2026:</span>{" "}
                    When <span className="text-yellow-200">Thinking</span> Becomes Optional
                  </ListItem>
                  <ListItem href="./post/adviceAt18">
                    <span className="text-gray-500">Dec 4, 2026:</span>{" "}
                    Practical <span className="text-yellow-200">advice</span> for myself at 18
                  </ListItem>
                  <ListItem href="./post/churchShapedHole">
                    <span className="text-gray-500">Aug 11, 2026:</span>{" "}
                    A <span className="text-yellow-200">Church</span> Shaped Hole
                  </ListItem>
                  <ListItem href="./post/techInversion">
                    <span className="text-gray-500">Jul 17, 2026:</span>{" "}
                    Tech <span className="text-yellow-200">inversion</span> and no-grad-left-behind
                  </ListItem>
                  <ListItem href="./post/whatIsYourMission">
                    <span className="text-gray-500">Jul 6, 2026:</span>{" "}
                    What Is Your <span className="text-yellow-200">Mission</span>?
                  </ListItem>
                  <ListItem href="./post/allegiance">
                    <span className="text-gray-500">Jun 20, 2026:</span>{" "}
                    To Whom Does Your <span className="text-yellow-200">Allegiance</span> Lie?
                  </ListItem>
                  <ListItem href="./post/thoughtLeadershipVsAccomplishment">
                    <span className="text-gray-500">Jun 10, 2026:</span>{" "}
                    <span className="text-yellow-200">Thought leadership</span> and accomplishment are not
                    the same thing
                  </ListItem>
                  <ListItem href="./post/peptidesSupplyChains">
                    <span className="text-gray-500">May 23, 2026:</span>{" "}
                    <span className="text-yellow-200">Peptides</span>, supply chains &amp; Altered Carbon
                  </ListItem>
                  <ListItem href="./post/inspirations">
                    <span className="text-gray-500">Mar 8, 2025:</span>{" "}
                    I owe my love of programming to these things
                  </ListItem>
                  <ListItem href="https://www.youtube.com/watch?v=_y77s1gH0Eg">
                    <span className="text-gray-500">Feb 17, 2025:</span>{" "}
                    [YT]: I no longer welcome AI replacing me, I fear it
                  </ListItem>
                  <ListItem href="./post/deadInternet">
                    <span className="text-gray-500">Feb 12, 2025:</span>{" "}
                    <span className="text-yellow-200">Dead</span> internet theory is
                    dead!
                  </ListItem>
                </ul>
              ),
            },
          ]}
        />
        {/* unpublished drafts:
          <ListItem
            href="./posts/introToGenerics"
          >
            Intro to <span className="text-yellow-200">Generics</span> with Type-Level-Typescript
          </ListItem>
          <ListItem
            href="./posts/discriminatedUnionsTS"
          >
            Discriminated Unions in TypeScript
          </ListItem>
  
          <ListItem
            href="./posts/turnNextIntoCra"
          >
            Turning NextJS into CRA
          </ListItem> 
        */}
        <ul className="list-disc pl-5 mt-6">
          <li> Under (Re)Construction </li>
        </ul>
      </main>

      <footer className="mt-8 pt-4 border-t border-white flex justify-between">
        <div>
          <Link href="./archive" className="underline mr-4">
            Archive
          </Link>
          <Link href="./crossword" className="underline">
            Crossword
          </Link>
          <Link href="./minute-cryptic" className="underline ml-4">
            Minute Cryptic
          </Link>
        </div>
        <div className="flex justify-center items-center space-x-4">
          <Link
            href="https://www.linkedin.com/in/chriswillsflannery"
            className="text-amber-200 hover:text-amber-400"
          >
            <Linkedin size={20} />
          </Link>
          <Link
            href="https://x.com/chriswflannery"
            className="text-amber-200 hover:text-amber-400"
          >
            <Twitter size={20} />
          </Link>
        </div>
      </footer>
    </div>
  );
};

type ListItemProps = {
  href: string;
  children: React.ReactNode;
  subItems?: { href: string; children: React.ReactNode }[];
};

const ListItem = ({ href, children, subItems }: ListItemProps) => {
  return (
    <li>
      <Link href={href} className="no-underline hover:underline">
        {children}
      </Link>
      {subItems && (
        <ul className="list-[circle] pl-6 mt-1 space-y-1">
          {subItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="no-underline hover:underline">
                {item.children}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default Home;
