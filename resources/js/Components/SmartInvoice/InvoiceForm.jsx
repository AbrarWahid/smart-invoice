import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function InvoiceForm({ prompt, setPrompt, taxType, setTaxType, isGenerating, onGenerate }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-slate-800">Smart Invoice Generator 📄</h1>
                <p className="text-sm text-slate-500 mt-1">Ketik pesanan klien pakai bahasa sehari-hari, AI akan menyusunnya jadi dokumen resmi.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-1/4 flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700">Tipe Pajak</label>
                    <Select value={taxType} onValueChange={setTaxType}>
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih PPN" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="non-ppn">Non-PPN (Harga Net)</SelectItem>
                            <SelectItem value="ppn-11">PPN 11% (Tambah Faktur)</SelectItem>
                            <SelectItem value="include-ppn">Harga Termasuk PPN 11%</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex-1 flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700">Detail Pesanan (Natural Language)</label>
                    <Textarea
                        className="resize-none bg-slate-50 text-sm leading-relaxed"
                        rows={3}
                        placeholder="Contoh: Pesanan PT Indofood. Kaos polo navy bordir 100 pcs @ 85rb. DP 50% besok, pelunasan tgl 20. Ongkir jne kargo 150rb."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                </div>
            </div>

            <div className="mt-4 flex justify-end">
                <Button
                    size="lg"
                    className="w-full md:w-auto font-bold shadow-md bg-blue-600 hover:bg-blue-700 px-8"
                    onClick={onGenerate}
                    disabled={isGenerating || !prompt}
                >
                    {isGenerating ? "Menganalisis & Menyusun..." : "✨ Generate Dokumen"}
                </Button>
            </div>
        </div>
    );
}