import './App.css';
import { Route, Routes } from 'react-router-dom'; 
import Home from './components/home'; 
import About from './components/about';
import Create from './components/create';
import Navbar from './components/navbar';
import Edit from './components/edit'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Delete from './components/delete';


function App() {  
  const myWidth = 250;

  return (
    <div className="App">
         <LocalizationProvider dateAdapter={AdapterDayjs}>
         <Navbar
            drawerWidth={myWidth}
            content ={
              <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/create" element={<Create />} />
                  <Route path="/edit/:id" element={<Edit />} />
                  <Route path="/delete/:id" element={<Delete/>} />
               </Routes> 
               }
         />  
         </LocalizationProvider>
    </div>
  );
}

export default App;
