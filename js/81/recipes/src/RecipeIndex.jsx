import { Outlet, useParams } from 'react-router'

export default function RecipeIndex({recipes}) {
  const { index } = useParams();
  const recipe = recipes[index];

  return (
    <Outlet context={{recipe, index}}/>
  )
}
