import React from 'react';
import ContactForm from './components/ContactForm';
import ContactsList from './features/contacts/ContactsList';
import { GlobalStyles } from './styles/GlobalStyles';

function App() {
  return (
    <>
      <GlobalStyles />
      <h1>Lista de Contatos</h1>
      <ContactForm />
      <ContactsList />
    </>
  );
}

export default App;