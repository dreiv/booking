import { expect, test } from 'vite-plus/test';
import { render } from 'vitest-browser-vue';
import axe from 'axe-core';
import { createPinia } from 'pinia';
import { PiniaColada } from '@pinia/colada';
import App from '#/App.vue';
import router from '#/router';

test('renders App and displays MSW-intercepted search results', async () => {
  const pinia = createPinia();
  const { getByText, container } = await render(App, {
    global: { plugins: [pinia, PiniaColada, router] },
  });

  // Resolve the home route; GuestHomeView auto-runs a search that MSW intercepts.
  await router.push('/');
  await router.isReady();

  await expect.element(getByText('MSW Grand Hotel')).toBeInTheDocument();

  const results = await axe.run(container);
  expect(results.violations).toEqual([]);
});
