import { useState } from "react";
import questions from "./data";

const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <main className="container">
      <h1>Questions</h1>
      {
        (questions.map = (question) => {
          const [id, info, title] = question;
          return (
            <section>
              <div className="question">
                <header>{title}</header>
                {open} && <p>{info}</p>
              </div>
            </section>
          );
        })
      }
    </main>
  );
};
export default App;
