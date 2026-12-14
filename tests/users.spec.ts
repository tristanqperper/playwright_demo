import { expect, test } from '@playwright/test';
import { maskSensitiveData } from './support/mask-sensitive-data';

test.describe('Users API @users @regression', () => {
  test('GET all users and then GET the first user @get', async ({ request }) => {
    const usersResponse = await request.get('/users');

    expect(usersResponse.status()).toBe(200);
    const users = await usersResponse.json();
    const firstUserResponse = await request.get(`/users/${users[0].id}`);

    expect(firstUserResponse.status()).toBe(200);
  });

  test('POST a user and read the created id @post', async ({ request }) => {
    const response = await request.post('/users', {
      data: {
        name: 'Test User',
        username: 'testuser',
        email: 'test@user.com',
        address: {
          street: 'Has No Name',
          suite: 'Apt. 123',
          city: 'Electri',
          zipcode: '54321-6789',
        },
      },
    });

    expect(response.status()).toBe(201);
    const createdUser = await response.json();
    console.log('created id is:', createdUser.id);
  });

  test('mask sensitive values before logging @utility', () => {
    const logText = '{"email":"demo@example.com","password":"demo-password",'
      + '"authorization":"Bearer demo-token"}';

    expect(maskSensitiveData(logText)).toBe(
      '{"email":"***","password":"***","authorization":"***"}',
    );
  });
});
