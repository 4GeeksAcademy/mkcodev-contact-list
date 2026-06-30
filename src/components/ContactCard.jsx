import { useState } from "react"
import { useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"

const agendaSlug = "mkcodev"

function ContactCard({ contact }) {
  const { dispatch } = useGlobalReducer()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)

  const handleDelete = () => {
    fetch(`https://playground.4geeks.com/contact/agendas/${agendaSlug}/contacts/${contact.id}`, {
      method: "DELETE"
    }).then(() => {
      dispatch({ type: "delete_contact", payload: contact.id })
      setShowModal(false)
    })
  }

  return (
    <>
      <div className="card mb-2">
        <div className="card-body d-flex align-items-center">
          <img
            src={`https://i.pravatar.cc/100?u=${contact.id}`}
            className="rounded-circle me-4"
            style={{ width: "80px", height: "80px", objectFit: "cover" }}
            alt={contact.name}
          />
          <div className="flex-grow-1">
            <h5 className="mb-1">{contact.name}</h5>
            <p className="mb-0 text-muted">
              <i className="fa-solid fa-location-dot me-2"></i>
              {contact.address}
            </p>
            <p className="mb-0 text-muted">
              <i className="fa-solid fa-phone me-2"></i>
              {contact.phone}
            </p>
            <p className="mb-0 text-muted">
              <i className="fa-solid fa-envelope me-2"></i>
              {contact.email}
            </p>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => navigate(`/edit/${contact.id}`)}
            >
              <i className="fa-solid fa-pencil"></i>
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => setShowModal(true)}
            >
              <i className="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Delete contact</h5>
              </div>
              <div className="modal-body">
                Are you sure you want to delete <strong>{contact.name}</strong>?
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ContactCard
