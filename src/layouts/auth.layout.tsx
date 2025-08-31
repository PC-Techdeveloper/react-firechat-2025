// PÁGINAS DE AUTENTICACIÓN
import { Navigate, Outlet } from 'react-router';
import { useSigninCheck } from 'reactfire';

const AuthLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  //Mostrar loading mientras verifica si el usuario está autenticado
  if (status === 'loading' || !hasEmitted) {
    return <div>Loading...</div>;
  }

  //Redireccionar al usuario si el usuario está autenticado
  if (status === 'success' && signInCheckResult.signedIn) {
    return <Navigate to={'/admin'} replace />;
  }
  return (
    <div>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
