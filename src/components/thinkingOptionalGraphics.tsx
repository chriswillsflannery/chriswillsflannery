// Graphics for /post/whenThinkingBecomesOptional. Every number comes from the essay text.
import { BLUE, Card, TAN } from "@/components/essayFigures";

const Bar = ({ label, value, pct, color }: { label: string; value?: string; pct: number; color: string }) => (
  <div>
    <div className="mb-1 flex justify-between text-sm text-neutral-300">
      <span>{label}</span>
      {value && <span className="font-semibold text-neutral-100">{value}</span>}
    </div>
    <div className="h-5 rounded-md bg-neutral-800">
      <div className="h-5 rounded-md" style={{ width: `${pct}%`, background: color }} />
    </div>
  </div>
);

export const LearningVsPerformance = () => (
  <Card
    title="Learning is not the same as performing"
    subtitle="Two ways to study the same material"
    note="Conceptual illustration, not quantitative data. After Soderstrom and Bjork (2015)."
  >
    <div className="grid gap-3 sm:grid-cols-2">
      {(
        [
          ["Rereading the textbook", "Feels easy", 85, 35],
          ["Recalling from memory", "Feels frustrating", 45, 80],
        ] as const
      ).map(([method, feel, now, later]) => (
        <div key={method} className="space-y-3 rounded-xl bg-neutral-950 p-4">
          <div>
            <div className="font-semibold text-neutral-100">{method}</div>
            <div className="text-sm text-neutral-400">{feel}</div>
          </div>
          <Bar label="Performance while practicing" pct={now} color={TAN} />
          <Bar label="What you remember later" pct={later} color={BLUE} />
        </div>
      ))}
    </div>
  </Card>
);

export const PracticeVersusExam = () => {
  // diverging bars around the no-AI baseline; scale: 50% = half the track
  const rows: [string, string, number, string][] = [
    ["Practice problems, standard GPT-4 chatbot", "+48%", 48, BLUE],
    ["Exam without AI, standard GPT-4 chatbot", "−17%", -17, TAN],
    ["Exam without AI, hint-giving GPT-4 tutor", "about the same", 0, BLUE],
  ];
  return (
    <Card
      title="Better practice, worse exam"
      subtitle="Nearly 1,000 high school math students, compared with students who worked without AI"
      note="Source: Bastani et al., PNAS (2025)."
    >
      <div className="space-y-4">
        {rows.map(([label, value, x, color]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between gap-4 text-sm text-neutral-300">
              <span>{label}</span>
              <span className="shrink-0 font-semibold text-neutral-100">{value}</span>
            </div>
            <div className="relative h-6 rounded-md bg-neutral-800">
              <div className="absolute inset-y-0 left-1/2 w-px bg-neutral-500" />
              {x !== 0 && (
                <div
                  className="absolute inset-y-0 rounded-md"
                  style={{
                    background: color,
                    width: `${Math.abs(x)}%`,
                    left: x > 0 ? "50%" : `${50 + x}%`,
                  }}
                />
              )}
            </div>
          </div>
        ))}
        <div className="flex justify-between text-xs text-neutral-500">
          <span>worse than no AI</span>
          <span>no AI</span>
          <span>better than no AI</span>
        </div>
      </div>
    </Card>
  );
};

export const EntryLevelGap = () => (
  <Card
    title="The entry-level gap"
    subtitle="Employment of 22 to 25 year olds in highly AI-exposed occupations, against the trend of their peers in less-exposed ones"
    note="Source: Brynjolfsson, Chandar and Chen, Stanford Digital Economy Lab. The researchers did not find a comparable gap among experienced workers, and don't attribute the whole difference to AI."
  >
    <div className="space-y-4">
      <Bar label="If it had kept pace with less-exposed peers" value="100" pct={100} color="#4B4B4B" />
      <Bar label="Actual" value="19% lower" pct={81} color={BLUE} />
    </div>
  </Card>
);
