export const uniqueArray = <T>(arr: T[]): T[] => {
  return Array.from(new Set(arr));
};

export const flattenArray = <T>(arr: T[][]): T[] => {
  return arr.reduce((acc, val) => acc.concat(val), []);
};