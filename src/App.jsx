import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import Usuarios from "./components/Usuarios";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

function App(){
  const [usuarios,setUsuarios] = useState([])


useEffect(() => {
  getUsuarios();
}, [])

async function getUsuarios() {
  const {data,error} = await supabase.from("usuarios").select();
  if(error){
    console.error(error);
    return;
  }
  setUsuarios(data);
  console.log(data);
}

return (
  <>
    <h1>Usuarios</h1>
    {
      usuarios.map((usuario)=>(
        <Usuarios key={usuario.id} {...usuario} />  
      ))
    }
  </>
)
};

export default App