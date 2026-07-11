import InsanoClient from './InsanoClient';

export const metadata = {
  title: 'Insano - NhovaX',
  description: 'Criação de conteúdo viral, vídeos, comentários (Vax/Vaxs), reações (Nhox/Nhoxs) e doações.'
}

export default function Page(){
  return (
    <main>
      <InsanoClient />
    </main>
  );
}
