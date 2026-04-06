import { test, expect } from '@playwright/test';

const BASE_URL = 'http://universities.hipolabs.com';


// TC01: Status Code Validation
test('TC01 - Status Code Validation', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/search`, {
    params: { country: 'India' }
  });

  expect(response.status()).toBe(200);
});


// TC02: Response Structure Validation
test('TC02 - Response Structure Validation', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/search`, {
    params: { country: 'India' }
  });

  const data = await response.json();

  expect(Array.isArray(data)).toBeTruthy();
  expect(data.length).toBeGreaterThan(0);

  expect(data[0]).toHaveProperty('name');
  expect(data[0]).toHaveProperty('country');
  expect(data[0]).toHaveProperty('web_pages');
});


// TC03: Parametrized Country Validation
['India', 'United States', 'Australia'].forEach((country) => {
  test(`TC03 - Validate country = ${country}`, async ({ request }) => {
    const response = await request.get(`${BASE_URL}/search`, {
      params: { country }
    });

    const data = await response.json();

    data.forEach(university => {
      expect(university.country.toLowerCase())
        .toBe(country.toLowerCase());
    });
  });
});


// TC04: Invalid Input Handling
test('TC04 - Invalid Country', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/search`, {
    params: { country: 'InvalidCountryXYZ' }
  });

  const data = await response.json();

  expect(Array.isArray(data)).toBeTruthy();
  expect(data.length).toBe(0);
});


// TC05: Response Time Validation
test('TC05 - Response Time < 2s', async ({ request }) => {
  const start = Date.now();

  await request.get(`${BASE_URL}/search`, {
    params: { country: 'India' }
  });

  const end = Date.now();

  expect(end - start).toBeLessThan(2000);
});