import axios from 'axios'
import { useEffect, useState } from 'react';
import Cards from './Components/Cards'

const App = () => {
  const [userData,setUserData]=useState([]);
  const [index,setIndex]=useState(1);
  async function getData(){
    const Data =await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserData(Data.data);
    
  }
  useEffect(()=>{
    getData();
  } , [index])
  let PrintUserAvailable=<h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 
  translate-x-1/2 translate-y-1/2 font-semibold'>Loading....</h3>;
  if(userData.length > 0){
    PrintUserAvailable= userData.map((elem,idx)=>{
      return <div key={idx}>
        <Cards elem={elem}/>
      </div>
    })
  }
  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <div className='flex h-[92%] flex-wrap p-2 gap-4'>
        {PrintUserAvailable}
      </div>
      <div className='flex  justify-center items-center gap-6 p-4'>
        <button onClick={()=>{
          if(index>1){
            setIndex(index-1)
            PrintUserAvailable=setUserData([]);
          }
          }
        } className='bg-amber-400 px-4 py-2 rounded text-black font-semibold text-sm cursor-pointer active:scale-95'>Prev</button>
        <h4>Page {index}</h4>
        <button onClick={()=>{
          setIndex(index+1)
          PrintUserAvailable=setUserData([])
        }  
        } className='bg-amber-400 px-4 py-2 rounded text-black font-semibold text-sm cursor-pointer active:scale-95'>Next</button>
      </div>
    </div>
  )
}

export default App
