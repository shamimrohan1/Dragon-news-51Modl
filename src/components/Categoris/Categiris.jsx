import { use } from "react";
import { NavLink } from "react-router";


const categoryPromise = fetch("/public/categories.json")
    .then((res) => res.json());
const Categiris = () => {
    const categories = use(categoryPromise);
    console.log(categories)
    return (
        <div>
            <h1 className="font-bold">All Catagories ({categories.length}) </h1>
            <div className="grid grid-cols-1 mt-5 gap-5 items-center">
                {categories.map((categoriey) =>(
                    <NavLink key={categoriey.id}
                    className={"btn bg-base-100 border-0 hover:bg-base-200 font-semibold text-accent"}
                        to={`/category/${categoriey.id}`} >
                        {categoriey.name}
                    </NavLink>
                ))}
            </div>
        </div>
        
    );
};

export default Categiris;