export type ThemeMode = 'dark' | 'light';

export const darkTheme = {
  mode: 'dark' as ThemeMode,
  background: '#0B0F19',
  surface: '#151C2C',
  surfaceBorder: 'rgba(255, 255, 255, 0.08)',
  glassBackground: 'rgba(21, 28, 44, 0.75)',
  glassBorder: 'rgba(255, 255, 255, 0.12)',

  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',

  accentCyan: '#00F2FE',
  accentBlue: '#4FACFE',
  accentPurple: '#764BA2',
  accentPink: '#FF0844',
  accentGold: '#FFB800',
  accentEmerald: '#10B981',

  primaryGradient: ['#00F2FE', '#4FACFE'] as const,
  purpleGradient: ['#667EEA', '#764BA2'] as const,
  sunsetGradient: ['#FF0844', '#FFB199'] as const,
  emeraldGradient: ['#10B981', '#059669'] as const,
  cardGlow: 'rgba(0, 242, 254, 0.15)',

  orbIdle: '#4FACFE',
  orbListening: '#FFB800',
  orbThinking: '#764BA2',
  orbSpeaking: '#00F2FE',
};

export const lightTheme = {
  mode: 'light' as ThemeMode,
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceBorder: 'rgba(0, 0, 0, 0.08)',
  glassBackground: 'rgba(255, 255, 255, 0.90)',
  glassBorder: 'rgba(0, 0, 0, 0.10)',

  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',

  accentCyan: '#0284C7',
  accentBlue: '#2563EB',
  accentPurple: '#7C3AED',
  accentPink: '#E11D48',
  accentGold: '#D97706',
  accentEmerald: '#059669',

  primaryGradient: ['#0284C7', '#2563EB'] as const,
  purpleGradient: ['#7C3AED', '#6D28D9'] as const,
  sunsetGradient: ['#E11D48', '#F43F5E'] as const,
  emeraldGradient: ['#059669', '#047857'] as const,
  cardGlow: 'rgba(2, 132, 199, 0.15)',

  orbIdle: '#2563EB',
  orbListening: '#D97706',
  orbThinking: '#7C3AED',
  orbSpeaking: '#0284C7',
};

export const getThemeColors = (mode: ThemeMode = 'dark') => {
  return mode === 'light' ? lightTheme : darkTheme;
};

export const colors = { ...darkTheme };

export const setGlobalTheme = (mode: ThemeMode) => {
  const target = mode === 'light' ? lightTheme : darkTheme;
  Object.assign(colors, target);
};
