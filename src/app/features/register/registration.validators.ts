import { maxLength, minLength, pattern, type SchemaPath, validate } from '@angular/forms/signals';

const NAME_PATTERN =
  /^[\p{Script=Latin}\p{Script=Arabic}]+(?:[\p{Script=Latin}\p{Script=Arabic}'’ -]*[\p{Script=Latin}\p{Script=Arabic}])?$/u;
const EGYPTIAN_MOBILE_PATTERN = /^(?:01[0125]\d{8}|\+201[0125]\d{8}|00201[0125]\d{8})$/;

export function nameRules(path: SchemaPath<string>): void {
  minLength(path, 2, { message: 'Name must be at least 2 characters.' });
  maxLength(path, 50, { message: 'Name must be no more than 50 characters.' });
  validate(path, ({ value }) => {
    const name = value().trim();
    if (!name) {
      return { kind: 'nameRequired', message: 'Enter your name.' };
    }
    if (!NAME_PATTERN.test(name)) {
      return {
        kind: 'nameFormat',
        message: 'Use Arabic or English letters, spaces, hyphens, or apostrophes only.',
      };
    }
    return null;
  });
}

export function passwordRules(path: SchemaPath<string>): void {
  minLength(path, 8, { message: 'Password must be at least 8 characters.' });
  maxLength(path, 64, { message: 'Password must be no more than 64 characters.' });
  validate(path, ({ value }) => {
    const password = value();
    if (!password || password.length < 8 || password.length > 64) {
      return null;
    }
    if (!/\p{L}/u.test(password)) {
      return { kind: 'passwordLetter', message: 'Password must contain at least one letter.' };
    }
    if (!/\p{N}/u.test(password)) {
      return { kind: 'passwordNumber', message: 'Password must contain at least one number.' };
    }
    if (!/[\p{P}\p{S}]/u.test(password)) {
      return {
        kind: 'passwordSpecialCharacter',
        message: 'Password must contain at least one special character.',
      };
    }
    return null;
  });
}

export function egyptianMobile(path: SchemaPath<string>): void {
  pattern(path, EGYPTIAN_MOBILE_PATTERN, {
    message: 'Enter a valid Egyptian mobile number, such as 01012345678.',
  });
}
