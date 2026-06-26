import { type ChangeEvent, type FormEvent } from 'react';
import type { Producto } from '../Types/Producto';

interface FormularioProductoProps {
  formData: Producto;
  isEditing: boolean;
  loading: boolean;
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  resetForm: () => void;
}

export default function FormularioProducto({ formData, isEditing, loading, handleChange, handleSubmit, resetForm }: FormularioProductoProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-5">
        {isEditing ? '📝 Modificar Producto' : '➕ Nuevo Producto'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nombre Comercial</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            disabled={loading}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white disabled:opacity-50" 
            placeholder="Ej. Smart TV 55 Pulgadas" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Precio Unitario ($)</label>
          <input 
            type="text" 
            name="price" 
            value={formData.price} 
            onChange={handleChange} 
            disabled={loading}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white disabled:opacity-50" 
            placeholder="Ej. 450.00" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Categoría</label>
          <input 
            type="text" 
            name="category" 
            value={formData.category} 
            onChange={handleChange} 
            disabled={loading}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white disabled:opacity-50" 
            placeholder="Ej. Tecnología" 
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Ficha de Descripción</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            rows={3} 
            disabled={loading}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none disabled:opacity-50" 
            placeholder="Especificaciones técnicas..." 
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button 
            type="submit" 
            disabled={loading}
            className={`flex-1 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-50 ${isEditing ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {loading ? 'Sincronizando...' : isEditing ? 'Guardar Cambios' : 'Registrar'}
          </button>
          {isEditing && (
            <button 
              type="button" 
              onClick={resetForm} 
              disabled={loading} 
              className="px-4 py-2.5 bg-slate-200 text-slate-700 text-sm font-medium rounded-xl hover:bg-slate-300 disabled:opacity-50"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}