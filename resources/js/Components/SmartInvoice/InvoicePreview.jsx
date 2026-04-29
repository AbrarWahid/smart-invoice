import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function InvoicePreview({ invoiceData, isGenerating }) {
    // Sembunyikan panel kalau belum ada data dan tidak sedang loading
    if (!invoiceData && !isGenerating) return null;

    return (
        <div className="bg-white rounded-xl shadow-sm border p-6 min-h-[600px] flex flex-col transition-all duration-500">
            {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-32 text-slate-400 space-y-4">
                    <div className="text-5xl animate-bounce">🤖</div>
                    <p className="text-lg font-medium">AI sedang menyusun Invoice & PO...</p>
                </div>
            ) : (
                <Tabs defaultValue="invoice" className="w-full">
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 border-b pb-4">
                        <TabsList className="grid w-full sm:w-[400px] grid-cols-3">
                            <TabsTrigger value="invoice">🧾 Invoice</TabsTrigger>
                            <TabsTrigger value="po">📦 PO Internal</TabsTrigger>
                            <TabsTrigger value="tnc">📜 T&C</TabsTrigger>
                        </TabsList>

                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">📥 Download PDF</Button>
                            <Button className="bg-green-600 hover:bg-green-700" size="sm">📱 Kirim Link WA</Button>
                        </div>
                    </div>

                    <TabsContent value="invoice" className="bg-slate-100/50 p-4 sm:p-8 rounded-lg flex justify-center">
                        <Card className="w-full max-w-4xl bg-white p-8 sm:p-12 shadow-md border-t-[12px] border-t-blue-600 font-sans">
                            <div className="flex justify-between items-start border-b pb-6 mb-6">
                                <div>
                                    <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">INVOICE</h2>
                                    <p className="text-sm font-semibold text-slate-500 mt-1">INV-{new Date().toISOString().slice(0, 10).replace(/-/g, '')}-001</p>
                                </div>
                                <div className="text-right">
                                    <h3 className="font-bold text-slate-800 text-lg">Vendor Konveksi & Sablon</h3>
                                    <p className="text-sm text-slate-500">Jl. Merdeka No. 123, Jakarta</p>
                                    <p className="text-sm text-slate-500">0812-3456-7890</p>
                                </div>
                            </div>

                            <div className="py-24 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg bg-slate-50">
                                <p className="font-mono text-sm">[ AREA RENDER DATA JSON DARI AI ]</p>
                            </div>
                        </Card>
                    </TabsContent>

                    <TabsContent value="po">
                        <Card className="p-12 border-dashed bg-slate-50 text-center text-slate-400">
                            Menunggu data Purchase Order Internal...
                        </Card>
                    </TabsContent>

                    <TabsContent value="tnc">
                        <Card className="p-12 border-dashed bg-slate-50 text-center text-slate-400">
                            Menunggu pasal otomatis (Syarat & Ketentuan)...
                        </Card>
                    </TabsContent>
                </Tabs>
            )}
        </div>
    );
}