import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export default function RecipeList() {
  const [recipes, setRecipes] = useState();

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch('/recipes.json');
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        const result = await response.json();
        console.log(result);
        setRecipes(result);
      }
      catch (e) {
        console.error('ooops', e);
      }
    })();
  }, []);

  const navigate = useNavigate();

  function handleSelectRecipe(e) {
    navigate(`/${e.target.value}/recipe`);
  }

  return (
    <select id="recipes" onChange={handleSelectRecipe}>
      <option hidden>select a recipe</option>
      {recipes?.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
    </select>
  )
}
