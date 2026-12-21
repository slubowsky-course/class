import { useNavigate } from 'react-router';

export default function RecipeList({ recipes }) {
  const navigate = useNavigate();

  function handleSelectRecipe(e) {
    navigate(`/${e.target.value}/recipe`);
  }

  return (
    <select id="recipes" onChange={handleSelectRecipe}>
      <option hidden>select a recipe</option>
      {recipes?.map((r, index) => <option key={/*r.id*/index} value={index}>{r.name}</option>)}
    </select>
  )
}
