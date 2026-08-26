import { BrowserRouter as Router } from 'react-router-dom'
import AppRouter from './router/AppRouter'
import './styles/tokens.css'
import './styles/layout.css'
import './styles/componentes.css'

const App = () => {
  return (
    <Router>
        <AppRouter />
    </Router>
  )
}

export default App
