/**
 * Theme system tests
 */

import { ThemeProvider } from '../src/themes/theme';

describe('Theme System', () => {
  beforeEach(() => {
    ThemeProvider.resetTheme();
  });

  test('should have default theme', () => {
    const theme = ThemeProvider.getTheme();
    expect(theme.colors).toBeDefined();
    expect(theme.spacing).toBeDefined();
    expect(theme.typography).toBeDefined();
  });

  test('should set custom theme', () => {
    const customTheme = {
      colors: { primary: '#ff0000' }
    };

    ThemeProvider.setTheme(customTheme);
    const theme = ThemeProvider.getTheme();
    expect(theme.colors.primary).toBe('#ff0000');
  });

  test('should merge theme properties', () => {
    ThemeProvider.mergeTheme({
      colors: { primary: '#00ff00' }
    });

    const theme = ThemeProvider.getTheme();
    expect(theme.colors.primary).toBe('#00ff00');
    expect(theme.colors.secondary).toBeDefined(); // Should preserve defaults
  });

  test('should get theme value by path', () => {
    const value = ThemeProvider.getThemeValue('colors.primary');
    expect(value).toBeDefined();
  });
});

