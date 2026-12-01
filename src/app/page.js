import Flori from "@/components/flori/Flori";

const MOODS = [
  { mood: "happy", testo: "Tutto bene, che bella giornata!" },
  { mood: "thirsty", testo: "Ho sete! Tocca la terra prima di annaffiare." },
  { mood: "ignored", testo: "Ehi, mi stai ignorando?" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-semibold">Florì</h1>
      {MOODS.map(({ mood, testo }) => (
        <div
          key={mood}
          className="flex items-center gap-3 rounded-2xl bg-flori-soft p-3"
        >
          <Flori mood={mood} size={64} />
          <p className="font-bold text-flori-ink">{testo}</p>
        </div>
      ))}
    </main>
  );
}