import './App.css'
import DateTimeCard from './components/DateTimeCard';
import CodeSnippet from './components/CodeSnippet';

function App() {
  return (
    <>
      <h1>Rozdzial 3 Zadanie 3</h1>
        <DateTimeCard />
      <h1>Rozdzial 3 Zadanie 4</h1>
        <CodeSnippet title="Polska" language="pl"/>
        <CodeSnippet title="Niemcy" language="de"/>
        <CodeSnippet title="Francja" language="fr"/>
    </>

  );
}

export default App;
