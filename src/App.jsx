import { Link, useRoutes } from 'react-router-dom'
import ShowCreators from './pages/ShowCreators'
import ViewCreator from './pages/ViewCreator'
import EditCreator from './pages/EditCreator'
import AddCreator from './pages/AddCreator'

const routes = [
  { path: '/', element: <ShowCreators /> },
  { path: '/creator/:id', element: <ViewCreator /> },
  { path: '/edit/:id', element: <EditCreator /> },
  { path: '/new', element: <AddCreator /> },
]

export default function App() {
  const element = useRoutes(routes)

  return (
    <>
      <nav>
        <ul>
          <li><strong><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Creatorverse</Link></strong></li>
        </ul>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/new" role="button">+ Add Creator</Link></li>
        </ul>
      </nav>
      <main>
        {element}
      </main>
    </>
  )
}
