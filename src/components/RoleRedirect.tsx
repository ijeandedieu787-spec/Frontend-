import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface RoleRedirectProps {
  to: string;
}

export default function RoleRedirect({ to }: RoleRedirectProps) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    navigate(to, { replace: true });
  }, [navigate, to]);

  return null;
}
