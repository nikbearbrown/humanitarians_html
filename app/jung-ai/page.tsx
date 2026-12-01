import type { Metadata } from "next"
import type { ReactNode } from "react"
import { ArrowDown, ArrowRight, Check, Minus } from "lucide-react"
import { getDirectoryProject } from "@/data/project-directory"
import ProjectOverview from "@/components/ProjectDirectory/ProjectOverview"

const project = getDirectoryProject("jung-ai")
export const metadata: Metadata = { title: "Jung AI - Humanitarians AI", description: project.description }

// Content source: the Jung AI strategy board and wireframes (product requirements, archetype
// system, competitive analysis), transcribed in github.com/nikbearbrown/jung-ai on 2026-11-30.

type Step = { title: string; detail: string }

const copyToArchetype: Step[] = [
  { title: "You paste copy", detail: "Website text, ads, social posts, a tagline, a LinkedIn About section." },
  { title: "It is scored against all 12", detail: "A language model compares the copy with reference data for each archetype." },
  { title: "You get the top two", detail: "Each with a confidence level and the phrases that signaled it." },
  { title: "You compare it to your intent", detail: "Pick the archetype you meant and see whether the copy matches." },
]

const v1Pipeline: Step[] = [
  { title: "Webhook", detail: "Brand copy is sent in." },
  { title: "n8n workflow", detail: "The automation receives the copy and runs the steps." },
  { title: "Language model", detail: "Scores the copy against all 12 archetypes." },
  { title: "Result", detail: "Top archetype, second archetype, confidence levels and a label." },
  { title: "Slack + data", detail: "Posted to Slack and returned as data to the sender." },
]

const quizScreens: Step[] = [
  { title: "Start", detail: "Whose brand? Me or My organization." },
  { title: "Five questions", detail: "One at a time, worded for the chosen track." },
  { title: "Result", detail: "Your top two archetypes." },
]

const toolScreens: Step[] = [
  { title: "Paste copy", detail: "Whose brand, what kind of copy, the copy, and the archetype you intend (optional)." },
  { title: "Analyzing", detail: "A short wait while the copy is read against all 12." },
  { title: "Result", detail: "Single: one archetype with its runner-up. Mixed: two archetypes side by side." },
  { title: "Archetype reference", detail: "Motivation, motto, example brands, and what it does and does not sound like." },
]

const labels = [
  { name: "Single", meaning: "One archetype clearly leads.", effect: "Readers get a consistent impression of the brand.", bars: [86, 30], border: "border-2 border-foreground" },
  { name: "Mixed", meaning: "Two archetypes share the lead.", effect: "The copy pulls in two directions, so readers may get two different impressions.", bars: [62, 58], border: "border-2 border-foreground/60" },
  { name: "Confused", meaning: "No archetype leads.", effect: "The personality is fractured.", bars: [34, 31], border: "border-2 border-dashed border-foreground/60" },
]

const archetypes = [
  { name: "Innocent", motivation: "To experience paradise", motto: "Keep it simple, keep it good", brands: "Coca-Cola, Dove, Method" },
  { name: "Everyman", motivation: "To connect and belong", motto: "Made for everyone", brands: "IKEA, Target, The Home Depot" },
  { name: "Hero", motivation: "To prove worth through courageous action", motto: "Rise to the challenge", brands: "Nike, FedEx, Under Armour" },
  { name: "Rebel", motivation: "To overturn what isn't working", motto: "Break the rules that don't work", brands: "Harley-Davidson, Virgin, Diesel" },
  { name: "Explorer", motivation: "To experience freedom and find yourself", motto: "Go further", brands: "Patagonia, The North Face, Jeep" },
  { name: "Sage", motivation: "To understand the world and share wisdom", motto: "Seek the truth", brands: "Google, Harvard, The Economist" },
  { name: "Magician", motivation: "To make dreams come true", motto: "Make the impossible real", brands: "Disney, Apple, Pixar" },
  { name: "Lover", motivation: "To find and give love", motto: "Indulge the senses", brands: "Chanel, Godiva, Tiffany & Co." },
  { name: "Jester", motivation: "To live in the moment with full enjoyment", motto: "Life's too short to be serious", brands: "Ben & Jerry's, Old Spice, Duolingo" },
  { name: "Caregiver", motivation: "To protect and care for others", motto: "Protect and nurture", brands: "UNICEF, Johnson & Johnson, Volvo" },
  { name: "Creator", motivation: "To create something of enduring value", motto: "If you can imagine it, make it", brands: "LEGO, Adobe, Crayola" },
  { name: "Ruler", motivation: "To create prosperity and success", motto: "Lead with authority", brands: "Mercedes-Benz, Rolex, American Express" },
]

const gap = [
  { kind: "Style guardrail tools", does: "Check copy against terminology, tone and grammar rules", names: false, mixed: false, ongoing: true },
  { kind: "Brand-voice writers", does: "Generate copy in a trained voice", names: false, mixed: false, ongoing: true },
  { kind: "Archetype finders and quizzes", does: "Help a brand or person choose an archetype once", names: true, mixed: false, ongoing: false },
  { kind: "Do-it-yourself classifiers", does: "Return a single archetype label on request", names: true, mixed: false, ongoing: false },
  { kind: "Profile graders", does: "Check whether recruiters can find a profile", names: false, mixed: false, ongoing: false },
  { kind: "Jung AI", does: "Scores copy against all 12, for brands and for people", names: true, mixed: true, ongoing: true },
]

const roadmap = [
  { phase: "Phase 1", title: "Copy", detail: "Copy, plus the Find your archetype quiz, for personal and organizational brands.", now: true },
  { phase: "Phase 2", title: "Images", detail: "Photos, illustrations and infographics; for personal brands, headshots and portfolio images.", now: false },
  { phase: "Phase 3", title: "Visual identity", detail: "Logo, colors, typefaces, layout and iconography.", now: false },
  { phase: "Phase 4", title: "Video and sound", detail: "Video and sound, including music.", now: false },
]

const status = [
  { piece: "Strategy", state: "Written", detail: "Creative brief, product requirements, the 12-archetype reference set and a competitive analysis." },
  { piece: "Version 1 prototype", state: "Working", detail: "Runs locally as an automation workflow and is tested through PowerShell and Slack. It has no user interface." },
  { piece: "Version 2 web interface", state: "Designed, not built", detail: "Wireframes for five site pages, three quiz screens and six tool screens." },
]

function Flow({ steps, numbered = true }: { steps: Step[]; numbered?: boolean }) {
  return (
    <ol className="flex flex-col md:flex-row md:items-stretch gap-2 list-none p-0 m-0">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col md:flex-row md:items-stretch gap-2 md:flex-1 md:min-w-0">
          <div className="flex-1 rounded-lg border bg-card p-4">
            {numbered && (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-muted text-xs font-bold mb-2">{index + 1}</span>
            )}
            <p className="font-bold leading-snug">{step.title}</p>
            <p className="text-sm text-muted-foreground mt-1">{step.detail}</p>
          </div>
          {index < steps.length - 1 && (
            <div className="flex items-center justify-center text-muted-foreground" aria-hidden="true">
              <ArrowDown className="h-5 w-5 md:hidden" />
              <ArrowRight className="hidden h-5 w-5 md:block" />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

function Figure({ title, caption, children }: { title: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="rounded-xl border bg-muted/30 p-4 md:p-6 m-0">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">{title}</p>
      {children}
      {caption && <figcaption className="text-sm text-muted-foreground mt-4">{caption}</figcaption>}
    </figure>
  )
}

function Mark({ yes }: { yes: boolean }) {
  return yes ? (
    <span className="inline-flex items-center gap-1 font-medium"><Check className="h-4 w-4" aria-hidden="true" />Yes</span>
  ) : (
    <span className="inline-flex items-center gap-1 text-muted-foreground"><Minus className="h-4 w-4" aria-hidden="true" />No</span>
  )
}

export default function JungAIPage() {
  return (
    <ProjectOverview project={project}>
      <div className="grid gap-16">
        <section>
          <h2 className="text-3xl font-bold mb-6">In short</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p>
              Brands spend heavily defining a personality: Hero, Sage, Rebel. The copy they publish, more and more of it written by AI, drifts away from that personality one post at a time. Existing tools measure sentiment or enforce style rules. None of them tells a brand team who their copy sounds like, or warns them when the personality splits.
            </p>
            <p>
              Jung AI does that one job. Paste a piece of copy and it scores the writing against all 12 Jungian brand archetypes, returns the top two with a confidence level each, and labels the result Single, Mixed or Confused. It works for organizations and for people building a personal brand.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">From copy to archetype</h2>
          <Figure title="How a copy test runs" caption="The scoring prompt and the reference data are the product. The language model underneath can change as better models arrive.">
            <Flow steps={copyToArchetype} />
          </Figure>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Single, Mixed or Confused</h2>
          <Figure title="The three result labels" caption="The bars show the shape of each result. They are an illustration, not scores from real copy.">
            <div className="grid md:grid-cols-3 gap-4">
              {labels.map(label => (
                <div key={label.name} className={`rounded-lg bg-card p-4 ${label.border}`}>
                  <p className="text-xl font-bold">{label.name}</p>
                  <p className="font-medium mt-1">{label.meaning}</p>
                  <div className="mt-4 grid gap-2" aria-hidden="true">
                    {label.bars.map((width, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="w-14 text-xs text-muted-foreground">{index === 0 ? "Top" : "Second"}</span>
                        <div className="h-2 flex-1 rounded-full bg-muted">
                          <div className={`h-2 rounded-full ${index === 0 ? "bg-foreground" : "bg-foreground/50"}`} style={{ width: `${width}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">{label.effect}</p>
                </div>
              ))}
            </div>
          </Figure>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">The 12 archetypes</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 mb-6">
            <p>
              Carl Jung saw the same characters recurring across human storytelling and called them archetypes. Margaret Mark and Carol Pearson applied them to brands in <em>The Hero and the Outlaw</em> (2001). These twelve are the fixed reference Jung AI scores against.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {archetypes.map(archetype => (
              <div key={archetype.name} className="rounded-lg border bg-card p-4">
                <h3 className="text-lg font-bold">{archetype.name}</h3>
                <p className="text-sm mt-1">{archetype.motivation}</p>
                <p className="text-sm italic text-muted-foreground mt-2">&ldquo;{archetype.motto}&rdquo;</p>
                <p className="text-xs text-muted-foreground mt-3">{archetype.brands}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            The example brands are the project&rsquo;s reference picks. An archetype assignment is an interpretation, not a fact about the company.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">For organizations and for people</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 mb-6">
            <p>
              Every quiz and copy test starts with one question: whose brand? The answer changes the wording, the copy types and the examples. The 12 archetypes, the scoring and the result format stay the same.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border bg-card p-5">
              <h3 className="text-lg font-bold">My organization</h3>
              <p className="text-sm text-muted-foreground mt-1">Brand managers, agency creative teams, content teams using AI.</p>
              <p className="text-sm mt-3"><span className="font-medium">Copy types:</span> website, ads, social posts, mission statement, email.</p>
            </div>
            <div className="rounded-lg border bg-card p-5">
              <h3 className="text-lg font-bold">Me (personal brand)</h3>
              <p className="text-sm text-muted-foreground mt-1">Students, job seekers, freelancers, consultants, executives.</p>
              <p className="text-sm mt-3"><span className="font-medium">Copy types:</span> LinkedIn headline and About section, résumé summary, portfolio bio, cover letter, social media.</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Results describe how the writing presents a person, not who they are. Jung AI is not a personality test, and personal copy is not saved by default.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Where the project stands</h2>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr><th className="p-3 font-bold">Piece</th><th className="p-3 font-bold">State</th><th className="p-3 font-bold">What exists</th></tr>
              </thead>
              <tbody>
                {status.map(row => (
                  <tr key={row.piece} className="border-t align-top">
                    <td className="p-3 font-medium whitespace-nowrap">{row.piece}</td>
                    <td className="p-3 whitespace-nowrap">{row.state}</td>
                    <td className="p-3 text-muted-foreground">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <Figure title="Version 1, working today">
              <Flow steps={v1Pipeline} numbered={false} />
            </Figure>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">What is being built next</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 mb-6">
            <p>
              Version 2 is a simple web interface in two parts: a short quiz that shows the archetype you intend, and a copy test that shows the archetype your writing expresses. The quiz result hands off to the copy test.
            </p>
          </div>
          <Figure title="Version 2 screens, from the wireframes" caption="A screen for the Confused result has not been designed yet.">
            <p className="font-bold mb-2">Find your archetype quiz</p>
            <Flow steps={quizScreens} />
            <div className="flex items-center gap-2 text-sm text-muted-foreground my-4">
              <ArrowDown className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Test your copy against your result</span>
            </div>
            <p className="font-bold mb-2">Copy test</p>
            <Flow steps={toolScreens} />
          </Figure>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Roadmap</h2>
          <Figure title="Four phases, one result format" caption="Every input returns the same result: the top two archetypes, confidence, the Single, Mixed or Confused label, and the evidence behind it.">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {roadmap.map(item => (
                <div key={item.phase} className={`rounded-lg bg-card p-4 ${item.now ? "border-2 border-foreground" : "border border-dashed"}`}>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.phase}{item.now ? " · in progress" : " · planned"}</p>
                  <p className="text-lg font-bold mt-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </Figure>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">The gap it fills</h2>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="p-3 font-bold">Kind of tool</th>
                  <th className="p-3 font-bold">What it does</th>
                  <th className="p-3 font-bold">Names an archetype</th>
                  <th className="p-3 font-bold">Flags mixed or confused</th>
                  <th className="p-3 font-bold">Runs on every piece of copy</th>
                </tr>
              </thead>
              <tbody>
                {gap.map(row => (
                  <tr key={row.kind} className={`border-t align-top ${row.kind === "Jung AI" ? "bg-muted/40 font-medium" : ""}`}>
                    <td className="p-3 font-medium">{row.kind}</td>
                    <td className="p-3 text-muted-foreground">{row.does}</td>
                    <td className="p-3"><Mark yes={row.names} /></td>
                    <td className="p-3"><Mark yes={row.mixed} /></td>
                    <td className="p-3"><Mark yes={row.ongoing} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            This summarizes the project&rsquo;s reading of how each kind of tool describes itself publicly. It is not a test of any one product.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">What it is not</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p>
              Jung AI is not a sentiment tool, a style checker or a copy rewriter. Archetypes are interpretive, and experts do not always agree, so a result is evidence, not a verdict. Two questions are still open and will be answered with measurements before launch: how closely the results agree with expert brand strategists, and how consistent they are when the same copy is run more than once.
            </p>
          </div>
        </section>
      </div>
    </ProjectOverview>
  )
}
