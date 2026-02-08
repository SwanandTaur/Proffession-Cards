import { useEffect, useState } from "react";
import leaf from "./assets/leaf.png";
import axios from "axios";

const App = () => {
  const [cards, setCards] = useState([]);
  const [editId, setEditId] = useState(null);

  function fetchCards() {
    axios.get("http://localhost:3000/api/cards").then((res) => {
      setCards(res.data.cards);
    });
  }

  useEffect(() => {
    fetchCards();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const { name, proffession, contact, email, website } = e.target.elements;

    const payload = {
      name: name.value,
      proffession: proffession.value,
      contact: contact.value,
      email: email.value,
      website: website.value,
    };

    if(editId){
      axios.put(`http://localhost:3000/api/cards/${editId}`, payload)
      .then(()=>{
        fetchCards()
        setEditId(null)
        e.target.reset()
      })
      return
    }

    axios
      .post("http://localhost:3000/api/cards", payload)
      .then(() => {
        fetchCards();
        e.target.reset()
      });
  }

  function handleDelete(cardId) {
    axios.delete(`http://localhost:3000/api/cards/${cardId}`).then(() => {
      fetchCards();
    });
  }

  function handleEdit(card) {
    const form = document.getElementById("cardForm");

    form.name.value = card.name;
    form.proffession.value = card.proffession;
    form.contact.value = card.contact;
    form.email.value = card.email;
    form.website.value = card.website;

    setEditId(card._id);
  }

  return (
    <>
      <div className="w-full h-screen p-10 flex justify-center bg-gray-900 items-center">
        <div className="w-full h-full bg-gray-200 rounded-lg border flex items-center justify-center gap-5 p-5">
          <div className="h-full w-[30%] bg-gray-500 rounded-lg">
            <form
              onSubmit={handleSubmit}
              className="w-full h-full p-5 flex flex-col gap-5"
              id="cardForm"
            >
              <input
                required
                name="name"
                className="bg-gray-700 px-3 py-1 text-xl w-full rounded-sm outline-none"
                type="text"
                placeholder="Enter name"
              />
              <input
                required
                name="proffession"
                className="bg-gray-700 px-3 py-1 text-xl w-full rounded-sm outline-none"
                type="text"
                placeholder="Enter Proffession"
              />
              <input
                required
                name="contact"
                className="bg-gray-700 px-3 py-1 text-xl w-full rounded-sm outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                type="number"
                placeholder="Enter contact number"
              />
              <input
                required
                name="email"
                className="bg-gray-700 px-3 py-1 text-xl w-full rounded-sm outline-none"
                type="email"
                placeholder="Enter email"
              />
              <input
                required
                name="website"
                className="bg-gray-700 px-3 py-1 text-xl w-full rounded-sm outline-none"
                type="text"
                placeholder="Enter website"
              />
              <button className="bg-blue-700 py-1 cursor-pointer text-xl rounded-sm uppercase active:scale-95">
                Submit
              </button>
            </form>
          </div>
          <div className="h-full w-[70%] bg-gray-500 rounded-lg p-5 flex flex-wrap gap-5 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {cards.map((card, idx) => {
              return (
                <div
                  key={card._id}
                  className="w-[48%] h-[50%] bg-gray-900 flex flex-col justify-between p-7 relative"
                >
                  <div className="flex flex-col gap-2">
                    <h2 className="text-2xl uppercase golden font-medium">
                      {card.name}
                    </h2>
                    <h4 className="uppercase text-sm golden font-extralight">
                      {card.proffession}
                    </h4>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-md golden font-medium">
                      {card.contact}
                    </h2>
                    <h4 className="text-sm golden font-extralight">
                      {card.email}
                    </h4>
                    <h4 className="text-sm golden font-extralight">
                      {card.website}
                    </h4>
                  </div>
                  <span
                    onClick={() => handleEdit(card)}
                    className="absolute top-3 right-12 bg-yellow-600/30 px-3 py-1 rounded text-xs cursor-pointer uppercase duration-300 ease-in-out hover:bg-yellow-600 active:scale-95"
                  >
                    Edit
                  </span>
                  <span
                    onClick={() => handleDelete(card._id)}
                    className="h-5 w-5 bg-red-600/30 rounded-full absolute right-3 top-3 cursor-pointer duration-300 ease-in-out hover:bg-red-600 hover:h-6 hover:w-6 active:scale-95"
                  ></span>
                  <img className="absolute bottom-2 right-2 h-35" src={leaf} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
