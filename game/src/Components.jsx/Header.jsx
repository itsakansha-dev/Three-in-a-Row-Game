import React,{useState}from 'react';
import Square from "./Square";
const Game=()=>{
    const [state,setstate]=useState(Array(9).fill(null));
    const[isTurn,setisTurn]=useState(true);

     const Checkwinner=()=>{
         const Winnerlogic=[
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        
            
         ];
         
     for(let logic of Winnerlogic){
      const [a,b,c]=logic;
      if(state[a]!==null && state[a]==state[b]&& state[a]==state[c])
       return true;
    
     }
     for(let logic of Winnerlogic){
     const[a,b,c]=logic;
     if(state[b]!==null && state[b]==state[c] && state[b]==state[c])
     return true;

     }
    
  return false;
};
const IsWinner=Checkwinner();
    const handleclick=(index)=>{
    const copystate= [...state]
 copystate[index]=isTurn?"X":"O";
setstate(copystate);
 setisTurn(!isTurn);
    };
return(
    <div className="board">
        {
        IsWinner?(<p className="hii"><b>hey you won this match</b></p>):(<>
<div>
<Square onClick={()=>handleclick(0)} value={state[0]}/>
<Square onClick={()=>handleclick(1)} value={state[1]}/>
<Square onClick={()=>handleclick(2)} value={state[2]}/>
<square onclick={()=>handleclick(3)} value={state[3]}/>
<square onclick={()=>handleclick(4)} value={state[4]}/>

</div>
<div>
<Square onClick={()=>handleclick(3)} value={state[3]}/>
<Square onClick={()=>handleclick(4)} value={state[4]}/>
<Square onClick={()=>handleclick(5)} value={state[5]}/>


</div>
<div>
<Square onClick={()=>handleclick(6)} value={state[6]}/>
<Square onClick={()=>handleclick(7)} value={state[7]}/>
<Square onClick={()=>handleclick(8)} value={state[8]}/>
</div></>) }


</div>
    
)
        };     
        
export default Game;