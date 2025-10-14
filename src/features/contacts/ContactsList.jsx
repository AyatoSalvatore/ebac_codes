import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { removeContact } from './contactsSlice';
import ContactItem from '../../components/ContactItem';

const ListContainer = styled.div`
    max-width: 600px;
    margin: 0 auto;
`;

export default function ContactsList() {
    const contacts = useSelector(state => state.contacts);
    const dispatch = useDispatch();

    return (
        <ListContainer>
            {contacts.map(contact => (
                <ContactItem
                    key={contact.id}
                    contact={contact}
                    onDelete={() => dispatch(removeContact(contact.id))}
                />
            ))}
        </ListContainer>
    );
}