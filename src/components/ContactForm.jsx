import React, { useState } from 'react';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { addContact } from '../features/contacts/contactsSlice';
import { v4 as uuidv4 } from 'uuid';

const Form = styled.form`
    display: flex;
    gap: 10px;
    justify-content: center;
    margin: 20px;
`;

const Input = styled.input`
    padding: 8px;
    border-radius: 5px;
    border: 1px solid #ccc;
`;

const Button = styled.button`
    background-color: #4B0082;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 5px;
    cursor: pointer;
`;

export default function ContactForm() {
    const dispatch = useDispatch();
    const [form, setForm] = useState({ name: '', email: '', phone: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.phone) return;
        dispatch(addContact({ id: uuidv4(), ...form }));
        setForm({ name: '', email: '', phone: '' });
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Input
                placeholder="Nome completo"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <Input
                placeholder="E-mail"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <Input
                placeholder="Telefone"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
            />
            <Button type="submit">Adicionar</Button>
        </Form>
    );
}