import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Spinner, Button } from "flowbite-react";
import { FaArrowLeft } from "react-icons/fa";

export default function KabKotaPage() {
  const { kabkotaId } = useParams(); 
  const [listKab, setListKab] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://alamat.thecloudalert.com/api/kabkota/get/?d_provinsi_id=${kabkotaId}`)
      .then((res) => res.json())
      .then((data) => {
        setListKab(data.result);
        setLoading(false);
      });
  }, [kabkotaId]);

  if (loading) return <div className="text-center mt-20"><Spinner size="xl" color="failure" /></div>;

  return (
    <div className="">
        <div className="text-center p-5">
          <h1 className="text-5xl font-bold text-red-500 pb-3 border-b-3 border-red-500 inline-block pb-2">Daftar <br /> <span className="text-white [-webkit-text-stroke:0.5px_red]">Kabupaten/Kota</span></h1>
        </div>
      <Link to="/provinsi">
        <Button color="red" className="mb-5 mx-5"><FaArrowLeft color="white" className="mx-2"/> Kembali ke Daftar Provinsi</Button>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
        {listKab.map((item) => (
          <div key={item.kabkotaId} className="p-4 border rounded-lg shadow-sm bg-white text-red-700">
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}