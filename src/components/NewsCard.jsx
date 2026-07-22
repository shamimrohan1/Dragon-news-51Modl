import {
  FaEye,
  FaRegBookmark,
  FaShareAlt,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    image_url,
    details,
    rating,
    total_view,
  } = news;

//   const formattedData = new Data(news.author.published_date).toLocaleDateString

  return (
    <div className="card bg-base-100 shadow-md border border-base-300 mb-6">

      {/* Header */}
      <div className="flex justify-between items-center bg-base-200 p-4 rounded-t-xl">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h2 className="font-bold">{author.name}</h2>
            <p className="text-sm text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex gap-4 text-xl text-gray-500">
          <FaRegBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Body */}
      <div className="card-body">

        <h2 className="card-title text-2xl">
          {title}
        </h2>

        <img
          src={image_url}
          alt={title}
          className="rounded-lg w-full h-72 object-cover"
        />

        <p className="text-gray-600">
          {details.length>200 ?(
            <>
            {details.slice(0,200)}...
            <Link to={`/news-details/${id}`} className="text-primary font-semibold  cursor-pointer hover:underline">
              Read More
              </Link>
              </>
          ):(
            details
          )}

        </p>

        <div className="divider my-2"></div>

        {/* Footer */}
        <div className="flex justify-between items-center">

          <div className="flex items-center gap-2">

            <div className="flex text-orange-400">
              {[...Array(rating.number)].map((_, index) => (
                <FaStar key={index} />
              ))}
            </div>

            <span className="font-semibold">
              {rating.number}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            <FaEye />
            <span>{total_view}</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default NewsCard;