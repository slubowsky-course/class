import {useParams, useNavigate} from 'react-router';

export default function Recipe({ recipes }) {
  const navigate = useNavigate();
  const {index} = useParams();
  const recipe = recipes[index];
  const { name, picture, ingredients } = recipe;

  return (
    <div>
      <h2 id="name">{name}<button onClick={() => navigate(`/editRecipe/${index}`)}>edit</button></h2>
      <img id="picture" src={picture} />

      <h5>ingredients</h5>
      <ul id="ingredients">
        {ingredients.map(i => <li key={i}>{i}</li>)}
      </ul>
    </div>
  )
}
