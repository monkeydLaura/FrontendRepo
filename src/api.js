import axios from "axios";

const API_URL = "http://localhost:5000/api/juegos";

export const getJuegos = async () => {
    const res = await axios.get(API_URL);
    return res.data;
};

export const addJuego = async (juego) => {
    const res = await axios.post(API_URL, juego);
    return res.data
};

export const updateJuego = async (id, juego) => {
    const res = await axios.put(`${API_URL}/${id}`, juego);
    return res.data;
};

export const deleteJuego = async (id) => {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
};

export const getReseñas = async () => {
    const res = await fetch('http://localhost:5000/api/resenas');
    return await res.json();
};

export const deleteReseña = async (id) => {
    const res = await fetch(`http://localhost:5000/api/resenas/${id}`, {
        method: 'DELETE'
    });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return await res.json();
};// Commit 9 placeholder
