import React,{useState} from "react";
import {Container, Button} from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css'

function App()
{
  
  const[count,setCount]=useState(0);

  return(
    <>
        <Container fluid className="counterapp p-5 mx-auto content">
         <h1 className="text-center">The count values is : {count}</h1>
          
          <hr/>
         <h4 className="text-center">

          <Button className="btn1" onClick={()=>{setCount(count+1)}}><span className=""></span>Increment</Button>
          
          <Button className="btn3 ms-3" onClick={()=>{setCount(0)}}><span className=""></span>Reset</Button>

          <Button className="btn2 ms-3" onClick={()=>{setCount(count-1)}}><span className=""></span>Decrement</Button>

          
      
         </h4>
        </Container>
    </>
  )
}
export default App