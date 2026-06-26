import type { Producto } from '../Types/Producto';

interface ListaProductosProps {
  productos: Producto[];
  loading: boolean;
  handleEdit: (producto: Producto) => void;
  handleDelete: (id: string | number) => void;
}

export default function ListaProductos({ productos, loading, handleEdit, handleDelete }: ListaProductosProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-slate-800">📋 Catálogo de Inventario</h2>
        {loading && <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full animate-pulse">Conectando API...</span>}
      </div>

      {productos.length === 0 && !loading ? (
        <div className="text-center py-16 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
          <p className="text-slate-500 font-medium">Catálogo vacío en la API.</p>
        </div>
      ) : (
        <div className="overflow-x-auto max-h-[520px]">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-slate-50">
              <tr className="border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Artículo / Categoría</th>
                <th className="py-3 px-4">Precio</th>
                <th className="py-3 px-4">Ficha Técnica</th>
                <th className="py-3 px-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {productos.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900 line-clamp-1">{prod.title}</div>
                    <div className="text-xs text-blue-600 font-semibold uppercase">{prod.category}</div>
                  </td>
                  <td className="py-4 px-4 font-extrabold text-slate-800">
                    ${Number(prod.price).toFixed(2)}
                  </td>
                  <td className="py-4 px-4 max-w-[200px] truncate text-slate-500" title={prod.description}>
                    {prod.description}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => handleEdit(prod)} className="text-amber-600 hover:text-amber-700 text-xs font-bold uppercase tracking-wider">Editar</button>
                      <button onClick={() => prod.id && handleDelete(prod.id)} className="text-red-600 hover:text-red-700 text-xs font-bold uppercase tracking-wider">Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}