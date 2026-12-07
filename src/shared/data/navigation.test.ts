import { describe, expect, it } from 'vitest';
import { getActiveNavTo, navItems } from './navigation';

describe('getActiveNavTo', () => {
  it('marks Home on the root path', () => {
    expect(getActiveNavTo(navItems, '/', '')).toBe('/');
    expect(getActiveNavTo(navItems, '/', '#team')).toBe('/');
  });
  it('marks About (and not Home) when the about hash is active', () => {
    expect(getActiveNavTo(navItems, '/', '#about')).toBe('/#about');
  });
  it('matches nested routes to their section', () => {
    expect(getActiveNavTo(navItems, '/team/sara-ahmadi', '')).toBe('/team');
    expect(getActiveNavTo(navItems, '/blog/some-post', '')).toBe('/blog');
  });
  it('returns undefined for unknown routes', () => {
    expect(getActiveNavTo(navItems, '/nope', '')).toBeUndefined();
  });
});
