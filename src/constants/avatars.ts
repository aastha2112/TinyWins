export const AVATARS = [
  { id: 'sprout', emoji: '🌱', label: 'Sprout', backgroundColor: '#E8F8E8' },
  { id: 'sun', emoji: '☀️', label: 'Sunshine', backgroundColor: '#FFF3DE' },
  { id: 'wave', emoji: '🌊', label: 'Calm', backgroundColor: '#E6F4FE' },
  { id: 'butterfly', emoji: '🦋', label: 'Free', backgroundColor: '#FCE7F3' },
  { id: 'moon', emoji: '🌙', label: 'Dreamer', backgroundColor: '#EEE9FF' },
] as const;

export type AvatarId = (typeof AVATARS)[number]['id'];

export const getAvatar = (id?: string | null) =>
  AVATARS.find((avatar) => avatar.id === id) ?? null;
