import Rating from "@mui/material/Rating";

export default function Review({ product }) {
  return (
    <>
      {product.reviews.map((item, index) => {
        return (
          <article
            key={`${item.reviewerEmail}-${item.date}-${index}`}
            className="rounded-xl border border-slate-200 p-5"
          >
            <div className="flex items-center gap-3">
              <div
                title={item.reviewerEmail}
                className="grid h-10 w-10 place-items-center rounded-full bg-[#e0e7ff] text-sm font-black text-[#155eef]"
              >
                {item.reviewerName[0]}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-slate-900">{item.reviewerName}</p>
                <p className="text-xs text-slate-400">{item.date?.slice(0, 10)}</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-bold text-slate-800">{item.comment}</p>
            <div className="mt-2">
              <Rating
                name={`review-${index}`}
                value={item.rating}
                readOnly
                size="small"
                precision={1}
              />
            </div>
          </article>
        );
      })}
    </>
  );
}
