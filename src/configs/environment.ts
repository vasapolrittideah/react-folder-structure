import * as z from 'zod';

const environmentSchema = z.object({
  API_URL: z.string(),
  WEB_URL: z.string().optional().default('http://localhost:5173/'),
});

type Environment = z.infer<typeof environmentSchema>;

const createEnvironment = (): Environment => {
  const variables = Object.entries(import.meta.env).reduce<Record<string, string>>((acc, [currKey, currValue]) => {
    if (currKey.startsWith('VITE_APP_')) {
      acc[currKey.replace('VITE_APP_', '')] = currValue;
    }

    return acc;
  }, {});

  const parsed = environmentSchema.safeParse(variables);

  if (!parsed.success) {
    const fieldErrors = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`);

    throw new Error(
      `Invalid environment provided: The following variables are missing or invalid: ${fieldErrors.join(', ')}`,
    );
  }

  return parsed.data;
};

export const environment = createEnvironment();
