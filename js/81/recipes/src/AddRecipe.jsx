import { useNavigate } from 'react-router';

import RecipeForm from './RecipeForm';

export default function AddRecipe({ onAddingRecipe }) {
  const navigate = useNavigate();
  const handleSubmit = e => {
    e.preventDefault();
    const newRecipe = Object.fromEntries(new FormData(e.target).entries());
    newRecipe.ingredients = newRecipe.ingredients.split(',');
    const newIndex = onAddingRecipe(newRecipe);

    navigate(`/recipe/${newIndex}`);
  }

  return (
    <>
      <div><strong>add recipe</strong></div>
      <RecipeForm onSubmit={handleSubmit} />
    </>
  )
}
