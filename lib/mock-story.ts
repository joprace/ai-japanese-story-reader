import type { DifficultyLevel, Story, StoryToken } from "@/types";

/**
 * MOCK DATA ONLY.
 * Phase 2 is UI-only, so this file stands in for the real
 * `/api/generate-story` endpoint (built in Phase 4) and the tokenizer +
 * validator (built in Phase 5). The shape returned here matches the real
 * `Story` type exactly, so nothing in the UI will need to change when the
 * real pipeline replaces it — only `page.tsx`'s fetch call does.
 */

interface MockStorySeed {
  topic: string;
  title: string;
  englishSummary: string;
  // [surface, reading | null, isWord]
  words: [string, string | null, boolean][];
}

const SEEDS: MockStorySeed[] = [
  {
    topic: "School",
    title: "がっこうの ともだち",
    englishSummary:
      "A student talks about their new friend at school, who they eat lunch with and study Japanese together.",
    words: [
      ["わたし", null, true],
      ["は", null, true],
      ["がっこう", null, true],
      ["で", null, true],
      ["新しい", "あたらしい", true],
      ["友達", "ともだち", true],
      ["に", null, true],
      ["会いました", "あいました", true],
      ["。", null, false],
      ["友達", "ともだち", true],
      ["の", null, true],
      ["名前", "なまえ", true],
      ["は", null, true],
      ["ゆき", null, true],
      ["さん", null, true],
      ["です", null, true],
      ["。", null, false],
      ["ゆき", null, true],
      ["さん", null, true],
      ["は", null, true],
      ["とても", null, true],
      ["親切", "しんせつ", true],
      ["です", null, true],
      ["。", null, false],
      ["毎日", "まいにち", true],
      ["、", null, false],
      ["いっしょ", null, true],
      ["に", null, true],
      ["ひる", null, true],
      ["ご", null, true],
      ["飯", "はん", true],
      ["を", null, true],
      ["食べます", "たべます", true],
      ["。", null, false],
      ["それから", null, true],
      ["、", null, false],
      ["図書館", "としょかん", true],
      ["で", null, true],
      ["日本語", "にほんご", true],
      ["を", null, true],
      ["勉強します", "べんきょうします", true],
      ["。", null, false],
      ["とても", null, true],
      ["楽しい", "たのしい", true],
      ["です", null, true],
      ["。", null, false],
    ],
  },
  {
    topic: "Weather",
    title: "きょうの てんき",
    englishSummary:
      "The narrator describes today's weather, decides to walk in the park, and drinks warm tea when it gets cold.",
    words: [
      ["きょう", null, true],
      ["は", null, true],
      ["いい", null, true],
      ["天気", "てんき", true],
      ["です", null, true],
      ["。", null, false],
      ["空", "そら", true],
      ["は", null, true],
      ["青い", "あおい", true],
      ["です", null, true],
      ["。", null, false],
      ["風", "かぜ", true],
      ["も", null, true],
      ["すこし", null, true],
      ["あります", null, true],
      ["。", null, false],
      ["わたし", null, true],
      ["は", null, true],
      ["公園", "こうえん", true],
      ["を", null, true],
      ["歩きます", "あるきます", true],
      ["。", null, false],
      ["午後", "ごご", true],
      ["、", null, false],
      ["すこし", null, true],
      ["寒く", "さむく", true],
      ["なりました", null, true],
      ["。", null, false],
      ["それで", null, true],
      ["、", null, false],
      ["あたたかい", null, true],
      ["お茶", "おちゃ", true],
      ["を", null, true],
      ["飲みました", "のみました", true],
      ["。", null, false],
      ["きょう", null, true],
      ["も", null, true],
      ["いい", null, true],
      ["一日", "いちにち", true],
      ["でした", null, true],
      ["。", null, false],
    ],
  },
  {
    topic: "Shopping",
    title: "スーパーで かいもの",
    englishSummary:
      "The narrator goes shopping at the supermarket with their mother, buys fruit and bread, and cooks dinner together.",
    words: [
      ["きょう", null, true],
      ["、", null, false],
      ["はは", null, true],
      ["と", null, true],
      ["スーパー", null, true],
      ["へ", null, true],
      ["行きました", "いきました", true],
      ["。", null, false],
      ["くだもの", null, true],
      ["と", null, true],
      ["パン", null, true],
      ["を", null, true],
      ["買いました", "かいました", true],
      ["。", null, false],
      ["りんご", null, true],
      ["は", null, true],
      ["とても", null, true],
      ["安かった", "やすかった", true],
      ["です", null, true],
      ["。", null, false],
      ["それから", null, true],
      ["、", null, false],
      ["家", "いえ", true],
      ["で", null, true],
      ["いっしょ", null, true],
      ["に", null, true],
      ["晩", "ばん", true],
      ["ご", null, true],
      ["飯", "はん", true],
      ["を", null, true],
      ["作りました", "つくりました", true],
      ["。", null, false],
      ["とても", null, true],
      ["おいしかった", null, true],
      ["です", null, true],
      ["。", null, false],
    ],
  },
];

function buildTokens(words: MockStorySeed["words"]): StoryToken[] {
  return words.map(([surface, , isWord]) => ({ surface, isWord }));
}

function joinJapanese(words: MockStorySeed["words"]): string {
  return words.map(([surface]) => surface).join("");
}

let lastIndex = -1;

/** Picks a different seed topic than last time, like the real generator will. */
function pickSeed(): MockStorySeed {
  if (SEEDS.length === 1) return SEEDS[0];
  let index = Math.floor(Math.random() * SEEDS.length);
  while (index === lastIndex) {
    index = Math.floor(Math.random() * SEEDS.length);
  }
  lastIndex = index;
  return SEEDS[index];
}

export function generateMockStory(level: DifficultyLevel): Story {
  const seed = pickSeed();
  return {
    id: `mock-${Date.now()}`,
    level,
    topic: seed.topic,
    title: seed.title,
    japanese: joinJapanese(seed.words),
    tokens: buildTokens(seed.words),
    englishSummary: seed.englishSummary,
    createdAt: new Date().toISOString(),
  };
}

/** Reading lookup for the furigana toggle (mock stand-in for vocabulary.json lookups). */
export function getMockReading(seedWords: MockStorySeed["words"], surface: string) {
  const found = seedWords.find(([s]) => s === surface);
  return found?.[1] ?? null;
}

// Exported so StoryDisplay can render furigana without re-deriving readings.
export function buildReadingMap(story: Story): Record<string, string> {
  const seed = SEEDS.find((s) => s.title === story.title);
  if (!seed) return {};
  const map: Record<string, string> = {};
  for (const [surface, reading] of seed.words) {
    if (reading) map[surface] = reading;
  }
  return map;
}
