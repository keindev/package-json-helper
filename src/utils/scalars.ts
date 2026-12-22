import type { JSONValue, Maybe } from '../types/base.js';
import { check, EMAIL_REGEXP, URL_REGEXP, validators } from './validators.js';
import type { IValidator } from './validators.js';

type IParser<T> = (value: JSONValue) => Maybe<T>;
type IParserWrapper<T> = (validators?: IValidator<NonNullable<T>>[]) => IParser<Maybe<T>>;

const parser = <T>(fn: IParser<T>): IParserWrapper<T> => {
  const wrapper = (validationList?: IValidator<NonNullable<T>>[]): IParser<Maybe<T>> => {
    const callback = (rawValue: JSONValue): Maybe<T> => {
      const value = fn(rawValue);

      return validationList && value !== undefined && value !== null
        ? check(value as NonNullable<T>, validationList)
        : value;
    };

    return callback;
  };

  return wrapper;
};

export const parsers = {
  getString: parser((v: JSONValue) => (typeof v === 'string' ? v : undefined)),
  getArray: parser((v: JSONValue) => (Array.isArray(v) ? v : [])),
  getObject: parser((v: JSONValue) => (typeof v === 'object' && !Array.isArray(v) && v !== null ? v : {})),
};

export const toString = parsers.getString();
export const toObject = parsers.getObject();
export const toArray = parsers.getArray();
export const toUrl = parsers.getString([
  validators.isMatchesRegExp("Url can't contain any non-URL-safe characters", URL_REGEXP),
]);
export const toEmail = parsers.getString([validators.isMatchesRegExp('Email address is not valid', EMAIL_REGEXP)]);
