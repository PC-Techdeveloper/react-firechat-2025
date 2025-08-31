import { Navigate, Outlet } from 'react-router';
import { useSigninCheck } from 'reactfire';

const AdminLayout = () => {
  // RUTAS PROTEGIDAS
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  //Mostrar loading mientras verifica si el usuario está autenticado
  if (status === 'loading' || !hasEmitted) {
    return <div>Loading...</div>;
  }

  //Redirigir al login si el usuario no está autenticado
  if (status === 'success' && !signInCheckResult.signedIn) {
    return <Navigate to={'/auth/login'} replace />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default AdminLayout;
