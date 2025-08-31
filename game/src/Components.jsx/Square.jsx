import React from 'react';
const Square=(props)=>{
    
    return(
        
<div className="box" onClick={props.onClick} style={{border:"2px solid", height:"100px",width:"10vw",display:"flex",alignItems:'center',justifyContent:'center', }} >
    <p><b>{props.value}</b></p>
</div>
    )

};
export default Square;