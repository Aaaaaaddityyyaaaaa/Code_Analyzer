import { Form, useActionData, useLoaderData, useNavigate, useNavigation } from "react-router";
import { checkUser, removeUser } from "../../util"
import { useEffect, useRef, useState } from "react";
import ChatBox from "../Componenets/ChatBox";


export async function loader()
{
    const validation  = await checkUser() ; 
    return validation ; 
}

export async function action({request})
{
    const formdata = await request.formData();
    const question = formdata.get("prompt")
    if(question.trim()==="")
    {
      return null 
    }
    const res  =  await fetch("http://localhost:5000/api/user/chat" , {method:"POST",
      headers:{"Content-Type": "application/json"} , body:JSON.stringify({question:question})
    })
    const answer  = await res.json()
    return answer ; 

}

export default function Chat()
{
  const promptref = useRef(null);
  const chatAreaRef = useRef(null)  ;
  const validated = useLoaderData()
  const navigate = useNavigate()
  const actiondata = useActionData() ; 
  const navigation  = useNavigation()
  const isSubmitting = navigation.state === "submitting"
  useEffect(()=>{
    if(validated==false)
    {
      navigate("/authenticate")
    }

    const ta = promptref.current ; 
    if(!ta) return;
    const height =()=>
    {
      ta.style.height = "auto" ; 
      ta.style.height = ta.scrollHeight + "px";
    }
    height()
    ta.addEventListener("input", height);
    return () => ta.removeEventListener("input", height);
  },[validated ])

  const [state , setState] = useState([])

  useEffect(()=>{
    if(actiondata)
    {
      setState(prev=>[...prev , {question: actiondata.question, answer: actiondata.answer}])
      promptref.current.value=""
      const ta = promptref.current;
      ta.style.height = "auto";
    }
  },[actiondata])


  useEffect(()=>{
    const ca  = chatAreaRef.current ; 
    if(ca)
    {
      ca.scrollTop = ca.scrollHeight ; 
    }
  },[isSubmitting,state])
  function remove()
  {
    removeUser() ; 
    navigate("/")
  }

  

  return <>
    <header className="header-chat">
    <h1>Code_Analyzer</h1>
    <button onClick={remove}>logout</button>
  </header>
    {isSubmitting&&<div className="chat-loading-overlay"><div className="spinner"></div></div>}
    <main className="chat-main">
  <div className="chat-area" ref={chatAreaRef}>
    {state.map((message,idx)=>( <ChatBox key={idx} question={message.question} answer={message.answer}/>))}
  </div>
  <div className="prompt-area">
    <Form method="post">
      <textarea name="prompt" className="prompt" ref={promptref} rows={2} cols={90}></textarea>
      <button disabled={isSubmitting}>{isSubmitting?"sending":"send"}</button>
    </Form>
  </div>
  </main>
  </>
}