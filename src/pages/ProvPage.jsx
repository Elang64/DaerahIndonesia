import { useEffect, useState } from "react";
import CardList from "../components/CardList";
import { Spinner } from "flowbite-react";
import SearchComp from "../components/SearchComp";


export default function ProvPage() {
    const [provinces, setProvinces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    function updateSearchValue(value) {
        setSearch(event.target.value);
        // let url = "https://alamat.thecloudalert.com/api/provinsi?text=" + search;
        // getDataProvinces(url);
    };

   

    function sortItem(type) {
        const newProvinces = [...provinces];
         if (type == "alfabet a-z") {
            newProvinces.sort((a, b) => a.text.localeCompare(b.text));
        } else if (type == "alfabet z-a") {
            newProvinces.sort((a, b) => b.text.localeCompare(a.text));
        }
        setProvinces(newProvinces);
    }

    async function getDataProvinces(url = "https://alamat.thecloudalert.com/api/provinsi/get/") {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            // data kosongan dari api nya
            const result = await response.json();
            // let state categoryProduts dengan data dari API (result)
            setProvinces(result.result);
            setLoading(false);
            // console.log(result);
            // mengganti loading state jadi false untuk menghilangkan spinner
            // setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error(error.message);
        }
    };

    useEffect(() => {
        getDataProvinces();
    }, []);

     const filteredProvinces = provinces.filter((prov) =>
        prov.text.toLowerCase().includes(search.toLowerCase())
    );

    if (loading == true) {
        return (
            <div className="block mx-auto mt-50 w-100 text-center">
                <Spinner color="failure" /> <br />
                <span className="text-red-700 font-bold">Loading...</span>
            </div>
        );
    }


    return (
        <div>
           
            <div className="text-center p-5">
                <h1 className="font-bold text-5xl pb-3 text-red-500  border-b-3 border-red-500 inline-block pb-2 ">Provinsi <span className="text-white [-webkit-text-stroke:0.5px_red]">Indonesia</span></h1>

                <div className="font-semibold m-3">Cari Provinsi :</div>
            </div>

             <SearchComp updateSearchValue={updateSearchValue} sortItem={sortItem}/>
             
            <div>
                {/* <FilterComp updateSearchValue={updateSearchValue} sortProduct={sortProduct} /> */}
                <CardList data={filteredProvinces} />
                {/* <PaginationComp currentPage={currentPage} onPageChange={onPageChange} /> */}
            </div>
        </div>
    );
}