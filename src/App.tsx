import { 
  LayoutDashboard, 
  Package, 
  ArrowLeftRight, 
  HardDrive, 
  BarChart3, 
  User, 
  HelpCircle, 
  LogOut,
  Plus,
  Search,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  Menu,
  X,
  FileText,
  Database
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type View = 'dashboard' | 'products' | 'movements' | 'assets' | 'reports' | 'profile' | 'help' | 'docs';

interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
}

interface Stats {
  totalProducts: number;
  lowStock: number;
  totalValue: number;
  recentMovements: any[];
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
        : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const Card = ({ children, title, subtitle, icon: Icon }: { children: React.ReactNode, title?: string, subtitle?: string, icon?: any }) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
    {(title || Icon) && (
      <div className="px-6 py-4 border-bottom border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div>
          {title && <h3 className="font-semibold text-slate-800">{title}</h3>}
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
        {Icon && <Icon className="text-slate-400" size={20} />}
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

const StatCard = ({ label, value, icon: Icon, color, trend }: { label: string, value: string | number, icon: any, color: string, trend?: { val: string, up: boolean } }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend.up ? 'text-emerald-600' : 'text-rose-600'}`}>
            {trend.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            <span>{trend.val} vs mes anterior</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState<Stats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, productsRes] = await Promise.all([
          fetch('/api/stats'),
          fetch('/api/products')
        ]);
        const statsData = await statsRes.json();
        const productsData = await productsRes.json();
        setStats(statsData);
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                label="Total Productos" 
                value={stats?.totalProducts || 0} 
                icon={Package} 
                color="bg-blue-500" 
                trend={{ val: '+12%', up: true }}
              />
              <StatCard 
                label="Stock Crítico" 
                value={stats?.lowStock || 0} 
                icon={AlertTriangle} 
                color="bg-amber-500" 
              />
              <StatCard 
                label="Valor Inventario" 
                value={`$${stats?.totalValue.toLocaleString() || 0}`} 
                icon={TrendingUp} 
                color="bg-emerald-500" 
              />
              <StatCard 
                label="Activos Fijos" 
                value="24" 
                icon={HardDrive} 
                color="bg-indigo-500" 
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card title="Movimientos Recientes" subtitle="Últimas 24 horas">
                <div className="space-y-4">
                  {stats?.recentMovements.map((m: any) => (
                    <div key={m.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${m.type === 'entry' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                          <ArrowLeftRight size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{m.product}</p>
                          <p className="text-xs text-slate-500">{m.date}</p>
                        </div>
                      </div>
                      <span className={`text-sm font-bold ${m.type === 'entry' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {m.type === 'entry' ? '+' : '-'}{m.qty}
                      </span>
                    </div>
                  ))}
                  <button className="w-full py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    Ver todos los movimientos
                  </button>
                </div>
              </Card>

              <Card title="Resumen de Categorías" subtitle="Distribución de stock">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'Ferretería', val: 45 },
                      { name: 'Herramientas', val: 30 },
                      { name: 'Pinturas', val: 15 },
                      { name: 'Otros', val: 10 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
                      <YAxis fontSize={12} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="val" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'products':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Buscar por nombre o SKU..." 
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                <Plus size={18} />
                Nuevo Producto
              </button>
            </div>

            <Card>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="pb-4 font-semibold text-slate-600 text-sm">SKU</th>
                      <th className="pb-4 font-semibold text-slate-600 text-sm">Nombre</th>
                      <th className="pb-4 font-semibold text-slate-600 text-sm">Categoría</th>
                      <th className="pb-4 font-semibold text-slate-600 text-sm text-right">Precio</th>
                      <th className="pb-4 font-semibold text-slate-600 text-sm text-center">Stock</th>
                      <th className="pb-4 font-semibold text-slate-600 text-sm text-center">Estado</th>
                      <th className="pb-4 font-semibold text-slate-600 text-sm"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 text-sm font-mono text-slate-500">{p.sku}</td>
                        <td className="py-4 text-sm font-medium text-slate-900">{p.name}</td>
                        <td className="py-4 text-sm text-slate-600">{p.category}</td>
                        <td className="py-4 text-sm text-slate-900 text-right font-medium">${p.price.toFixed(2)}</td>
                        <td className="py-4 text-sm text-center font-semibold">{p.stock}</td>
                        <td className="py-4 text-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            p.stock <= p.minStock 
                              ? 'bg-rose-100 text-rose-700' 
                              : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {p.stock <= p.minStock ? 'Stock Bajo' : 'Normal'}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button className="text-slate-400 hover:text-blue-600 transition-colors">
                            <ChevronRight size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        );

      case 'docs':
        return (
          <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold mb-2">Documentación del Proyecto</h2>
              <p className="text-blue-100">Especificaciones técnicas, arquitectura y base de datos.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card title="Arquitectura Sugerida" icon={Database}>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold">1</div>
                    <div>
                      <h4 className="font-semibold text-slate-800">Backend PHP</h4>
                      <p className="text-sm text-slate-500">Uso de PDO para seguridad contra inyecciones SQL y arquitectura MVC básica.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold">2</div>
                    <div>
                      <h4 className="font-semibold text-slate-800">Frontend HTML5/CSS/JS</h4>
                      <p className="text-sm text-slate-500">Interfaz responsiva y validaciones del lado del cliente para mejor UX.</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card title="Hitos del Proyecto" icon={FileText}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Fase 1: Análisis y DB</span>
                    <span className="text-emerald-600 font-bold">Completado</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Fase 2: Prototipo Visual</span>
                    <span className="text-blue-600 font-bold">En Proceso</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Fase 3: Desarrollo Módulos</span>
                    <span className="text-slate-400">Pendiente</span>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="Esquema MySQL (Tablas Principales)">
              <div className="bg-slate-900 rounded-lg p-6 font-mono text-xs text-blue-300 overflow-x-auto">
                <pre>{`
-- Tabla: products
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10, 2),
    stock_quantity INT DEFAULT 0,
    min_stock INT DEFAULT 5
);

-- Tabla: inventory_movements
CREATE TABLE inventory_movements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    type ENUM('entry', 'exit'),
    quantity INT,
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
);
                `}</pre>
              </div>
            </Card>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <LayoutDashboard size={64} strokeWidth={1} className="mb-4" />
            <p className="text-lg font-medium">Módulo en desarrollo</p>
            <p className="text-sm">Este prototipo funcional se está expandiendo.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Package size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">StockControl</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">v1.0 Prototipo</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
            <SidebarItem icon={Package} label="Productos" active={currentView === 'products'} onClick={() => setCurrentView('products')} />
            <SidebarItem icon={ArrowLeftRight} label="Movimientos" active={currentView === 'movements'} onClick={() => setCurrentView('movements')} />
            <SidebarItem icon={HardDrive} label="Activos" active={currentView === 'assets'} onClick={() => setCurrentView('assets')} />
            <SidebarItem icon={BarChart3} label="Reportes" active={currentView === 'reports'} onClick={() => setCurrentView('reports')} />
            <div className="pt-4 pb-2">
              <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Proyecto</p>
              <SidebarItem icon={FileText} label="Documentación" active={currentView === 'docs'} onClick={() => setCurrentView('docs')} />
            </div>
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-100 space-y-1">
            <SidebarItem icon={User} label="Mi Perfil" active={currentView === 'profile'} onClick={() => setCurrentView('profile')} />
            <SidebarItem icon={HelpCircle} label="Ayuda" active={currentView === 'help'} onClick={() => setCurrentView('help')} />
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors mt-2">
              <LogOut size={20} />
              <span className="font-medium text-sm">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="lg:hidden text-slate-500 hover:text-slate-900">
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h2 className="text-lg font-semibold text-slate-800 capitalize">
              {currentView === 'docs' ? 'Documentación Técnica' : currentView}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-sm font-semibold text-slate-900">Alejandro Herrera</p>
              <p className="text-xs text-slate-500">Administrador</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
            </div>
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {loading ? (
                <div className="flex items-center justify-center h-[60vh]">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
