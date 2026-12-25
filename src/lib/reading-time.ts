/** Estimate prose reading plus time to inspect non-empty code lines. */
export function estimateReadingTime(content: string) {
  let codeLines = 0;
  const prose = content
    .replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code: string) => {
      codeLines += code.split("\n").filter((line) => line.trim()).length;
      return " ";
    })
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`|>~]/g, " ")
    .replace(/^\s*[-:\s]+$/gm, " ");
  const words = prose.match(/\S+/g)?.length ?? 0;
  // 200 prose words/minute plus five seconds per non-empty code line.
  const seconds = (words / 200) * 60 + codeLines * 5;
  const minutes = Math.max(1, Math.floor(seconds / 60));
  return {
    readingTime: minutes,
    readingTimeLabel: `${minutes} min`,
  };
}
