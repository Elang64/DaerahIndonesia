import { Link } from "react-router-dom"; // Import Link
import CardComp from "./CardComp";

export default function CardList({ data }) {
  return (
    <div className="w-4xl mx-auto ">
      <div className="grid grid-cols-4 gap-3 mt-10">
        {data.map((item) => (
          // Bungkus di sini. id diambil dari data item API
          <Link to={`/kabkota/${item.id}`} key={item.id} className="no-underline">
            <CardComp item={item} />
          </Link>
        ))}
      </div>
    </div>
  );
}