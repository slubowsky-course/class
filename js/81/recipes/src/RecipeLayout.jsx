import { Outlet } from 'react-router';

export default function RecipeLayout() {
  return (
    <>
      <div>Please enter recipe details</div>
      <Outlet />
    </>
  )
}
