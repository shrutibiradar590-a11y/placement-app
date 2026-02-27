import type { HistoryEntry } from '../types';
import { updateFinalScore } from './analysisEngine';

const STORAGE_KEY = 'kodnest_history';

export function getHistory(): HistoryEntry[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];

    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];

    // Validate each entry
    const validEntries: HistoryEntry[] = [];
    for (const entry of parsed) {
      if (isValidEntry(entry)) {
        validEntries.push(entry);
      }
    }

    return validEntries;
  } catch (error) {
    console.error('Error loading history:', error);
    return [];
  }
}

export function saveHistoryEntry(entry: HistoryEntry): void {
  try {
    const history = getHistory();
    const existingIndex = history.findIndex((h) => h.id === entry.id);

    if (existingIndex >= 0) {
      history[existingIndex] = entry;
    } else {
      history.unshift(entry);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error saving history:', error);
  }
}

export function getHistoryEntry(id: string): HistoryEntry | null {
  const history = getHistory();
  return history.find((h) => h.id === id) || null;
}

export function deleteHistoryEntry(id: string): void {
  try {
    const history = getHistory().filter((h) => h.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error deleting history:', error);
  }
}

export function updateSkillConfidence(
  entryId: string,
  skill: string,
  confidence: 'know' | 'practice'
): HistoryEntry | null {
  const entry = getHistoryEntry(entryId);
  if (!entry) return null;

  entry.skillConfidenceMap[skill] = confidence;
  entry.finalScore = updateFinalScore(entry);
  entry.updatedAt = new Date().toISOString();

  saveHistoryEntry(entry);
  return entry;
}

function isValidEntry(entry: unknown): entry is HistoryEntry {
  if (typeof entry !== 'object' || entry === null) return false;

  const e = entry as Record<string, unknown>;

  return (
    typeof e.id === 'string' &&
    typeof e.createdAt === 'string' &&
    typeof e.updatedAt === 'string' &&
    typeof e.jdText === 'string' &&
    typeof e.baseScore === 'number' &&
    typeof e.finalScore === 'number' &&
    typeof e.extractedSkills === 'object' &&
    typeof e.skillConfidenceMap === 'object'
  );
}
