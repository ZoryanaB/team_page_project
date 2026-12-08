import {Route, Routes} from 'react-router';

import TeamPage from './teamPage.tsx';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<TeamPage />} />
      </Routes>
    </div>
  )
}

export default App