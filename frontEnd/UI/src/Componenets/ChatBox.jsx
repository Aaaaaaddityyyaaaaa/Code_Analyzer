export default function ChatBox({ question , answer})
{
  return<div className="chat-box">
    <pre className="question">{question}</pre>
    <pre className="answer">{answer}</pre>
  </div>
}