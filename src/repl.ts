export function cleanInput(input: string): string[] {
    const words = input.split(" ");
    const nonEmptyWords = words.filter((word) => word != "");
    const output = nonEmptyWords.map((word) => word.trim().toLowerCase());
    return output;
}

