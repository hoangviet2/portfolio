import Section from "./Section";

const skills = [
  { name: "Languages", items: "Python, Java, C/C++, JavaScript, TypeScript, Swift, HTML/CSS, R, MATLAB" },
  { name: "Frameworks", items: "React, React Native, Expo, Flutter, FastAPI, Flask, TensorFlow" },
  {
    name: "AI and data",
    items: "Claude, OpenAI APIs, Gemini, Amazon Bedrock (AgentCore), multi-agent RAG, OCR pipelines, Pandas, NumPy, SciPy, MNE-Python",
  },
  {
    name: "Cloud and tools",
    items: "AWS (S3, DynamoDB, SQS, Lambda, EC2, Cognito), Firebase, Supabase, Terraform, Docker, MongoDB, Chroma, Vercel, Git, Claude Code, Cursor, Figma",
  },
];

export default function InteractiveSkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="border-b border-line">
        {skills.map((s) => (
          <div key={s.name} className="grid gap-x-8 gap-y-1 py-5 border-t border-line md:grid-cols-[9.5rem_minmax(0,1fr)]">
            <dt className="text-sm text-faint">{s.name}</dt>
            <dd className="max-w-2xl text-[15px] leading-6 text-ink">{s.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
