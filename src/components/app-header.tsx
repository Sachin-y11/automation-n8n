import { SidebarTrigger } from "./ui/sidebar";

const AppHeader = () => {
  return (
    <header className='sticky top-0 z-50 flex h-14 shrink-0 items-center gap-2 border-b bg-background'>
      <SidebarTrigger />
    </header>
  );
};

export default AppHeader;
