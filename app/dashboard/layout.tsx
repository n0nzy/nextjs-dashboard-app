import SideNav from '@/app/ui/dashboard/sidenav';
 
// This is a good place to add the navigation panel and common content across all pages in the dashboard.
// The Layout component is a wrapper that will be used to wrap all the pages in the dashboard.
// The Layout component receives a children property.  This child can either be a page or another layout. 
// In this case, the pages inside /dashboard will automatically be wrapped in the Layout component.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        {/* This imports the Side navigation panel into the layout */}
        <SideNav />
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}