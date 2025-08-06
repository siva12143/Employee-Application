import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import EmployeeForm from './componunts/employeeForm';
import Dashboard from './componunts/dashboard';
import SalaryForm from './componunts/salaryForm';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/employee" element={<EmployeeForm/>} />
        <Route path="/salary" element={<SalaryForm/>} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
