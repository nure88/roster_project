
import { Suspense } from 'react';
import Cards from './components/Cards'
import Navbar from './components/Navbar'
import Loading from './components/Loading';
import Footer from './components/Footer';


const fetchPromice =async() => {
    const res = await fetch('/db.json');
    return res.json();
};


const App = () => {
const callFetchPromiceFun = fetchPromice();




  return (
    <div>
<Navbar />

<Suspense fallback= {<Loading />}>
<Cards callFetchPromiceFun={callFetchPromiceFun}/>
</Suspense>
<Footer />
    </div>
  )
}

export default App