import { createSlice } from '@reduxjs/toolkit';

const contactsSlice = createSlice({
    name: 'contacts',
    initialState: [],
    reducers: {
        addContact: (state, action) => {
            state.push(action.payload);
        },
        removeContact: (state, action) => {
            return state.filter(contact => contact.id !== action.payload);
        },
        editContact: (state, action) => {
            const { id, name, email, phone } = action.payload;
            const contact = state.find(c => c.id === id);
            if (contact) {
                contact.name = name;
                contact.email = email;
                contact.phone = phone;
            }
        },
    },
});

export const { addContact, removeContact, editContact } = contactsSlice.actions;
export default contactsSlice.reducer;