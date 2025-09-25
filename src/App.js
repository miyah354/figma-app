import './styles/App.css';
import './styles/theme.css';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout/Layout';
import TaskList from './components/Tasks/TaskList.js';
import Menu from './components/Layout/Menu';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Menu />
        <Layout>
          <TaskList />
        </Layout>
      </div>
    </ThemeProvider>
  );
}

export default App;
