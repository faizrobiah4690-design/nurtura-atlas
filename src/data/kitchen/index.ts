import type { AgeStageId } from '../../types/parenting';
import { RECIPES_YOUNG } from './recipesYoung';
import { RECIPES_OLDER } from './recipesOlder';
import type { KitchenRecipe } from './types';

export * from './types';
export * from './guides';

export const ALL_KITCHEN_RECIPES: KitchenRecipe[] = [
  ...RECIPES_YOUNG,
  ...RECIPES_OLDER,
];

export function getRecipeById(id: string): KitchenRecipe | undefined {
  return ALL_KITCHEN_RECIPES.find((r) => r.id === id);
}

export function getRecipesByStage(stage: AgeStageId): KitchenRecipe[] {
  return ALL_KITCHEN_RECIPES.filter((r) => r.stage === stage);
}
