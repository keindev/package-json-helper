import { describe, expect, it } from 'vitest';

import { BugsLocation, ExportMap, Info, Link, Package, Person, Repository } from '../index.js';

describe('Public entry point', () => {
  it('Create package and field instances', () => {
    const person = new Person({ name: 'Barney Rubble', email: 'b@rubble.com', url: 'https://example.com' });
    const bugs = new BugsLocation({ url: 'https://example.com/issues', email: 'issues@example.com' });
    const repository = new Repository({ url: 'https://github.com/owner/project.git' });
    const exportMap = new ExportMap({ map: new Map([['.', './index.js']]) });

    expect(new Package({ name: 'test' })).toBeInstanceOf(Package);
    expect(person).toBeInstanceOf(Info);
    expect(person.getSnapshot()).toBe('Barney Rubble <b@rubble.com> (https://example.com)');
    expect(bugs.getSnapshot()).toEqual({ url: 'https://example.com/issues', email: 'issues@example.com' });
    expect(repository).toBeInstanceOf(Link);
    expect(repository.getSnapshot()).toBe('https://github.com/owner/project.git');
    expect(exportMap.getSnapshot()).toBe('./index.js');
  });
});
