import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../NewsCard";

const CategoryNews = () => {
    const {id} = useParams();
    const data = useLoaderData();

    const[categories,setCategoryNews]= useState([]);

    // console.log(id,data);
    useEffect(() => {
        if(id=='0'){
            setCategoryNews(data);
            return;
        }else if(id=="1"){
            const filteredNews = data.filter((news)=> news.others .is_today_pick == true);
            setCategoryNews(filteredNews);
        }
        else{
              const filteredNews = data.filter((news) => news.category_id==id);
        console.log(filteredNews);
        setCategoryNews(filteredNews);
        }
      
    },[data,id]);
    return (
       
        <div>
            <h1 className="font-bold mb-4">
                total <span className="text-secondary">{categories.length} </span> news
            </h1>

            <div>
                {categories.map((news) =>(
                    <NewsCard key={news.id} news={news}></NewsCard>
                ))}
            </div>
        </div>
    );
};

export default CategoryNews;