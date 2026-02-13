import './App.css';
import { TanStackDevtools } from '@tanstack/react-devtools';

const App = () => {
  return (
    <>
      <div className="content">
        <h1>Rspack import.meta repro</h1>
        <p>@tanstack/react-devtools mounted below.</p>
      </div>
      <TanStackDevtools
        plugins={[
          {
            id: 'repro',
            name: 'Repro',
            render: <div>Repro plugin</div>,
          },
        ]}
      />
    </>
  );
};

export default App;
