import { useState, useCallback } from 'react';
import { getPdfText } from '../services/pdfService';

export function usePdfExtractor() {
  const [extractedText, setExtractedText] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleJsonUpload = async (file: File) => {
    setIsProcessing(true); setError(null);

    try {
      const text = await file.text();
      const jsonData = JSON.parse(text);
      setExtractedText("JSON_DATA:" + JSON.stringify(jsonData));
    } catch (err) {
      setError('Failed to parse JSON file: ' + err);
    } finally {
      setIsProcessing(false);
    }
  }

  const handleFileUpload = useCallback(async (file: File) => {
    const filename = file.name.toLowerCase();

    if (file.type === 'application/json' || filename.endsWith('.json')) { await handleJsonUpload(file); return; }
    if (file.type === 'application/pdf' || filename.endsWith('.pdf')) {
      try {
        setIsProcessing(true); setError(null);

        const text = await getPdfText(file);
        setExtractedText(text);
        console.log(text);
      } catch (err) {
        console.error('Error extracting PDF text:', err);
        setError('Failed to extract text from the PDF.');
      } finally {
        setIsProcessing(false);
      }
      return;
    }

    setError('Please upload a valid PDF, JSON, Markdown (.md), or Mermaid (.mmd) file.');

  }, []);

  const resetState = useCallback(() => {
    setExtractedText('');
    setError(null);
  }, []);

  return {
    extractedText,
    isProcessing,
    error,
    handleFileUpload,
    resetState,
    handleJsonUpload,
  };
}
