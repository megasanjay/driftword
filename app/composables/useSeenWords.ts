import { createGlobalState, useLocalStorage } from "@vueuse/core";

/** Recent answers, oldest first, sent along so the server can avoid them */
export const useSeenWords = createGlobalState(() => {
  const seen = useLocalStorage<string[]>("driftword-seen", []);
  const addSeen = (words: string[]) => {
    seen.value = [...seen.value, ...words].slice(-SEEN_LIMIT);
  };
  return { seen, addSeen };
});
