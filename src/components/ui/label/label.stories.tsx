import { RiInformation2Fill } from '@remixicon/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import * as Label from './label';

const meta: Meta<typeof Label.Root> = {
  title: 'Form Elements/Label',
  component: Label.Root,
  argTypes: {},
  args: {},
};

export default meta;

type Story = StoryObj<typeof Label.Root>;

export const Default: Story = {
  render: () => (
    <Label.Root>
      First Name
      <Label.Asterisk />
      <Label.Sub>(Optional)</Label.Sub>
      <RiInformation2Fill className="text-text-disabled-300 size-4" />
    </Label.Root>
  ),
};
