import type { Maybe } from '../types/base.js';
import { toUrl } from '../utils/scalars.js';
import { Field } from './Field.js';

export abstract class Link extends Field {
  #url?: string;

  constructor(url?: string) {
    super();

    this.#url = url;
  }

  get url(): Maybe<string> {
    return this.#url;
  }

  set url(value: Maybe<string>) {
    this.#url = typeof value === 'string' ? toUrl(value) : undefined;
  }
}
