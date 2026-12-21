import {useNavigate, useOutletContext} from 'react-router';

export default function Recipe() {
  const navigate = useNavigate();
  const {recipe, index} = useOutletContext();
  const { name, picture, ingredients } = recipe;

  return (
    <div>
      <h2 id="name">{name}<button onClick={() => navigate(`/${index}/editRecipe`)}>edit</button></h2>
      <img id="picture" src={picture} />

      <h5>ingredients</h5>
      <ul id="ingredients">
        {ingredients.map(i => <li key={i}>{i}</li>)}
      </ul>
    </div>
  )
}
