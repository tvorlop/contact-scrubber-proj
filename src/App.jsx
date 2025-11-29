import { useState } from 'react'
import './App.css'

function App() {
  const [contacts] = useState([
    { id: 1, name: 'Marcus Chen', email: 'marcus.chen@email.com' },
    { id: 2, name: 'Priya Sharma', email: 'priya.sharma@outlook.net' },
    { id: 3, name: 'Eliza Thornwood', email: 'e.thornwood@mailbox.com' },
    { id: 4, name: 'Derek Okonkwo', email: 'dokonkwo@gmail.com' },
    { id: 5, name: 'Sophie Larsen', email: 'sophie.larsen@protonmail.com' },
  ])

  const [searchInput, setSearchInput] = useState('')

  const nameList = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchInput.toLowerCase()),
  )

  const searchNames = nameList.map((name) => <li key={name.id}>{name.name}</li>)

  const searchEmails = nameList.map((email) => (
    <li key={email.id}>{email.email}</li>
  ))

  return (
    <>
      <label>
        Search:{' '}
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />{' '}
      </label>
      <div className="contact-list">
        <div className="names">
          <label>Contact Name:</label>
          <ul>{searchNames}</ul>
        </div>
        <div className="emails">
          <label>Contact Email:</label>
          <ul>{searchEmails}</ul>
        </div>
      </div>
    </>
  )
}

export default App
