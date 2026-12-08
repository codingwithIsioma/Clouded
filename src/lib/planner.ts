/**
 * Turns an assignment brief into a step plan without any AI service.
 * It reads the brief's own structure (numbered tasks, "Part A", "Task 2"…) and
 * its must/should/deliverable lines, and wraps them in a study workflow.
 * Steps say what to focus on; they never say how to solve anything.
 */

export type PlanStep = { title: string; focus: string; concepts: string[]; effortHours: number };
export type Requirement = { text: string; kind: "must" | "should" | "deliverable" };
export type Plan = { title: string; summary: string; steps: PlanStep[]; requirements: Requirement[]; concepts: string[] };

const clean = (s: string) => s.replace(/^[\s•\-*–·\d.)(]+/, "").replace(/\s+/g, " ").trim();

function lines(text: string) {
  return text
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Pulls must/should/deliverable lines out of a brief. */
export function extractRequirements(text: string): Requirement[] {
  const sentences = text
    .replace(/\r/g, "")
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z])/)
    .map(clean)
    .filter((s) => s.length > 8 && s.length < 400);
  const out: Requirement[] = [];
  const seen = new Set<string>();
  for (const s of sentences) {
    const l = s.toLowerCase();
    let kind: Requirement["kind"] | null = null;
    if (/\b(must|required|requirement|shall|need to|needs to|ensure|mandatory)\b/.test(l)) kind = "must";
    else if (/\b(submit|deliverables?|screenshots?|repository|repo link|readme|upload|provide a link|include|push to)\b/.test(l)) kind = "deliverable";
    else if (/\b(should|recommended|bonus|optional|nice to have|extra credit)\b/.test(l)) kind = "should";
    if (kind && !seen.has(l)) {
      seen.add(l);
      out.push({ text: s, kind });
    }
  }
  return out.slice(0, 40);
}

const TECH = [
  "Kubernetes", "Docker", "Docker Compose", "Terraform", "Ansible", "AWS", "EC2", "S3", "VPC", "IAM", "Load balancer", "Auto Scaling", "Route 53",
  "CloudFormation", "Lambda", "Nginx", "Apache", "Linux", "Bash scripting", "SSH", "Git", "GitHub Actions", "CI/CD", "Jenkins", "Helm",
  "Prometheus", "Grafana", "DNS", "SSL/TLS", "Subnets", "Security groups", "Bastion host", "Ingress", "Service", "Deployment", "ConfigMap",
  "Secret", "Persistent volume", "Namespace", "Monitoring", "Logging", "Azure", "GCP", "Python", "Node.js", "PostgreSQL", "MySQL", "Redis",
  "Route tables", "Internet gateway", "NAT gateway", "CloudFront", "RDS", "CloudWatch", "ECS", "EKS", "ECR", "Dockerfile", "kubectl", "Pod",
  "Terraform state", "Terraform modules", "CIDR", "YAML", "systemd", "cron", "File permissions", "Infrastructure as code", "IAM roles", "Pull requests",
];

export function findConcepts(text: string) {
  const l = text.toLowerCase();
  return TECH.filter((t) => {
    const key = t.toLowerCase().split("/")[0];
    return new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:s|es)?\\b`, "i").test(l);
  }).filter((t, _i, all) => !(t === "Docker" && all.includes("Docker Compose") && !/\bdocker\b(?!\s*compose)/i.test(l)));
}

/** Lines that look like the brief's own tasks: "1. …", "Task 2: …", "Part B – …", "Step 3 …". */
function findTasks(text: string) {
  const re = /^(?:(?:task|part|step|section|exercise|question|q)\s*[\dA-Za-z]{1,3}\b[:.)\-–]?|\d{1,2}[.)]|[a-h][.)])\s+(.{6,})$/i;
  return lines(text)
    .map((l) => l.match(re))
    .filter((m): m is RegExpMatchArray => !!m)
    .map((m) => clean(m[1]))
    .filter((t) => t.length >= 6 && t.length < 220);
}

const conceptsIn = (s: string, all: string[]) => all.filter((c) => s.toLowerCase().includes(c.toLowerCase().split("/")[0]));

const shorten = (s: string, n = 70) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s);

/** How many steps to aim for: about one and a half per day you can work, between 6 and 24. */
export const targetSteps = (workDays: number) => Math.min(24, Math.max(6, Math.round(workDays * 1.5)));
export const MAX_STEPS = 30;

/**
 * Breaks a brief into small steps (mostly 30–90 minutes), spread over the time you have.
 * `target` is a soft goal for the number of steps; see targetSteps().
 */
export function planFromBrief(text: string, opts: { target?: number } = {}): Plan {
  const target = Math.min(MAX_STEPS, Math.max(6, opts.target ?? 10));
  const requirements = extractRequirements(text);
  const concepts = findConcepts(text);
  const tasks = findTasks(text);
  const title = shorten(lines(text)[0] ?? "Assignment", 80);
  const deliverables = requirements.filter((r) => r.kind === "deliverable");

  const before: PlanStep[] = [
    { title: "Read the brief end to end", focus: "Read it once without stopping, then again slowly. Mark every place it asks you to build, write or submit something.", concepts: [], effortHours: 0.5 },
    { title: "List what's required and what's unclear", focus: "Go through the requirements checklist. Write down anything you don't understand yet and the questions you need answered.", concepts: [], effortHours: 0.5 },
    ...concepts.slice(0, 6).map((c) => ({
      title: `Learn: ${c}`,
      focus: `Use the learning links for ${c}. Then explain it back in your own words: what it is, why it exists, and where it fits in this assignment.`,
      concepts: [c],
      effortHours: 1,
    })),
    { title: "Sketch your approach", focus: "Draw how the pieces connect and decide the order you'll build them in. Note what \u201cdone\u201d looks like for each part.", concepts: [], effortHours: 0.5 },
    { title: "Set up your environment", focus: "Create the project folder or repository and check that the tools and accounts you'll need are working.", concepts: [], effortHours: 0.5 },
  ];
  const after: PlanStep[] = [
    { title: "Test everything end to end", focus: "Run through the whole thing as if you were the marker. Fix anything that doesn't work before moving on.", concepts: [], effortHours: 1 },
    ...(deliverables.length
      ? [{ title: "Prepare the deliverables", focus: `Gather what the brief asks you to hand in: ${deliverables.slice(0, 4).map((d) => `\u201c${shorten(d.text, 80)}\u201d`).join(" · ")}.`, concepts: [], effortHours: 1 }]
      : []),
    { title: "Check against the brief and submit", focus: "Tick off every requirement, re-read any grading criteria, then submit before the deadline.", concepts: [], effortHours: 0.5 },
  ];

  // The work itself: the brief's own tasks if it has them, otherwise its "must" lines.
  const source = (tasks.length >= 2 ? tasks : requirements.filter((r) => r.kind === "must").map((r) => r.text)).slice(0, 14);
  const room = Math.max(2, target - before.length - after.length);
  const work: PlanStep[] = [];
  if (source.length) {
    // Give each task a "start" and a "finish" step, unless the brief has so many tasks that would be too many steps.
    const split = source.length <= 8 || room >= source.length * 2;
    for (const t of source) {
      const cs = conceptsIn(t, concepts).slice(0, 4);
      if (split) {
        work.push(
          { title: `Start: ${shorten(t, 60)}`, focus: `Get a first rough version of this part working: \u201c${shorten(t, 140)}\u201d. Don't polish yet.`, concepts: cs, effortHours: 1 },
          { title: `Finish and check: ${shorten(t, 50)}`, focus: "Complete this part, test it, and compare it against what the brief asks for.", concepts: cs, effortHours: 1 },
        );
      } else {
        work.push({ title: `Work on: ${shorten(t, 60)}`, focus: `Focus on what the brief asks for here: \u201c${shorten(t, 140)}\u201d. Decide what \u201cdone\u201d looks like before you start.`, concepts: cs, effortHours: 1.5 });
      }
    }
  } else {
    const generic = [
      { title: "Build a first rough version", focus: "Get the main thing the brief asks for working end to end, even if it's rough." },
      { title: "Fill in the missing parts", focus: "Add everything else the brief mentions, one requirement at a time." },
      { title: "Handle the 'should' items", focus: "Look at the optional and recommended items and do the ones you have time for." },
      { title: "Tidy up and document", focus: "Clean up what you built and write down how it works while it's fresh." },
    ];
    for (const g of generic.slice(0, Math.min(generic.length, room))) work.push({ ...g, concepts: concepts.slice(0, 3), effortHours: 1.5 });
  }

  return { title, summary: "", steps: [...before, ...work, ...after].slice(0, MAX_STEPS), requirements, concepts };
}
