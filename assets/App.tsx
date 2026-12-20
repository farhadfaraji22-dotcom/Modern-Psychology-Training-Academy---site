import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { LandingPage } from './components/LandingPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import {
  AcademySettings,
  Order,
  OrderStatus,
  STORAGE_KEYS,
  loadOrders,
  loadSettings,
} from './data/academyData';

type ViewMode = 'home' | 'admin';

function readInitialView(): ViewMode {
  return window.location.hash === '#/admin' ? 'admin' : 'home';
}

export default function App() {
  const [view, setView] = useState<ViewMode>(readInitialView);
  const [settings, setSettings] = useState<AcademySettings>(() => loadSettings());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/admin') {
        setView('admin');
      } else if (window.location.hash === '' || window.location.hash === '#/') {
        setView('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
    document.title =
      view === 'admin'
        ? `پنل مدیریت ${settings.name}`
        : `${settings.name} | دوره جامع آموزش تکنسین داروخانه`;
  }, [settings, view]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const navigateTo = (nextView: ViewMode) => {
    setView(nextView);
    window.location.hash = nextView === 'admin' ? '#/admin' : '#/';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAddOrder = (payload: Omit<Order, 'id' | 'certificateIssued'>): Order => {
    const maxNum = orders.reduce((max, o) => {
      const m = o.id.match(/TG-(\d+)/);
      const n = m ? Number(m[1]) : 10420;
      return Math.max(max, n);
    }, 10420);
    const created: Order = {
      ...payload,
      id: `TG-${maxNum + 1}`,
      certificateIssued: false,
    };
    setOrders((prev) => [created, ...prev]);
    return created;
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  };

  const handleMarkCertificateIssued = (orderId: string, certificateCode: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, certificateIssued: true, certificateCode }
          : order
      )
    );
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  if (view === 'admin') {
    return (
      <>
        <AdminDashboard
          settings={settings}
          orders={orders}
          onSaveSettings={setSettings}
          onAddOrder={handleAddOrder}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onMarkCertificateIssued={handleMarkCertificateIssued}
          onDeleteOrder={handleDeleteOrder}
          onBackToSite={() => navigateTo('home')}
        />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <>
      <LandingPage settings={settings} onOpenAdmin={() => navigateTo('admin')} />
      <OfflineIndicator />
    </>
  );
}
