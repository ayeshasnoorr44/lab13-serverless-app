import TicketPriceForm from '@/components/ticket-price-form';
import SumForm from '@/components/sum-form';

export default function Home() {
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Function Runner</h1>
          <p className="mt-4 text-lg text-muted-foreground">A university lab project for serverless functions.</p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <TicketPriceForm />
          <SumForm />
        </div>
      </div>
    </div>
  );
}
