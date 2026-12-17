import './RecipeForm.css';
import { useNavigate } from 'react-router';

export default function RecipeForm({ onSubmit, recipe }) {
  const navigate = useNavigate();

  return (
    <form onSubmit={onSubmit}>
      <label>
        name: <input required name="name" />
      </label>
      <label>
        picture: <input name="picture" />
      </label>
      <label>
        ingredients: <input name="ingredients" />
      </label>

      <button>save</button>
      <button onClick={() => navigate('/')}>cancel</button>
    </form>
  )
}
