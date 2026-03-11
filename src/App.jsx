import { useState } from "react";
import SearchResultComp from "./components/SearchResultComp";
import SearchComp from "./components/SearchComp";

export default function App() {
    const [search, setSearch] = useState("");
    const [result, setResult] = useState([]);


    function updateSearchValue(value) {
        setSearch(value);
        setFilter(value);
    };


    async function setFilter(search) {
        const url = "https://alamat.thecloudalert.com/api/cari/index/?keyword=" + search;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const data = await response.json();
            // let state categoryProduts dengan data dari API (result)
            setResult(data.result || []);
        } catch (error) {
            console.error(error.message);
        }
    };

        function sortItem(type) {
        const newResult = [...result];
        if (type == "alfabet a-z") {
            newResult.sort((a, b) => a.provinsi.localeCompare(b.provinsi));
        } else if (type == "alfabet z-a") {
            newResult.sort((a, b) => b.provinsi.localeCompare(a.provinsi)); 
        }
        setResult(newResult);
    }


    return (
        <div>
            <div className="text-center p-5">
                <h1 className="font-bold text-5xl pb-2 text-red-500 border-b-3 border-red-500 inline-block ">Daerah <span className="text-white [-webkit-text-stroke:0.5px_red] ">Indonesia</span></h1>
                <h3 className="font-semibold m-3">Cari Daerah :</h3>
            </div>
            <SearchResultComp data={result} updateSearchValue={updateSearchValue}/>
        </div>
    );
}