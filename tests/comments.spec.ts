import { expect, test } from '@playwright/test';

interface CommentPayload {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

const postExamples: readonly CommentPayload[] = [
  {
    postId: 101,
    id: 101,
    name: 'Test name',
    email: 'testemail101@gardner.biz',
    body: 'Test body',
  },
  {
    postId: 102,
    id: 102,
    name: 'Test name',
    email: 'testemail102@gardner.biz',
    body: 'Test body',
  },
  {
    postId: 103,
    id: 103,
    name: 'Test name',
    email: 'testemail103@gardner.biz',
    body: 'Test body',
  },
];

test.describe('Comments API @comments @regression', () => {
  test('GET all comments @get_comment @smoke', async ({ request }) => {
    const response = await request.get('/comments');

    expect(response.status()).toBe(200);
  });

  test('GET comment 1 @get_comment', async ({ request }) => {
    const response = await request.get('/comments/1');

    expect(response.status()).toBe(200);
  });

  for (const id of [1, 2, 3]) {
    test(`GET comment ${id} from examples @get_comment`, async ({ request }) => {
      const response = await request.get(`/comments/${id}`);

      expect(response.status()).toBe(200);
    });
  }

  test('POST a comment @post_comment', async ({ request }) => {
    const payload: CommentPayload = {
      postId: 100,
      id: 100,
      name: 'Test name',
      email: 'testemail@gardner.biz',
      body: 'Test body',
    };
    const response = await request.post('/comments', {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    });

    expect(response.status()).toBe(201);
  });

  for (const payload of postExamples) {
    test(`POST comment with id ${payload.id} from examples @post_comment`, async ({ request }) => {
      const response = await request.post('/comments', {
        data: payload,
        headers: { 'Content-Type': 'application/json' },
      });

      expect(response.status()).toBe(201);
    });
  }
});
