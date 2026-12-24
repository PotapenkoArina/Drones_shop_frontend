import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";

const CODE_LENGTH = 6;

export function VerificationCodeInput({
  value,
  onChange,
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.padEnd(CODE_LENGTH).slice(0, CODE_LENGTH);

  const insertDigits = (index: number, insertedDigits: string) => {
    const next = digits.split("");
    const digitsToInsert = insertedDigits.slice(0, CODE_LENGTH - index);
    digitsToInsert.split("").forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    onChange(next.join(""));
    inputs.current[Math.min(index + digitsToInsert.length, CODE_LENGTH - 1)]?.focus();
  };

  const updateDigit = (index: number, digit: string) => {
    const next = digits.split("");
    next[index] = digit;
    onChange(next.join(""));
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>, index: number) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH - index);
    if (!pastedDigits) return;
    insertDigits(index, pastedDigits);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace" && !digits[index].trim() && index > 0) {
      inputs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < CODE_LENGTH - 1) {
      event.preventDefault();
      inputs.current[index + 1]?.focus();
    }
  };

  return (
    <div className="verification-code" role="group" aria-label="Код із шести цифр">
      {Array.from({ length: CODE_LENGTH }, (_, index) => (
        <input
          key={index}
          ref={(input) => {
            inputs.current[index] = input;
          }}
          className="verification-code__input"
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          pattern="[0-9]*"
          maxLength={1}
          aria-label={`Цифра ${index + 1} з ${CODE_LENGTH}`}
          value={digits[index].trim()}
          disabled={disabled}
          onChange={(event) => {
            const enteredDigits = event.target.value.replace(/\D/g, "");
            if (enteredDigits.length > 1) {
              insertDigits(index, enteredDigits);
              return;
            }
            const digit = enteredDigits.slice(-1);
            updateDigit(index, digit);
            if (digit && index < CODE_LENGTH - 1) {
              inputs.current[index + 1]?.focus();
            }
          }}
          onPaste={(event) => handlePaste(event, index)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        />
      ))}
    </div>
  );
}
