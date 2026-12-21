import recipeClasses from './Recipe.module.css';
//import './Recipe.css';
import { useEffect, useState, use } from 'react';
// import { useParams } from 'react-router';

export default function Recipe({ id }) {
  //const recipeClasses = {};
  //console.log(recipeClasses);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  //const { id } = useParams();
  const [recipe, setRecipe] = useState({});

  // const recipe = use(recipePromise);

  useEffect(() => {
    const abortController = new AbortController();

    (async () => {
      setLoading(true);
      setError();
      setRecipe({})

      try {
        const response = await fetch(`/x${id}.json`, { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        const result = await response.json();
        console.log(result);
        setRecipe(result);
      }
      catch (e) {
        if (e.name !== 'AbortError') {
          console.error('ooops', e);
          setError(e.message);
        }
      }
      finally {
        setLoading(false);
      }
    })();

    return () => {
      abortController.abort();
    }
  }, [id]);

  const { name, picture, ingredients } = recipe;

  //foo();

  return (
    <>
      {error && <h5 className={recipeClasses.error}>oops - {error}</h5>}
      {loading
        ? <h1 className={recipeClasses.wait}>loading...</h1>
        : <div>
          <h2 id="name">{name}</h2>
          <img id="picture" src={picture} />

          <h5>ingredients</h5>
          <ul id="ingredients">
            {ingredients?.map(i => <li key={i}>{i}</li>)}
          </ul>
        </div>}
    </>
  )
}


/*export async function recipeLoader(id) {
  try {
    const response = await fetch(`/${id}.json`);
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    return response.json();
  }
  catch (e) {
    console.error('ooops', e);
  }
}*/
