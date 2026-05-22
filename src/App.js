import './reset.css';
import './App.css';
import { BrowserRouter, Routes, Route } 
        from "react-router-dom";
import {
 Header,Navigation, Home,  About, Events,
 List1, List2, List3,Products,Contact,
 History,Location,Footer,
} from './Pages';

function App() {
  return (
  <BrowserRouter basename={process.env.PUBLIC_URL}>
   <Header/>
   <Navigation/>
   <Routes> 
        <Route path='/' element={<Home/>}/>
        <Route path='about' element={<About/>}>
        <Route path='history' element={<History/>}/>
        <Route path='location' element={<Location/>}/>
        </Route>
 
        <Route path='events' element={<Events/>}>
          <Route path='list1' element={<List1/>}/>
          <Route path='list2' element={<List2/>}/>
          <Route path='list3' element={<List3/>}/>
        </Route>

        <Route path='products' element={<Products/>}/>
        <Route path='contact' element={<Contact/>}/> 
    </Routes>
   <Footer/>
  </BrowserRouter>  
   
  );
}

export default App;
