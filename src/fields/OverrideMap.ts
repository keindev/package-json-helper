import type { JSONValue } from '../types/base.js';
import { Field } from './Field.js';

export class OverrideMap extends Field {
  readonly map: Map<string, string | OverrideMap>;

  constructor({ map }: { map: Map<string, string | OverrideMap> }) {
    super();

    this.map = map;
  }

  getSnapshot(): JSONValue {
    if (!this.map.size) return undefined;

    return [...this.map.entries()].reduce(
      (acc, [key, value]) => ({
        ...acc,
        [key]: typeof value === 'string' ? value : value.getSnapshot(),
      }),
      {}
    );
  }
}
