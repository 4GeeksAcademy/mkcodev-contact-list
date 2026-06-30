import { useState, useEffect } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"

const agendaSlug = "mkcodev"

export function AddContact() {
  const { id } = useParams()
  const { store, dispatch } = useGlobalReducer()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")

  useEffect(() => {
    if (id) {
      const contact = store.contacts.find(c => c.id === parseInt(id))
      if (contact) {
        setName(contact.name)
        setPhone(contact.phone)
        setEmail(contact.email)
        setAddress(contact.address)
      }
    }
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()

    const contactData = { name, phone, email, address }

    if (id) {
      fetch(`https://playground.4geeks.com/contact/agendas/${agendaSlug}/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData)
      })
        .then(res => res.json())
        .then(data => {
          dispatch({ type: "update_contact", payload: data })
          navigate("/")
        })
    } else {
      fetch(`https://playground.4geeks.com/contact/agendas/${agendaSlug}/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData)
      })
        .then(res => res.json())
        .then(data => {
          dispatch({ type: "add_contact", payload: data })
          navigate("/")
        })
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4">{id ? "Edit Contact" : "Add new contact"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Full name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Phone"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Address"
            value={address}
            onChange={e => setAddress(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary me-2">Save</button>
        <Link to="/" className="btn btn-secondary">Cancel</Link>
      </form>
    </div>
  )
}
