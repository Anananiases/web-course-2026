export const SECRET_LENGTH = 4;

export function generateSecret(random = Math.random) {
  const digits = [];
  while (digits.length < SECRET_LENGTH) {
    const digit = Math.floor(random() * 10);
    if (!digits.includes(digit)) {
      digits.push(digit);
    }
  }
  return digits.join("");
}

export function isValidGuess(guess) {
  if (typeof guess !== "string") return false;
  if (!/^\d{4}$/.test(guess)) return false;
  const uniqueDigits = new Set(guess.split(""));
  return uniqueDigits.size === guess.length;
}

export function countBullsAndCows(secret, guess) {
  const secretDigits = secret.split("");
  const guessDigits = guess.split("");
  let bulls = 0;
  let cows = 0;
  guessDigits.forEach((digit, index) => {
    if (digit === secretDigits[index]) {
      bulls += 1;
    } else if (secretDigits.includes(digit)) {
      cows += 1;
    }
  });
  return { bulls, cows };
}

export function createGameState(secret) {
  return {
    secret,
    attempts: [],
    isFinished: false,
  };
}

export function addAttempt(state, guess) {
  if (!isValidGuess(guess)) {
    throw new Error("Некорректный ввод");
  }
  const result = countBullsAndCows(state.secret, guess);
  const attempt = { guess, ...result };
  const isFinished = result.bulls === SECRET_LENGTH;
  return {
    secret: state.secret,
    attempts: [...state.attempts, attempt],
    isFinished,
  };
}

export function formatAttempt(attempt) {
  return `${attempt.guess} → ${attempt.bulls} бык., ${attempt.cows} коров.`;
}