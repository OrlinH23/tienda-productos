import { useProducto } from './Hooks/useProducto';
import FormularioProducto from './Components/FormularioProducto';
import ListaProductos from './Components/ListaProductos';

export default function App() {
  const { productos, loading, formData, isEditing, handleChange, handleSubmit, handleEdit, handleDelete, resetForm } = useProducto();

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Sistema de Inventario - José</h1>
          <p className="mt-2 text-sm text-slate-600">Consumo y control de operaciones CRUD en tiempo real mediante API Rest.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <FormularioProducto 
            formData={formData} 
            isEditing={isEditing} 
            loading={loading}
            handleChange={handleChange} 
            handleSubmit={handleSubmit} 
            resetForm={resetForm} 
          />
          <div className="lg:col-span-2">
            <ListaProductos 
              productos={productos} 
              loading={loading}
              handleEdit={handleEdit} 
              handleDelete={handleDelete} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}