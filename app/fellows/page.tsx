import type { Metadata } from "next"
import PrimaryButton from "@/components/ui/primary-button"
import SecondaryButton from "@/components/ui/secondary-button"
import Link from "next/link"
import { Mail, FlaskConical, MailX, NotebookPen, CalendarDays, FolderGit2, ShieldCheck, Lightbulb, GitCommitHorizontal, Bot, Clock, Users } from "lucide-react"

export const metadata: Metadata = {
  title: "Fellows Program - Humanitarians AI",
  description: "Unpaid volunteer opportunities in MCP and agentic AI, educational animation, and mentor-recommended special projects.",
}

export const dynamic = 'force-dynamic'

const BRUTALIST_PLAYLIST = "https://www.youtube.com/playlist?list=PLG9A_zHUv8A4"
const FELLOWS_REPO = "https://github.com/nikbearbrown/humanitarians-youtube/tree/main/fellows"

export default function FellowsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-20 bg-background dark:bg-neutral-800">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold mb-6">Fellows Program</h1>
          <p className="text-xl text-muted-foreground mb-8">
            The Humanitarians AI Fellows Program is an unpaid, volunteer-only program for people who want to contribute to humanitarian AI projects. Fellows build real artifacts, document their contributions, and learn through practical work.
          </p>

          <aside aria-labelledby="volunteer-only" className="p-6 md:p-8 border-2 border-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 id="volunteer-only" className="text-2xl font-bold mb-3">Unpaid volunteering only</h2>
            <p className="text-lg mb-3"><strong>Every Fellows role is unpaid, at-will volunteering. These are not paid jobs, employment offers, or STEM OPT positions.</strong></p>
            <p className="text-muted-foreground mb-3">Humanitarians AI does not sponsor immigration status or provide STEM OPT agreements or training plans. We may provide a volunteer agreement for someone on regular OPT, but the agreement does not establish eligibility or guarantee compliance. Confirm your individual requirements with your school&apos;s designated international student office before starting.</p>
            <p className="font-semibold">There are two open project tracks. Special projects are available only through a mentor recommendation and approval.</p>
          </aside>

          <section id="project-tracks" aria-labelledby="project-tracks-heading" className="scroll-mt-24 mb-10">
            <h2 id="project-tracks-heading" className="text-2xl md:text-3xl font-bold mb-3">Choose a volunteer project</h2>
            <p className="text-muted-foreground mb-6">New applicants can express interest in either of the two open tracks. Professor Nik Bear Brown is the project manager for these tracks. Assignments begin after approval and an active volunteer agreement.</p>
            <div className="grid gap-5">
              <article className="rounded-lg border border-l-4 border-l-primary p-5 md:p-7 bg-muted dark:bg-neutral-900">
                <p className="text-sm font-semibold text-primary mb-2">Open to applicants · Agentic Engineer</p>
                <h3 className="text-xl md:text-2xl font-bold mb-3">MCP and Agentic AI Project</h3>
                <p className="mb-4 text-muted-foreground">Help build and improve evidence-backed datasets and tools for AI agents. The Model Context Protocol (MCP) provides a standard interface for agents to use external tools and data. Learn to collect information, verify it against authoritative sources, and develop agentic workflows for finding and checking data rather than accepting an agent&apos;s output at face value.</p>
                <ul className="list-disc space-y-2 pl-6 mb-4 text-muted-foreground marker:text-primary">
                  <li>Collect, clean, structure, deduplicate, and verify public-source data with provenance and dates.</li>
                  <li>Use agents for discovery, extraction, verification, and review; document what the agent did and what you checked.</li>
                  <li>Improve MCP server tools, schemas, tests, documentation, and sample queries; distinguish verified results from unknowns.</li>
                  <li>Current and planned data workstreams include Jobs, Physics, Biology, Experiential AI, MBA, Courses, and Talent MCP; related skills and research-opportunity data are also being developed. Workstreams are assigned by the PM; not every dataset has a deployed MCP server.</li>
                </ul>
                <p className="font-semibold mb-2">Explore existing projects</p>
                <ul className="list-disc space-y-2 pl-6 text-sm marker:text-primary">
                  <li><a href="https://github.com/nikbearbrown/humanitarians-jobs-mcp" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Humanitarians Jobs MCP — server, examples, and documentation</a></li>
                  <li><a href="https://github.com/nikbearbrown/jobs-mcp-dataset" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Jobs MCP Dataset — public records, schemas, coverage and sources</a></li>
                  <li><a href="https://jobs.humanitarians.ai/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Humanitarians AI Jobs — career research application</a></li>
                  <li>Related reference materials for developing future MCP data: <a href="https://github.com/nikbearbrown/physics-with-llms" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Physics with LLMs</a>, <a href="https://github.com/nikbearbrown/biology-bundle-with-llms" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Biology with LLMs</a>, and <a href="https://github.com/nikbearbrown/ai-for-education" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">AI for Education</a>.</li>
                </ul>
              </article>
              <article className="rounded-lg border border-l-4 border-l-primary p-5 md:p-7 bg-muted dark:bg-neutral-900">
                <p className="text-sm font-semibold text-primary mb-2">Open to applicants · Design Engineer</p>
                <h3 className="text-xl md:text-2xl font-bold mb-3">Lyrical Literacy Claude Animate Project</h3>
                <p className="mb-4 text-muted-foreground">Explore agentic approaches to educational animation. Lyrical Literacy pairs story, music, and animation to encourage engagement with reading and learning. Claude Animate is our agent-assisted production workflow for constructing editable, reusable scenes and puppets in Blender, testing motion, and producing educational films.</p>
                <ul className="list-disc space-y-2 pl-6 mb-4 text-muted-foreground marker:text-primary">
                  <li>Develop storyboards, character references, reusable 3D models, rigs, props, and environments.</li>
                  <li>Use Claude and other approved tools to construct and revise animations; inspect frames, movement, timing, accessibility, and educational or scientific accuracy.</li>
                  <li>Keep native source files, test evidence, and a dated record of your own decisions and contributions. Document what failed as well as what worked.</li>
                  <li>Work may include reading and language-learning films, story-poems, and science explainers. Heavy rendering uses approved shared compute resources when available.</li>
                </ul>
                <p className="font-semibold mb-2">Watch examples of the workflow</p>
                <ul className="list-disc space-y-2 pl-6 text-sm marker:text-primary">
                  <li><a href="https://youtu.be/M_SJZWZaVuc" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Dorothy and Toto: From Pictures to 3D Puppets</a></li>
                  <li><a href="https://youtu.be/cJayTIzl9Ec" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">The Making of Four Small Feet Through Oz</a></li>
                  <li><a href="https://youtu.be/aLzyhsMGUXc" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">Alice in Wonderland: Down the Rabbit-Hole — motion prototyping</a></li>
                  <li><a href="https://youtu.be/lqbNUBEbMV8" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">What Is a Nucleosome? — educational science animation</a></li>
                </ul>
              </article>
              <article className="rounded-lg border p-5 md:p-7 bg-muted dark:bg-neutral-900">
                <p className="text-sm font-semibold mb-2">Mentor recommendation required · Not a general opening</p>
                <h3 className="text-xl md:text-2xl font-bold mb-3">Special Projects</h3>
                <p className="text-muted-foreground">Special projects are mentor-led, project-specific volunteer assignments. They are not generally open to applicants. A mentor must recommend you for an identified project with a project manager, defined work, and supervision, and HR must approve the assignment. Our broader project directory is not a list of open volunteer positions.</p>
              </article>
            </div>
            <div className="mt-6 p-5 rounded-lg border bg-background dark:bg-neutral-800">
              <h3 className="font-bold text-lg mb-2">One-month initial volunteer agreement</h3>
              <p className="text-muted-foreground mb-3">For both open tracks, attend Professor Bear&apos;s mandatory Friday office hours, bring your work and questions, complete assigned tasks, and document your weekly progress. The first month is a review of attendance and documented contributions. Renewal is not automatic; it depends on the work and attendance you can demonstrate.</p>
              <p className="text-muted-foreground">To express interest, email <a href="mailto:hr@humanitarians.ai" className="font-semibold underline underline-offset-4 hover:text-primary">hr@humanitarians.ai</a> with your preferred track, resume, and relevant GitHub, LinkedIn, or portfolio links.</p>
            </div>
          </section>

          {/* Professor Bear is not HR */}
          <div role="note" aria-labelledby="not-hr-heading" className="p-6 md:p-8 border-2 border-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 id="not-hr-heading" className="flex items-center gap-3 text-2xl font-bold mb-4">
              <MailX className="w-7 h-7 shrink-0 text-primary" aria-hidden="true" />
              Professor Bear is not HR
            </h2>
            <p className="text-lg mb-4">
              <strong>Do not email Professor Bear about HR things.</strong> Email HR at{" "}
              <a href="mailto:hr@humanitarians.ai" className="font-bold underline underline-offset-4 text-foreground hover:text-primary">hr@humanitarians.ai</a>.
            </p>
            <ul className="list-disc space-y-2 pl-6 mb-4 text-lg marker:text-primary">
              <li><strong>Looking for a fellowship, or want to become a Fellow?</strong> Email HR.</li>
              <li><strong>Need an experience letter?</strong> Email HR.</li>
              <li><strong>Questions about your agreement, its dates, or your OPT paperwork?</strong> Email HR.</li>
            </ul>
            <p>
              The one exception is a renewal request. It goes to HR and Professor Bear together, with your Project
              Manager on CC. See{" "}
              <a href="#requesting-a-renewal" className="underline underline-offset-4 text-foreground hover:text-primary">Requesting a renewal</a>.
            </p>
          </div>

          <section aria-labelledby="start-here"className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 id="start-here" className="scroll-mt-24 text-2xl font-bold mb-4">Start here</h2>
            <ol className="list-decimal space-y-4 pl-6 text-muted-foreground marker:text-primary break-words">
              <li><strong className="text-foreground">Know your Project Manager.</strong> Professor Bear is the PM for the two open tracks; mentor-recommended special projects have an assigned PM. This is the person you report to every week. CC them on every renewal request. If you&apos;re not sure who it is, email <a href="mailto:hr@humanitarians.ai" className="underline underline-offset-4 text-foreground hover:text-primary">hr@humanitarians.ai</a> before you start work.</li>
              <li><strong className="text-foreground">Set up your fellows folder.</strong> In the <a href={FELLOWS_REPO} className="underline underline-offset-4 text-foreground hover:text-primary">fellows repository</a>, create <code className="text-sm break-all">fellows/first-name-last-initial/</code>. Each piece of work gets its own dated folder inside it: <code className="text-sm break-all">YYYY-MM-DD-slug/</code>.<p className="mt-2"><strong className="text-foreground">Use lowercase kebab case for files and folders.</strong> Use lowercase letters and numbers, with single hyphens between words. Keep the file extension lowercase. Do not use spaces, underscores, or punctuation other than the dot before the extension and hyphens between words. For example: <code className="text-sm break-all">2026-12-14-weekly-report/report.md</code>. Keep required filenames such as <code className="text-sm">README.md</code> and <code className="text-sm">FRICTIONAL.md</code> exactly as written. Windows users need to be able to check out the whole shared repository.</p></li>
              <li><strong className="text-foreground">Document your volunteer work every week.</strong> Record your hours, actual contributions, two relevant videos, a Frictional log entry in each folder you worked in, project artifacts and commits, and your weekly presentation deck. The full list, and why it has to be weekly, is under <a href="#reporting-requirements" className="underline underline-offset-4 text-foreground hover:text-primary">Reporting requirements</a>.</li>
              <li><strong className="text-foreground">Come to your weekly team meeting prepared.</strong> Mandatory Friday office hours for the two open tracks; special projects follow their PM&apos;s meeting schedule. Present your work as an HTML slide deck and bring evidence, questions and next steps. Starting December 1, 2026, upload each week&apos;s deck to your fellows folder.</li>
              <li><strong className="text-foreground">Make every video open from a direct link.</strong> Check that your assigned reviewers can open your work. Keep private or sensitive material restricted; do not publish it simply to meet a reporting requirement.</li>
              <li><strong className="text-foreground">Track your own end date.</strong> Request your renewal at least seven days before your agreement ends. No one will remind you. See <a href="#requesting-a-renewal" className="underline underline-offset-4 text-foreground hover:text-primary">Requesting a renewal</a>.</li>
            </ol>
          </section>

          {/* Renewal rules */}
          <div role="note" aria-labelledby="renewal-rules-heading" className="p-6 md:p-8 border-2 border-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 id="renewal-rules-heading" className="flex items-center gap-3 text-2xl font-bold mb-4">
              <CalendarDays className="w-7 h-7 shrink-0 text-primary" aria-hidden="true" />
              Renewals are your responsibility
            </h2>
            <ul className="space-y-3 mb-4 text-lg">
              <li className="flex gap-3">
                <Clock className="w-5 h-5 mt-1 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong>Request your renewal at least one week (7 days) before your current agreement ends.</strong>{" "}
                  Later requests may not be approved in time, and agreements are never backdated.
                </span>
              </li>
              <li className="flex gap-3">
                <Users className="w-5 h-5 mt-1 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong>CC your Project Manager</strong> (the person you report to) on every renewal email,
                  along with hr@humanitarians.ai and bear@humanitarians.ai.
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 mt-1 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Send it Monday to Wednesday, business hours. Track your own end date: no one will remind you.
                </span>
              </li>
            </ul>
            <a href="#requesting-a-renewal" className="font-bold underline underline-offset-4 text-primary hover:text-primary/80">
              How to request a renewal
            </a>
          </div>

          <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/m18KFHOoMDs?si=wfx6Ff2KuieFegdZ&enablejsapi=1"
              title="Humanitarians AI: Harnessing Technology for Social Good"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          {/* Joining card */}
          <div className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 className="text-2xl font-bold mb-4">Joining Humanitarians AI</h2>
            <p className="text-muted-foreground mb-6">
              Choose one of the <a href="#project-tracks" className="underline underline-offset-4 text-foreground hover:text-primary">two open volunteer tracks</a>. New Fellows begin with a <strong className="text-foreground">one-month initial volunteer agreement</strong>. Special projects require a mentor recommendation and approval. For the open tracks, attend mandatory Friday office hours and demonstrate assigned work through dated evidence. The Brutalist tutorials remain a useful resource for documenting and explaining your work; there is no separate default Brutalist trial project.
            </p>

            <div className="flex items-center gap-3 p-4 mb-6 rounded-lg border bg-background dark:bg-neutral-800">
              <Mail className="w-6 h-6 shrink-0 text-primary" />
              <p>
                To join, email HR at{" "}
                <a
                  href="mailto:hr@humanitarians.ai"
                  className="font-bold text-lg text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  hr@humanitarians.ai
                </a>
              </p>
            </div>

            <section aria-labelledby="reporting-requirements" className="mb-6">
              <h3 id="reporting-requirements" className="scroll-mt-24 text-lg font-bold mb-3">Reporting requirements</h3>
              <p className="text-muted-foreground mb-4">These are due every week, from your first week to your last.</p>
              <p className="text-muted-foreground mb-4">
                <strong className="text-foreground">This is your evidence of volunteer participation.</strong> Every week, document your actual hours, videos, Frictional log, project artifacts and code where applicable. Together they&apos;re a dated record of the work you actually performed. A record written each week is worth far more than one reconstructed months later, when the specifics are gone. That&apos;s why these are weekly requirements, not something you put together at renewal time.
              </p>
              <p className="text-muted-foreground mb-6">If you are volunteering on regular OPT, this record supplements whatever your school&apos;s international student office requires; it doesn&apos;t replace it or establish eligibility.</p>

              <p className="font-bold mb-3">Due every week</p>
              <ul className="list-disc space-y-3 pl-6 mb-6 text-muted-foreground marker:text-primary">
                <li><strong className="text-foreground">Hours.</strong> At least 20 hours of work, with a dated record for each week.</li>
                <li><strong className="text-foreground">Two relevant videos.</strong> One explaining a topic from your project and one documenting that week&apos;s progress. Use Brutalist or an approved explanation and animation workflow; share evidence with your assigned reviewers.</li>
                <li><strong className="text-foreground">Your Frictional log.</strong> A running diary of what you did that week, including what didn&apos;t work. It isn&apos;t graded, but it is required every week. Add a dated entry to the FRICTIONAL.md in every work folder you worked in that week.</li>
                <li><strong className="text-foreground">Code in the project repository.</strong> If your project has its own GitHub repository, commit your code there as you work, not in one batch at the end. Your fellows folder holds your Frictional log; link from it to the specific commits or pull requests. Code that exists only in the fellows repository, or only on your own machine, doesn&apos;t count as evidence.</li>
                <li><strong className="text-foreground">Your weekly team meeting and presentation.</strong> Attend mandatory Friday office hours for the open tracks, or your special-project PM&apos;s scheduled meeting. Present that week&apos;s actual work as an HTML slide deck and bring links to the evidence. <strong className="text-foreground">Starting December 1, 2026, upload each weekly presentation deck to your fellows folder</strong>, in its own dated folder (<code className="text-sm break-all">YYYY-MM-DD-slug/</code>) like every other piece of work. Name the file <code className="text-sm">slides.html</code>: the repository skips files named <code className="text-sm">deck*.html</code>, so a file called <code className="text-sm">deck.html</code> will never be committed.</li>
              </ul>

              <p className="font-bold mb-3">During your trial month</p>
              <p className="text-muted-foreground mb-6">Spend the agreed volunteer hours on assigned project work, relevant learning, and documented review. For the two open tracks, attendance at Friday office hours and meaningful documented contributions during the first month are required for renewal. Missing meetings or failing to deliver assigned work means the agreement will not be renewed.</p>

              <p className="font-bold mb-3">Renewals</p>
              <p className="text-muted-foreground">Your renewal report links to your weekly records; it doesn&apos;t replace them. To be renewed, you also need a clear plan for your research. Request the renewal at least one week before your agreement ends, with your Project Manager on CC. See <a href="#requesting-a-renewal" className="underline underline-offset-4 text-foreground hover:text-primary">Requesting a Renewal</a> below.</p>
            </section>

            <section aria-labelledby="frictional-pm" className="mb-6 rounded-lg border bg-background p-4 md:p-6">
              <h3 id="frictional-pm" className="scroll-mt-24 text-lg font-bold mb-3">Frictional PM: Make your work verifiable</h3>
              <p className="text-muted-foreground mb-4">
                <strong className="text-foreground">Everyone must run a Frictional audit on their own work each week before posting their report.</strong>{" "}
                <a href="https://github.com/nikbearbrown/frictional" className="underline underline-offset-4 text-foreground hover:text-primary">Frictional</a>{" "}
                is a tool that gathers evidence from project files, Git history, and work logs. Run{" "}
                <code className="text-sm break-words">./frictional audit /path/to/project --out /path/to/audit-output</code>{" "}
                and use the results to fix missing links and clarify what someone else can verify.
              </p>
              <p className="text-muted-foreground mb-4">
                <a href="https://github.com/nikbearbrown/frictional-pm" className="underline underline-offset-4 text-foreground hover:text-primary">Frictional PM</a>{" "}
                uses that evidence to review weekly Fellows updates. The agents don&apos;t simply repeat the report: they follow the links, inspect the relevant code or deliverables, and check whether the evidence supports what you say you did. They identify what they could verify, what they couldn&apos;t, and what to follow up on. Professor Bear receives a detailed private weekly report so he can track project progress. The private copy records what was available at review time; editing GitHub later does not overwrite it.
              </p>
              <ul className="list-disc space-y-2 pl-6 mb-4 text-muted-foreground marker:text-primary">
                <li>Name the week, project, Project Manager, and your own contribution. Link to your dated Frictional log and weekly presentation slides, or state the presentation status.</li>
                <li>For each claim, link to the exact commit, pull request, file, test result, or other deliverable. Point to the relevant part and say what it shows. A repo homepage or a claim in your slides is not evidence by itself.</li>
                <li>Check that reviewers can open the links. If evidence is restricted, arrange access with your Project Manager instead of publishing sensitive material. If you backfill a report, give both the week the work happened and the date you posted it.</li>
              </ul>
              <p className="text-muted-foreground mb-0">
                <strong className="text-foreground">If the agents can&apos;t find or inspect the evidence, Professor Bear can&apos;t verify the work from your report either.</strong>{" "}
                That is a gap to fix, not proof that no work happened.
              </p>
            </section>

            <div className="flex flex-wrap gap-4">
              <PrimaryButton href="mailto:hr@humanitarians.ai">Email hr@humanitarians.ai</PrimaryButton>
              <SecondaryButton href={BRUTALIST_PLAYLIST}>Watch the Brutalist Tutorials</SecondaryButton>
              <SecondaryButton href="/projects">View Projects</SecondaryButton>
              <SecondaryButton href="#requesting-a-renewal">Requesting a Renewal</SecondaryButton>
            </div>
          </div>

          <section id="requesting-renewals" aria-labelledby="requesting-a-renewal" className="scroll-mt-24 p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 id="requesting-a-renewal" className="scroll-mt-24 text-2xl font-bold mb-4">Requesting a Fellowship Renewal</h2>
            <p className="mb-4">
              <strong>Request your renewal at least one week (7 days) before your current agreement ends.</strong> Renewals
              require approval, and agreements are not backdated.
            </p>
            <p className="text-muted-foreground mb-4">
              Send your renewal request to <a href="mailto:hr@humanitarians.ai" className="underline underline-offset-4 text-foreground hover:text-primary">hr@humanitarians.ai</a> and{" "}
              <a href="mailto:bear@humanitarians.ai" className="underline underline-offset-4 text-foreground hover:text-primary">bear@humanitarians.ai</a>, and{" "}
              <strong className="text-foreground">CC your current Project Manager (the person you report to)</strong>. Send it
              Monday to Wednesday during business hours.
            </p>
            <p className="text-muted-foreground mb-4">
              Before you send your request, watch the renewal videos in the{" "}
              <a href="https://www.youtube.com/playlist?list=PLLvEy8b-oJSI" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-foreground hover:text-primary">Fellows playlist on YouTube</a>:
              how to submit a renewal request, and how to organize your fellows folder.
            </p>
            <p className="mb-6">
              Professor Bear needs a short executive summary: <strong>What did you accomplish? Are your weekly
              hours documented? Where is the evidence?</strong> Save your renewal report as a Markdown file in your own{" "}
              <a href="https://github.com/nikbearbrown/humanitarians-youtube/tree/main/fellows" className="underline underline-offset-4 hover:text-primary">fellows folder</a>.
              Email both recipients a short summary and a direct link to that report. Professor Bear is very busy and
              will not hunt through folders, playlists, or previous messages for evidence. Writing the clear report
              and making every supporting video, log, and artifact easy to open is the Fellow’s responsibility.
            </p>

            <h3 className="text-lg font-bold mb-3">What to include</h3>
            <ol className="list-decimal space-y-3 pl-6 mb-6 text-muted-foreground marker:text-primary">
              <li><strong className="text-foreground">Your request:</strong> name, project, current agreement end date,
                reporting period, and requested renewal dates.</li>
              <li><strong className="text-foreground">Two or three completed results:</strong> describe what you delivered,
                your personal contribution, and link each result to an artifact.</li>
              <li><strong className="text-foreground">Actual hours for each week:</strong> link dated work records and
                identify any week below 20 hours or with missing records. A monthly average can hide gaps.</li>
              <li><strong className="text-foreground">Videos, presentation decks and Frictional logs:</strong> provide direct links to each
                required video, each weekly presentation deck (from December 1, 2026), the relevant <a href="#frictional-logs" className="underline underline-offset-4 hover:text-primary">dated log entry</a>,
                and supporting work such as commits or pull requests in your project&apos;s repository, documents, review notes, or demonstrations.</li>
              <li><strong className="text-foreground">Your next steps:</strong> a clear research or project plan with
                specific deliverables and target dates, plus any unresolved issues.</li>
            </ol>

            <div className="rounded-lg border bg-background dark:bg-neutral-800 p-4 md:p-6 mb-6">
              <h3 className="text-lg font-bold mb-3">Copy this email format</h3>
              <div className="space-y-3 text-sm break-words">
                <p><strong>To:</strong> hr@humanitarians.ai; bear@humanitarians.ai</p>
                <p><strong>CC (required):</strong> Your current Project Manager who you report to</p>
                <p><strong>Subject:</strong> Fellowship renewal — [Name] — [Project] — [Requested dates]</p>
                <p><strong>Markdown renewal report:</strong> [Direct GitHub link to the report in your fellows folder.]</p>
                <p><strong>Request:</strong> Please renew my fellowship from [date] through [date]. My current agreement
                  ends [date]. This summary covers [reporting dates].</p>
                <p><strong>Completed:</strong> [Two or three results, your contribution, and a direct evidence link for each.]</p>
                <p><strong>Hours status:</strong> [20+ hours documented for every reported week / exceptions / incomplete records.]</p>
                <p><strong>Degree relevance and supervision:</strong> [How the work relates to your degree; supervisor
                  name and available review or feedback evidence.]</p>
                <p><strong>Authorization:</strong> [Authorization type and dates; current agreement dates. Send sensitive
                  documents privately to HR, never in public logs.]</p>
                <p><strong>Next period:</strong> [Deliverable and target date.]</p>
                <p><strong>Outstanding issues:</strong> [Missing evidence, unfinished work, or other exceptions; otherwise None.]</p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border mb-4">
              <table className="w-full min-w-[600px] text-sm text-left">
                <caption className="text-left font-semibold p-4">Weekly evidence index — include one row for every week in the reporting period</caption>
                <thead className="bg-background dark:bg-neutral-800">
                  <tr>
                    <th scope="col" className="p-3">Week / dates</th>
                    <th scope="col" className="p-3">Actual hours</th>
                    <th scope="col" className="p-3">Video links</th>
                    <th scope="col" className="p-3">Log and work evidence</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-t">
                    <td className="p-3">[Date range]</td>
                    <td className="p-3">[Hours worked]</td>
                    <td className="p-3">[Project explanation video] · [Progress video]</td>
                    <td className="p-3">[Dated log] · [Presentation deck] · [Project-repository commit or pull request, document, or artifact]</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground mb-4">
              Make evidence one click away. Use descriptive link titles with dates, check viewing permissions, and
              link to the specific item rather than a repository homepage or folder. Include both required videos for every week. A finished video or commit demonstrates an output; pair it with
              dated records of tasks and time worked to document hours. Report gaps honestly.
            </p>
            <p className="text-sm text-muted-foreground">
              If you are on post-completion OPT, confirm your individual requirements with your school. Document the actual hours, your contributions, and their supervision; hours alone do not establish compliance. Humanitarians AI provides unpaid volunteer agreements for regular OPT only, not STEM OPT.
              Confirm individual requirements with your school&apos;s international student office. See{" "}
              <a href="https://www.ice.gov/doclib/sevis/pdf/opt_policy_guidance_042010.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">SEVP guidance, section 7.2.1</a>.
            </p>
          </section>

          {/* Authorship on papers */}
          <section id="authorship" aria-labelledby="authorship-heading" className="scroll-mt-24 p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 id="authorship-heading" className="text-2xl font-bold mb-4">Authorship on Papers</h2>
            <p className="mb-4">
              <strong>Our expectation: the Humanitarians AI mentors are the last authors on every paper.</strong>
            </p>
            <p className="text-muted-foreground mb-4">
              For the general rules we follow Yale&apos;s{" "}
              <a
                href="https://provost.yale.edu/policies/academic-integrity/guidance-authorship-scholarly-or-scientific-publications"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-foreground hover:text-primary"
              >
                Guidance on Authorship in Scholarly or Scientific Publications
              </a>
              . In short:
            </p>
            <ul className="list-disc space-y-2 pl-6 mb-4 text-muted-foreground marker:text-primary">
              <li><strong className="text-foreground">Authors must contribute.</strong> Meaningful, substantive intellectual input: planning, analysis or interpretation, and writing or revising the manuscript.</li>
              <li><strong className="text-foreground">Every author approves the final version</strong> and can take public responsibility for the work, including answering questions about its accuracy and integrity.</li>
              <li><strong className="text-foreground">The lead author</strong> usually did the central work and drafted the paper. They confirm that every listed author qualifies and are usually the corresponding author.</li>
              <li><strong className="text-foreground">No gift or courtesy authorship.</strong> Seniority, running the lab, or routine technical help does not earn a byline. Those people are acknowledged instead.</li>
              <li><strong className="text-foreground">No ghostwriting.</strong> Anyone who wrote significant text is named as an author or acknowledged. Authorship is never bought or sold.</li>
              <li><strong className="text-foreground">Acknowledge</strong> valuable non-author contributions and every funding source, and disclose related financial interests.</li>
              <li><strong className="text-foreground">Talk about authorship early.</strong> Settle who is an author, and in what order, at the start of the project, not at submission.</li>
            </ul>
            <p className="text-sm text-muted-foreground">
              Yale&apos;s guidance sets who qualifies as an author. Author order, including mentors in the last position,
              is Humanitarians AI&apos;s own expectation. Confirm the order with your Project Manager before you draft.
            </p>
          </section>

          {/* Application and OPT agreement information */}
          <div className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 className="text-2xl font-bold mb-4">Application and OPT Agreement Information</h2>

            <h3 className="text-lg font-bold mb-3">What to include with your application</h3>
            <p className="text-muted-foreground mb-6">
              Please provide your preferred open track, resume, LinkedIn profile, GitHub ID, and/or portfolio link when you apply. For a special project, include the recommending mentor and assigned project manager; special projects are not open general applications.
            </p>

            <h3 className="text-lg font-bold mb-3">Important information for OPT volunteers</h3>
            <ul className="list-disc space-y-3 pl-6 mb-6 text-muted-foreground marker:text-primary">
              <li>
                Agreement dates begin after you have been approved for a project and we receive a copy of your valid,
                physical Employment Authorization Document (EAD) card and a valid form of identification.
              </li>
              <li>
                Initial agreements are for one month. If a renewal is approved, subsequent agreements run for two to
                three months. Volunteers are solely responsible for tracking their agreement dates and requesting
                renewals on time, at least one week before the current agreement ends, with their Project Manager on CC.
              </li>
              <li>
                For SEVP reporting guidance, contact Northeastern University&apos;s Office of Global Services (OGS) or
                your school&apos;s international student office.
              </li>
              <li>
                Our business address will appear on your agreement. We do not have a phone number to provide.
              </li>
              <li>
                All roles are unpaid, at-will volunteer positions. We do not provide paid employment, sponsorship, or STEM OPT agreements.
              </li>
              <li>
                We recommend that you do not perform volunteer work until your agreement is active and your physical
                EAD card is in hand and valid.
              </li>
              <li>We do not backdate agreements for any reason.</li>
            </ul>

            <p className="text-sm text-muted-foreground">
              Humanitarians AI cannot provide immigration advice. Confirm your individual reporting and eligibility
              requirements with your school&apos;s international student office.
            </p>
          </div>

          {/* When We're Open card */}
          <div className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 className="flex items-center gap-3 text-2xl font-bold mb-4">
              <Clock className="w-7 h-7 shrink-0 text-primary" aria-hidden="true" />
              When We&apos;re Open
            </h2>
            <p className="text-xl font-bold mb-4">Monday to Wednesday, business hours</p>
            <p className="mb-4">
              The Board of Humanitarians AI is 100% volunteer and has other obligations. Only expect responses to email
              requests sent Monday to Wednesday during business hours.
            </p>
            <p>
              <strong>If you need something, plan ahead.</strong>
            </p>
          </div>

          {/* Email policy card */}
          <div className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
            <h2 className="text-2xl font-bold mb-4">Our Email Policy</h2>
            <p className="text-muted-foreground mb-4">
              It is very common to send email at any hour, every day of the year. Here, that is not OK. Email is
              about respect for other people&apos;s time. Three simple rules:
            </p>
            <ul className="space-y-3 mb-4">
              <li className="flex gap-3">
                <MailX className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span><strong>No email on weekends.</strong></span>
              </li>
              <li className="flex gap-3">
                <MailX className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span><strong>No email late at night.</strong></span>
              </li>
              <li className="flex gap-3">
                <MailX className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span><strong>No email on holidays.</strong></span>
              </li>
            </ul>
            <p className="text-muted-foreground mb-6">
              If a thought comes to you after hours, draft it, save it, and send it during working hours. Nearly
              every message can wait. Please watch the short film below. It explains why this matters.
            </p>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/eSdrYUhtyfM?si=MAk9_I4cDy-nAiAI&enablejsapi=1"
                title="My Email Policy (Professor Bear)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Program Header */}
      <section className="w-full py-12 md:py-20 bg-muted dark:bg-neutral-900">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
              Fellows Program
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Apply to volunteer in MCP and Agentic AI or Lyrical Literacy Claude Animate. Special projects require a mentor recommendation.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <PrimaryButton href="mailto:hr@humanitarians.ai">Apply to Volunteer</PrimaryButton>
              <SecondaryButton href="/projects">View Projects</SecondaryButton>
              <SecondaryButton href="/donate">Support Fellows</SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* About the Program */}
      <section className="w-full py-12 md:py-20 bg-background dark:bg-neutral-800">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <div className="grid gap-12">
            <section>
              <h2 className="text-3xl font-bold mb-6">About the Project</h2>
              <div className="prose prose-lg dark:prose-invert">
                <p>
                  The Humanitarians AI Fellows Program connects skilled volunteers with meaningful AI projects addressing real-world challenges. Fellows contribute their expertise while gaining valuable experience, mentorship, and professional recognition.
                </p>
                <p>
                  Our structured program maintains evidence of actual, documented volunteer contributions. Reference or verification letters are based on the work that can be reviewed; they are not guaranteed by affiliation.
                </p>
              </div>
            </section>

            <section aria-labelledby="frictional-logs">
              <h2 id="frictional-logs" className="scroll-mt-24 text-3xl font-bold mb-6">Frictional Logs</h2>
              <div className="prose prose-lg dark:prose-invert mb-8">
                <p>
                  Every piece of work carries a <strong>Frictional log</strong> — a short, dated,
                  honest record of what was tried, where the work resisted, what was done about it,
                  and what was learned. It lives in that work&apos;s own folder in the{" "}
                  <a
                    href={FELLOWS_REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-primary"
                  >
                    fellows repository
                  </a>{" "}
                  beside the evidence it describes. Think of it as a diary: what you did this week, including the things that didn&apos;t work.
                </p>
                <p>
                  <strong>It isn&apos;t graded and it isn&apos;t a performance review, but it is required: a new entry every week.</strong> It exists because a finished artifact no longer shows
                  the learning behind it — a working script, a rendered film, a clean repository can now
                  be produced without the process they used to be evidence of. The log is how the training
                  stays visible: it is documentation of practical learning, kept for the Fellow&apos;s own
                  record and for the program&apos;s.
                </p>
                <p>
                  For Fellows on OPT or other practical-training status, this record is the program&apos;s
                  contemporaneous documentation that the work is real, is related to the field of study,
                  and is supervised. A weekly entry written at the time is worth far more than a summary
                  reconstructed months later, when the specifics — which is what makes a record credible —
                  are gone. Fellows remain responsible for whatever their own school&apos;s international
                  office requires; this supplements those obligations rather than replacing them.
                </p>
              </div>

              <div className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-muted dark:bg-neutral-900 mb-8">
                <h3 className="text-lg font-bold mb-3">What a weekly entry contains</h3>
                <p className="text-muted-foreground mb-4">
                  Five short answers. Bullet fragments are fine — this is a log, not an essay. Ten
                  minutes a week, written while you work rather than at the end of it.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex gap-3">
                    <CalendarDays className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      <strong>The date, and what you were working on.</strong> Label any entry written
                      later than the week it describes.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <FlaskConical className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      <strong>What you tried, and what you expected.</strong> The expectation is the part
                      people skip. Without it, nothing can turn out to be surprising.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <NotebookPen className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      <strong>Where it resisted, and what you did next.</strong> Name the actual thing —
                      the beat that would not render, the number that did not match. Dead ends are worth
                      more here than the fix.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Bot className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      <strong>What Claude or another person contributed</strong> — and what you accepted,
                      changed, or rejected. AI use is expected here; undocumented AI use is the thing to
                      avoid.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Lightbulb className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      <strong>What you understand now, and what you still do not.</strong> Naming something
                      unresolved is a feature of a good entry, not a gap in it.
                    </span>
                  </li>
                </ul>

                <h3 className="text-lg font-bold mb-3">Where it goes</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <FolderGit2 className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      One <code className="text-sm">FRICTIONAL.md</code> per work folder —
                      <code className="text-sm">fellows/first-name-last-initial/YYYY-MM-DD-slug/</code>.
                      Each one logs the process behind <em>that</em> piece of work and sits beside the
                      evidence it describes. Append dated entries as you go; never rewrite an earlier one. Each week, add a dated entry to the FRICTIONAL.md in every work folder you worked in that week.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <GitCommitHorizontal className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      Point each entry at something a reader can open — a commit, a beat sheet, a review
                      note, a capture in that same folder. The commit history is itself part of the record,
                      so commit as you work rather than in one batch at the end.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <ShieldCheck className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                    <span>
                      No credentials, no private conversations, no personal data about anyone else. If a
                      week was quiet, write that it was quiet and say what you checked. An honest thin
                      week is a good entry; an invented busy one is not.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                <PrimaryButton href={FELLOWS_REPO}>Open the Fellows Repository</PrimaryButton>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 border rounded-lg">
                  <h3 className="text-xl font-bold mb-3">Real-World Impact</h3>
                  <p className="text-muted-foreground">
                    Work on cutting-edge AI projects with direct humanitarian applications, from enhancing literacy through music to developing accessible AI interfaces for underserved communities.
                  </p>
                </div>
                <div className="p-6 border rounded-lg">
                  <h3 className="text-xl font-bold mb-3">Professional Development</h3>
                  <p className="text-muted-foreground">
                    Build your portfolio with documented contributions, receive mentorship from industry experts, and gain valuable skills in project management, documentation, and collaborative development.
                  </p>
                </div>
                <div className="p-6 border rounded-lg">
                  <h3 className="text-xl font-bold mb-3">Evidence of Contributions</h3>
                  <p className="text-muted-foreground">
                    Build a portfolio of verified work, including reviewed code, datasets, diagrams, animation assets, films, tests, and honest accounts of what did not work.
                  </p>
                </div>
                <div className="p-6 border rounded-lg">
                  <h3 className="text-xl font-bold mb-3">Global Community</h3>
                  <p className="text-muted-foreground">
                    Connect with a diverse network of talented professionals committed to using AI for good, participating in team collaborations and community events that expand your professional horizons.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Projects pointer */}
      <section className="w-full py-12 md:py-20 bg-muted dark:bg-neutral-900">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <div className="p-6 md:p-8 border border-l-4 border-l-primary rounded-lg bg-background dark:bg-neutral-800">
            <h2 className="text-2xl font-bold mb-4">Our Projects</h2>
            <p className="text-muted-foreground mb-6">
              Our two open volunteer tracks are described <a href="#project-tracks" className="underline underline-offset-4 text-foreground hover:text-primary">above</a>. For information about other initiatives, see the{" "}
              <Link href="/projects" className="underline underline-offset-4 text-foreground hover:text-primary">
                Projects page
              </Link>
              . These special projects require a mentor recommendation and approval, and are not generally open.
            </p>
            <PrimaryButton href="/projects">View Projects</PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  )
}
