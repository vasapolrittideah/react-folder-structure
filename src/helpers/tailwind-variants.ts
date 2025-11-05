import { createTV } from 'tailwind-variants';

import { twMergeConfig } from './class-names';

export type { VariantProps, ClassValue } from 'tailwind-variants';

export const tv = createTV({
  twMergeConfig,
});
