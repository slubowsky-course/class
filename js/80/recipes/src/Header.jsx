import { NavLink } from 'react-router';

export default function Header() {
  return (
    <>
      <header><h1>PCS Recipes</h1></header>
      <NavLink to="/">recipes</NavLink> | <NavLink to="/addRecipe">add recipe</NavLink> | <NavLink to="/foo">foo</NavLink>
      <hr />
    </>
  )
}
