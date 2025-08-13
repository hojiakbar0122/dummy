import { memo } from "react";
import ProductView from "../../components/product-view/ProductView";
import { useFetch } from "../../hooks/useFetch";
import type { IResponse } from "../../types";
import { useSearchParams } from "react-router-dom";

const Shop = () => {
  const limit = 10;
  const [params, setParams] = useSearchParams();

  // console.log( params.get("skip") );
  // console.log( params.get("limit") );
  // params.set("laylo", "lorem")
  // setParams(params)

  // const [skip, setSkip] = useState(0)
  // const [category, setCategory] = useState<string>("")
  const skip = Number(params.get("skip")) || 1;
  const category = params.get("category") || "";

  const { data, loading } = useFetch<IResponse>(
    `/recipes/${category ? `category/${category}` : ""}`,
    {
      limit,
      skip: (skip - 1) * limit,
    }
  );
  const { data: categories } = useFetch<string[]>("/recipes/cuisine");

  const totalPages = Math.ceil((data?.total || 0) / limit)

const handlePrev = () => {
  if (skip > 1) {
    params.set("skip", (skip - 1).toString())
    setParams(params)
  }
}

const handleNext = () => {
  if (skip < totalPages) {
    params.set("skip", (skip + 1).toString())
    setParams(params)
  }
}


const range = 1 // hozirgi sahifa atrofidagi ko‘rinadigan sahifalar soni

const pages = []
for (let i = 1; i <= totalPages; i++) {
  if (i === 1 || i === totalPages || (i >= skip - range && i <= skip + range)) {
    pages.push(i)
  } else if (pages[pages.length - 1] !== "...") {
    pages.push("...")
  }
}

  

  const handlePaginate = (inx: number) => {
    if (inx === 0) {
      // remove
      params.delete("skip");
    } else {
      params.set("skip", (inx + 1).toString());
    }
    setParams(params);
  };

  const handleCategory = (item: string) => {
    params.set("category", item);
    params.delete("skip")
    setParams(params);
  };

  return (
    <div className="">
      <div className="container mx-auto gap-4 flex py-4 overflow-x-auto">
        <div
          onClick={() => handleCategory("")}
          className={`${category === "" ? "bg-black text-white" : "bg-gray-200"} px-4 rounded-md text-nowrap select-none cursor-pointer`}
        >
          All
        </div>
        {categories?.map((item: string, index: number) => (
          <div
            onClick={() => handleCategory(item)}
            key={index}
            className={`${category === item ? "bg-black text-white" : "bg-gray-200"} px-4 rounded-md text-nowrap select-none cursor-pointer`}
          >
            {item}
          </div>
        ))}
      </div>
      <ProductView data={data?.recipes} title="Shop" gridCol={"4"} />
      {loading && <p className="text-center">Loading...</p>}
     <div className="text-center my-4 flex justify-center items-center gap-1">
  <button onClick={handlePrev} disabled={skip === 1} className={`border px-2 ${skip === 1 ? "opacity-50 cursor-not-allowed" : ""}`}>
    &#10094;
  </button>

  {pages.map((p:any, idx) =>
    p === "..." ? (
      <span key={idx} className="px-2">...</span>
    ) : (
      <button
        key={p}
        onClick={() => handlePaginate(p - 1)}
        className={`${skip === p ? "bg-gray-800 text-white" : ""} border px-2`}
      >
        {p}
      </button>
    )
  )}

  <button onClick={handleNext} disabled={skip === totalPages} className={`border px-2 ${skip === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}>
    &#10095;
  </button>
</div>

    </div>
  );
};

export default memo(Shop);
