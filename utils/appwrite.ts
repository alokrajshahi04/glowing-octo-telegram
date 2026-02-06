export const appwriteConfig = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ?? '',
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? '',
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID ?? '',
  workoutCollectionId: process.env.EXPO_PUBLIC_APPWRITE_WORKOUT_COLLECTION_ID ?? '',
};

export const isAppwriteConfigured = Boolean(
  appwriteConfig.endpoint &&
    appwriteConfig.projectId &&
    appwriteConfig.databaseId &&
    appwriteConfig.workoutCollectionId,
);

export interface AppwriteUser {
  $id: string;
  name?: string;
  email?: string;
}

export interface WorkoutLog {
  $id: string;
  userId: string;
  title: string;
  duration: number;
  intensity: string;
  $createdAt?: string;
}

interface AppwriteSession {
  $id: string;
  secret?: string;
}

interface AppwriteListResponse<T> {
  total: number;
  documents: T[];
}

let sessionSecret: string | null = null;

const ensureConfig = () => {
  if (!appwriteConfig.endpoint || !appwriteConfig.projectId) {
    throw new Error('Appwrite is not configured.');
  }
};

const buildHeaders = () => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': appwriteConfig.projectId,
  };

  if (sessionSecret) {
    headers['X-Appwrite-Session'] = sessionSecret;
  }

  return headers;
};

const request = async <T>(path: string, options: RequestInit = {}) => {
  ensureConfig();

  const response = await fetch(`${appwriteConfig.endpoint}${path}`, {
    ...options,
    headers: {
      ...buildHeaders(),
      ...(options.headers ?? {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Appwrite request failed.');
  }

  if (response.status === 204) {
    return null as T;
  }

  return (await response.json()) as T;
};

export const getCurrentUser = async () => {
  if (!appwriteConfig.endpoint || !appwriteConfig.projectId || !sessionSecret) {
    return null;
  }

  try {
    return await request<AppwriteUser>('/account', { method: 'GET' });
  } catch {
    return null;
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  const session = await request<AppwriteSession>('/account/sessions/email', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  sessionSecret = session.secret ?? session.$id;
  return request<AppwriteUser>('/account', { method: 'GET' });
};

export const signUpWithEmail = async (email: string, password: string, name?: string) => {
  await request('/account', {
    method: 'POST',
    body: JSON.stringify({
      userId: 'unique()',
      email,
      password,
      name,
    }),
  });

  return signInWithEmail(email, password);
};

export const signOutUser = async () => {
  if (!appwriteConfig.endpoint || !appwriteConfig.projectId || !sessionSecret) {
    return;
  }

  await request('/account/sessions/current', { method: 'DELETE' });
  sessionSecret = null;
};

const buildQueryString = (queries: string[]) => {
  const params = new URLSearchParams();
  queries.forEach((query) => params.append('queries[]', query));
  return params.toString();
};

export const listWorkoutLogs = async (userId: string) => {
  if (!isAppwriteConfigured) {
    throw new Error('Appwrite is not fully configured.');
  }

  const queries = buildQueryString([
    `equal("userId", ["${userId}"])`,
    'orderDesc("$createdAt")',
    'limit(5)',
  ]);

  return request<AppwriteListResponse<WorkoutLog>>(
    `/databases/${appwriteConfig.databaseId}/collections/${appwriteConfig.workoutCollectionId}/documents?${queries}`,
    { method: 'GET' },
  );
};

export const createWorkoutLog = async (payload: {
  userId: string;
  title: string;
  duration: number;
  intensity: string;
}) => {
  if (!isAppwriteConfigured) {
    throw new Error('Appwrite is not fully configured.');
  }

  return request<WorkoutLog>(
    `/databases/${appwriteConfig.databaseId}/collections/${appwriteConfig.workoutCollectionId}/documents`,
    {
      method: 'POST',
      body: JSON.stringify({
        documentId: 'unique()',
        data: payload,
      }),
    },
  );
};
