import { useState, useEffect } from "react";
import { Label, Select, Spinner, Badge, Button } from "flowbite-react";
import { HiSearch } from "react-icons/hi";

export default function CadePosPage() {
  const [data, setData] = useState({ prov: [], kab: [], kec: [], pos: [] });
  const [selection, setSelection] = useState({ prov: "", kab: "", kec: "" });
  const [loading, setLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false); // State untuk kontrol tampilan hasil

  // 1. Fetch Provinsi (Tetap otomatis saat load)
  useEffect(() => {
    fetch("https://alamat.thecloudalert.com/api/provinsi/get/")
      .then(res => res.json())
      .then(res => setData(prev => ({ ...prev, prov: res.result })));
  }, []);

  // 2. Fetch Kab/Kota saat Provinsi dipilih
  useEffect(() => {
    if (selection.prov) {
      fetch(`https://alamat.thecloudalert.com/api/kabkota/get/?d_provinsi_id=${selection.prov}`)
        .then(res => res.json())
        .then(res => setData(prev => ({ ...prev, kab: res.result, kec: [], pos: [] })));
    }
  }, [selection.prov]);

  // 3. Fetch Kecamatan saat Kab/Kota dipilih
  useEffect(() => {
    if (selection.kab) {
      fetch(`https://alamat.thecloudalert.com/api/kecamatan/get/?d_kabkota_id=${selection.kab}`)
        .then(res => res.json())
        .then(res => setData(prev => ({ ...prev, kec: res.result, pos: [] })));
    }
  }, [selection.kab]);

  // 4. Fungsi Submit untuk Fetch Kode Pos
  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah reload halaman
    if (!selection.kec) return alert("Pilih kecamatan terlebih dahulu!");

    setLoading(true);
    setHasSubmitted(true);
    
    fetch(`https://alamat.thecloudalert.com/api/kodepos/get/?d_kabkota_id=${selection.kab}&d_kecamatan_id=${selection.kec}`)
      .then(res => res.json())
      .then(res => {
        setData(prev => ({ ...prev, pos: res.result }));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="text-center p-5">
                <h1 className="font-bold text-5xl m-3 text-red-500 text-shadow-black border-b-3 border-red-500 inline-block pb-2 ">Cari Ko<span className="text-white [-webkit-text-stroke:0.5px_red]">de Pos</span></h1>
        <p className="text-gray-500">Gunakan filter di bawah untuk menemukan kode pos wilayah Anda</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-md border border-red-100">
        <div>
          <Label value="Provinsi" />
          <Select required onChange={(e) => setSelection({ prov: e.target.value, kab: "", kec: "" })}>
            <option value="">-- Pilih Provinsi --</option>
            {data.prov.map(p => <option key={p.id} value={p.id}>{p.text}</option>)}
          </Select>
        </div>

        <div>
          <Label value="Kota" />
          <Select 
            required
            disabled={!selection.prov} 
            value={selection.kab}
            onChange={(e) => setSelection(prev => ({ ...prev, kab: e.target.value, kec: "" }))}
          >
            <option value="">-- Pilih Kota --</option>
            {data.kab.map(k => <option key={k.id} value={k.id}>{k.text}</option>)}
          </Select>
        </div>

        <div>
          <Label value="Kecamatan" />
          <Select 
            required
            disabled={!selection.kab} 
            value={selection.kec}
            onChange={(e) => setSelection(prev => ({ ...prev, kec: e.target.value }))}
          >
            <option value="">-- Pilih Kecamatan --</option>
            {data.kec.map(k => <option key={k.id} value={k.id}>{k.text}</option>)}
          </Select>
        </div>

        <Button 
          type="submit" 
          color="failure" 
          className="w-full mt-4" 
          disabled={!selection.kec || loading}
        >
          {loading ? <Spinner size="sm" className="mr-2"/> : <HiSearch className="mr-2 h-5 w-5" />}
          Cari Kode Pos
        </Button>
      </form>

      {/* Results Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 transition-all duration-500">
        {loading ? (
          <div className="col-span-2 text-center py-10"><Spinner size="xl" color="failure" /></div>
        ) : (
          hasSubmitted && data.pos.length > 0 ? (
            data.pos.map((item, i) => {
              const [kel, code] = item.text.split(" - ");
              return (
                <div key={i} className="flex justify-between items-center p-4 border rounded-xl bg-white shadow-sm hover:border-red-500 transition-colors">
                  <span className="text-sm font-semibold text-gray-700">{kel}</span>
                  <Badge color="failure" size="lg" className="px-3">{code || item.id}</Badge>
                </div>
              );
            })
          ) : hasSubmitted && !loading && (
            <p className="col-span-2 text-center text-gray-400 italic">Data tidak ditemukan.</p>
          )
        )}
      </div>
    </div>
  );
}