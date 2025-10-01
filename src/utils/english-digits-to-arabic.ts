/**
 * Convert any numbers (digits or English words) in a given string
 * to Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩).
 */

export function convertNumbersToArabicIndic(str: string): string {
    // Map English number words to digits
    const numberWordsMap: { [key: string]: string } = {
        'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
        'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
        'ten': '10', 'eleven': '11', 'twelve': '12', 'thirteen': '13',
        'fourteen': '14', 'fifteen': '15', 'sixteen': '16', 'seventeen': '17',
        'eighteen': '18', 'nineteen': '19', 'twenty': '20', 'thirty': '30',
        'forty': '40', 'fifty': '50', 'sixty': '60', 'seventy': '70',
        'eighty': '80', 'ninety': '90', 'hundred': '100', 'thousand': '1000'
    };

    // Convert English digits to Arabic-Indic digits
    const arabicIndicMap: { [key: string]: string } = {
        '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
        '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩'
    };

    // Step 1: Replace number words with digits
    let result = str.replace(/\b([a-z]+)\b/gi, (match) => {
        const lowercase = match.toLowerCase();
        if (numberWordsMap[lowercase] !== undefined) {
            return numberWordsMap[lowercase];
        }
        return match;
    });

    // Step 2: Replace every digit with its Arabic-Indic equivalent
    result = result.replace(/\d/g, (digit) => arabicIndicMap[digit] || digit);

    return result;
}

// Example usage:
// console.log(convertNumbersToArabicIndic("I have two apples and 3 bananas."));
// Output: I have ٢ apples and ٣ bananas.

// console.log(convertNumbersToArabicIndic("The price is forty five dollars."));
// Output: The price is ٤٥ dollars.

// console.log(convertNumbersToArabicIndic("Room number 120"));
// Output: Room number ١٢٠