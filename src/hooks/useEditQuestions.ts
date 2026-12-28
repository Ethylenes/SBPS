import { useState, useCallback } from 'react';
import { type Question } from "../utils/types";
import { DEFAULT_QUESTION } from '../utils/constants';
import { useStickyState } from './useStickyState';

export function useEditQuestions() {
  // const [questions, setQuestions] = useStickyState<Question[]>([], "questions");
  const [questions, setQuestions] = useState<Question[]>([]);

  const updateQuestion = useCallback((index: number, changes: Partial<Question>) => {
    setQuestions(prev =>
      prev.map((q,i) => (i === index) ? {...q, ...changes} : q))
  }, []);
  const deleteQuestion = useCallback((index: number) => {
    setQuestions(prev => prev.filter((_, i) => i !== index));
  }, []);

  const addQuestion = useCallback((index: number) => {
    setQuestions(prev => [
      ...prev.slice(0, index + 1),
      {...DEFAULT_QUESTION, subjectcode: questions[index].subjectcode},
      ...prev.slice(index + 1),
    ]);
  }, [questions]);

  return {
    questions,
    setQuestions,
    updateQuestion,
    deleteQuestion,
    addQuestion
  }
}
