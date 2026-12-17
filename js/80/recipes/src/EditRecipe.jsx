import { useNavigate, useParams } from 'react-router';

import RecipeForm from './RecipeForm';


export default function EditRecipe({ onAddingRecipe, recipes }) {
  const navigate = useNavigate();
  const { index } = useParams();
  const recipe = recipes[index];

  console.log(recipe);

  const handleSubmit = e => {
    e.preventDefault();
    const newRecipe = Object.fromEntries(new FormData(e.target).entries());
    newRecipe.ingredients = newRecipe.ingredients.split(',');
    const newIndex = onAddingRecipe(newRecipe);

    navigate(`/recipe/${newIndex}`);
  }

  return (
    <>
      <div><strong>edit recipe</strong></div>
      <RecipeForm onSubmit={handleSubmit} recipe={recipe} />
    </>
  )
}
