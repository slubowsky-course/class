import './App.css';
import Header from './Header';
import { useState, Suspense, Component } from 'react';
import Recipe/*, { recipeLoader }*/ from './Recipe';
import RecipeList from './RecipeList';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router';
import { ErrorBoundary } from 'react-error-boundary';

export default function App() {
  const [id, setId] = useState(1);

  // const recipePromise = recipeLoader(2);

  {/*<BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <Header />
            <Outlet />
          </>
        }>
          <Route index element={<RecipeList />} />

          <Route path="/:id/recipe" element={<Recipe />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>*/}

    /*
    <ErrorBoundary fallbackRender={e => <h5>ooops - {e.toString()}</h5>}>
        <Suspense fallback={<div>loading...</div>}>
          <Recipe recipePromise={recipePromise} />
        </Suspense>
      </ErrorBoundary>*/

  return (
    <>
      <input className="error wait" value={id} onChange={e => setId(e.target.value)} />
      <Recipe id={id} />

    </>
  );
}

/*class ErrorBoundary extends Component {
  state = {
    hasError: false
  };

  static getDerivedStateFromError() { return { hasError: true } }

  render() {
    return (
      this.state.hasError ? this.props.fallback : this.props.children
    );
  }
}*/
