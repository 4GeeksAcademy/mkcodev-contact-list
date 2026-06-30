export const initialStore = () => {
  return {
    contacts: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_contacts":
      return { ...store, contacts: action.payload }

    case "add_contact":
      return { ...store, contacts: [...store.contacts, action.payload] }

    case "update_contact":
      return {
        ...store,
        contacts: store.contacts.map(function (c) {
          if (c.id === action.payload.id) return action.payload
          return c
        })
      }

    case "delete_contact":
      return {
        ...store,
        contacts: store.contacts.filter(function (c) {
          return c.id !== action.payload
        })
      }

    default:
      throw Error("Unknown action.")
  }
}
