import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import BannerCreate from './pages/BannerCreate.jsx';
import BannerEdit from './pages/BannerEdit.jsx';
import BannerList from './pages/BannerList.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<BannerList />} />
        <Route path="/banners/new" element={<BannerCreate />} />
        <Route path="/banners/:id/edit" element={<BannerEdit />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
