import React, { useEffect, useState } from 'react';
import Header from './Header';
import RightAside from './homelayout/RightAside';
import NewsDetailsCard1 from './Categoris/NewsDetailsCard1';
import { useLoaderData, useParams } from 'react-router';

const DataDetails = () => {
    
    const data = useLoaderData();
    const {id } = useParams();
    const [news, setNews] = useState({});
    // console.log(data, id, news);

    useEffect(() =>{
        const newDetails = data.find((singleNews) => singleNews.id ==id);
        setNews(newDetails);
    },[data,id]);

    return (
        <div>
             <header className="py-3">
                <Header></Header>
            </header>

                <main className="w-11/12 mx-auto grid grid-cols-12 gap-5 py-10">
                <section className="col-span-9">
                    <h2 className="font-bold mb-5">News Details</h2>
                   <NewsDetailsCard1 news={news} ></NewsDetailsCard1>
                </section>
                <aside className="col-span-3">
                    <RightAside></RightAside>
                </aside>
            </main>
            
        </div>
    );
};

export default DataDetails;