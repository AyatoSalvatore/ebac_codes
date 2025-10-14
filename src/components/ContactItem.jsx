import React, { useState } from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { editContact } from '../features/contacts/contactsSlice';

const Card = styled.div`
    background: white;
    border-radius: 10px;
    padding: 15px;
    margin: 10px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const Button = styled.button`
    background-color: ${({ color }) => color || '#4B0082'};
    color: white;
    border: none;
    border-radius: 5px;
    padding: 5px 8px;
    margin-left: 5px;
    cursor: pointer;
`;

export default function ContactItem({ contact, onDelete }) {
    const dispatch = useDispatch();
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState(contact);

    const handleSave = () => {
        dispatch(editContact(form));
        setEditMode(false);
    };

    return (
        <Card>
            {editMode ? (
                <>
                    <input
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                    />
                    <Button onClick={handleSave}>Salvar</Button>
                </>
            ) : (
                <>
                    <div>
                        <strong>{contact.name}</strong><br />
                        {contact.email}<br />
                        {contact.phone}
                    </div>
                    <div>
                        <Button onClick={() => setEditMode(true)}>Editar</Button>
                        <Button color="#B22222" onClick={onDelete}>Remover</Button>
                    </div>
                </>
            )}
        </Card>
    );
}