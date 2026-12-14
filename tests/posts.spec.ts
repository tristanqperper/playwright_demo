import { expect, test } from '@playwright/test';

interface PostPayload {
  userId: number;
  title: string;
  body: string;
}

const postExamples: readonly PostPayload[] = [
  { userId: 101, title: 'First Post', body: 'Mocked post request one' },
  { userId: 102, title: 'Second Post', body: 'Mocked post request two' },
  { userId: 103, title: 'Third Post', body: 'Mocked post request three' },
];

test.describe('Posts API @posts @regression', () => {
  test('GET all posts @get', async ({ request }) => {
    const response = await request.get('/posts');

    expect(response.status()).toBe(200);
  });

  test('GET post 1 @get', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
  });

  test('GET post 1 and display response @get', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    console.log(await response.json());
  });

  for (const postId of [1, 2, 3]) {
    test(`GET post ${postId} from examples @get`, async ({ request }) => {
      const response = await request.get(`/posts/${postId}`);

      expect(response.status()).toBe(200);
      console.log(await response.json());
    });
  }

  test('GET comments for post 2 and verify specific comment @get', async ({ request }) => {
    const response = await request.get('/comments', { params: { postId: 2 } });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          postId: 2,
          id: 6,
          name: 'et fugit eligendi deleniti quidem qui sint nihil autem',
          email: 'Presley.Mueller@myrl.com',
          body: 'doloribus at sed quis culpa deserunt consectetur qui praesentium\n'
            + 'accusamus fugiat dicta\n'
            + 'voluptatem rerum ut voluptate autem\n'
            + 'voluptatem repellendus aspernatur dolorem in',
        }),
      ]),
    );
  });

  test('GET comments for post 2 and verify specific email @get @verifyEmail', async ({ request }) => {
    const response = await request.get('/comments', { params: { postId: 2 } });

    expect(response.status()).toBe(200);
    const comments = await response.json();
    expect(comments.map((comment: { email: string }) => comment.email))
      .toContain('Presley.Mueller@myrl.com');
  });

  test('POST a new post @post', async ({ request }) => {
    const response = await request.post('/posts', {
      data: {
        userId: 312,
        title: 'Test posts',
        body: 'Mocked post request',
      },
      headers: { 'Content-Type': 'application/json' },
    });

    expect(response.status()).toBe(201);
    console.log(await response.json());
  });

  for (const payload of postExamples) {
    test(`POST ${payload.title} from examples @post`, async ({ request }) => {
      const response = await request.post('/posts', {
        data: payload,
        headers: { 'Content-Type': 'application/json' },
      });

      expect(response.status()).toBe(201);
      console.log(await response.json());
    });
  }
});
