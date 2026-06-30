import { useEffect } from "react"
import { Link } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import ContactCard from "../components/ContactCard"

const agendaSlug = "mkcodev"

export function Contacts() {
  const { store, dispatch } = useGlobalReducer()

  useEffect(() => {
    // create the agenda if it doesn't exist, then load contacts
    fetch(`https://playground.4geeks.com/contact/agendas/${agendaSlug}`, { method: "POST" })
      .then(() => fetch(`https://playground.4geeks.com/contact/agendas/${agendaSlug}/contacts`))
      .then(res => res.json())
      .then(data => {
        dispatch({ type: "set_contacts", payload: data.contacts })
      })
  }, [])

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-end mb-3">
        <Link to="/add">
          <button className="btn btn-success">Add new contact</button>
        </Link>
      </div>
      {store.contacts.length === 0 && (
        <p className="text-center text-muted mt-5">No contacts yet. Add one!</p>
      )}
      {store.contacts.map(contact => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  )
}
