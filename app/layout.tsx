import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'SkillQuest',description:'Your daily learning adventure'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><body>{children}</body></html>}