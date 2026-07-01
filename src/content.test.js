import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, profile, strengths } from './content.js';

test('portfolio content includes clickable project detail entries', () => {
  assert.ok(profile.name);
  assert.ok(profile.email.includes('@'));
  assert.equal(projects.length >= 2, true);

  for (const project of projects) {
    assert.ok(project.id);
    assert.ok(project.title);
    assert.ok(project.cover.startsWith('/assets/'));
    assert.equal(project.images.length >= 2, true);
    assert.equal(project.strategy.length >= 3, true);
  }
});

test('strength cards cover the designer advantage section', () => {
  assert.equal(strengths.length >= 6, true);
  assert.ok(strengths.every((item) => item.title && item.text));
});
