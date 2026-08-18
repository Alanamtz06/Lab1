import React from 'react';
import {bancos} from  './assets/bancos';

export default function Primer() {

    console.log(bancos); 

    const getHeroeById = (name) => bancos.find ( (banco)=> banco.name===name);
    console.log(getHeroeById('Sabadell'));

    const promesa = new Promise( (resolve, reject) => {
      setTimeout( () => {
        },3000)
    });

    return (

    <div>
      <h1>Hola Mundo</h1>


      <h3>Lista de Bancos</h3>
    <ul>
    {bancos.map((a) => (
        <li key={a.code}>
          {a.code} — {a.name}
        </li>
      
              ) 
      
        ) 
    
      }
    </ul>
    
    </div>
    );
  


}
