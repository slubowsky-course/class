import './RecipeForm.css';
import { useNavigate } from 'react-router';

export default function RecipeForm({ onSubmit, recipe }) {
  const navigate = useNavigate();

  return (
    <form onSubmit={onSubmit}>
      <label>
        name: <input required name="name" defaultValue={recipe?.name} />
      </label>
      <label>
        picture: <input name="picture" defaultValue={recipe?.picture} />
      </label>
      <label>
        ingredients: <input name="ingredients" defaultValue={recipe?.ingredients} />
      </label>

      <button>save</button>
      <button onClick={() => navigate('/')}>cancel</button>
    </form>
  )
}
