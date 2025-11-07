import React, { useEffect, useState } from 'react'


const ws= new WebSocket('ws://localhost:8000/ws')
let chats = []

function listenChats() {
  
  ws.addEventListener('open', (ev)=>{
    console.log('connection established.')
  });

  
  return new Promise(()=>{
    let counter=0
    setTimeout(()=>{
      counter++
      chats.push(`At ${counter}`)
    }, 800)

    console.log(`counter : ${counter}`)
  });
}

function ChatApp() {
  const [chats, setChats] = useState([])
    listenChats();
  
    ws.addEventListener('message',(str)=>{
      setChats(chats+str['text'])
    });
  

  return (
    <div>
      <img className='w-max h-max' src='assets/alternate_email_24dp.svg'/>
      <section className='w-max flex p-2'>
        <input type='text' className='p-2 m-6 border-2 rounded-lg' id='textInput' placeholder='type here..' />
        <img src='./assets/send_24dp.svg'/>
      </section>

      <p>{chats.join(',')}</p>
    </div>
  )
}

export default ChatApp