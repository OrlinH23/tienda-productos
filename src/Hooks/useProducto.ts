import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import Swal from 'sweetalert2';
import type { Producto } from '../Types/Producto';

const API_URL = 'https://fakestoreapi.com/products';

export function useProducto() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<Producto>({
    title: '', price: '', description: '', category: ''
  });
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentId, setCurrentId] = useState<string | number | null>(null);

  // READ - Obtener datos de la API
  const cargarProductos = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error de API', text: 'No se pudieron recuperar los productos de la base de datos.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validarFormulario = (): boolean => {
    const { title, price, description, category } = formData;
    if (!title.trim() || !String(price).trim() || !description.trim() || !category.trim()) {
      Swal.fire({ icon: 'error', title: 'Campos vacíos', text: 'Todos los campos son requeridos.', confirmButtonColor: '#3B82F6' });
      return false;
    }
    if (isNaN(Number(price)) || Number(price) <= 0) {
      Swal.fire({ icon: 'error', title: 'Precio inválido', text: 'El precio debe ser un número positivo.', confirmButtonColor: '#3B82F6' });
      return false;
    }
    return true;
  };

  // CREATE / UPDATE
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    setLoading(true);
    try {
      if (isEditing && currentId) {
        // UPDATE (PUT)
        await fetch(`${API_URL}/${currentId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        
        setProductos(productos.map(p => p.id === currentId ? { ...formData, id: currentId } : p));
        setIsEditing(false);
        setCurrentId(null);
        Swal.fire({ icon: 'success', title: '¡Actualizado!', text: 'El producto fue modificado en la API.', timer: 1500, showConfirmButton: false });
      } else {
        // CREATE (POST)
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newProduct = await res.json();
        
        setProductos([{ ...formData, id: newProduct.id || Date.now() }, ...productos]);
        Swal.fire({ icon: 'success', title: '¡Creado!', text: 'Producto registrado con éxito en la API.', timer: 1500, showConfirmButton: false });
      }
      resetForm();
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Hubo un problema al procesar la operación con la API.' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (producto: Producto) => {
    setFormData({
      title: producto.title,
      price: producto.price,
      description: producto.description,
      category: producto.category
    });
    setIsEditing(true);
    setCurrentId(producto.id || null);
  };

  // DELETE
  const handleDelete = async (id: string | number) => {
    Swal.fire({
      title: '¿Eliminar producto?',
      text: "Se enviará una solicitud DELETE al servidor externo.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Sí, borrar',
      cancelButtonText: 'Cancelar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        setLoading(true);
        try {
          await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
          setProductos(productos.filter(p => p.id !== id));
          Swal.fire({ icon: 'success', title: 'Eliminado', text: 'Registro removido del servidor.', timer: 1500, showConfirmButton: false });
        } catch (error) {
          Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo procesar la baja en el servidor.' });
        } finally {
          setLoading(false);
        }
      }
    });
  };

  const resetForm = () => {
    setFormData({ title: '', price: '', description: '', category: '' });
    setIsEditing(false);
    setCurrentId(null);
  };

  return { productos, loading, formData, isEditing, handleChange, handleSubmit, handleEdit, handleDelete, resetForm };
}