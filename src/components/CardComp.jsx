import { Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function CardComp({ item }) {
  const navigate = useNavigate();

  return (
    <Card 
      onClick={() => navigate(`/kabkota/${item.kabkotaId}`)}
      className="max-w-sm min-h-[133px] cursor-pointer dark:bg-red-600 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-white group  "
    >
      <h7 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors group-hover:text-red-600">
        {item.text}
      </h7>
      <p className="text-xs text-white group-hover:text-red-500">
        Klik untuk lihat daerah
      </p>
    </Card>
  );
}