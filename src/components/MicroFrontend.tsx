import { lazy, Suspense, type ComponentType } from 'react';
import type { MicroFrontendProps } from '../types/mfe';

const MicroFrontend: React.FC<MicroFrontendProps> = ({ 
  name, 
  fallback = null, 
  ...props 
}) => {
  const Component = lazy(() => import(name)) as ComponentType<any>;

  return (
    <Suspense fallback={fallback}>
      <Component {...props} />
    </Suspense>
  );
};

export default MicroFrontend;
