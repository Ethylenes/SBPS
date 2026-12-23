
export function getT(idx: number, isAllTossup: boolean) {
  if (idx % 2 == 0 || isAllTossup) return true;
  else return false;
}
