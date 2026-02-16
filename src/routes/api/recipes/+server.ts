import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/prisma';

export const GET: RequestHandler = async () => {
  const recipes = await prisma.recipe.findMany({
    include: {
      author: true,
      ingredients: true
    }
  });
  return json(recipes);
};

export const POST: RequestHandler = async ({ request }) => {
  const data = await request.json();
  const recipe = await prisma.recipe.create({
    data: {
      title: data.title,
      description: data.description,
      instructions: data.instructions,
      authorId: data.authorId,
      ingredients: {
        create: data.ingredients
      }
    }
  });
  return json(recipe);
};
