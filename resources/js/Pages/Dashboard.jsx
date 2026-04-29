import { useState } from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InvoiceForm from '@/Components/SmartInvoice/InvoiceForm';
import InvoicePreview from '@/Components/SmartInvoice/InvoicePreview';

export default function Dashboard({ auth }) {
    const [prompt, setPrompt] = useState("");
    const [taxType, setTaxType] = useState("non-ppn");
    const [isGenerating, setIsGenerating] = useState(false);
    const [invoiceData, setInvoiceData] = useState(null);

    const handleGenerate = () => {
        setIsGenerating(true);
        setInvoiceData(null);

        // Simulasi Loading AI (1.5 detik)
        setTimeout(() => {
            setInvoiceData({ status: "success" });
            setIsGenerating(false);
        }, 1500);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Smart Invoice" />

            <div className="py-8 bg-slate-50 min-h-screen">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Komponen Form di Atas */}
                    <InvoiceForm
                        prompt={prompt}
                        setPrompt={setPrompt}
                        taxType={taxType}
                        setTaxType={setTaxType}
                        isGenerating={isGenerating}
                        onGenerate={handleGenerate}
                    />

                    {/* Komponen Kertas Hasil di Bawah */}
                    <InvoicePreview
                        invoiceData={invoiceData}
                        isGenerating={isGenerating}
                    />

                </div>
            </div>
        </AuthenticatedLayout>
    );
}