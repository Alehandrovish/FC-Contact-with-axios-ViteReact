import { useState, useEffect } from "react";
import { nanoid } from "nanoid/non-secure";
import ContactList from "./components/ContactList/ContactList";
import ContactForm from "./components/ContactForm/ContactForm";
import "./reset.css";
import "./App.css";
import api from "./api/contact-service";

function App() {
  const CLEAR_PERSON_DATA = {
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  };

  const [arrContacts, setArrContacts] = useState([]);
  const [personData, setPersonData] = useState(CLEAR_PERSON_DATA);

  useEffect(() => {
    const getDataForLoad = async function () {
      try {
        const response = await api.get("/");
        return setArrContacts(response.data);
      } catch (error) {
        console.log(`getting data error: ${error}`);
      }
    };
    getDataForLoad();
  }, []);

  async function deleteContact(id) {
    try {
      await api.delete(`/${id}`);
      const newContacts = arrContacts.filter((contact) => contact.id !== id);
      setArrContacts(newContacts);
      setPersonData(CLEAR_PERSON_DATA);
    } catch (error) {
      console.log(`delete error: ${error}`);
    }
  }

  async function addNewContact(contact) {
    try {
      contact.id = nanoid();
      const response = await api.post("/", contact);
      setArrContacts([...arrContacts, response.data]);
      setPersonData(CLEAR_PERSON_DATA);
    } catch (error) {
      console.log(`add error: ${error}`);
    }
  }

  async function editExistingContact(contact) {
    try {
      const response = await api.put(`/${contact.id}`, contact);
      const newContact = arrContacts.map((cont) =>
        cont.id !== contact.id ? cont : response.data
      );
      setArrContacts(newContact);
    } catch (error) {
      console.log(`edit error: ${error}`);
    }
  }

  function saveNewArrContacts(contact) {
    if (contact.id) {
      editExistingContact(contact);
    } else {
      addNewContact(contact);
    }
  }

  function handleEditMode(contact) {
    setPersonData(contact);
  }

  function handleAddMode() {
    setPersonData(CLEAR_PERSON_DATA);
  }

  return (
    <article className="content-wrapper">
      <h1>Contact list</h1>
      <section className="content-block">
        <ContactList
          contacts={arrContacts}
          onDelete={deleteContact}
          onEditMode={handleEditMode}
          idOfItem={personData.id}
          onAddMode={handleAddMode}
        />
        <ContactForm
          personData={personData}
          saveNewArrContacts={saveNewArrContacts}
          onDelete={deleteContact}
        />
      </section>
    </article>
  );
}

export default App;
