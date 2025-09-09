// app/components/Sidebar.tsx
import { LoaderFunction } from "@remix-run/node";
import  Button  from './ui/button'

export const loader:LoaderFunction = async ()=>{
  return null;
}

export default function Sidebar() {

  return (
    <>
    <div style={{width:"300px",height:"300px", display:"flex", justifyContent:"center", alignItems:"center"}}>
      <Button onClick={()=>console.log("hello")} variant='secondary'>new</Button>
      <div style={{ height: '100vh' }}>
        
      </div>
    </div>
    </>
  );
}

