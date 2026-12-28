import { renderToString } from 'katex';

export const LatexRender = ({ text }: { text: string }) => {
  const inlineRegex = /\$\$(.*?)\$\$/g;
  try {
    const processedText = text.replace(inlineRegex, (match, latex) => {
      try {
        return renderToString(latex, {
          displayMode: false,
          throwOnError: false,
        });
      } catch (err) {
        console.error("Latex rendering error:", err);
        return match;
      }
    });
    return <div dangerouslySetInnerHTML={{ __html: processedText }} />;
  } catch (err) {
    console.error("Latex processing error:", err);
    return <div>{text}</div>;
  }
};
