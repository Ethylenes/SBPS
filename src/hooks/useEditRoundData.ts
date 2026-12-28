import { useState, useCallback } from 'react';
import { type RoundData } from '../utils/types';

export function useEditRoundData() {
  const [roundData, setRoundData] = useState<RoundData>({ source: "", year: 0, round: 0, isRR: true, isHigh: true });

  const updateRoundData = useCallback((changes: Partial<RoundData>) => {
    setRoundData(prev => ({...prev, ...changes}));
  }, []);

  return {
    roundData,
    updateRoundData
  }
}
