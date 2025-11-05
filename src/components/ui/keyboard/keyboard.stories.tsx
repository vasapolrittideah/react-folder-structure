import { RiCommandLine } from '@remixicon/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import * as Keyboard from './keyboard';

const meta: Meta<typeof Keyboard.Root> = {
  title: 'Feedback/Keyboard',
  component: Keyboard.Root,
};

export default meta;

type Story = StoryObj<typeof Keyboard.Root>;

export const Default: Story = {
  render: () => (
    <Keyboard.Root>
      <RiCommandLine className="size-3" />K
    </Keyboard.Root>
  ),
};
