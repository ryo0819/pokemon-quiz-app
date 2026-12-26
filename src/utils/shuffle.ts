// Fisher–Yates シャッフル。元の配列は変更せず、新しい配列を返す。
// `array.sort(() => Math.random() - 0.5)` は並びが偏るため使わない。
export const shuffle = <T>(items: readonly T[], random: () => number = Math.random): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
