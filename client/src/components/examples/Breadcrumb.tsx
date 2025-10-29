import Breadcrumb from '../Breadcrumb';
import { Router } from 'wouter';

export default function BreadcrumbExample() {
  return (
    <Router>
      <div className="p-8">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Classes', href: '/classes' },
            { label: 'Edit' }
          ]}
        />
      </div>
    </Router>
  );
}
