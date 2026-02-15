import React from 'react';
import { client } from '@/lib/sanity';

// Interface
interface Service {
  _id: string;
  title: string;
  price: string;
}

// Fetch Data
async function getServices() {
  const query = `*[_type == "service"]{ _id, title, price }`;
  const services = await client.fetch(query);
  return services;
}

export default async function Home() {
  const services = await getServices();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6">
      <div className="max-w-2xl text-center space-y-8">
        
        {/* LOGO */}
        <div className="mx-auto h-20 w-20 bg-[#0F172A] rounded-sm flex items-center justify-center shadow-lg">
           <span className="text-white font-serif text-3xl font-bold">A</span>
        </div>
        
        {/* HEADLINE */}
        <h1 className="text-4xl md:text-6xl font-serif text-slate-900 tracking-tight leading-tight">
          Artha Inclusive Advisory
        </h1>
        
        {/* DYNAMIC CONTENT SECTION */}
        <div className="mt-12 w-full text-left bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">
                Live Database Integration
            </h3>
            
            <div className="space-y-4">
                {services.length > 0 ? (
                    services.map((service: Service) => (
                        <div key={service._id} className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0">
                            <span className="font-medium text-slate-800 text-lg font-serif">
                                {service.title}
                            </span>
                            <span className="text-slate-600 bg-slate-100 px-3 py-1 rounded-full text-sm">
                                {service.price}
                            </span>
                        </div>
                    ))
                ) : (
                    <p className="text-red-500 text-sm">
                        {/* FIXED LINE BELOW */}
                        ⚠ Connected to Sanity, but no &quot;Service&quot; cards found.
                    </p>
                )}
            </div>
        </div>

        {/* FOOTER */}
        <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mt-8">
          Digital Authority Platform • Launching March 2026
        </p>
      </div>
    </main>
  );
}