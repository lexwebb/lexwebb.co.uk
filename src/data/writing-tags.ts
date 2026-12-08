/** Shared writing tags. Prefer reuse over inventing a one-off. */
export const WRITING_TAGS = [
  'ai',
  'tooling',
  'homelab',
  'hardware',
  'gaming',
  'linux',
] as const;

export type WritingTag = (typeof WRITING_TAGS)[number];
