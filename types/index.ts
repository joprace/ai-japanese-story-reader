/**
 * Core domain types shared across the app.
 * These mirror the shape of the JSON files in /data (built in Phase 3)
 * and the API request/response contracts (built in Phase 4+).
 */

/** The 5 internal difficulty levels. Level 5 = full N5 database. */
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export type PartOfSpeech =
  | "noun"
  | "verb"
  | "i-adjective"
  | "na-adjective"
  | "adverb"
  | "particle"
  | "expression"
  | "conjunction"
  | "counter"
  | "pronoun"
  | "other";

export interface VocabularyEntry {
  id: string;
  japanese: string; // e.g. "食べる"
  reading: string; // e.g. "たべる" (hiragana reading)
  meaning: string; // English meaning
  partOfSpeech: PartOfSpeech;
  level: DifficultyLevel;
  exampleSentence: string;
  exampleSentenceReading?: string;
  exampleSentenceMeaning?: string;
}

export interface GrammarEntry {
  id: string;
  pattern: string; // e.g. "〜は〜です"
  meaning: string;
  explanation: string;
  level: DifficultyLevel;
  exampleSentence: string;
  exampleSentenceReading?: string;
  exampleSentenceMeaning?: string;
}

export interface KanjiEntry {
  id: string;
  kanji: string;
  meaning: string;
  onyomi: string[];
  kunyomi: string[];
  strokeCount: number;
  level: DifficultyLevel;
  exampleWords: { word: string; reading: string; meaning: string }[];
}

/** A single clickable token in a generated story. */
export interface StoryToken {
  surface: string; // the text as it appears in the story
  isWord: boolean; // false for punctuation/whitespace (not clickable)
  vocabularyId?: string; // link to VocabularyEntry.id when known
}

export interface Story {
  id: string;
  level: DifficultyLevel;
  topic: string;
  title: string;
  japanese: string; // full raw story text
  tokens: StoryToken[]; // tokenized, clickable version
  englishSummary: string;
  createdAt: string;
}

export interface GenerateStoryRequest {
  level: DifficultyLevel;
}

export interface GenerateStoryResponse {
  story: Story;
}

export interface TutorRequest {
  storyId: string;
  storyJapanese: string;
  level: DifficultyLevel;
  selectedWord?: string;
  question: string;
}

export interface TutorResponse {
  answer: string;
}
