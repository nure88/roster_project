import Container from "./Container"

import "../../public/style/countbox.css";

const CountBox = ({onProgress, onResove}) => {
  return (
    <div className="text-black">
        
<Container>

<div className="flex flex-col mx-auto lg:justify-between justify-center items-center md:flex-row mt-6 gap-4">
<div className="countbox-bg bg-[url('/vector1.png')] mx-auto h-[300px] w-[400px] lg:h-[400px] lg:w-[500px] rounded-2xl flex items-center justify-center mr-11">
<div className="flex flex-col justify-center items-center">
<div className="flex flex-col justify-center items-center">
  
    <h4 className="text-white text-2xl font-bold text-center">In-Progess</h4>
      <p className="text-2xl font-bold text-white text-center">{onProgress}</p>
  </div> 
</div>
</div>
<div className="countbox2-bg bg-[url('/vector1.png')] bg-purple-400 h-[300px] w-[400px] lg:h-[400px] lg:w-[500px] rounded-2xl flex items-center justify-center">
    <div className="flex flex-col justify-center items-center">
    <h4 className="text-white text-2xl font-bold text-center">Resolve</h4>
      <p className="text-2xl font-bold text-white text-center">{onResove}</p>
     
</div>
</div>
</div>
    
</Container>
    </div>
  )
}

export default CountBox