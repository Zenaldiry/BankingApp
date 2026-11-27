import MobileNavBar from '@/components/MobileNavBar';
import SideBar from '@/components/SideBar';
import Image from 'next/image';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const loggedin = { firstName: 'zen', lastName: 'ald' };
  return (
    <main className='flex h-screen w-full font-inter'>
      <SideBar user={loggedin} />
      <div className='flex flex-col size-full'>
        <div className='root-layout'>
          <Image src='/icons/logo.svg' width={30} height={30} alt='menu-icon' />
          <div>
            <MobileNavBar user={loggedin} />
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
