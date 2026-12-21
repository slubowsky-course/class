import { useNavigate, useOutletContext } from 'react-router';

import RecipeForm from './RecipeForm';


export default function EditRecipe({ onEditingRecipe }) {
  const navigate = useNavigate();
  const {recipe, index} = useOutletContext();

  console.log(recipe);

  const handleSubmit = e => {
    e.preventDefault();
    const editedRecipe = Object.fromEntries(new FormData(e.target).entries());
    editedRecipe.ingredients = editedRecipe.ingredients.split(',');
    onEditingRecipe(editedRecipe, index);

    navigate(`/recipe/${index}`);
  }

  return (
    <>
      <div><strong>edit recipe</strong></div>
      <RecipeForm onSubmit={handleSubmit} recipe={recipe} />
    </>
  )
}
