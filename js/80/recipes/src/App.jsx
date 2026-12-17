import './App.css';
import Header from './Header';
import NoRecipe from './NoRecipe';
import Recipe from './Recipe';
import { useState, useEffect } from 'react';
import RecipeList from './RecipeList';
import AddRecipe from './AddRecipe';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router';
import EditRecipe from './EditRecipe';

export default function App() {
  const [recipes, setRecipes] = useState();
  const [addingRecipe, setAddingRecipe] = useState();

  const handleAddRecipe = newRecipe => {
    // recipes.push(newRecipe);
    // setRecipes(recipes);

    setRecipes([...recipes, newRecipe]);

    setAddingRecipe(false);

    return recipes.length;
  }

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

  return (
    recipes ? <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <Header />
            <Outlet />
          </>
        }>
          <Route index element={<RecipeList recipes={recipes} />} />

          <Route path="/recipe/:index" element={recipes
            ? <Recipe recipes={recipes} />
            : <NoRecipe />} />

          <Route path="/addRecipe" element={<AddRecipe onAddingRecipe={handleAddRecipe} />} />

          <Route path="/editRecipe/:index" element={<EditRecipe onAddingRecipe={handleAddRecipe} recipes={recipes} />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
      : <h1>loading...</h1>
  )
}
