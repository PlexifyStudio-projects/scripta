import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, vi } from 'vitest';

afterEach(cleanup);

// La nube y el portátil se cargan aparte: si un archivo de pruebas acaba antes, Vitest falla.
afterAll(async () => {
  vi.useRealTimers();
  await vi.dynamicImportSettled();
});
