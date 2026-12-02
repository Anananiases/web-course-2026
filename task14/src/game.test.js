import {
  SECRET_LENGTH,
  generateSecret,
  isValidGuess,
  countBullsAndCows,
  createGameState,
  addAttempt,
  formatAttempt,
} from "./game.js";

describe("generateSecret", () => {
  test("возвращает строку из 4 неповторяющихся цифр", () => {
    const secret = generateSecret();
    expect(secret).toHaveLength(SECRET_LENGTH);
    expect(new Set(secret.split("")).size).toBe(SECRET_LENGTH);
    expect(/^\d{4}$/.test(secret)).toBe(true);
  });

  test("при фиксированном random детерминированно генерирует 0123", () => {
    const sequence = [0.0, 0.1, 0.2, 0.3];
    let i = 0;
    const fakeRandom = () => sequence[i++];
    const secret = generateSecret(fakeRandom);
    expect(secret).toBe("0123");
  });
});

describe("isValidGuess", () => {
  test("принимает корректное 4-значное число с уникальными цифрами", () => {
    expect(isValidGuess("1234")).toBe(true);
  });

  test("отклоняет строку с повторяющимися цифрами", () => {
    expect(isValidGuess("1123")).toBe(false);
  });

  test("отклоняет строку неверной длины", () => {
    expect(isValidGuess("123")).toBe(false);
    expect(isValidGuess("12345")).toBe(false);
  });

  test("отклоняет строку с нецифровыми символами", () => {
    expect(isValidGuess("12a4")).toBe(false);
  });

  test("отклоняет не строку", () => {
    expect(isValidGuess(null)).toBe(false);
    expect(isValidGuess(1234)).toBe(false);
  });

  test("отклоняет пустую строку", () => {
    expect(isValidGuess("")).toBe(false);
  });
});

describe("countBullsAndCows", () => {
  test("полное совпадение даёт 4 быка и 0 коров", () => {
    expect(countBullsAndCows("1234", "1234")).toEqual({ bulls: 4, cows: 0 });
  });

  test("полное несовпадение даёт 0 быков и 0 коров", () => {
    expect(countBullsAndCows("1234", "5678")).toEqual({ bulls: 0, cows: 0 });
  });

  test("только коровы при перестановке цифр", () => {
    expect(countBullsAndCows("1234", "4321")).toEqual({ bulls: 0, cows: 4 });
  });

  test("смешанный случай: быки и коровы", () => {
    expect(countBullsAndCows("1234", "1243")).toEqual({ bulls: 2, cows: 2 });
  });

  test("один бык и несколько коров", () => {
    expect(countBullsAndCows("1234", "1789")).toEqual({ bulls: 1, cows: 0 });
    expect(countBullsAndCows("1234", "3142")).toEqual({ bulls: 0, cows: 4 });
  });
});

describe("game state", () => {
  test("createGameState создаёт чистое начальное состояние", () => {
    const state = createGameState("1234");
    expect(state).toEqual({
      secret: "1234",
      attempts: [],
      isFinished: false,
    });
  });

  test("addAttempt не мутирует исходное состояние", () => {
    const initial = createGameState("1234");
    const next = addAttempt(initial, "5678");
    expect(initial.attempts).toHaveLength(0);
    expect(next.attempts).toHaveLength(1);
    expect(next).not.toBe(initial);
  });

  test("addAttempt фиксирует победу при 4 быках", () => {
    const initial = createGameState("1234");
    const next = addAttempt(initial, "1234");
    expect(next.isFinished).toBe(true);
    expect(next.attempts[0]).toEqual({ guess: "1234", bulls: 4, cows: 0 });
  });

  test("addAttempt бросает ошибку при некорректном вводе", () => {
    const state = createGameState("1234");
    expect(() => addAttempt(state, "1123")).toThrow("Некорректный ввод");
  });

  test("formatAttempt форматирует попытку в человекочитаемую строку", () => {
    expect(formatAttempt({ guess: "1234", bulls: 1, cows: 2 })).toBe("1234 → 1 бык., 2 коров.");
  });
});